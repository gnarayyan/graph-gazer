# 📖 Complete Step-by-Step Guide: Build & Publish Chrome Extension

## 🎯 Overview
This guide will take you from setup to published Chrome extension in the Chrome Web Store.

---

## Part 1: Development Setup (15-20 minutes)

### Step 1.1: Install Node.js
If you don't have Node.js installed:
1. Visit https://nodejs.org/
2. Download LTS version (v18 or higher)
3. Install and verify:
   ```bash
   node --version
   npm --version
   ```

### Step 1.2: Install Dependencies
Open terminal in the project folder:
```bash
cd "graph-gazer"
npm install
```

Wait for all packages to install (this may take 2-3 minutes).

### Step 1.3: Create Icons (CRITICAL!)
The extension **will not load** without PNG icons. Choose your method:

#### Option A: Online Converter (Easiest - 2 minutes)
1. Visit https://svgtopng.com/
2. Click "Upload SVG" → select `public/icon.svg`
3. Set size to 128, download → save as `icon128.png`
4. Repeat for size 48 → `icon48.png`
5. Repeat for size 16 → `icon16.png`
6. Move all three PNG files into the `public/` folder

#### Option B: Use ImageMagick (if installed)
```bash
cd public
convert icon.svg -resize 16x16 icon16.png
convert icon.svg -resize 48x48 icon48.png
convert icon.svg -resize 128x128 icon128.png
cd ..
```

#### Option C: Create Custom Icons (Professional)
1. Use Canva (free): https://www.canva.com/
2. Create 128x128 icon with your design
3. Export as PNG at different sizes
4. Or hire on Fiverr for $5-10

**Verify icons exist:**
- `public/icon16.png` ✓
- `public/icon48.png` ✓
- `public/icon128.png` ✓

### Step 1.4: Build the Extension
```bash
npm run build
```

You should see output like:
```
asset background.js 5 KiB [emitted] (name: background)
asset popup.js 8 KiB [emitted] (name: popup)
...
webpack compiled successfully
```

### Step 1.5: Load Extension in Chrome

1. **Open Chrome** and navigate to:
   ```
   chrome://extensions/
   ```

2. **Enable Developer Mode**
   - Look for toggle switch in top-right corner
   - Turn it ON (blue)

3. **Load Your Extension**
   - Click "Load unpacked" button
   - Navigate to your project folder
   - Select the `dist` folder
   - Click "Select Folder"

4. **Verify Installation**
   - You should see "Graph Gazer" in the extensions list
   - Extension icon appears in Chrome toolbar (puzzle piece → pin it)

### Step 1.6: Test the Extension

1. **Open the Extension**
   - Click the Graph Gazer icon in toolbar
   - You'll see "No headers tracked yet"

2. **Test on a GraphQL Site**
   - Visit https://github.com (makes GraphQL requests)
   - Open the extension again
   - You should see "Authorization" header appear after GitHub loads

3. **Test Add Feature**
   - Click the "+" button
   - Enter `x-test-header`
   - Click Save
   - New header appears in list

4. **Test Copy Feature**
   - If a header has a value, click the copy icon
   - Should show checkmark briefly
   - Click "Copy Bulk" to copy all

5. **Test Delete Feature**
   - Click trash icon on `x-test-header`
   - Confirm deletion
   - Header removed from list

**✅ If all tests pass, your extension works!**

---

## Part 2: Prepare for Publishing (30-45 minutes)

### Step 2.1: Create Quality Icons (If Using Placeholders)

For Chrome Web Store, you need professional-looking icons.

**Quick DIY Method:**
1. Visit Canva: https://www.canva.com/create/logos/
2. Sign up (free)
3. Choose a logo template
4. Customize with text "GG" or graph symbol
5. Use colors: #667eea (purple-blue) and #764ba2 (purple)
6. Download as PNG (128x128)
7. Use online resizer for other sizes

**Professional Method:**
1. Go to Fiverr: https://www.fiverr.com/
2. Search "chrome extension icon"
3. Order from $5-10
4. Provide brief: "GraphQL monitoring tool, purple gradient, modern"
5. Usually delivered in 1-2 days

### Step 2.2: Take Screenshots

**Requirements:**
- At least 1 screenshot (1280x800 or 640x400 pixels)
- Up to 5 screenshots recommended

**How to Take Screenshots:**

1. **Set Browser Size**
   - Press F12 (open DevTools)
   - Click device toggle (phone icon)
   - Set to 1280 x 800

2. **Take Screenshots**
   
   **Screenshot 1: Main Interface**
   - Click extension icon
   - Show list of headers with values
   - Use Chrome's screenshot tool or Windows Snipping Tool
   - Save as `screenshot1.png`

   **Screenshot 2: Add Header Dialog**
   - Click "+" button
   - Show the modal dialog
   - Take screenshot
   - Save as `screenshot2.png`

   **Screenshot 3: Copy Feedback**
   - Click copy icon
   - Capture the success animation
   - Save as `screenshot3.png`

3. **Optional: Add Annotations**
   - Use tools like Snagit or Skitch
   - Add arrows pointing to key features
   - Add text labels

### Step 2.3: Create Promotional Images (Optional but Recommended)

**Small Promo Tile (440x280):**
1. Use Canva or Photoshop
2. Create canvas 440x280
3. Add your icon + "Graph Gazer" text
4. Add tagline: "Monitor GraphQL Headers"
5. Export as PNG

**Template idea:**
- Background: Gradient purple (#667eea to #764ba2)
- Icon: Left side
- Text: Right side, white, bold font

### Step 2.4: Prepare Descriptions

**Short Description** (132 chars max):
```
Monitor and extract headers from GraphQL requests. Perfect for developers working with GraphQL APIs.
```

**Detailed Description** (copy this):
```
Graph Gazer helps developers monitor and extract headers from GraphQL requests effortlessly.

🎯 Perfect For:
• Debugging GraphQL APIs
• Quickly accessing authentication tokens
• Monitoring custom headers
• Development and testing workflows

✨ Key Features:
• Automatic GraphQL request detection
• Customizable header tracking
• One-click copying of individual or bulk headers  
• Real-time header value updates
• Clean, modern interface
• No external server communication

🚀 How It Works:
1. Install the extension
2. Visit any website with GraphQL requests
3. Click the extension icon to view captured headers
4. Add custom headers to track
5. Copy values with one click

🔒 Privacy:
• All data stored locally
• No external servers
• No user data collection
• Open source

Ideal for developers, QA engineers, and anyone working with GraphQL APIs who needs quick access to authentication tokens and other header values.

Default tracked headers include Authorization and x-workspace-secret-id, with ability to add unlimited custom headers.
```

### Step 2.5: Build Production Version

1. **Update Version** (if needed)
   Edit `public/manifest.json`:
   ```json
   "version": "1.0.0"
   ```

2. **Clean Build**
   ```bash
   npm run clean
   npm run build
   ```

3. **Create ZIP File**

   **Windows (PowerShell):**
   ```powershell
   cd dist
   Compress-Archive -Path * -DestinationPath ..\graph-gazer-v1.0.0.zip -Force
   cd ..
   ```

   **Windows (Git Bash):**
   ```bash
   cd dist
   zip -r ../graph-gazer-v1.0.0.zip *
   cd ..
   ```

4. **Verify ZIP Contents**
   - Open the ZIP file
   - Should contain: `background.js`, `popup.js`, `manifest.json`, `popup.html`, `popup.css`, and icon files
   - Should NOT contain the `dist` folder itself

---

## Part 3: Chrome Web Store Registration (10 minutes + $5)

### Step 3.1: Register as Developer

1. **Visit Developer Dashboard**
   - Go to: https://chrome.google.com/webstore/devconsole
   - Sign in with Google account (use your main account)

2. **Accept Terms**
   - Read and accept Developer Agreement
   - Click "Continue"

3. **Pay Registration Fee**
   - One-time fee: $5 USD
   - Enter payment information
   - Click "Pay"
   - Wait for confirmation

4. **Complete Profile**
   - Add developer name
   - Add email (for user support)
   - Optional: Add website

---

## Part 4: Submit Extension (20-30 minutes)

### Step 4.1: Create New Item

1. Click **"New Item"** button
2. Click **"Choose file"** → select `graph-gazer-v1.0.0.zip`
3. Click **"Upload"**
4. Wait for processing (30-60 seconds)

### Step 4.2: Store Listing Tab

**Product Details:**

1. **Detailed Description**
   - Paste the detailed description from Step 2.4

2. **Category**
   - Select: **Developer Tools**

3. **Language**
   - Select: **English** (or your language)

**Graphic Assets:**

1. **Icon** (required)
   - Upload `icon128.png`

2. **Screenshots** (at least 1 required)
   - Upload `screenshot1.png`
   - Upload `screenshot2.png` (optional)
   - Upload `screenshot3.png` (optional)

3. **Small Promo Tile** (optional but recommended)
   - Upload 440x280 promotional image

4. **Store Tile** (optional)
   - Upload 128x128 icon (can reuse icon128.png)

### Step 4.3: Privacy Tab

**Single Purpose:**
```
Monitor and extract headers from GraphQL network requests for development and debugging purposes.
```

**Permission Justifications:**

1. **webRequest**
   ```
   Required to intercept and read HTTP request headers from GraphQL network requests to extract specified header values for display to the user.
   ```

2. **storage**
   ```
   Required to store user's configuration of which headers to track. All data is stored locally in Chrome's storage API.
   ```

3. **host_permissions (<all_urls>)**
   ```
   Required to monitor GraphQL requests across all websites that the user visits, as GraphQL endpoints can be on any domain.
   ```

**Data Usage:**

- If you're not collecting any user data:
  - Select: **"This item does not collect user data"**

- If in doubt, declare:
  - **Personal Information**: None
  - **Location**: None
  - **User Activity**: Network request headers (not logged or transmitted)
  - Check: "Data is not sold to third parties"
  - Check: "Data is not used for purposes unrelated to item's functionality"

### Step 4.4: Distribution Tab

1. **Visibility**
   - Select: **Public**
   - Or: **Unlisted** (only people with link can install)

2. **Pricing**
   - Select: **Free**

3. **Regions**
   - Select: **All regions** (recommended)
   - Or: Choose specific countries

4. **Google Analytics** (optional)
   - Leave blank unless you want analytics

### Step 4.5: Review & Submit

1. **Review All Tabs**
   - Go through each tab
   - Fix any red error messages
   - Address any warnings

2. **Preview Listing**
   - Click "Preview" to see how it looks in store

3. **Submit for Review**
   - Click **"Submit for Review"**
   - Confirm submission

4. **Wait for Review**
   - Typical time: 1-3 business days
   - You'll receive email about status
   - Check dashboard for updates

---

## Part 5: After Submission

### What to Expect

**Review Process:**
- Google reviews all new extensions
- They check for policy violations
- They test basic functionality
- Usually takes 1-3 business days (sometimes within hours!)

**Possible Outcomes:**

1. ✅ **Approved**
   - Extension goes live immediately
   - You receive confirmation email
   - Share your Chrome Web Store link!

2. ⚠️ **Needs Changes**
   - You'll receive email with issues
   - Common issues:
     - Missing privacy policy (if collecting data)
     - Insufficient permission justification
     - Screenshots too small/unclear
     - Description violates policies
   - Fix issues and resubmit

3. ❌ **Rejected**
   - Rare for well-prepared extensions
   - Email explains reason
   - Can appeal or fix and resubmit

### After Approval

**Share Your Extension:**
```
https://chrome.google.com/webstore/detail/[your-extension-id]
```

**Promote It:**
- Share on Twitter, LinkedIn
- Post on Reddit (r/webdev, r/graphql)
- Add to your portfolio
- Update README with store link

**Monitor:**
- Check user reviews daily (first week)
- Respond to reviews
- Track installation stats
- Fix bugs reported by users

---

## Part 6: Updating Your Extension

When you want to release an update:

### Step 6.1: Make Changes
- Edit source code in `src/`
- Test locally

### Step 6.2: Update Version
Edit `public/manifest.json`:
```json
"version": "1.0.1"  // Increment version
```

Version rules:
- Bug fixes: 1.0.0 → 1.0.1
- New features: 1.0.0 → 1.1.0
- Major changes: 1.0.0 → 2.0.0

### Step 6.3: Build & Package
```bash
npm run build
cd dist
zip -r ../graph-gazer-v1.0.1.zip *
cd ..
```

### Step 6.4: Upload Update
1. Go to Developer Dashboard
2. Click your extension
3. Click "Package" tab
4. Click "Upload new package"
5. Select new ZIP file
6. Click "Submit for review"

Updates are usually approved faster (hours to 1 day).

---

## 🎯 Quick Reference Commands

```bash
# Install dependencies
npm install

# Development (auto-rebuild on changes)
npm run dev

# Production build
npm run build

# Clean build folder
npm run clean

# Create ZIP for Chrome Web Store (Windows PowerShell)
cd dist
Compress-Archive -Path * -DestinationPath ..\graph-gazer-v1.0.0.zip -Force
cd ..
```

---

## ❓ Troubleshooting Common Issues

### Extension Won't Load in Chrome
- ✅ Verify `icon16.png`, `icon48.png`, `icon128.png` exist in `public/`
- ✅ Run `npm run build` successfully
- ✅ Select `dist` folder, not project root
- ✅ Check console for error messages

### Headers Not Appearing
- ✅ Visit site that makes GraphQL requests
- ✅ Open DevTools → Network → Filter "graphql"
- ✅ Check background script console for logs
- ✅ Ensure header names match exactly (case-sensitive)

### Build Errors
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### ZIP File Wrong Format
- ❌ Don't ZIP the `dist` folder
- ✅ ZIP the contents inside `dist`
- Should see `manifest.json` at root when opened

### Store Submission Rejected
**Common issues:**
- Missing or low-quality icons
- No screenshots
- Vague permission justifications
- Description too short
- Trademark violations

**Fix and resubmit within 7 days to keep place in queue.**

---

## 📞 Getting Help

- **Chrome Extension Docs**: https://developer.chrome.com/docs/extensions/
- **Web Store Policies**: https://developer.chrome.com/docs/webstore/program-policies/
- **Support Forum**: https://groups.google.com/a/chromium.org/g/chromium-extensions

---

## 🎉 Congratulations!

You've learned everything needed to:
- ✅ Build a Chrome extension with TypeScript
- ✅ Test it locally
- ✅ Prepare professional assets
- ✅ Submit to Chrome Web Store
- ✅ Update and maintain it

**Good luck with your extension!** 🚀

---

*Last updated: November 2025*
