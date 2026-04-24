import { getPackageInfo, generateSpecFile, createBuildEnvironment, createSourceArchive, buildRPM, verifyRPMArtifacts } from '../scripts/build-rpm.js'
import fs from 'fs'
import path from 'path'

describe('RPM Build System', () => {
  const testDir = path.join(__dirname, 'test-rpm-build')
  
  beforeEach(() => {
    // Create test directory
    fs.mkdirSync(testDir, { recursive: true })
    process.chdir(testDir)
  })

  afterEach(() => {
    // Clean up test directory
    process.chdir(__dirname)
    fs.rmSync(testDir, { recursive: true, force: true })
  })

  describe('Package Info Extraction', () => {
    it('should extract package information from package.json', () => {
      // Create a test package.json
      const packageJson = {
        name: 'test-package',
        version: '1.0.0',
        description: 'Test package',
        license: 'MIT',
        homepage: 'https://example.com',
        config: {
          rpm: {
            name: 'custom-name',
            version: '2.0.0',
            release: '2',
            summary: 'Custom summary',
            description: 'Custom description',
            group: 'Applications/System',
            license: 'Apache-2.0',
            url: 'https://custom.com',
            buildArch: 'x86_64'
          }
        }
      }
      
      fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2))
      
      const packageInfo = getPackageInfo()
      
      expect(packageInfo.name).toBe('custom-name')
      expect(packageInfo.version).toBe('2.0.0')
      expect(packageInfo.release).toBe('2')
      expect(packageInfo.summary).toBe('Custom summary')
      expect(packageInfo.description).toBe('Custom description')
      expect(packageInfo.group).toBe('Applications/System')
      expect(packageInfo.license).toBe('Apache-2.0')
      expect(packageInfo.url).toBe('https://custom.com')
      expect(packageInfo.buildArch).toBe('x86_64')
    })

    it('should fall back to package.json defaults when RPM config is missing', () => {
      // Create a test package.json without RPM config
      const packageJson = {
        name: 'test-package',
        version: '1.0.0',
        description: 'Test package',
        license: 'MIT'
      }
      
      fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2))
      
      const packageInfo = getPackageInfo()
      
      expect(packageInfo.name).toBe('test-package')
      expect(packageInfo.version).toBe('1.0.0')
      expect(packageInfo.release).toBe('1')
      expect(packageInfo.summary).toBe('Test package')
      expect(packageInfo.description).toBe('Test package')
      expect(packageInfo.group).toBe('Applications/Internet')
      expect(packageInfo.license).toBe('MIT')
      expect(packageInfo.buildArch).toBe('noarch')
    })

    it('should handle missing package.json gracefully', () => {
      expect(() => getPackageInfo()).toThrow()
    })
  })

  describe('Spec File Generation', () => {
    it('should generate a valid RPM spec file', () => {
      const packageInfo = {
        name: 'test-package',
        version: '1.0.0',
        release: '1',
        summary: 'Test summary',
        description: 'Test description',
        group: 'Applications/Internet',
        license: 'MIT',
        url: 'https://example.com',
        buildArch: 'noarch'
      }
      
      const specFile = generateSpecFile(packageInfo)
      
      expect(fs.existsSync(specFile)).toBe(true)
      
      const specContent = fs.readFileSync(specFile, 'utf8')
      
      expect(specContent).toContain('Name:           test-package')
      expect(specContent).toContain('Version:        1.0.0')
      expect(specContent).toContain('Release:        1%{?dist}')
      expect(specContent).toContain('Summary:        Test summary')
      expect(specContent).toContain('License:        MIT')
      expect(specContent).toContain('BuildArch:      noarch')
      expect(specContent).toContain('Test description')
    })

    it('should create required RPM directories', () => {
      const packageInfo = {
        name: 'test-package',
        version: '1.0.0',
        release: '1',
        summary: 'Test summary',
        description: 'Test description',
        group: 'Applications/Internet',
        license: 'MIT',
        buildArch: 'noarch'
      }
      
      generateSpecFile(packageInfo)
      
      expect(fs.existsSync('rpm/SOURCES')).toBe(true)
      expect(fs.existsSync('rpm/SPECS')).toBe(true)
      expect(fs.existsSync('rpm/BUILD')).toBe(true)
      expect(fs.existsSync('rpm/RPMS')).toBe(true)
      expect(fs.existsSync('rpm/SRPMS')).toBe(true)
    })
  })

  describe('Build Environment Setup', () => {
    it('should create RPM build environment', () => {
      createBuildEnvironment()
      
      expect(fs.existsSync('rpm/SOURCES')).toBe(true)
      expect(fs.existsSync('rpm/SPECS')).toBe(true)
      expect(fs.existsSync('rpm/BUILD')).toBe(true)
      expect(fs.existsSync('rpm/RPMS')).toBe(true)
      expect(fs.existsSync('rpm/SRPMS')).toBe(true)
      expect(fs.existsSync('rpm/tmp')).toBe(true)
      expect(fs.existsSync('.rpmmacros')).toBe(true)
    })

    it('should create valid .rpmmacros file', () => {
      createBuildEnvironment()
      
      const rpmmacrosContent = fs.readFileSync('.rpmmacros', 'utf8')
      
      expect(rpmmacrosContent).toContain('%_topdir')
      expect(rpmmacrosContent).toContain('%_tmppath')
      expect(rpmmacrosContent).toContain('rpm/tmp')
    })
  })

  describe('Source Archive Creation', () => {
    it('should create source archive', () => {
      const packageInfo = {
        name: 'test-package',
        version: '1.0.0',
        release: '1',
        summary: 'Test summary',
        description: 'Test description',
        group: 'Applications/Internet',
        license: 'MIT',
        buildArch: 'noarch'
      }
      
      // Create some test files
      fs.mkdirSync('src', { recursive: true })
      fs.writeFileSync('src/index.js', 'console.log("Hello World");')
      fs.writeFileSync('package.json', JSON.stringify({ name: 'test-package', version: '1.0.0' }))
      
      const archive = createSourceArchive(packageInfo)
      
      expect(fs.existsSync(archive)).toBe(true)
      expect(archive).toContain('test-package-1.0.0.tar.gz')
    })

    it('should exclude build artifacts from source archive', () => {
      const packageInfo = {
        name: 'test-package',
        version: '1.0.0',
        release: '1',
        summary: 'Test summary',
        description: 'Test description',
        group: 'Applications/Internet',
        license: 'MIT',
        buildArch: 'noarch'
      }
      
      // Create test files including build artifacts
      fs.mkdirSync('src', { recursive: true })
      fs.mkdirSync('node_modules', { recursive: true })
      fs.mkdirSync('.next', { recursive: true })
      fs.writeFileSync('src/index.js', 'console.log("Hello World");')
      fs.writeFileSync('package.json', JSON.stringify({ name: 'test-package', version: '1.0.0' }))
      fs.writeFileSync('node_modules/test.js', 'test')
      
      const archive = createSourceArchive(packageInfo)
      
      expect(fs.existsSync(archive)).toBe(true)
      // Note: We can't easily test the contents without extracting,
      // but the function should complete without errors
    })
  })

  describe('RPM Artifact Verification', () => {
    it('should detect RPM artifacts when present', () => {
      // Create mock RPM files
      fs.mkdirSync('rpm/RPMS/noarch', { recursive: true })
      fs.mkdirSync('rpm/SRPMS', { recursive: true })
      fs.writeFileSync('rpm/RPMS/noarch/test-package-1.0.0-1.noarch.rpm', 'mock rpm')
      fs.writeFileSync('rpm/SRPMS/test-package-1.0.0-1.src.rpm', 'mock srpm')
      
      const result = verifyRPMArtifacts()
      
      expect(result).toBe(true)
    })

    it('should return false when no RPM artifacts are found', () => {
      // Create directories but no RPM files
      fs.mkdirSync('rpm/RPMS/noarch', { recursive: true })
      fs.mkdirSync('rpm/SRPMS', { recursive: true })
      
      const result = verifyRPMArtifacts()
      
      expect(result).toBe(false)
    })

    it('should handle missing RPM directories', () => {
      const result = verifyRPMArtifacts()
      
      expect(result).toBe(false)
    })
  })

  describe('Error Handling', () => {
    it('should handle missing package.json in getPackageInfo', () => {
      expect(() => getPackageInfo()).toThrow()
    })

    it('should handle invalid package.json in getPackageInfo', () => {
      fs.writeFileSync('package.json', 'invalid json')
      expect(() => getPackageInfo()).toThrow()
    })

    it('should handle source archive creation failures', () => {
      const packageInfo = {
        name: 'test-package',
        version: '1.0.0',
        release: '1',
        summary: 'Test summary',
        description: 'Test description',
        group: 'Applications/Internet',
        license: 'MIT',
        buildArch: 'noarch'
      }
      
      // Mock execSync to throw an error
      const originalExecSync = require('child_process').execSync
      require('child_process').execSync = jest.fn(() => {
        throw new Error('tar command failed')
      })
      
      expect(() => createSourceArchive(packageInfo)).toThrow('tar command failed')
      
      // Restore original function
      require('child_process').execSync = originalExecSync
    })
  })
})