#!/bin/bash

# Graph Gazer - Commit Current State Script
# This script commits the current state in organized chunks

echo "🚀 Starting Git commits for Graph Gazer..."

# Check if we're in a git repository
if [ ! -d .git ]; then
    echo "❌ Not a git repository. Initializing..."
    git init
fi

# Add current branch name
CURRENT_BRANCH=$(git branch --show-current)
if [ -z "$CURRENT_BRANCH" ]; then
    echo "📝 Creating main branch..."
    git checkout -b main
fi

echo ""
echo "📦 Committing project structure and configuration..."

# Commit 1: Project setup and configuration
git add package.json tsconfig.json webpack.config.js
git commit -m "chore: add project configuration files

- Add package.json with dependencies and scripts
- Configure TypeScript with tsconfig.json
- Setup Webpack for extension bundling
- Include build and development scripts" 2>/dev/null

echo "✅ Committed project configuration"
echo ""

# Commit 2: Extension manifest
git add public/manifest.json
git commit -m "feat: add Chrome extension manifest

- Configure manifest v3
- Define permissions for webRequest and storage
- Setup service worker and popup action
- Add icon references" 2>/dev/null

echo "✅ Committed extension manifest"
echo ""

# Commit 3: Background service worker
git add src/background.ts
git commit -m "feat: implement background service worker

- Add GraphQL request detection
- Implement header extraction logic
- Setup webRequest listener
- Add storage management for tracked headers
- Initialize default headers on install" 2>/dev/null

echo "✅ Committed background service worker"
echo ""

# Commit 4: Popup UI HTML
git add public/popup.html
git commit -m "feat: create popup UI structure

- Design popup HTML layout
- Add header list display
- Create modal for adding headers
- Include empty state UI
- Add copy bulk functionality" 2>/dev/null

echo "✅ Committed popup HTML"
echo ""

# Commit 5: Popup styles
git add public/popup.css
git commit -m "style: add popup CSS styling

- Implement modern gradient header
- Style header list items
- Add modal styling
- Create button and input components
- Add hover effects and transitions
- Include scrollbar customization" 2>/dev/null

echo "✅ Committed popup styles"
echo ""

# Commit 6: Popup functionality
if [ -f src/popup.ts ]; then
    git add src/popup.ts
    git commit -m "feat: implement popup functionality

- Add header tracking management
- Implement copy to clipboard
- Create add/delete header functions
- Setup real-time storage updates
- Add bulk copy functionality
- Include XSS protection" 2>/dev/null
    
    echo "✅ Committed popup functionality"
    echo ""
fi

# Commit 7: Documentation - README
git add README.md
git commit -m "docs: add comprehensive README

- Document all features
- Add installation instructions
- Include usage guide
- Provide publishing steps
- Add troubleshooting section
- Include development guidelines" 2>/dev/null

echo "✅ Committed README"
echo ""

# Commit 8: Documentation - Quick guides
git add QUICKSTART.md PUBLISHING.md START-HERE.txt COMPLETE-GUIDE.md 2>/dev/null
git commit -m "docs: add user guides and documentation

- Add QUICKSTART.md for quick setup
- Include PUBLISHING.md for Chrome Web Store
- Create START-HERE.txt for new users
- Add COMPLETE-GUIDE.md for detailed info" 2>/dev/null

echo "✅ Committed documentation guides"
echo ""

# Commit 9: Icon instructions and assets
git add public/ICON_INSTRUCTIONS.md public/*.png create-icons.bat 2>/dev/null
git commit -m "docs: add icon creation instructions and assets

- Include icon creation guidelines
- Add icon placeholder files
- Create batch script for icon generation" 2>/dev/null

echo "✅ Committed icon assets and instructions"
echo ""

# Commit 10: Feature roadmap
if [ -f FEATURE-ROADMAP.md ]; then
    git add FEATURE-ROADMAP.md
    git commit -m "docs: add feature roadmap for expansion

- Document planned features for broader reach
- Include REST API support plans
- Add dark mode implementation
- Plan request history logging
- Outline export functionality
- Include marketing strategies" 2>/dev/null
    
    echo "✅ Committed feature roadmap"
    echo ""
fi

# Add any remaining files
git add .
git commit -m "chore: add remaining project files" 2>/dev/null

echo ""
echo "✨ All commits completed!"
echo ""
echo "📊 Commit summary:"
git log --oneline | head -20
echo ""
echo "🎯 Current branch: $(git branch --show-current)"
echo ""
echo "✅ Ready for feature branch creation!"
