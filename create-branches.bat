@echo off
REM Graph Gazer - Phase-wise Feature Branch Creator (Windows)

echo Creating feature branches for Graph Gazer...
echo.

REM Ensure we're on main branch
git branch --show-current >nul 2>&1
git checkout main 2>nul
if errorlevel 1 git checkout -b main

echo Current branch:
git branch --show-current
echo.

REM Phase 1: Core Expansion
echo [Phase 1] Creating feature/core-expansion branch...
git branch feature/core-expansion 2>nul
if errorlevel 1 (
    echo Branch already exists: feature/core-expansion
) else (
    echo Created: feature/core-expansion
    echo   - REST API support
    echo   - Dark mode
    echo   - Request history
    echo   - Export functionality
    echo   - Search/filter
)
echo.

REM Phase 2: UX Polish
echo [Phase 2] Creating feature/ux-polish branch...
git branch feature/ux-polish 2>nul
if errorlevel 1 (
    echo Branch already exists: feature/ux-polish
) else (
    echo Created: feature/ux-polish
    echo   - Request/response viewer
    echo   - Keyboard shortcuts
    echo   - Better error handling
    echo   - Performance optimizations
)
echo.

REM Phase 3: Advanced Features
echo [Phase 3] Creating feature/advanced-features branch...
git branch feature/advanced-features 2>nul
if errorlevel 1 (
    echo Branch already exists: feature/advanced-features
) else (
    echo Created: feature/advanced-features
    echo   - WebSocket monitoring
    echo   - Header templates
    echo   - Request replay
    echo   - Performance metrics
)
echo.

REM Phase 4: Growth
echo [Phase 4] Creating feature/growth-distribution branch...
git branch feature/growth-distribution 2>nul
if errorlevel 1 (
    echo Branch already exists: feature/growth-distribution
) else (
    echo Created: feature/growth-distribution
    echo   - Firefox extension
    echo   - Marketing materials
    echo   - Documentation improvements
    echo   - Tutorial videos planning
)
echo.

REM Hotfix branch
echo Creating hotfix branch...
git branch hotfix 2>nul
if errorlevel 1 (
    echo Branch already exists: hotfix
) else (
    echo Created: hotfix ^(for urgent bug fixes^)
)
echo.

REM Development branch
echo Creating develop branch...
git branch develop 2>nul
if errorlevel 1 (
    echo Branch already exists: develop
) else (
    echo Created: develop ^(integration branch^)
)
echo.

echo ================================================================
echo Branch Summary:
echo ================================================================
git branch -a
echo ================================================================
echo.

echo Next Steps:
echo 1. Start with Phase 1: git checkout feature/core-expansion
echo 2. Implement features listed in FEATURE-ROADMAP.md
echo 3. Test thoroughly before merging to develop
echo 4. Merge develop to main for releases
echo.

echo Branch Strategy:
echo   main          - Production-ready code
echo   develop       - Integration of completed features
echo   feature/*     - Individual feature development
echo   hotfix        - Critical bug fixes
echo.

echo All branches created successfully!
