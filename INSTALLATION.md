# Installation Guide

## Quick Start (5 minutes)

### Step 1: Get the Extension Files
1. Download or clone this repository to your computer
2. Extract the files if downloaded as a ZIP

### Step 2: Install in Chrome/Edge

#### For Chrome:
1. Open Chrome
2. Navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **"Load unpacked"**
5. Select the `search_tab_extension` folder
6. ✅ Done!

#### For Edge:
1. Open Edge
2. Navigate to `edge://extensions/`
3. Enable **Developer mode** (toggle in bottom-left)
4. Click **"Load unpacked"**
5. Select the `search_tab_extension` folder
6. ✅ Done!

### Step 3: Create Icons (Optional)

The extension works without icons, but you can add them:

1. Create three PNG files:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)

2. Place them in the extension folder

**OR** remove the `icons` section from [manifest.json](manifest.json) (lines 18-22)

### Step 4: Test the Extension

1. Press `Cmd+Shift+K` on macOS or `Ctrl+Shift+K` on Windows/Linux
2. The search palette should appear!
3. Try typing to search your tabs
4. Use arrow keys to navigate
5. Press Enter to switch tabs

## Customizing Keyboard Shortcuts

### Change the Shortcut:
1. Go to `chrome://extensions/shortcuts` (Chrome) or `edge://extensions/shortcuts` (Edge)
2. Find **"Search Tabs Pro"**
3. Click the pencil icon next to the shortcuts
4. Click in the shortcut field and press your desired key combination
5. Click outside the field to save

### Recommended Shortcuts:
- `Cmd+Shift+K` (macOS) / `Ctrl+Shift+K` (Windows/Linux) - Default
- `Cmd+Shift+A` (macOS) / `Ctrl+Shift+A` (Windows/Linux) - Alternative
- `Cmd+E` (macOS) / `Ctrl+E` (Windows/Linux) - Quick access

**Note**: Some shortcuts may conflict with browser/OS defaults.

## Troubleshooting

### "Cannot load extension" error
- Make sure you selected the correct folder containing `manifest.json`
- Check that all files are present (manifest.json, background.js, popup.html, popup.css, popup.js)

### Keyboard shortcut not working
- Check for conflicts in `chrome://extensions/shortcuts`
- Try a different key combination
- Some system shortcuts take priority (e.g., Cmd+Q, Cmd+W)

### Extension icon not showing
- This is normal if you haven't created icon files
- Either create the icons or remove the `icons` section from manifest.json

### Tabs not appearing in search
- Make sure the extension has permissions (check Extensions page)
- Try reloading the extension (click reload button on Extensions page)
- Check browser console for errors (F12 in the popup window)

## Uninstalling

1. Go to `chrome://extensions/` or `edge://extensions/`
2. Find **"Search Tabs Pro"**
3. Click **"Remove"**
4. Confirm removal

## Next Steps

- Customize the appearance by editing [popup.css](popup.css)
- Modify search behavior in [popup.js](popup.js)
- Add features by extending the code
- Share with others!

---

Need more help? Check the main [README.md](README.md) or open an issue.
