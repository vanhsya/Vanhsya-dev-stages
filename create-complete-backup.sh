#!/bin/bash

# 🚀 VANHSYA Complete Backup Script
# This script creates a comprehensive backup of the entire project

echo "🚀 Starting VANHSYA Complete Project Backup..."
echo "📅 Backup Date: $(date)"
echo "==============================================="

# Set variables
PROJECT_DIR="$(pwd)"
BACKUP_DATE=$(date +%Y%m%d-%H%M%S)
BACKUP_NAME="VANHSYA-COMPLETE-BACKUP-${BACKUP_DATE}"
DESKTOP_PATH="/Users/private/Desktop"

# Create backup directory
echo "📁 Creating backup directory..."
mkdir -p "${DESKTOP_PATH}/${BACKUP_NAME}"
cd "${DESKTOP_PATH}/${BACKUP_NAME}"

# Create folder structure
echo "📂 Creating folder structure..."
mkdir -p "01-SOURCE-CODE"
mkdir -p "02-ENVIRONMENT-FILES"
mkdir -p "03-DEPLOYMENT"
mkdir -p "04-DOCUMENTATION"
mkdir -p "05-ASSETS"
mkdir -p "06-DATABASE-BACKUP"
mkdir -p "07-RECOVERY-INSTRUCTIONS"

echo "💾 Step 1: Backing up source code..."
# Copy entire project (excluding node_modules and .next)
rsync -av \
  --exclude='node_modules' \
  --exclude='.next' \
  --exclude='*.log' \
  --exclude='.DS_Store' \
  "${PROJECT_DIR}/" "01-SOURCE-CODE/vanhsya-website/"

echo "🔐 Step 2: Backing up environment files..."
# Copy environment files safely
if [ -f "${PROJECT_DIR}/.env.local" ]; then
    cp "${PROJECT_DIR}/.env.local" "02-ENVIRONMENT-FILES/"
fi
if [ -f "${PROJECT_DIR}/.env.production" ]; then
    cp "${PROJECT_DIR}/.env.production" "02-ENVIRONMENT-FILES/"
fi
if [ -f "${PROJECT_DIR}/.env.example" ]; then
    cp "${PROJECT_DIR}/.env.example" "02-ENVIRONMENT-FILES/"
fi

echo "🌐 Step 3: Backing up deployment configurations..."
# Copy deployment related files
if [ -f "${PROJECT_DIR}/vercel.json" ]; then
    cp "${PROJECT_DIR}/vercel.json" "03-DEPLOYMENT/"
fi
if [ -f "${PROJECT_DIR}/next.config.js" ]; then
    cp "${PROJECT_DIR}/next.config.js" "03-DEPLOYMENT/"
fi
if [ -f "${PROJECT_DIR}/next.config.ts" ]; then
    cp "${PROJECT_DIR}/next.config.ts" "03-DEPLOYMENT/"
fi

echo "📄 Step 4: Backing up documentation..."
# Copy all markdown documentation files
cp "${PROJECT_DIR}"/*.md "04-DOCUMENTATION/" 2>/dev/null || echo "No markdown files found"

echo "🖼️ Step 5: Backing up assets..."
# Copy public directory with all assets
if [ -d "${PROJECT_DIR}/public" ]; then
    cp -R "${PROJECT_DIR}/public/" "05-ASSETS/"
fi

echo "📊 Step 6: Creating project structure documentation..."
# Create project structure file
tree "${PROJECT_DIR}" -I 'node_modules|.next|*.log' > "01-SOURCE-CODE/project-structure.txt" 2>/dev/null || \
find "${PROJECT_DIR}" -type f -name "*.tsx" -o -name "*.ts" -o -name "*.js" -o -name "*.json" | grep -v node_modules | grep -v .next > "01-SOURCE-CODE/project-structure.txt"

echo "📝 Step 7: Creating package information..."
# Copy package files
cp "${PROJECT_DIR}/package.json" "01-SOURCE-CODE/"
cp "${PROJECT_DIR}/package-lock.json" "01-SOURCE-CODE/" 2>/dev/null || echo "No package-lock.json found"

echo "🔄 Step 8: Git repository backup..."
# Copy git repository if exists
if [ -d "${PROJECT_DIR}/.git" ]; then
    cp -R "${PROJECT_DIR}/.git" "01-SOURCE-CODE/vanhsya-website/"
    echo "✅ Git repository backed up"
else
    echo "⚠️ No Git repository found"
fi

echo "📋 Step 9: Creating environment setup guide..."
cat > "02-ENVIRONMENT-FILES/environment-setup.md" << 'EOF'
# Environment Setup Guide

## Required Environment Variables

### Development (.env.local)
```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api
# Add other development variables here
```

### Production (.env.production)
```bash
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_API_URL=https://your-domain.com/api
# Add other production variables here
```

## Setup Instructions
1. Copy the appropriate .env file to your project root
2. Rename it to .env.local for development
3. Update the values according to your environment
4. Never commit .env files to version control
EOF

echo "🚀 Step 10: Creating quick recovery script..."
cat > "07-RECOVERY-INSTRUCTIONS/quick-setup.sh" << 'EOF'
#!/bin/bash

echo "🚀 VANHSYA Quick Recovery Script"
echo "================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "📁 Copying project files..."
cp -R ../01-SOURCE-CODE/vanhsya-website/ ./vanhsya-website-recovered/
cd vanhsya-website-recovered

echo "📦 Installing dependencies..."
npm install

echo "🔐 Setting up environment..."
cp ../02-ENVIRONMENT-FILES/.env.example ./.env.local
echo "⚠️ Please edit .env.local with your actual values"

echo "✅ Recovery complete! Run 'npm run dev' to start the development server"
EOF

chmod +x "07-RECOVERY-INSTRUCTIONS/quick-setup.sh"

echo "📊 Step 11: Creating backup summary..."
cat > "BACKUP_SUMMARY.md" << EOF
# 🚀 VANHSYA Complete Backup Summary

## Backup Information
- **Date**: $(date)
- **Backup Name**: ${BACKUP_NAME}
- **Project Version**: Production Ready
- **Total Pages**: 102

## What's Included
✅ Complete source code (all components)
✅ All 102 page navigation system
✅ Dark premium theme implementation
✅ Environment configurations
✅ Deployment settings
✅ All assets (images, videos, icons)
✅ Complete documentation
✅ Git repository (if available)
✅ Recovery instructions

## Backup Structure
$(ls -la)

## Next Steps
1. Copy this entire folder to your pen drive
2. Test recovery using quick-setup.sh
3. Keep this backup in a safe location
4. Update regularly with new changes

## Recovery Time
- Quick Setup: 15-30 minutes
- Complete Restoration: 1-2 hours

## Support
Refer to COMPLETE_PROJECT_BACKUP_GUIDE.md for detailed instructions
EOF

echo "📊 Step 12: Creating backup statistics..."
echo "Calculating backup size..."
BACKUP_SIZE=$(du -sh . | cut -f1)
FILE_COUNT=$(find . -type f | wc -l)

echo "✅ BACKUP COMPLETED SUCCESSFULLY!"
echo "=================================="
echo "📁 Backup Location: ${DESKTOP_PATH}/${BACKUP_NAME}"
echo "📊 Backup Size: ${BACKUP_SIZE}"
echo "📄 Total Files: ${FILE_COUNT}"
echo "⏰ Backup Duration: $(date)"
echo ""
echo "🎯 Ready for Pen Drive Transfer!"
echo "Simply copy the entire '${BACKUP_NAME}' folder to your pen drive"
echo ""
echo "🚀 To test recovery, run:"
echo "cd '${BACKUP_NAME}/07-RECOVERY-INSTRUCTIONS' && ./quick-setup.sh"

# Create compressed archive for easy transfer
echo "📦 Creating compressed archive..."
cd "${DESKTOP_PATH}"
tar -czf "${BACKUP_NAME}.tar.gz" "${BACKUP_NAME}/"
echo "✅ Compressed backup created: ${BACKUP_NAME}.tar.gz"

echo ""
echo "🎉 COMPLETE BACKUP PROCESS FINISHED!"
echo "You now have:"
echo "1. Full backup folder: ${BACKUP_NAME}/"
echo "2. Compressed archive: ${BACKUP_NAME}.tar.gz"
echo "3. Ready for pen drive transfer!"
