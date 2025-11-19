# Git Workflow Quick Reference

## Current Status
✅ All current code committed to `main` branch
✅ Feature branches created for phased development
✅ Ready to start implementing enhancements

## Branch Structure
```
main                              → Production code (v1.0.0 - GraphQL only)
├── develop                       → Integration branch
├── feature/core-expansion        → Phase 1: REST API, Dark mode, History, Export
├── feature/ux-polish             → Phase 2: Request viewer, Shortcuts, UX
├── feature/advanced-features     → Phase 3: WebSocket, Templates, Replay
└── feature/growth-distribution   → Phase 4: Firefox, Marketing, Docs
```

## Quick Start: Phase 1 Implementation

### 1. Switch to Feature Branch
```bash
git checkout feature/core-expansion
```

### 2. Implement Features (Already Prepared!)
The following files contain the new features:
- ✅ `src/background.ts` - REST API support, request history
- ✅ `public/popup.html` - Dark mode, tabs, history UI
- ✅ `public/popup.css` - Dark mode styling, new components
- 📝 `src/popup-new.ts` - Complete new functionality (needs to replace popup.ts)

### 3. Activate New Code
```bash
# Replace old popup.ts with new version
mv src/popup.ts src/popup-old-backup.ts
mv src/popup-new.ts src/popup.ts

# Test the build
npm run build

# If successful, commit
git add .
git commit -m "feat(core): implement REST API support and request history

- Add REST API request detection
- Implement request history logging
- Add monitor mode selector (All/GraphQL/REST)
- Store last 100 requests with metadata
- Add request type classification"

git commit -m "feat(ui): add dark mode and tab navigation

- Implement dark mode toggle with persistence
- Add CSS custom properties for theming
- Create tab system for Current/History views
- Add mode selector for API filtering
- Update all components for dark mode"

git commit -m "feat(history): add request history viewer

- Display captured requests with timestamps
- Show request type, method, and URL
- List all captured headers per request
- Add search/filter functionality
- Implement history clearing"

git commit -m "feat(export): add data export functionality

- Export to JSON format
- Export to CSV format
- Generate cURL commands
- Add export modal UI
- Support keyboard shortcut (Ctrl+E)"

git commit -m "feat(ux): add keyboard shortcuts

- Add Ctrl/Cmd+K for search
- Add Ctrl/Cmd+N for new header
- Add Ctrl/Cmd+Shift+C for bulk copy
- Add Ctrl/Cmd+D for dark mode
- Add Ctrl/Cmd+E for export
- Add Esc to close modals"
```

### 4. Test Thoroughly
```bash
# Build the extension
npm run build

# Load in Chrome
# 1. Go to chrome://extensions/
# 2. Enable Developer mode
# 3. Click "Load unpacked"
# 4. Select the `dist` folder

# Test checklist:
# ☐ Dark mode toggle works
# ☐ REST API requests are captured
# ☐ History tab shows requests
# ☐ Search filters work
# ☐ Export to JSON/CSV/cURL works
# ☐ Monitor mode filtering works
# ☐ Keyboard shortcuts work
# ☐ All existing features still work
```

### 5. Merge to Develop
```bash
# Switch to develop
git checkout develop

# Merge feature branch
git merge feature/core-expansion

# Test again on develop
npm run build

# If everything works, you're ready!
```

### 6. Deploy to Main (When Ready)
```bash
# Switch to main
git checkout main

# Merge develop
git merge develop

# Tag the release
git tag -a v1.1.0 -m "Release v1.1.0 - Core Expansion

Features:
- REST API support (10x user base expansion!)
- Dark mode
- Request history with 100 item log
- Export to JSON/CSV/cURL
- Search and filtering
- Keyboard shortcuts
- Monitor mode selector"

# Build for production
npm run build

# Create release package
# (On Windows)
powershell Compress-Archive -Path dist\* -DestinationPath graph-gazer-v1.1.0.zip -Force

# (On Linux/Mac)
cd dist && zip -r ../graph-gazer-v1.1.0.zip * && cd ..
```

## Commit Message Examples

### Good Commits
```bash
git commit -m "feat: add REST API detection"
git commit -m "fix: resolve dark mode toggle issue"
git commit -m "docs: update README with new features"
git commit -m "style: format CSS with consistent spacing"
git commit -m "refactor: extract export logic to separate functions"
```

### Commit After Testing
```bash
# After testing and fixes
git add .
git commit -m "test: verify all Phase 1 features

✅ REST API monitoring works
✅ Dark mode persists across sessions
✅ History logs 100+ requests
✅ Export formats generate correctly
✅ Search filters properly
✅ Keyboard shortcuts responsive
✅ Backward compatible with v1.0"
```

## Viewing Progress

### See All Branches
```bash
git branch -a
```

### View Commit History
```bash
# Simple list
git log --oneline

# With graph
git log --oneline --graph --all --decorate

# Last 10 commits
git log --oneline -n 10
```

### Check Status
```bash
git status
```

### Compare Branches
```bash
# See what's different between main and feature branch
git diff main..feature/core-expansion

# See commit differences
git log main..feature/core-expansion --oneline
```

## If Something Goes Wrong

### Undo Last Commit (Keep Changes)
```bash
git reset --soft HEAD~1
```

### Discard All Changes
```bash
git reset --hard HEAD
```

### Switch Branch (Stash Changes First)
```bash
git stash
git checkout other-branch
git stash pop  # To restore changes
```

## Phase 2, 3, 4 Later

After Phase 1 is complete and merged:

```bash
# Start Phase 2
git checkout feature/ux-polish
# ... implement features ...

# Start Phase 3
git checkout feature/advanced-features
# ... implement features ...

# Start Phase 4
git checkout feature/growth-distribution
# ... implement features ...
```

## Publishing Update to Chrome Web Store

1. Update version in `public/manifest.json`
2. Build: `npm run build`
3. Create ZIP: `powershell Compress-Archive -Path dist\* -DestinationPath graph-gazer-v1.1.0.zip -Force`
4. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
5. Upload new package
6. Update store listing with new features
7. Submit for review

---

## Summary

**You are here:** ✅ All code committed, branches created
**Next step:** `git checkout feature/core-expansion` and activate new code
**Goal:** Expand from GraphQL-only to All API monitoring (5-10x more users!)

🚀 Ready to implement Phase 1!
