@echo off
REM Graph Gazer - Commit Current State Script (Windows)

echo Starting Git commits for Graph Gazer...

REM Check if we're in a git repository
if not exist .git (
    echo Not a git repository. Initializing...
    git init
)

REM Create main branch if needed
git branch --show-current >nul 2>&1
if errorlevel 1 (
    echo Creating main branch...
    git checkout -b main
)

echo.
echo [1/10] Committing project configuration...
git add package.json tsconfig.json webpack.config.js 2>nul
git commit -m "chore: add project configuration files" -m "- Add package.json with dependencies and scripts" -m "- Configure TypeScript with tsconfig.json" -m "- Setup Webpack for extension bundling" -m "- Include build and development scripts" 2>nul
echo Done: Project configuration

echo.
echo [2/10] Committing extension manifest...
git add public/manifest.json 2>nul
git commit -m "feat: add Chrome extension manifest" -m "- Configure manifest v3" -m "- Define permissions for webRequest and storage" -m "- Setup service worker and popup action" -m "- Add icon references" 2>nul
echo Done: Extension manifest

echo.
echo [3/10] Committing background service worker...
git add src/background.ts 2>nul
git commit -m "feat: implement background service worker" -m "- Add GraphQL request detection" -m "- Implement header extraction logic" -m "- Setup webRequest listener" -m "- Add storage management for tracked headers" -m "- Initialize default headers on install" 2>nul
echo Done: Background service worker

echo.
echo [4/10] Committing popup HTML...
git add public/popup.html 2>nul
git commit -m "feat: create popup UI structure" -m "- Design popup HTML layout" -m "- Add header list display" -m "- Create modal for adding headers" -m "- Include empty state UI" -m "- Add copy bulk functionality" 2>nul
echo Done: Popup HTML

echo.
echo [5/10] Committing popup styles...
git add public/popup.css 2>nul
git commit -m "style: add popup CSS styling" -m "- Implement modern gradient header" -m "- Style header list items" -m "- Add modal styling" -m "- Create button and input components" -m "- Add hover effects and transitions" -m "- Include scrollbar customization" 2>nul
echo Done: Popup styles

echo.
echo [6/10] Committing popup functionality...
if exist src\popup.ts (
    git add src/popup.ts 2>nul
    git commit -m "feat: implement popup functionality" -m "- Add header tracking management" -m "- Implement copy to clipboard" -m "- Create add/delete header functions" -m "- Setup real-time storage updates" -m "- Add bulk copy functionality" -m "- Include XSS protection" 2>nul
    echo Done: Popup functionality
)

echo.
echo [7/10] Committing README...
git add README.md 2>nul
git commit -m "docs: add comprehensive README" -m "- Document all features" -m "- Add installation instructions" -m "- Include usage guide" -m "- Provide publishing steps" -m "- Add troubleshooting section" -m "- Include development guidelines" 2>nul
echo Done: README

echo.
echo [8/10] Committing user guides...
git add QUICKSTART.md PUBLISHING.md START-HERE.txt COMPLETE-GUIDE.md 2>nul
git commit -m "docs: add user guides and documentation" -m "- Add QUICKSTART.md for quick setup" -m "- Include PUBLISHING.md for Chrome Web Store" -m "- Create START-HERE.txt for new users" -m "- Add COMPLETE-GUIDE.md for detailed info" 2>nul
echo Done: User guides

echo.
echo [9/10] Committing icon assets...
git add public\ICON_INSTRUCTIONS.md public\*.png create-icons.bat 2>nul
git commit -m "docs: add icon creation instructions and assets" -m "- Include icon creation guidelines" -m "- Add icon placeholder files" -m "- Create batch script for icon generation" 2>nul
echo Done: Icon assets

echo.
echo [10/10] Committing feature roadmap...
if exist FEATURE-ROADMAP.md (
    git add FEATURE-ROADMAP.md 2>nul
    git commit -m "docs: add feature roadmap for expansion" -m "- Document planned features for broader reach" -m "- Include REST API support plans" -m "- Add dark mode implementation" -m "- Plan request history logging" -m "- Outline export functionality" -m "- Include marketing strategies" 2>nul
    echo Done: Feature roadmap
)

echo.
echo Committing any remaining files...
git add . 2>nul
git commit -m "chore: add remaining project files" 2>nul

echo.
echo ================================================================
echo All commits completed!
echo ================================================================
echo.
echo Commit summary:
git log --oneline -n 15
echo.
echo Current branch:
git branch --show-current
echo.
echo Ready for feature branch creation!
