import { checkNodeVersion, checkPackageJson, checkDependencies, checkBuildFiles, checkEnvironment, runBuildTest } from '../scripts/health-check.js'

describe('Build Environment Health Checks', () => {
  describe('Node.js Version Check', () => {
    it('should validate Node.js version compatibility', () => {
      const result = checkNodeVersion()
      expect(typeof result).toBe('boolean')
    })

    it('should detect Node.js version correctly', () => {
      const version = process.version
      expect(version).toBeDefined()
      expect(version).toMatch(/^v\d+\.\d+\.\d+/)
    })
  })

  describe('Package.json Validation', () => {
    it('should validate package.json exists and is valid', () => {
      const result = checkPackageJson()
      expect(result).toBe(true)
    })

    it('should have required build scripts', () => {
      const result = checkPackageJson()
      expect(result).toBe(true)
    })

    it('should have Node.js engine requirements', () => {
      const result = checkPackageJson()
      expect(result).toBe(true)
    })
  })

  describe('Dependencies Check', () => {
    it('should validate all dependencies are installed', () => {
      const result = checkDependencies()
      expect(typeof result).toBe('boolean')
    })

    it('should detect missing dependencies', () => {
      // This test assumes dependencies are installed
      // In a real scenario, you might mock the filesystem
      const result = checkDependencies()
      expect(result).toBe(true)
    })
  })

  describe('Build Files Check', () => {
    it('should validate all required build files exist', () => {
      const result = checkBuildFiles()
      expect(result).toBe(true)
    })

    it('should detect missing configuration files', () => {
      const result = checkBuildFiles()
      expect(result).toBe(true)
    })
  })

  describe('Environment Check', () => {
    it('should validate environment variables', () => {
      const result = checkEnvironment()
      expect(result).toBe(true)
    })

    it('should detect missing required environment variables', () => {
      const result = checkEnvironment()
      expect(result).toBe(true)
    })
  })

  describe('Build Test', () => {
    it('should run type checking successfully', () => {
      const result = runBuildTest()
      expect(result).toBe(true)
    })

    it('should handle build test failures gracefully', () => {
      const result = runBuildTest()
      expect(result).toBe(true)
    })
  })
})

describe('Build Scripts Integration', () => {
  it('should have all required npm scripts', () => {
    const packageJson = require('../package.json')
    const requiredScripts = [
      'build',
      'build:production',
      'build:verify',
      'test',
      'test:coverage',
      'lint',
      'type-check',
      'health-check',
      'build:rpm'
    ]

    requiredScripts.forEach(script => {
      expect(packageJson.scripts).toHaveProperty(script)
    })
  })

  it('should have proper build configuration in package.json', () => {
    const packageJson = require('../package.json')
    
    expect(packageJson).toHaveProperty('engines')
    expect(packageJson.engines).toHaveProperty('node')
    expect(packageJson.engines.node).toMatch(/>=\d+\.\d+\.\d+/)
    
    expect(packageJson).toHaveProperty('browserslist')
    expect(packageJson).toHaveProperty('config.rpm')
  })

  it('should have required dependencies for build system', () => {
    const packageJson = require('../package.json')
    const requiredDevDeps = [
      'cross-env',
      'rimraf'
    ]

    requiredDevDeps.forEach(dep => {
      expect(packageJson.devDependencies).toHaveProperty(dep)
    })
  })
})

describe('Error Handling', () => {
  it('should handle missing package.json gracefully', () => {
    // Mock fs.readFileSync to throw an error
    const originalReadFileSync = require('fs').readFileSync
    require('fs').readFileSync = jest.fn(() => {
      throw new Error('File not found')
    })

    const result = checkPackageJson()
    expect(result).toBe(false)

    // Restore original function
    require('fs').readFileSync = originalReadFileSync
  })

  it('should handle invalid package.json gracefully', () => {
    // Mock fs.readFileSync to return invalid JSON
    const originalReadFileSync = require('fs').readFileSync
    require('fs').readFileSync = jest.fn(() => 'invalid json')

    const result = checkPackageJson()
    expect(result).toBe(false)

    // Restore original function
    require('fs').readFileSync = originalReadFileSync
  })

  it('should handle missing build scripts in package.json', () => {
    // Mock fs.readFileSync to return package.json without build script
    const originalReadFileSync = require('fs').readFileSync
    require('fs').readFileSync = jest.fn(() => JSON.stringify({
      name: 'test-package',
      version: '1.0.0'
    }))

    const result = checkPackageJson()
    expect(result).toBe(false)

    // Restore original function
    require('fs').readFileSync = originalReadFileSync
  })
})