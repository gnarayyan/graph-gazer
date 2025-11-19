#!/bin/bash

# Graph Gazer - Complete Setup Script
# This script runs all setup steps in sequence

echo "╔════════════════════════════════════════════════════════════╗"
echo "║         Graph Gazer - Complete Git Setup                  ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Step 1: Commit current state
echo "📦 Step 1: Committing current state..."
echo "════════════════════════════════════════════════════════════"
bash commit-current-state.sh
echo ""

# Step 2: Create feature branches
echo "🌳 Step 2: Creating feature branches..."
echo "════════════════════════════════════════════════════════════"
bash create-branches.sh
echo ""

# Step 3: Show recommended workflow
echo "╔════════════════════════════════════════════════════════════╗"
echo "║                    🎉 Setup Complete!                      ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

echo "📚 Recommended Workflow:"
echo ""
echo "Phase 1 - Core Expansion (Priority: High):"
echo "  $ git checkout feature/core-expansion"
echo "  → Implement REST API support"
echo "  → Add dark mode"
echo "  → Create request history"
echo "  → Build export functionality"
echo "  → Add search/filter"
echo "  Estimated: 8-10 hours"
echo ""

echo "Phase 2 - UX Polish (Priority: Medium):"
echo "  $ git checkout feature/ux-polish"
echo "  → Add request/response viewer"
echo "  → Implement keyboard shortcuts"
echo "  → Improve error handling"
echo "  → Optimize performance"
echo "  Estimated: 6-8 hours"
echo ""

echo "Phase 3 - Advanced Features (Priority: Low):"
echo "  $ git checkout feature/advanced-features"
echo "  → WebSocket monitoring"
echo "  → Header templates"
echo "  → Request replay"
echo "  → Performance metrics"
echo "  Estimated: 10-12 hours"
echo ""

echo "Phase 4 - Growth (Priority: Medium):"
echo "  $ git checkout feature/growth-distribution"
echo "  → Firefox extension port"
echo "  → Marketing materials"
echo "  → Documentation"
echo "  → Video tutorials"
echo "  Estimated: 8-10 hours"
echo ""

echo "🔄 Git Workflow:"
echo "  1. Work on feature branch"
echo "  2. Commit regularly: git commit -am \"feat: description\""
echo "  3. Merge to develop: git checkout develop && git merge feature/branch-name"
echo "  4. Test on develop thoroughly"
echo "  5. Merge to main for release: git checkout main && git merge develop"
echo "  6. Tag releases: git tag -a v1.1.0 -m \"Release v1.1.0\""
echo ""

echo "📝 Commit Message Convention:"
echo "  feat:     New feature"
echo "  fix:      Bug fix"
echo "  docs:     Documentation changes"
echo "  style:    Code style changes (formatting)"
echo "  refactor: Code refactoring"
echo "  test:     Adding tests"
echo "  chore:    Maintenance tasks"
echo ""

echo "🚀 Quick Commands:"
echo "  Status:       git status"
echo "  View log:     git log --oneline --graph --all"
echo "  Switch:       git checkout <branch-name>"
echo "  List:         git branch -a"
echo "  Build:        npm run build"
echo "  Dev mode:     npm run dev"
echo ""

echo "✨ Happy coding!"
