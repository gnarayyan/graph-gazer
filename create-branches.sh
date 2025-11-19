#!/bin/bash

# Graph Gazer - Phase-wise Feature Branch Creator
# This script creates branches for each implementation phase

echo "🌳 Creating feature branches for Graph Gazer..."
echo ""

# Ensure we're on main branch
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo "⚠️  Switching to main branch..."
    git checkout main 2>/dev/null || git checkout -b main
fi

echo "📍 Current branch: $(git branch --show-current)"
echo ""

# Phase 1: Core Expansion
echo "🎯 Phase 1: Creating feature/core-expansion branch..."
git branch feature/core-expansion 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Created: feature/core-expansion"
    echo "   - REST API support"
    echo "   - Dark mode"
    echo "   - Request history"
    echo "   - Export functionality"
    echo "   - Search/filter"
else
    echo "⚠️  Branch already exists: feature/core-expansion"
fi
echo ""

# Phase 2: UX Polish
echo "🎨 Phase 2: Creating feature/ux-polish branch..."
git branch feature/ux-polish 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Created: feature/ux-polish"
    echo "   - Request/response viewer"
    echo "   - Keyboard shortcuts"
    echo "   - Better error handling"
    echo "   - Performance optimizations"
else
    echo "⚠️  Branch already exists: feature/ux-polish"
fi
echo ""

# Phase 3: Advanced Features
echo "🚀 Phase 3: Creating feature/advanced-features branch..."
git branch feature/advanced-features 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Created: feature/advanced-features"
    echo "   - WebSocket monitoring"
    echo "   - Header templates"
    echo "   - Request replay"
    echo "   - Performance metrics"
else
    echo "⚠️  Branch already exists: feature/advanced-features"
fi
echo ""

# Phase 4: Growth & Distribution
echo "📈 Phase 4: Creating feature/growth-distribution branch..."
git branch feature/growth-distribution 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Created: feature/growth-distribution"
    echo "   - Firefox extension"
    echo "   - Marketing materials"
    echo "   - Documentation improvements"
    echo "   - Tutorial videos planning"
else
    echo "⚠️  Branch already exists: feature/growth-distribution"
fi
echo ""

# Hotfix branch
echo "🔧 Creating hotfix branch..."
git branch hotfix 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Created: hotfix (for urgent bug fixes)"
else
    echo "⚠️  Branch already exists: hotfix"
fi
echo ""

# Development branch
echo "🔬 Creating develop branch..."
git branch develop 2>/dev/null
if [ $? -eq 0 ]; then
    echo "✅ Created: develop (integration branch)"
else
    echo "⚠️  Branch already exists: develop"
fi
echo ""

echo "📋 Branch Summary:"
echo "════════════════════════════════════════════════════════════"
git branch -a
echo "════════════════════════════════════════════════════════════"
echo ""

echo "🎯 Next Steps:"
echo "1. Start with Phase 1: git checkout feature/core-expansion"
echo "2. Implement features listed in FEATURE-ROADMAP.md"
echo "3. Test thoroughly before merging to develop"
echo "4. Merge develop to main for releases"
echo ""

echo "💡 Branch Strategy:"
echo "   main          → Production-ready code"
echo "   develop       → Integration of completed features"
echo "   feature/*     → Individual feature development"
echo "   hotfix        → Critical bug fixes"
echo ""

echo "✨ All branches created successfully!"
