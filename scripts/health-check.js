#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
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

function checkNodeVersion() {
  log('info', 'Checking Node.js version...');
  const nodeVersion = process.version;
  const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
  
  if (majorVersion < 18) {
    log('error', `Node.js version ${nodeVersion} is too old. Required: >=18.0.0`);
    return false;
  }
  
  log('success', `Node.js version ${nodeVersion} is compatible`);
  return true;
}

function checkPackageJson() {
  log('info', 'Checking package.json...');
  const packagePath = path.join(process.cwd(), 'package.json');
  
  if (!fs.existsSync(packagePath)) {
    log('error', 'package.json not found');
    return false;
  }
  
  try {
    const packageData = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    
    if (!packageData.scripts || !packageData.scripts.build) {
      log('error', 'Build script not found in package.json');
      return false;
    }
    
    if (!packageData.engines || !packageData.engines.node) {
      log('warning', 'Node.js engine requirement not specified in package.json');
    }
    
    log('success', 'package.json is valid and contains required scripts');
    return true;
  } catch (error) {
    log('error', `Failed to parse package.json: ${error.message}`);
    return false;
  }
}

function checkDependencies() {
  log('info', 'Checking dependencies...');
  const nodeModulesPath = path.join(process.cwd(), 'node_modules');
  
  if (!fs.existsSync(nodeModulesPath)) {
    log('warning', 'node_modules directory not found. Run npm install first.');
    return false;
  }
  
  try {
    const packageData = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    const dependencies = { ...packageData.dependencies, ...packageData.devDependencies };
    const missingDeps = [];
    
    for (const dep of Object.keys(dependencies)) {
      const depPath = path.join(nodeModulesPath, dep);
      if (!fs.existsSync(depPath)) {
        missingDeps.push(dep);
      }
    }
    
    if (missingDeps.length > 0) {
      log('error', `Missing dependencies: ${missingDeps.join(', ')}`);
      return false;
    }
    
    log('success', 'All dependencies are installed');
    return true;
  } catch (error) {
    log('error', `Failed to check dependencies: ${error.message}`);
    return false;
  }
}

function checkBuildFiles() {
  log('info', 'Checking build files...');
  const requiredFiles = [
    'next.config.js',
    ['tailwind.config.js', 'tailwind.config.ts'],
    'tsconfig.json'
  ];
  
  const missingFiles = [];
  
  for (const file of requiredFiles) {
    const fileOptions = Array.isArray(file) ? file : [file];
    let found = false;
    
    for (const fileOption of fileOptions) {
      const filePath = path.join(process.cwd(), fileOption);
      if (fs.existsSync(filePath)) {
        found = true;
        break;
      }
    }
    
    if (!found) {
      missingFiles.push(fileOptions.join(' or '));
    }
  }
  
  if (missingFiles.length > 0) {
    log('warning', `Missing build configuration files: ${missingFiles.join(', ')}`);
    return false;
  }
  
  log('success', 'All required build files are present');
  return true;
}

function checkEnvironment() {
  log('info', 'Checking environment variables...');
  const requiredEnvVars = [
    'NODE_ENV'
  ];
  
  const missingVars = [];
  
  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      missingVars.push(envVar);
    }
  }
  
  if (missingVars.length > 0) {
    log('warning', `Missing environment variables: ${missingVars.join(', ')}`);
  }
  
  log('info', `NODE_ENV is set to: ${process.env.NODE_ENV || 'development'}`);
  return true;
}

function runBuildTest() {
  log('info', 'Running build test...');
  
  try {
    execSync('npm run type-check', { stdio: 'pipe' });
    log('success', 'TypeScript type checking passed');
  } catch (error) {
    log('error', 'TypeScript type checking failed');
    return false;
  }
  
  try {
    execSync('npm run lint', { stdio: 'pipe' });
    log('success', 'Linting passed');
  } catch (error) {
    log('warning', 'Linting failed (non-critical)');
  }
  
  return true;
}

function generateReport(results) {
  log('info', 'Health Check Report', results);
  
  const total = Object.keys(results).length;
  const passed = Object.values(results).filter(Boolean).length;
  const failed = total - passed;
  
  console.log('\n' + colors.bright + '=== HEALTH CHECK SUMMARY ===' + colors.reset);
  console.log(`${colors.green}Passed: ${passed}${colors.reset}`);
  console.log(`${colors.red}Failed: ${failed}${colors.reset}`);
  console.log(`${colors.blue}Total: ${total}${colors.reset}`);
  
  if (failed === 0) {
    log('success', 'All health checks passed! System is ready for build.');
    process.exit(0);
  } else {
    log('error', `${failed} health checks failed. Please address the issues above.`);
    process.exit(1);
  }
}

async function main() {
  console.log(colors.bright + colors.cyan + '\n=== VANHSYA WEBSITE HEALTH CHECK ===\n' + colors.reset);
  
  const results = {
    nodeVersion: checkNodeVersion(),
    packageJson: checkPackageJson(),
    dependencies: checkDependencies(),
    buildFiles: checkBuildFiles(),
    environment: checkEnvironment(),
    buildTest: runBuildTest()
  };
  
  generateReport(results);
}

if (require.main === module) {
  main().catch(error => {
    log('error', `Health check failed: ${error.message}`);
    process.exit(1);
  });
}

module.exports = {
  log,
  checkNodeVersion,
  checkPackageJson,
  checkDependencies,
  checkBuildFiles,
  checkEnvironment,
  runBuildTest
};