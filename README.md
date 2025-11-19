# Graph Gazer - Chrome Extension

A Chrome extension that monitors GraphQL requests and extracts specified headers for easy viewing and copying.

## Features

- 🔍 **Auto-Detection**: Automatically detects GraphQL queries and mutations in network requests
- 🎯 **Header Tracking**: Extract and monitor custom headers like `Authorization`, `x-workspace-secret-id`
- 📋 **Easy Copying**: Copy individual headers or all headers in bulk
- ➕ **Custom Headers**: Add your own headers to track
- 🎨 **Beautiful UI**: Modern, user-friendly interface
- 🔄 **Real-time Updates**: Headers update automatically when new GraphQL requests are made

## Installation for Development

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone/Navigate to the project directory**
   ```bash
   cd graph-gazer-chrome-extension
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the extension**
   ```bash
   npm run build
   ```
   
   For development with auto-rebuild:
   ```bash
   npm run dev
   ```

4. **Load the extension in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (toggle in the top-right corner)
   - Click "Load unpacked"
   - Select the `dist` folder from your project directory

5. **Test the extension**
   - Click the extension icon in Chrome toolbar
   - Navigate to any website that makes GraphQL requests
   - The extension will automatically capture the configured headers

## Usage

### Adding Headers to Track
1. Click the extension icon
2. Click the "+" button in the top-right
3. Enter the header name (e.g., `Authorization`, `x-api-key`)
4. Click "Save"

### Copying Headers
- **Single Header**: Click the copy icon next to any header value
- **Bulk Copy**: Click "Copy Bulk" to copy all headers in format:
  ```
  Authorization:Bearer token123
  x-workspace-secret-id:workspace456
  ```

### Deleting Headers
- Click the delete (trash) icon next to any header you want to stop tracking

## Publishing to Chrome Web Store

### Step-by-Step Guide

#### 1. Prepare Your Extension

**Create Icons** (Required sizes: 16x16, 48x48, 128x128)
- Use tools like [Figma](https://figma.com), [GIMP](https://www.gimp.org/), or online icon generators
- Save as PNG files in the `public` folder
- Update `manifest.json` if you change icon names

**Update Version & Metadata**
- Edit `public/manifest.json`:
  ```json
  {
    "version": "1.0.0",
    "name": "Graph Gazer",
    "description": "Monitor and extract GraphQL request headers"
  }
  ```

**Build for Production**
```bash
npm run build
```

#### 2. Create a ZIP File

**Zip the dist folder contents:**

Windows (PowerShell):
```powershell
Compress-Archive -Path dist\* -DestinationPath graph-gazer-v1.0.0.zip
```

macOS/Linux:
```bash
cd dist
zip -r ../graph-gazer-v1.0.0.zip *
cd ..
```

#### 3. Register as a Chrome Web Store Developer

1. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. Sign in with your Google account
3. Pay the one-time $5 developer registration fee
4. Complete the registration process

#### 4. Create a New Extension Item

1. Click **"New Item"** in the developer dashboard
2. Upload your ZIP file (`graph-gazer-v1.0.0.zip`)
3. Wait for the upload to complete

#### 5. Fill Out the Store Listing

**Store Listing Tab:**
- **Detailed Description**: Write a comprehensive description (at least 132 characters)
  ```
  Graph Gazer helps developers monitor and extract headers from GraphQL requests effortlessly. 
  
  Perfect for debugging and development workflows, this extension automatically detects GraphQL 
  queries and mutations, then extracts and displays specified headers like Authorization tokens 
  and API keys.
  
  Key Features:
  • Automatic GraphQL request detection
  • Customizable header tracking
  • One-click copying of individual or bulk headers
  • Clean, modern interface
  • Real-time header updates
  
  Ideal for developers working with GraphQL APIs who need quick access to authentication 
  tokens and other header values.
  ```

- **Category**: Select "Developer Tools"
- **Language**: Select your primary language

**Screenshots** (Required: at least 1 screenshot, 1280x800 or 640x400):
- Take screenshots of your extension in action
- Show the main UI, adding headers, copying features
- Use Chrome's built-in screenshot tool or [Awesome Screenshot](https://www.awesomescreenshot.com/)

**Small Promo Tile** (440x280 PNG):
- Create a promotional image with your extension name and icon
- Use [Canva](https://www.canva.com/) or similar tools

**Icon** (128x128 PNG):
- Upload your extension icon

#### 6. Privacy Practices

**Single Purpose**: 
```
Monitor and extract headers from GraphQL network requests for development purposes
```

**Permission Justification**:
- `webRequest`: Required to intercept and read network request headers
- `storage`: Required to store user's tracked header configurations
- `host_permissions (<all_urls>)`: Required to monitor requests across all websites

**Data Usage**:
- Check "This item does not collect user data" (if applicable)
- Or declare what data is collected and how it's used

#### 7. Distribution

- **Visibility**: Choose "Public" to make it available to everyone
- **Pricing**: Free
- **Regions**: Select all regions or specific ones

#### 8. Submit for Review

1. Review all information
2. Click **"Submit for Review"**
3. Chrome will review your extension (typically 1-3 business days)
4. You'll receive an email about the review status

#### 9. After Approval

Once approved:
- Your extension will be live on the Chrome Web Store
- Share the store URL with users
- Monitor reviews and ratings
- Update regularly with bug fixes and new features

### Updating Your Extension

To publish an update:

1. Update version in `manifest.json` (e.g., `1.0.0` → `1.0.1`)
2. Rebuild: `npm run build`
3. Create new ZIP file
4. Go to Chrome Web Store Developer Dashboard
5. Click your extension → "Package" tab
6. Upload new ZIP file
7. Submit for review

## Project Structure

```
graph-gazer-chrome-extension/
├── src/
│   ├── background.ts      # Service worker for intercepting requests
│   └── popup.ts           # Popup UI logic
├── public/
│   ├── manifest.json      # Extension manifest
│   ├── popup.html         # Popup HTML
│   ├── popup.css          # Popup styles
│   └── icon*.png          # Extension icons
├── dist/                  # Built extension (generated)
├── package.json
├── tsconfig.json
├── webpack.config.js
└── README.md
```

## Development

### Available Scripts

- `npm run dev` - Build in development mode with watch
- `npm run build` - Build for production
- `npm run clean` - Remove dist folder

### Debugging

1. **Background Script**: 
   - Go to `chrome://extensions/`
   - Click "Inspect views: service worker" under your extension

2. **Popup**:
   - Right-click the extension icon → Inspect

3. **View Logs**:
   - Check the console in the inspector windows

## Troubleshooting

### Headers Not Appearing
- Make sure you're visiting a site that makes GraphQL requests
- Check that the header names match exactly (case-sensitive)
- Open the background script console to see debug logs

### Extension Not Loading
- Verify all files are in the `dist` folder after building
- Check for TypeScript compilation errors
- Ensure manifest.json is valid

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Privacy

This extension:
- Only monitors network requests on sites you visit
- Stores header configurations locally in Chrome storage
- Does not send any data to external servers
- Does not collect or transmit user data

## License

MIT License - feel free to use and modify as needed.

## Support

For issues or feature requests, please create an issue in the project repository.
