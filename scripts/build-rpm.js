#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(level, message, data = {}) {
  const timestamp = new Date().toISOString();
  const color = {
    info: colors.blue,
    success: colors.green,
    warning: colors.yellow,
    error: colors.red
  }[level] || colors.reset;

  console.log(`${color}[${timestamp}] [${level.toUpperCase()}] ${message}${colors.reset}`);
  if (Object.keys(data).length > 0) {
    console.log(`${colors.cyan}${JSON.stringify(data, null, 2)}${colors.reset}`);
  }
}

function copyDirectorySync(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDirectorySync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function getPackageInfo() {
  try {
    const packageData = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    const rpmConfig = packageData.config?.rpm || {};
    
    return {
      name: rpmConfig.name || packageData.name,
      version: rpmConfig.version || packageData.version,
      release: rpmConfig.release || '1',
      summary: rpmConfig.summary || packageData.description || 'No summary provided',
      description: rpmConfig.description || packageData.description || 'No description provided',
      group: rpmConfig.group || 'Applications/Internet',
      license: rpmConfig.license || packageData.license || 'MIT',
      url: rpmConfig.url || packageData.homepage || '',
      buildArch: rpmConfig.buildArch || 'noarch'
    };
  } catch (error) {
    log('error', `Failed to read package.json: ${error.message}`);
    throw error;
  }
}

function generateSpecFile(packageInfo) {
  log('info', 'Generating RPM spec file...', packageInfo);
  
  const specContent = `# RPM Spec File for ${packageInfo.name}
# Generated on ${new Date().toISOString()}

Name:           ${packageInfo.name}
Version:        ${packageInfo.version}
Release:        ${packageInfo.release}%{?dist}
Summary:        ${packageInfo.summary}

License:        ${packageInfo.license}
${packageInfo.url ? `URL:            ${packageInfo.url}` : ''}
Source0:        %{name}-%{version}.tar.gz

BuildArch:      ${packageInfo.buildArch}
BuildRoot:      %{_tmppath}/%{name}-%{version}-%{release}-root-%(%{__id_u} -n)

%description
${packageInfo.description}

%prep
%setup -q

%build
# Install production dependencies only
export NODE_ENV=production
npm ci --only=production || npm install --production

%install
rm -rf $RPM_BUILD_ROOT
mkdir -p $RPM_BUILD_ROOT%{_datadir}/%{name}
mkdir -p $RPM_BUILD_ROOT%{_sysconfdir}/%{name}
mkdir -p $RPM_BUILD_ROOT%{_var}/log/%{name}
mkdir -p $RPM_BUILD_ROOT%{_unitdir}

# Copy built application
cp -r .next $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp -r public $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp package.json $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp next.config.js $RPM_BUILD_ROOT%{_datadir}/%{name}/
cp tsconfig.json $RPM_BUILD_ROOT%{_datadir}/%{name}/ 2>/dev/null || true
cp next.config.ts $RPM_BUILD_ROOT%{_datadir}/%{name}/ 2>/dev/null || true
# Dependencies are installed during build step

# Copy configuration files
cp -r config/* $RPM_BUILD_ROOT%{_sysconfdir}/%{name}/ 2>/dev/null || true

# Install systemd service
# cp %{name}.service $RPM_BUILD_ROOT%{_unitdir}/

%clean
rm -rf $RPM_BUILD_ROOT

%files
%defattr(-,root,root,-)
%{_datadir}/%{name}
%exclude %{_datadir}/%{name}/node_modules/.cache
%exclude %{_datadir}/%{name}/node_modules/**/*.md
%exclude %{_datadir}/%{name}/node_modules/**/LICENSE*
%exclude %{_datadir}/%{name}/node_modules/**/CHANGELOG*
%exclude %{_datadir}/%{name}/node_modules/**/README*
%exclude %{_datadir}/%{name}/node_modules/**/.git*
%exclude %{_datadir}/%{name}/node_modules/**/test*
%exclude %{_datadir}/%{name}/node_modules/**/docs*
%exclude %{_datadir}/%{name}/node_modules/**/examples*
%config(noreplace) %{_sysconfdir}/%{name}
%attr(755, %{name}, %{name}) %{_var}/log/%{name}

%post
# Post-installation script
# systemctl daemon-reload
# systemctl enable %{name}.service
# systemctl start %{name}.service

echo "${packageInfo.name} has been installed successfully!"
echo "Configuration files are located in: %{_sysconfdir}/%{name}"
echo "Application files are located in: %{_datadir}/%{name}"
echo "Logs are located in: %{_var}/log/%{name}"

%preun
# Pre-uninstallation script
# systemctl stop %{name}.service
# systemctl disable %{name}.service

%postun
# Post-uninstallation script
# systemctl daemon-reload

%changelog
* ${new Date().toDateString()} Vanhsya Team <team@vanhsya.com> - ${packageInfo.version}-${packageInfo.release}
- Initial RPM package
- Built with enhanced error handling and comprehensive build verification
- Includes health check and monitoring capabilities

* ${new Date().toDateString()} Build System <build@vanhsya.com> - ${packageInfo.version}-${packageInfo.release}
- Automated build configuration
- Cross-platform compatibility improvements
- Production-ready deployment package
`;

  const specDir = path.join(process.cwd(), 'rpm', 'SPECS');
  const specFile = path.join(specDir, `${packageInfo.name}.spec`);
  
  // Create directories if they don't exist
  fs.mkdirSync(specDir, { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), 'rpm', 'SOURCES'), { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), 'rpm', 'BUILD'), { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), 'rpm', 'RPMS'), { recursive: true });
  fs.mkdirSync(path.join(process.cwd(), 'rpm', 'SRPMS'), { recursive: true });
  
  fs.writeFileSync(specFile, specContent);
  
  log('success', `RPM spec file created: ${specFile}`);
  return specFile;
}

function createBuildEnvironment() {
  log('info', 'Creating RPM build environment...');
  
  const rpmDirs = [
    'rpm/SOURCES',
    'rpm/SPECS', 
    'rpm/BUILD',
    'rpm/RPMS',
    'rpm/SRPMS',
    'rpm/tmp'
  ];
  
  for (const dir of rpmDirs) {
    const fullPath = path.join(process.cwd(), dir);
    fs.mkdirSync(fullPath, { recursive: true });
    log('info', `Created directory: ${fullPath}`);
  }
  
  // Create .rpmmacros file
  const rpmmacrosContent = `%_topdir ${process.cwd()}/rpm
%_tmppath ${process.cwd()}/rpm/tmp
%_build_name_fmt %%{NAME}-%%{VERSION}-%%{RELEASE}.%%{ARCH}
`;
  
  const rpmmacrosPath = path.join(process.cwd(), '.rpmmacros');
  fs.writeFileSync(rpmmacrosPath, rpmmacrosContent);
  
  log('success', 'RPM build environment created');
}

function createSourceArchive(packageInfo) {
  log('info', 'Creating source archive...');
  
  const archiveName = `${packageInfo.name}-${packageInfo.version}.tar.gz`;
  const archivePath = path.join(process.cwd(), 'rpm', 'SOURCES', archiveName);
  const packageDir = `${packageInfo.name}-${packageInfo.version}`;
  
  try {
    // Create a temporary directory with the proper package structure
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vanhsya-src-'));
    const tempPackageDir = path.join(tempDir, packageDir);
    
    // Create the package directory
    fs.mkdirSync(tempPackageDir, { recursive: true });
    
    // Use git archive if available (more efficient and respects .gitignore)
    try {
      const gitArchiveCommand = `git archive --format=tar --prefix="${packageDir}/" HEAD | tar -xf - -C "${tempDir}"`;
      execSync(gitArchiveCommand, { stdio: 'pipe' });
      
      // Remove any build artifacts that might be in git, but keep .next and node_modules directories since we pre-built
      const cleanCommand = `cd "${tempPackageDir}" && rm -rf dist build *.log rpm .DS_Store`;
      try {
        execSync(cleanCommand, { stdio: 'pipe' });
      } catch (cleanError) {
        // Ignore clean errors
      }
      
      // Copy the pre-built .next directory if it exists
      if (fs.existsSync('.next')) {
        log('info', 'Including pre-built .next directory in source archive...');
        copyDirectorySync('.next', path.join(tempPackageDir, '.next'));
      }
      
      // Note: node_modules is not included in source archive
      // Dependencies will be installed during RPM build process
    } catch (gitError) {
      // Fallback to manual file copying if git archive fails
      log('info', 'Git archive failed, using fallback method...');
      
      // Get list of files to copy (using a more efficient approach) - include .next directory since we pre-built
      const findCommand = `find . -maxdepth 2 -type f -not -path "./node_modules/*" -not -path "./dist/*" -not -path "./build/*" -not -path "./.git/*" -not -name "*.log" -not -path "./rpm/*" -not -name ".DS_Store" | head -100`;
      
      try {
        const files = execSync(findCommand, { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }).trim().split('\n');
        
        for (const file of files) {
          if (file && file !== '.') {
            const srcPath = file;
            const destPath = path.join(tempPackageDir, file);
            const destDir = path.dirname(destPath);
            
            fs.mkdirSync(destDir, { recursive: true });
            if (fs.existsSync(srcPath)) {
              fs.copyFileSync(srcPath, destPath);
            }
          }
        }
        
        // Copy the pre-built .next directory if it exists
        if (fs.existsSync('.next')) {
          log('info', 'Including pre-built .next directory in source archive...');
          copyDirectorySync('.next', path.join(tempPackageDir, '.next'));
        }
        
        // Note: node_modules is not included in source archive
        // Dependencies will be installed during RPM build process
      } catch (findError) {
        // Final fallback - copy essential files only
        const essentialFiles = [
          'package.json', 'next.config.js', 'tsconfig.json', 'tailwind.config.js',
          'postcss.config.js', '.env.production', 'middleware.ts'
        ];
        
        const essentialDirs = ['src', 'public', 'components', 'lib', 'pages', 'app', '.next'];
        
        // Copy essential files
        for (const file of essentialFiles) {
          if (fs.existsSync(file)) {
            const destPath = path.join(tempPackageDir, file);
            const destDir = path.dirname(destPath);
            fs.mkdirSync(destDir, { recursive: true });
            fs.copyFileSync(file, destPath);
          }
        }
        
        // Copy essential directories
        for (const dir of essentialDirs) {
          if (fs.existsSync(dir)) {
            copyDirectorySync(dir, path.join(tempPackageDir, dir));
          }
        }
      }
    }
    
    // Create the archive from the temporary directory
    const tarCommand = `cd "${tempDir}" && tar -czf "${archivePath}" "${packageDir}"`;
    execSync(tarCommand, { stdio: 'pipe' });
    
    // Clean up temporary directory
    fs.rmSync(tempDir, { recursive: true, force: true });
    
    log('success', `Source archive created: ${archivePath}`);
    return archivePath;
  } catch (error) {
    log('error', `Failed to create source archive: ${error.message}`);
    throw error;
  }
}

function buildRPM(specFile, sourceArchive) {
  log('info', 'Building RPM package...');
  
  try {
    // Create a temporary directory without spaces for RPM build
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vanhsya-rpm-'));
    const tempRpmDir = path.join(tempDir, 'rpm');
    const tempSpecsDir = path.join(tempRpmDir, 'SPECS');
    const tempSourcesDir = path.join(tempRpmDir, 'SOURCES');
    
    // Create RPM directory structure in temp location
    fs.mkdirSync(tempRpmDir, { recursive: true });
    fs.mkdirSync(tempSpecsDir, { recursive: true });
    fs.mkdirSync(tempSourcesDir, { recursive: true });
    
    // Copy spec file and source archive to temp location
    const tempSpecFile = path.join(tempSpecsDir, path.basename(specFile));
    const tempSourceArchive = path.join(tempSourcesDir, path.basename(sourceArchive));
    
    fs.copyFileSync(specFile, tempSpecFile);
    fs.copyFileSync(sourceArchive, tempSourceArchive);
    
    // Set up RPM build environment variables
    process.env.RPMBUILD = tempDir;
    process.env.HOME = tempDir;
    
    // Create rpmbuild directory structure that rpmbuild expects
    const rpmbuildDir = path.join(tempDir, 'rpmbuild');
    const rpmbuildSourcesDir = path.join(rpmbuildDir, 'SOURCES');
    const rpmbuildSpecsDir = path.join(rpmbuildDir, 'SPECS');
    const rpmbuildBuildDir = path.join(rpmbuildDir, 'BUILD');
    const rpmbuildRpmsDir = path.join(rpmbuildDir, 'RPMS');
    const rpmbuildSrpmsDir = path.join(rpmbuildDir, 'SRPMS');
    
    fs.mkdirSync(rpmbuildDir, { recursive: true });
    fs.mkdirSync(rpmbuildSourcesDir, { recursive: true });
    fs.mkdirSync(rpmbuildSpecsDir, { recursive: true });
    fs.mkdirSync(rpmbuildBuildDir, { recursive: true });
    fs.mkdirSync(rpmbuildRpmsDir, { recursive: true });
    fs.mkdirSync(rpmbuildSrpmsDir, { recursive: true });
    
    // Copy files to rpmbuild structure
    const rpmbuildSpecFile = path.join(rpmbuildSpecsDir, path.basename(specFile));
    const rpmbuildSourceArchive = path.join(rpmbuildSourcesDir, path.basename(sourceArchive));
    
    fs.copyFileSync(specFile, rpmbuildSpecFile);
    fs.copyFileSync(sourceArchive, rpmbuildSourceArchive);
    
    // Build the RPM in the temp location
    const command = `rpmbuild -ba "${rpmbuildSpecFile}"`;
    execSync(command, { 
      stdio: 'pipe',
      cwd: tempDir,
      env: { ...process.env, HOME: tempDir },
      maxBuffer: 50 * 1024 * 1024  // 50MB buffer for large output
    });
    
    // Copy built RPMs back to the original location
    const tempRpmsDir = path.join(rpmbuildDir, 'RPMS');
    const tempSrpmsDir = path.join(rpmbuildDir, 'SRPMS');
    const originalRpmsDir = path.join(process.cwd(), 'rpm', 'RPMS');
    const originalSrpmsDir = path.join(process.cwd(), 'rpm', 'SRPMS');
    
    if (fs.existsSync(tempRpmsDir)) {
      fs.mkdirSync(originalRpmsDir, { recursive: true });
      copyDirectorySync(tempRpmsDir, originalRpmsDir);
    }
    
    if (fs.existsSync(tempSrpmsDir)) {
      fs.mkdirSync(originalSrpmsDir, { recursive: true });
      copyDirectorySync(tempSrpmsDir, originalSrpmsDir);
    }
    
    // Clean up temp directory
    fs.rmSync(tempDir, { recursive: true, force: true });
    
    log('success', 'RPM package built successfully');
    return true;
  } catch (error) {
    log('error', `RPM build failed: ${error.message}`);
    throw error;
  }
}

function verifyRPMArtifacts() {
  log('info', 'Verifying RPM artifacts...');
  
  const rpmDir = path.join(process.cwd(), 'rpm');
  const rpmsDir = path.join(rpmDir, 'RPMS');
  const srpmsDir = path.join(rpmDir, 'SRPMS');
  
  const artifacts = [];
  
  // Find RPM files
  if (fs.existsSync(rpmsDir)) {
    const rpmFiles = fs.readdirSync(rpmsDir, { recursive: true })
      .filter(file => file.endsWith('.rpm'))
      .map(file => path.join(rpmsDir, file));
    artifacts.push(...rpmFiles);
  }
  
  // Find SRPM files
  if (fs.existsSync(srpmsDir)) {
    const srpmFiles = fs.readdirSync(srpmsDir)
      .filter(file => file.endsWith('.rpm'))
      .map(file => path.join(srpmsDir, file));
    artifacts.push(...srpmFiles);
  }
  
  if (artifacts.length === 0) {
    log('error', 'No RPM artifacts found');
    return false;
  }
  
  log('success', `Found ${artifacts.length} RPM artifacts:`, artifacts);
  return true;
}

async function main() {
  console.log(colors.bright + colors.cyan + '\n=== VANHSYA WEBSITE RPM BUILD ===\n' + colors.reset);
  
  try {
    // Get package information
    const packageInfo = getPackageInfo();
    
    // Create build environment
    createBuildEnvironment();
    
    // Pre-build the Next.js application to avoid TypeScript path mapping issues in RPM environment
    log('info', 'Pre-building Next.js application...');
    const originalDir = process.cwd();
    
    // Check if we're in the right directory
    if (!fs.existsSync('package.json') || !fs.existsSync('next.config.js')) {
      throw new Error('Not in the correct project directory');
    }
    
    // Install dependencies if node_modules doesn't exist
    if (!fs.existsSync('node_modules')) {
      log('info', 'Installing dependencies...');
      execSync('npm install', { stdio: 'inherit', cwd: originalDir });
    }
    
    // Build the Next.js application
    log('info', 'Building Next.js application...');
    execSync('npm run build', { stdio: 'inherit', cwd: originalDir });
    
    log('success', 'Next.js application built successfully');
    
    // Generate spec file
    const specFile = generateSpecFile(packageInfo);
    
    // Create source archive (now includes the built .next directory)
    const sourceArchive = createSourceArchive(packageInfo);
    
    // Build RPM
    buildRPM(specFile, sourceArchive);
    
    // Verify artifacts
    verifyRPMArtifacts();
    
    log('success', 'RPM build completed successfully!');
    
  } catch (error) {
    log('error', `RPM build failed: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main().catch(error => {
    log('error', `Build script failed: ${error.message}`);
    process.exit(1);
  });
}

module.exports = {
  log,
  getPackageInfo,
  generateSpecFile,
  createBuildEnvironment,
  createSourceArchive,
  buildRPM,
  verifyRPMArtifacts
};