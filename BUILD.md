# Vanhsya Website Build Environment Documentation

## Overview

This document provides comprehensive instructions for building and deploying the Vanhsya Immigration Services Website using both npm (Node Package Manager) and RPM (Red Hat Package Manager) build systems.

## Prerequisites

### System Requirements

- **Node.js**: >= 18.0.0
- **npm**: >= 9.0.0
- **Git**: Latest version
- **RPM Build Tools** (for RPM packaging):
  - `rpm-build`
  - `rpmdevtools`
  - `rpmlint`

### Installation Commands

```bash
# Node.js and npm (using Node Version Manager)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# RPM build tools (Red Hat/CentOS/Fedora)
sudo yum install rpm-build rpmdevtools rpmlint
# or
sudo dnf install rpm-build rpmdevtools rpmlint

# RPM build tools (SUSE/openSUSE)
sudo zypper install rpm-build rpmdevtools rpmlint
```

## npm Build System

### Quick Start

```bash
# Install dependencies
npm install

# Run health check
npm run health-check

# Build for production
npm run build:production

# Run tests
npm run test:coverage

# Full build verification
npm run build:verify
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run build:production` | Build with production environment |
| `npm run build:analyze` | Build with bundle analysis |
| `npm run build:verify` | Full build verification (lint, type-check, test, build) |
| `npm run start` | Start production server |
| `npm run start:production` | Start with production environment |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run test` | Run Jest tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:ci` | Run tests in CI mode |
| `npm run type-check` | Run TypeScript type checking |
| `npm run type-check:watch` | Type checking in watch mode |
| `npm run health-check` | Run comprehensive health check |
| `npm run clean` | Clean build artifacts |
| `npm run clean:all` | Clean everything including node_modules |
| `npm run install:clean` | Clean install |
| `npm run build:rpm` | Build RPM package |
| `npm run build:all` | Build everything (verify + RPM) |

### Build Configuration

The build system uses the following configuration files:

- `next.config.js` - Next.js configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `jest.config.ts` - Jest testing configuration
- `package.json` - npm package configuration with build scripts

### Environment Variables

Create a `.env.local` file for local development:

```bash
# Application
NODE_ENV=development
PORT=3000

# Database (if applicable)
DATABASE_URL=your_database_url

# External Services
GITHUB_TOKEN=your_github_token
SENDGRID_API_KEY=your_sendgrid_key
```

### Build Output

The build process generates the following output:

- `.next/` - Next.js build artifacts
- `coverage/` - Test coverage reports
- `rpm/` - RPM build files (when building RPM)

## RPM Build System

### Quick Start

```bash
# Build RPM package
npm run build:rpm

# Or run the script directly
node scripts/build-rpm.js
```

### RPM Build Process

1. **Package Information Extraction**: Reads configuration from `package.json`
2. **Build Environment Setup**: Creates RPM build directories
3. **Spec File Generation**: Creates RPM spec file from template
4. **Source Archive Creation**: Packages source code
5. **RPM Build**: Builds the actual RPM package
6. **Artifact Verification**: Validates build artifacts

### RPM Configuration

RPM configuration is defined in `package.json` under `config.rpm`:

```json
{
  "config": {
    "rpm": {
      "name": "vanhsya-website",
      "version": "0.1.0",
      "release": "1",
      "summary": "Vanhsya Immigration Services Website",
      "description": "A comprehensive web application for immigration services",
      "group": "Applications/Internet",
      "license": "MIT",
      "url": "https://vanhsya.com",
      "buildArch": "noarch"
    }
  }
}
```

### RPM File Structure

```
rpm/
├── BUILD/          # Build directory
├── BUILDROOT/      # Build root directory
├── RPMS/           # Binary RPM packages
│   └── noarch/     # Architecture-specific packages
├── SOURCES/        # Source archives
├── SPECS/          # RPM spec files
├── SRPMS/          # Source RPM packages
└── tmp/            # Temporary files
```

### RPM Installation

```bash
# Install RPM package
sudo rpm -ivh vanhsya-website-0.1.0-1.noarch.rpm

# Start service
sudo systemctl start vanhsya-website
sudo systemctl enable vanhsya-website

# Check status
sudo systemctl status vanhsya-website

# View logs
sudo journalctl -u vanhsya-website -f
```

### RPM Service Management

The RPM package includes a systemd service file with the following features:

- **Automatic startup**: Service starts on system boot
- **Process management**: Automatic restart on failure
- **Security**: Runs as dedicated user with restricted permissions
- **Logging**: Integrated with systemd journal
- **Health checks**: Pre-flight checks before starting

## Error Handling

### Common Issues and Solutions

#### Node.js Version Issues

**Problem**: Node.js version too old
**Solution**: 
```bash
nvm install 18
nvm use 18
```

#### Missing Dependencies

**Problem**: `node_modules` not found
**Solution**:
```bash
npm install
```

#### Build Failures

**Problem**: Build script fails
**Solution**:
```bash
# Check health first
npm run health-check

# Clean and reinstall
npm run install:clean

# Try build again
npm run build:verify
```

#### RPM Build Issues

**Problem**: RPM build tools not installed
**Solution**:
```bash
sudo yum install rpm-build rpmdevtools rpmlint
```

**Problem**: Missing source files
**Solution**:
```bash
# Ensure all source files are committed
git add .
git commit -m "Add missing files"

# Rebuild RPM
npm run build:rpm
```

### Health Check System

The health check system validates:

1. **Node.js version compatibility**
2. **package.json validity**
3. **Dependency installation status**
4. **Build configuration files**
5. **Environment variables**
6. **Build test execution**

Run health check:
```bash
npm run health-check
```

## Testing

### Test Structure

```
tests/
├── setup.ts                 # Jest setup and configuration
├── build-environment.test.ts # Build environment tests
└── rpm-build.test.ts       # RPM build system tests
```

### Running Tests

```bash
# All tests
npm test

# Tests in watch mode
npm run test:watch

# Tests with coverage
npm run test:coverage

# CI mode (for automated testing)
npm run test:ci
```

### Test Coverage

The test suite covers:

- **Build environment validation**
- **Package.json configuration**
- **Dependency management**
- **RPM build process**
- **Error handling scenarios**
- **Cross-platform compatibility**

## Deployment

### npm Deployment

```bash
# Build for production
npm run build:production

# Start production server
npm run start:production
```

### RPM Deployment

```bash
# Install RPM
sudo rpm -ivh vanhsya-website-0.1.0-1.noarch.rpm

# Configure environment
echo "NODE_ENV=production" | sudo tee /etc/vanhsya-website/environment
echo "PORT=3000" | sudo tee -a /etc/vanhsya-website/environment

# Start service
sudo systemctl start vanhsya-website
sudo systemctl enable vanhsya-website
```

### Monitoring

#### Health Monitoring

```bash
# Check application health
curl http://localhost:3000/api/health

# Check service status
sudo systemctl status vanhsya-website

# View logs
sudo journalctl -u vanhsya-website -f
```

#### Performance Monitoring

```bash
# Monitor resource usage
top -p $(pgrep -f vanhsya-website)

# Check memory usage
ps aux | grep vanhsya-website

# Monitor network connections
netstat -tulpn | grep :3000
```

## Security Considerations

### Build Security

- Dependencies are locked with `package-lock.json`
- Build process runs with minimal privileges
- Source code validation before building
- Integrity checks on build artifacts

### Runtime Security

- Application runs as dedicated user
- File permissions are restricted
- Network access is limited to required ports
- Systemd security features are enabled

### Update Security

- RPM packages are signed (when configured)
- Updates can be rolled back
- Configuration files are preserved during updates
- Service restart is handled gracefully

## Troubleshooting

### Debug Mode

Enable debug logging:
```bash
export DEBUG=vanhsya:*
npm run dev
```

### Verbose Output

For detailed build information:
```bash
npm run build -- --verbose
```

### Log Analysis

Application logs:
```bash
# npm deployment
npm run start 2>&1 | tee app.log

# RPM deployment
sudo journalctl -u vanhsya-website --since "1 hour ago"
```

## Support

For build system issues:

1. Check the health check output: `npm run health-check`
2. Review build logs in the console output
3. Check systemd logs for RPM deployments
4. Verify all prerequisites are installed
5. Ensure sufficient disk space and memory

For application-specific issues, refer to the main application documentation.