@echo off
REM Graph Gazer - Complete Setup Script (Windows)
REM This script runs all setup steps in sequence

echo ================================================================
echo          Graph Gazer - Complete Git Setup
echo ================================================================
echo.

REM Step 1: Commit current state
echo [Step 1] Committing current state...
echo ================================================================
call commit-current-state.bat
echo.

REM Step 2: Create feature branches
echo [Step 2] Creating feature branches...
echo ================================================================
call create-branches.bat
echo.

REM Step 3: Show recommended workflow
echo ================================================================
echo                    Setup Complete!
echo ================================================================
echo.

echo Recommended Workflow:
echo.
echo Phase 1 - Core Expansion (Priority: High):
echo   git checkout feature/core-expansion
echo   - Implement REST API support
echo   - Add dark mode
echo   - Create request history
echo   - Build export functionality
echo   - Add search/filter
echo   Estimated: 8-10 hours
echo.

echo Phase 2 - UX Polish (Priority: Medium):
echo   git checkout feature/ux-polish
echo   - Add request/response viewer
echo   - Implement keyboard shortcuts
echo   - Improve error handling
echo   - Optimize performance
echo   Estimated: 6-8 hours
echo.

echo Quick Commands:
echo   Status:       git status
echo   View log:     git log --oneline --graph --all
echo   Switch:       git checkout ^<branch-name^>
echo   List:         git branch -a
echo   Build:        npm run build
echo   Dev mode:     npm run dev
echo.

echo Happy coding!
pause
