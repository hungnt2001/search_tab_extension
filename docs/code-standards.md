# Code Standards

## General Principles

- **YAGNI** (You Aren't Gonna Need It)
- **KISS** (Keep It Simple, Stupid)
- **DRY** (Don't Repeat Yourself)

## File Naming

- Use **kebab-case** for all files
- Descriptive names (e.g., `popup.js`, `settings.html`, `project-overview.md`)
- Core files: Short and clear
- Module files: Long descriptive names OK (e.g., `tab-search-fuzzy-algorithm.js`)

## Code Style

### JavaScript

```javascript
// Use async/await, not callbacks
async function loadTabs() {
  const tabs = await chrome.tabs.query({});
}

// Arrow functions for callbacks
tabs.filter(tab => !tab.url.includes('popup.html'));

// Descriptive variable names
const filteredOutPopup = tabs.filter(...);
const selectedIndex = 0;

// Comments for complex logic
// Filter out the popup window itself (this extension's popup)
const filteredOutPopup = tabs.filter(tab => {
  return !tab.url.includes('popup.html');
});
```

### CSS

```css
/* Use CSS variables for theming */
:root {
  --bg-primary: rgba(30, 30, 30, 0.95);
  --text-primary: #ffffff;
}

/* BEM-style naming for classes */
.search-container { }
.search-input-wrapper { }
.tab-item { }
.tab-item.selected { }

/* Group related properties */
.element {
  /* Layout */
  display: flex;
  padding: 12px;

  /* Visual */
  background: var(--bg-primary);
  border-radius: 8px;

  /* Typography */
  font-size: 14px;
  color: var(--text-primary);

  /* Animation */
  transition: all 0.2s;
}
```

### HTML

```html
<!-- Semantic HTML5 -->
<header class="settings-header">
  <h1>Settings</h1>
</header>

<!-- Accessibility attributes -->
<button id="settingsBtn" title="Settings">
  <svg aria-hidden="true">...</svg>
</button>

<!-- Self-closing tags -->
<input type="text" />
<img src="icon.png" alt="" />
```

## Security

### XSS Prevention

```javascript
// ALWAYS escape user input before innerHTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Good
resultsContainer.innerHTML = `<div>${escapeHtml(title)}</div>`;

// Bad (never do this)
resultsContainer.innerHTML = `<div>${title}</div>`;
```

### Permissions

- Request **minimum permissions** needed
- Current: `tabs`, `storage` only
- No `host_permissions` (no access to page content)

## Performance

### Efficiency

```javascript
// Cache DOM queries
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('resultsContainer');

// Avoid repeated calculations
const filteredTabs = fuzzySearch(searchTerm, allTabs);
selectedIndex = 0;
renderTabs(); // Only render once
```

### Bundle Size

- No external dependencies
- Pure vanilla JavaScript
- Minimal CSS (no frameworks)
- Keep files under 500 lines each

## Error Handling

```javascript
// Always wrap async operations
async function loadTabs() {
  try {
    const tabs = await chrome.tabs.query({});
    // ... process tabs
  } catch (error) {
    console.error('Error loading tabs:', error);
    // Show user-friendly error
    resultsContainer.innerHTML = '<div class="no-results">Error loading tabs</div>';
  }
}

// Use optional chaining for safety
const faviconUrl = tab.favIconUrl || '';
const title = tab.title || 'Untitled';
```

## Git Commit Messages

### Format

```
<type>: <short description>

<detailed description>

<breaking changes if any>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `refactor`: Code refactoring
- `style`: CSS/UI changes
- `docs`: Documentation
- `chore`: Maintenance

### Examples

```
feat: add settings page with light/dark theme switcher

- Add settings page with theme selector
- Implement light theme CSS variables
- Add real-time theme sync using chrome.storage
```

```
fix: prevent popup from appearing in search results

Filter out popup.html tabs from search results to avoid
showing the extension's own UI in the tab list.
```

## Code Review

### Before Committing

- [ ] Test all functionality manually
- [ ] Check for console errors
- [ ] Verify no XSS vulnerabilities
- [ ] Ensure proper error handling
- [ ] Confirm theme switching works
- [ ] Test keyboard navigation

### Code Quality

- Functions under 50 lines
- No code duplication
- Clear variable names
- Comments for complex logic
- No unused variables/functions

## Chrome Extension Specific

### Manifest V3

```json
{
  "manifest_version": 3,
  "permissions": ["tabs", "storage"],
  "background": {
    "service_worker": "background.js"
  }
}
```

### Storage

```javascript
// Use chrome.storage.sync for user settings
await chrome.storage.sync.set({ settings });
const result = await chrome.storage.sync.get('settings');

// Listen for changes
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync' && changes.settings) {
    // React to changes
  }
});
```

### Tab API

```javascript
// Query all tabs
const tabs = await chrome.tabs.query({});

// Switch to tab
await chrome.tabs.update(tabId, { active: true });
await chrome.windows.update(windowId, { focused: true });
```

## Testing Checklist

### Functional Testing

- [ ] Open popup with keyboard shortcut
- [ ] Search tabs by title
- [ ] Search tabs by URL
- [ ] Navigate with arrow keys
- [ ] Switch tabs with Enter
- [ ] Close popup with Esc
- [ ] Open settings page
- [ ] Change theme (dark/light/auto)
- [ ] Verify theme syncs in real-time
- [ ] Test with 100+ tabs

### Edge Cases

- [ ] Empty search results
- [ ] No tabs open (should not crash)
- [ ] Very long tab titles
- [ ] Special characters in URLs
- [ ] Audio playing tabs show indicator
- [ ] System theme change (auto mode)

### Browser Compatibility

- [ ] Chrome (latest)
- [ ] Edge (latest)
- [ ] Works on macOS
- [ ] Works on Windows
- [ ] Works on Linux

---

**Remember**: Code quality > features. Ship working code, not broken features.
