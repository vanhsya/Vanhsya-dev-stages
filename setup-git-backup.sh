#!/bin/bash

# 🔄 Git Repository Setup and Backup Script

echo "🚀 Setting up Git repository and creating backup..."
echo "================================================"

# Step 1: Commit all current changes
echo "📝 Step 1: Committing all current changes..."
git add .
git commit -m "✨ COMPLETE PRODUCTION BACKUP - Navigation Enhanced, 102 Pages System, Dark Premium Theme, All Components Optimized - $(date)"

# Step 2: Create backup tag
echo "🏷️ Step 2: Creating backup tag..."
git tag -a "v1.0.0-production-backup" -m "Complete production backup with all features - $(date)"

# Step 3: Create detailed commit log
echo "📄 Step 3: Creating commit history log..."
git log --oneline --graph --decorate --all > git-commit-history.txt

# Step 4: Create branch information
echo "🌿 Step 4: Documenting branch information..."
git branch -a > git-branches.txt
git status > git-status.txt

# Step 5: Create repository information
echo "📊 Step 5: Creating repository information..."
cat > git-repository-info.md << EOF
# Git Repository Information

## Repository Status
- **Last Commit**: $(git log -1 --format="%H - %s (%an, %ad)")
- **Total Commits**: $(git rev-list --count HEAD)
- **Current Branch**: $(git branch --show-current)
- **Repository Size**: $(du -sh .git | cut -f1)

## Branches
$(git branch -a)

## Tags
$(git tag -l)

## Remote Repositories
$(git remote -v)

## Recent Changes
$(git log --oneline -10)

## File Changes Summary
$(git diff --stat HEAD~5..HEAD)
EOF

echo "✅ Git repository backup preparation complete!"
echo ""
echo "🚀 Next steps:"
echo "1. Create GitHub repository (if needed)"
echo "2. Add remote origin: git remote add origin <your-repo-url>"
echo "3. Push to remote: git push -u origin main"
echo "4. Push tags: git push origin --tags"
