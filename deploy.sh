#!/bin/bash

# VANHSYA Website Deployment Script
# This script prepares the project for Netlify deployment

echo "🚀 VANHSYA Website Deployment Preparation"
echo "========================================"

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

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Build the project
echo "🔨 Building the project..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build completed successfully"

# Check if .next directory exists
if [ ! -d ".next" ]; then
    echo "❌ Build output directory (.next) not found"
    exit 1
fi

echo "✅ Build output directory (.next) created"

# Create deployment package info
echo "📋 Deployment Information:"
echo "   - Build output: .next/ directory"
echo "   - Static files: public/ directory"
echo "   - Configuration: netlify.toml"
echo "   - Redirects: _redirects"

echo ""
echo "🎯 Next Steps:"
echo "1. Go to https://app.netlify.com/"
echo "2. Click 'Add new site' → 'Deploy manually'"
echo "3. Drag and drop the .next folder"
echo "4. Your site will be live in seconds!"
echo ""
echo "Alternative: Use Git integration"
echo "1. Push this repository to GitHub"
echo "2. Connect to Netlify via Git"
echo "3. Use build command: npm run build"
echo "4. Use publish directory: .next"
echo ""
echo "🚀 Ready for deployment!"

# Optional: Open Netlify in browser (macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    read -p "Open Netlify in browser? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        open "https://app.netlify.com/"
    fi
fi