# Search Tabs Pro - Project Overview

## 📋 Project Summary

**Name**: Search Tabs Pro
**Type**: Chrome/Edge Extension (Manifest V3)
**Purpose**: Custom tab search with MRU sorting, fuzzy search, and keyboard navigation
**Tech Stack**: Vanilla JavaScript, HTML, CSS
**Target**: macOS (primary), Windows/Linux (compatible)

## 🎯 Core Features

1. **Tab Search Interface**
   - Spotlight-style centered modal popup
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
   - Real-time sync across all popups

5. **Settings Page**
   - Theme selector
   - Keyboard shortcuts customization
   - Settings persist via `chrome.storage.sync`

## 📁 File Structure

```
search_tab_extension/
├── manifest.json           # Extension config (Manifest V3)
├── background.js          # Service worker (keyboard shortcuts, popup)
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
- Permissions: `tabs`, `storage`
- Service worker: `background.js`
- Options page: `settings.html`
- Commands: Two keyboard shortcuts

### Theme Implementation
- CSS variables for colors
- `body.light-theme` class for light mode
- `chrome.storage.sync` for persistence
- `chrome.storage.onChanged` for real-time sync

### Tab Filtering
- Filters out extension's own popup (`popup.html`)
- Audio tabs prioritized via `tab.audible`
- Sorts by `tab.lastAccessed` timestamp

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

### Latest Commit (c5b1c60)
- Added settings page with theme switcher
- Implemented light/dark/auto themes
- Added real-time theme sync
- Fixed popup showing in search results
- Added settings button to popup

### Previous Commit (352ddc1)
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
2. **Edge Cases**:
   - Empty search results with keyboard nav (minor)
   - Rapid palette opening could create duplicates (low probability)

## 🔒 Security

- XSS prevention via `escapeHtml()` function
- Minimal permissions (only `tabs` and `storage`)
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

**Last Updated**: 2026-01-16
**Project Status**: ✅ Production Ready
**Version**: 1.0.0
