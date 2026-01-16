# Creating Icons for the Extension

## Option 1: Use Online Icon Generators (Easiest)

### Using Favicon.io:
1. Go to https://favicon.io/favicon-generator/
2. Create an icon with:
   - Text: "ST" (for Search Tabs)
   - Font: Choose any you like
   - Background: #0a84ff (blue accent)
   - Font Color: #ffffff (white)
3. Download the generated favicon
4. Rename the files:
   - `favicon-16x16.png` → `icon16.png`
   - `favicon-48x48.png` → `icon48.png` (you may need to resize the 32x32)
   - `android-chrome-192x192.png` → resize to 128x128 → `icon128.png`
5. Place them in the extension folder

### Using IconArchive.com:
1. Go to https://iconarchive.com/
2. Search for "search icon" or "magnifying glass"
3. Download a free icon pack
4. Resize to 16x16, 48x48, and 128x128 pixels
5. Save as `icon16.png`, `icon48.png`, `icon128.png`

## Option 2: Create with Design Tools

### Using Figma (Free):
1. Create a new file
2. Create three frames: 16x16, 48x48, 128x128
3. Design a simple icon (magnifying glass, search symbol, etc.)
4. Export as PNG files with the correct names

### Using Photoshop/GIMP:
1. Create new images: 16x16, 48x48, 128x128 pixels
2. Design a simple icon
3. Save as PNG with transparency

## Option 3: Simple Command Line (macOS/Linux)

If you have ImageMagick installed:

```bash
# Create a simple blue circle icon
convert -size 128x128 xc:none -fill "#0a84ff" -draw "circle 64,64 64,16" icon128.png
convert icon128.png -resize 48x48 icon48.png
convert icon128.png -resize 16x16 icon16.png
```

## Option 4: Skip Icons Entirely

If you don't want to create icons right now:

1. Open [manifest.json](manifest.json)
2. Remove or comment out lines 18-22:
```json
  "icons": {
    "16": "icon16.png",
    "48": "icon48.png",
    "128": "icon128.png"
  }
```

The extension will work fine without icons - it just won't have a custom icon in the toolbar.

## Icon Design Tips

### Colors:
- Primary: `#0a84ff` (blue accent - macOS system blue)
- Background: `#1e1e1e` (dark gray)
- Text/Icon: `#ffffff` (white)

### Concepts:
- Magnifying glass (🔍)
- Search icon
- Tab icon
- Letter "S" or "ST"
- Command/Search symbol (⌘ + 🔍)

### Best Practices:
- Keep it simple at small sizes (16px)
- Use high contrast (light icon on dark background or vice versa)
- Test how it looks in both light and dark browser themes
- Use transparency for better integration

## Quick PNG Creation (No Tools Required)

You can also:
1. Create the icons using any drawing app on your phone/tablet
2. Take a screenshot of an emoji (🔍) and resize it
3. Use a screenshot of the extension popup itself
4. Search "free search icon png" and download pre-made icons

---

**Remember**: Icons are optional! The extension works perfectly without them.
