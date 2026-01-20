# Search Tabs Pro - Project Overview

## 📋 Project Summary

**Name**: Search Tabs Pro
**Type**: Chrome/Edge Extension (Manifest V3)
**Purpose**: Custom tab search with MRU sorting, fuzzy search, and keyboard navigation
**Tech Stack**: Vanilla JavaScript, HTML, CSS
**Target**: macOS (primary), Windows/Linux (compatible)

## 🎯 Core Features

1. **Tab Search Interface**
   - Singleton popup window (one instance shared across all usage)
   - Spotlight/Raycast-style centered popup
   - Fuzzy search by tab title and URL
   - Real-time search with highlighting

2. **MRU (Most Recently Used) Sorting**
   - Tabs sorted by `chrome.tabs.lastAccessed`
   - Audio-playing tabs prioritized at top

3. **Keyboard Navigation**
   - `Cmd+Shift+K` or `Cmd+Shift+A` to open
   - Arrow keys to navigate
   - Enter to switch, Esc to close

4. **Theme System**
   - Dark mode (default)
   - Light mode
   - Auto (follows system preference)
   - Real-time sync across all overlays

5. **Settings Page**
   - Theme selector
   - Keyboard shortcuts customization
   - Settings persist via `chrome.storage.sync`

6. **Multi-Monitor Support**
   - Popup appears on correct screen using `getLastFocused()` API
   - Position calculated relative to focused browser window

## 📁 File Structure

```
search_tab_extension/
├── manifest.json           # Extension config (Manifest V3)
├── background.js          # Service worker (command handling, popup positioning)
├── popup.html             # Main search UI
├── popup.css              # Popup styles (dark/light themes)
├── popup.js               # Search logic, MRU sorting, keyboard nav
├── settings.html          # Settings page UI
├── settings.css           # Settings page styles
├── settings.js            # Theme management
├── docs/                  # Documentation
│   └── project-overview.md
├── plans/                 # Implementation plans
│   └── reports/           # Code review reports
└── README.md              # User documentation
```

## 🔧 Key Technical Details

### Manifest V3
- Permissions: `tabs`, `storage` (minimal)
- Service worker: `background.js`
- Options page: `settings.html`
- Commands: Two keyboard shortcuts

### Multi-Monitor Positioning
- Uses `chrome.windows.getLastFocused()` instead of `getCurrent()`
- Calculates popup position relative to focused window bounds
- Ensures popup appears on same monitor as active browser window

### Theme Implementation
- CSS variables for colors
- `body.light-theme` class for light mode
- `chrome.storage.sync` for persistence
- `chrome.storage.onChanged` for real-time sync

### Tab Filtering
- Filters out extension's own popup (`popup.html`)
- Smart first position: Most recent audio tab OR most recent non-current tab
- Only one audio tab prioritized at first position
- Remaining tabs sorted by audio presence and `tab.lastAccessed` timestamp
- Auto-refreshes when popup reopens (window.blur closes popup)

### Fuzzy Search
- Sequential character matching
- Word boundary bonuses
- Score-based ranking
- Real-time highlighting of matches

## 🚀 Development Commands

```bash
# Load extension
# 1. Go to chrome://extensions/
# 2. Enable Developer Mode
# 3. Load unpacked → select project folder

# Reload extension after changes
# Click reload icon on extension card

# View settings
# Right-click extension → Options
# Or click gear icon in popup
```

## 📝 Recent Changes

### v1.1.2 - Sorting & UX Improvements
- Added click-outside-to-close behavior
- Auto-refresh tab list when popup is reopened
- Improved sorting: First position shows most recent audio OR most recent non-current tab
- Only one audio tab in first position (most recently accessed)

### v1.1.1 - Multi-Monitor Fix
- Fixed multi-monitor bug using `getLastFocused()` API
- Popup now appears on correct screen (same as focused browser window)
- Simplified architecture (no content scripts needed)

### v1.0.0 - Settings & Themes (c5b1c60)
- Added settings page with theme switcher
- Implemented light/dark/auto themes
- Added real-time theme sync
- Fixed popup showing in search results
- Added settings button to popup

### Initial Release (352ddc1)
- Initial implementation
- MRU sorting and fuzzy search
- Keyboard navigation
- Spotlight-style UI

## 🎨 Design System

### Dark Theme (Default)
- Background: `rgba(30, 30, 30, 0.95)`
- Text: `#ffffff`
- Accent: `#0a84ff`

### Light Theme
- Background: `rgba(255, 255, 255, 0.95)`
- Text: `#1e1e1e`
- Accent: `#007aff`

### Typography
- Font: San Francisco (system fonts)
- Sizes: 12px - 18px
- Weights: 400, 500, 600

## 🐛 Known Issues

1. **Missing Icons**: Extension works but needs icon files (icon16.png, icon48.png, icon128.png)

## 🔒 Security

- XSS prevention via `escapeHtml()` function
- Minimal permissions: `tabs`, `storage` only
- No host permissions required
- No external network requests
- 100% local processing
- Manifest V3 compliant

## 📊 Code Metrics

- **Total Files**: 8 core files
- **Total Lines**: ~1,000 lines (including docs)
- **Code Files**: ~680 lines
- **Dependencies**: 0 (pure vanilla JS)
- **Bundle Size**: ~25KB

## 🎯 Future Enhancements (Optional)

- [ ] Recently closed tabs
- [ ] Tab groups support
- [ ] Window filtering
- [ ] Bookmark search
- [ ] History search
- [ ] Tab actions (close, pin, duplicate)

## 📞 Getting Help in New Conversations

When starting a new conversation about this project, simply say:
> "This is the Search Tabs Extension project at /Users/hopee/Documents/Projects/search_tab_extension"

The AI will automatically read this file and understand the full context.

---

**Last Updated**: 2026-01-20
**Project Status**: ✅ Production Ready
**Version**: 1.1.2
