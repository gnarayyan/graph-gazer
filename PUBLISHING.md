# Publishing Checklist for Chrome Web Store

## Before Submission

### 1. Icons (REQUIRED)
- [ ] Create icon16.png (16x16)
- [ ] Create icon48.png (48x48)  
- [ ] Create icon128.png (128x128)
- [ ] Place all icons in `public/` folder

**Quick Icon Creation:**
- Use https://www.canva.com/create/logos/
- Or https://hatchful.shopify.com/
- Or hire on Fiverr for $5-10

### 2. Store Listing Assets

#### Screenshots (REQUIRED - at least 1)
- [ ] Take 1-5 screenshots (1280x800 or 640x400 pixels)
- [ ] Show main y
- [ ] Use Chrome Dev Tools device mode for consistent sizing

#### Promotional Images (OPTIONAL but recommended)
- [ ] Small promo tile: 440x280 PNG
- [ ] Large promo tile: 920x680 PNG  
- [ ] Marquee promo tile: 1400x560 PNG

### 3. Manifest & Metadatafeatures: header list, add dialog, copy functionalit
- [ ] Update version number in `manifest.json`
- [ ] Verify name and description
- [ ] Ensure all required permissions are listed

### 4. Testing
- [ ] Build extension: `npm run build`
- [ ] Load in Chrome and test all features
- [ ] Test on multiple websites with GraphQL
- [ ] Verify headers are captured correctly
- [ ] Test add/delete/copy functionality

### 5. Build & Package
- [ ] Run `npm run build`
- [ ] Verify dist/ folder contents
- [ ] Create ZIP of dist folder contents (not the folder itself!)

## Submission Process

### 1. Developer Registration
- [ ] Go to https://chrome.google.com/webstore/devconsole
- [ ] Sign in with Google account
- [ ] Pay $5 one-time developer fee
- [ ] Complete registration

### 2. Upload Extension
- [ ] Click "New Item"
- [ ] Upload ZIP file
- [ ] Wait for processing

### 3. Store Listing Information

#### Product Details Tab:
- [ ] Detailed description (min 132 characters)
- [ ] Category: Developer Tools
- [ ] Language: English (or your primary language)

#### Graphic Assets Tab:
- [ ] Upload icon (128x128)
- [ ] Upload at least 1 screenshot
- [ ] Upload promotional images (optional)

#### Privacy Tab:
- [ ] Single purpose description
- [ ] Justify permissions:
  - webRequest: Monitor network requests for GraphQL
  - storage: Store user configuration
  - host_permissions: Access requests across all sites
- [ ] Data usage declaration

#### Distribution Tab:
- [ ] Visibility: Public
- [ ] Pricing: Free
- [ ] Select regions (or all)

### 4. Submit for Review
- [ ] Review all information
- [ ] Click "Submit for Review"
- [ ] Wait 1-3 business days for review

## After Publication

### Monitoring
- [ ] Check Chrome Web Store listing
- [ ] Test installation from store
- [ ] Monitor user reviews
- [ ] Track installation stats

### Updates
When updating:
1. Increment version in manifest.json
2. Build: `npm run build`
3. Create new ZIP
4. Upload to existing listing
5. Submit for review

## Common Rejection Reasons

### Avoid These Issues:
- [ ] Missing or incorrect icons
- [ ] Insufficient description
- [ ] No screenshots
- [ ] Invalid permissions justification
- [ ] Privacy policy missing (if collecting data)
- [ ] Trademark violations in name/description
- [ ] Misleading functionality claims

## Quick Commands

### Create Icons (if using ImageMagick):
```bash
# From a source 512x512 PNG
convert source.png -resize 16x16 public/icon16.png
convert source.png -resize 48x48 public/icon48.png
convert source.png -resize 128x128 public/icon128.png
```

### Build and Package:
```bash
npm run build
cd dist
zip -r ../graph-gazer-v1.0.0.zip *
cd ..
```

### Screenshot Tips:
- Set browser to 1280x800 resolution
- Use Chrome DevTools device mode
- Capture popup showing all features
- Add annotations if helpful

## Resources

- **Developer Dashboard**: https://chrome.google.com/webstore/devconsole
- **Publishing Guide**: https://developer.chrome.com/docs/webstore/publish/
- **Icon Guidelines**: https://developer.chrome.com/docs/webstore/images/
- **Best Practices**: https://developer.chrome.com/docs/webstore/best_practices/

## Timeline

- **Registration**: Immediate (after $5 payment)
- **First Review**: 1-3 business days
- **Updates**: 1-3 business days (usually faster)
