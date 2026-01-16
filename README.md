# Search Tabs Pro

A powerful Chrome/Edge Extension (Manifest V3) that provides a beautiful, keyboard-driven tab search interface inspired by macOS Spotlight and Raycast. Built to fix issues with recent Microsoft Edge tab search updates.

## ✨ Features

- **🔍 Fuzzy Search** - Search tabs by title and URL with intelligent fuzzy matching
- **⏱️ MRU Sorting** - Tabs sorted by Most Recently Used (lastAccessed time)
- **🔊 Audio Indicator** - Tabs playing audio are prioritized and clearly marked
- **⌨️ Full Keyboard Navigation** - Navigate with Arrow keys, Enter to switch, Esc to close
- **🎨 Beautiful UI** - Clean, centered Spotlight-style palette with glassmorphism design
- **⚡ Lightweight** - Pure vanilla JavaScript, no dependencies

## 🚀 Installation

### Option 1: Load Unpacked (Development)

1. **Download or Clone** this repository
2. **Open Chrome/Edge** and navigate to:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
3. **Enable Developer Mode** (toggle in top-right corner)
4. **Click "Load unpacked"** and select the extension folder
5. **Done!** The extension is now installed

### Option 2: Create Icons (Optional)

The extension references icon files in [manifest.json](manifest.json):
- `icon16.png` (16x16)
- `icon48.png` (48x48)
- `icon128.png` (128x128)

You can create these icons or temporarily remove the `icons` section from manifest.json.

## ⌨️ Keyboard Shortcuts

### Default Shortcuts

- **macOS**: `Cmd + Shift + K` or `Cmd + Shift + A`
- **Windows/Linux**: `Ctrl + Shift + K` or `Ctrl + Shift + A`

### Navigation

- **↑/↓** - Navigate through tabs
- **Enter** - Switch to selected tab
- **Esc** - Close the search palette
- **Type** - Fuzzy search tabs by title or URL

### Customize Shortcuts

1. Go to `chrome://extensions/shortcuts` (or `edge://extensions/shortcuts`)
2. Find "Search Tabs Pro"
3. Click the pencil icon to customize keyboard shortcuts

## 🎯 Usage

1. Press `Cmd+Shift+K` (or your configured shortcut)
2. A centered search palette appears
3. Start typing to search tabs
4. Use arrow keys to navigate
5. Press Enter to switch to selected tab
6. Press Esc to close

## 📁 File Structure

```
search_tab_extension/
├── manifest.json       # Extension configuration (Manifest V3)
├── background.js       # Service worker for command handling
├── popup.html          # Search palette UI structure
├── popup.css           # Spotlight-style design
├── popup.js            # Tab logic, MRU sorting, fuzzy search
└── README.md           # This file
```

## 🔧 Technical Details

### MRU Sorting

Tabs are sorted using the `chrome.tabs.lastAccessed` property:
- Most recently accessed tabs appear first
- Tabs playing audio are prioritized at the top

### Fuzzy Search Algorithm

The search implementation:
- Matches characters in sequence (not necessarily consecutive)
- Awards higher scores for consecutive character matches
- Bonus points for matches at word boundaries
- Combines title and URL for comprehensive searching

### Security

- Follows Manifest V3 security best practices
- XSS prevention with HTML escaping
- Minimal permissions (only `tabs`)

## 🎨 Design Philosophy

Inspired by:
- macOS Spotlight search
- Raycast command palette
- Native macOS design language

Features:
- Glassmorphism effect with backdrop blur
- Dark theme optimized for readability
- Smooth animations and transitions
- Clean, minimalist interface

## 🐛 Troubleshooting

### Extension not appearing
- Ensure Developer Mode is enabled
- Check for any errors in the Extensions page
- Try reloading the extension

### Keyboard shortcut not working
- Check `chrome://extensions/shortcuts` for conflicts
- Some shortcuts may conflict with browser/OS shortcuts
- Try customizing to a different key combination

### Tabs not showing
- Check that the extension has `tabs` permission
- Reload the extension if needed
- Check browser console for errors (F12)

## 📝 License

MIT License - feel free to modify and distribute as needed.

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📧 Support

If you encounter issues or have questions, please open an issue on the repository.

---

**Note**: This extension is designed for Chrome and Edge browsers using Manifest V3. It serves as a lightweight, customizable alternative to built-in tab search features.
