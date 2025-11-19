# Graph Gazer Chrome Extension - Quick Start Guide

## 🚀 Getting Started (5 Minutes)

### Step 1: Install Dependencies
Open terminal in this folder and run:
```bash
npm install
```

### Step 2: Create Icons
You need PNG icons before the extension will work. Choose one method:

**Quick Method (Online):**
1. Visit https://svgtopng.com/
2. Upload `public/icon.svg`
3. Convert to 16x16, 48x48, and 128x128
4. Save as `icon16.png`, `icon48.png`, `icon128.png` in `public/` folder

**Or use this placeholder command (requires ImageMagick):**
```bash
# Check if you have ImageMagick: convert -version
convert public/icon.svg -resize 16x16 public/icon16.png
convert public/icon.svg -resize 48x48 public/icon48.png
convert public/icon.svg -resize 128x128 public/icon128.png
```

### Step 3: Build the Extension
```bash
npm run build
```

### Step 4: Load in Chrome
1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (toggle top-right)
4. Click "Load unpacked"
5. Select the `dist` folder

### Step 5: Test It!
1. Click the extension icon in Chrome toolbar
2. Visit a site with GraphQL (e.g., GitHub, Shopify admin)
3. Watch headers populate automatically!

## 📝 Development Workflow

**Make changes and auto-rebuild:**
```bash
npm run dev
```

Then in Chrome:
- Go to `chrome://extensions/`
- Click refresh icon on your extension
- Test your changes

## ✨ Features to Test

### Add Custom Headers
1. Click the "+" button
2. Enter header name (e.g., `x-api-key`)
3. Save

### Copy Headers
- **Single**: Click copy icon next to any header
- **Bulk**: Click "Copy Bulk" button (format: `key:value`)

### Delete Headers
- Click trash icon next to any header

## 🐛 Troubleshooting

**Extension won't load?**
- Make sure PNG icons exist in `public/` folder
- Check `npm run build` completed without errors
- Verify `dist/` folder contains all files

**Headers not showing?**
- Open extension popup (click icon)
- Visit a site with GraphQL requests
- Check browser console (F12) → Network tab for GraphQL calls
- Right-click extension icon → Inspect → Console for debug logs

**Build errors?**
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📦 Publishing to Chrome Web Store

See `PUBLISHING.md` for complete step-by-step guide!

**Quick checklist:**
1. Create quality icons (or hire designer on Fiverr)
2. Take screenshots of the extension
3. Register at https://chrome.google.com/webstore/devconsole ($5 fee)
4. Upload ZIP of `dist` folder contents
5. Fill out store listing
6. Submit for review (1-3 days)

## 📁 Project Structure

```
graph-gazer-chrome-extension/
├── src/
│   ├── background.ts    ← Intercepts GraphQL requests
│   └── popup.ts         ← UI logic
├── public/
│   ├── manifest.json    ← Extension config
│   ├── popup.html       ← UI markup
│   ├── popup.css        ← Styles
│   └── icon*.png        ← Icons (YOU NEED TO CREATE)
└── dist/                ← Built extension (generated)
```

## 🎨 Customization Ideas

- Change colors in `popup.css` (search for `#667eea` and `#764ba2`)
- Modify default headers in `src/background.ts` (DEFAULT_HEADERS)
- Add export to JSON feature
- Add header value masking for security
- Add dark mode support

## 💡 Tips

- Test on sites like:
  - GitHub (github.com)
  - Shopify admin
  - Hasura console
  - Any GraphQL playground
  
- Use Chrome DevTools → Network tab → Filter: "graphql" to see requests

- Background script logs: `chrome://extensions/` → Click "service worker" under extension

## ❓ Need Help?

Check the full README.md and PUBLISHING.md for detailed information!

Happy coding! 🎉
