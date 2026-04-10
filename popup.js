// Popup script for Search Tabs Pro extension

let allTabs = [];
let filteredTabs = [];
let selectedIndex = 0;

// DOM elements
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('resultsContainer');
const tabCountElement = document.getElementById('tabCount');

// Initialize on load
document.addEventListener('DOMContentLoaded', async () => {
  await loadTheme();
  await loadTabs();
  loadShortcutHint();
  searchInput.focus();
  setupEventListeners();
  setupThemeListener();
  setupWindowBlurListener();
});

// Render shortcut key badges based on actual user-configured shortcut
async function loadShortcutHint() {
  const container = document.getElementById('shortcutKeys');
  if (!container) return;

  try {
    const commands = await chrome.commands.getAll();
    const cmd = commands.find(c => c.name === '_execute_action');
    const shortcut = cmd?.shortcut || '';

    if (!shortcut) {
      container.style.display = 'none';
      return;
    }

    // Map key names to display symbols
    const keySymbols = {
      'Ctrl': '⌃',
      'Command': '⌘',
      'MacCtrl': '⌃',
      'Shift': '⇧',
      'Alt': '⌥',
      'Option': '⌥',
    };

    const keys = shortcut.split('+').map(k => keySymbols[k] || k);
    container.innerHTML = keys.map(k => `<span class="key">${k}</span>`).join('');
  } catch (e) {
    container.style.display = 'none';
  }
}

// Load and apply theme from settings
async function loadTheme() {
  try {
    const result = await chrome.storage.sync.get('settings');
    const settings = result.settings || { theme: 'dark' };
    applyTheme(settings.theme);
  } catch (error) {
    console.error('Error loading theme:', error);
  }
}

// Apply theme to popup
function applyTheme(theme) {
  document.body.classList.remove('light-theme', 'dark-theme');

  if (theme === 'auto') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  } else if (theme === 'light') {
    document.body.classList.add('light-theme');
  } else {
    document.body.classList.add('dark-theme');
  }
}

// Listen for theme changes from settings page
function setupThemeListener() {
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'sync' && changes.settings) {
      const newSettings = changes.settings.newValue;
      if (newSettings && newSettings.theme) {
        applyTheme(newSettings.theme);
      }
    }
  });

  // Also listen to system theme changes (for auto mode)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', async () => {
    const result = await chrome.storage.sync.get('settings');
    const settings = result.settings || { theme: 'dark' };
    if (settings.theme === 'auto') {
      applyTheme('auto');
    }
  });
}

// Setup window blur listener to close popup when clicking outside
function setupWindowBlurListener() {
  window.addEventListener('blur', () => {
    // Close the window when user clicks outside
    window.close();
  });
}

// Load all tabs and sort by MRU (Most Recently Used)
async function loadTabs() {
  try {
    const tabs = await chrome.tabs.query({});

    // Filter out the popup window itself (this extension's popup)
    const filteredOutPopup = tabs.filter(tab => {
      // Exclude popup.html (the extension's own UI)
      return !tab.url.includes('popup.html');
    });

    // Get the source window ID passed from background.js to correctly identify
    // the current tab in multi-window scenarios
    const params = new URLSearchParams(window.location.search);
    const sourceWindowId = parseInt(params.get('windowId'));

    // Find current tab: active tab in the source window (not just any active tab)
    const currentTab = filteredOutPopup.find(
      tab => tab.active && tab.windowId === sourceWindowId
    );

    // Find the most recent audio tab (not including current tab)
    const audioTabs = filteredOutPopup
      .filter(tab => tab.audible && tab.id !== currentTab?.id)
      .sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));
    const mostRecentAudioTab = audioTabs.length > 0 ? audioTabs[0] : null;

    // Find the most recent non-current tab (by ID, not by active flag,
    // since other windows also have active tabs)
    const nonCurrentTabs = filteredOutPopup
      .filter(tab => tab.id !== currentTab?.id)
      .sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));
    const mostRecentNonCurrentTab = nonCurrentTabs.length > 0 ? nonCurrentTabs[0] : null;

    // Determine first tab: audio tab has priority over most recent non-current tab
    const firstTab = mostRecentAudioTab || mostRecentNonCurrentTab;

    // Sort remaining tabs by MRU, excluding the first tab
    const remainingTabs = filteredOutPopup
      .filter(tab => tab.id !== firstTab?.id)
      .sort((a, b) => {
        // Current tab (source window) always goes last (user is already on it)
        const aIsCurrent = a.id === currentTab?.id;
        const bIsCurrent = b.id === currentTab?.id;
        if (aIsCurrent && !bIsCurrent) return 1;
        if (!aIsCurrent && bIsCurrent) return -1;

        // Audio playing tabs come first (among remaining tabs)
        if (a.audible && !b.audible) return -1;
        if (!a.audible && b.audible) return 1;

        // Then sort by lastAccessed time
        return (b.lastAccessed || 0) - (a.lastAccessed || 0);
      });

    // Combine: first tab + remaining tabs
    allTabs = firstTab ? [firstTab, ...remainingTabs] : remainingTabs;

    filteredTabs = [...allTabs];

    // If first tab is audio tab, pre-select the second tab so user can quickly
    // switch to the most recent non-audio tab without skipping over the audio tab
    selectedIndex = (allTabs[0]?.audible && allTabs.length > 1) ? 1 : 0;

    renderTabs();
    updateTabCount();
  } catch (error) {
    console.error('Error loading tabs:', error);
    resultsContainer.innerHTML = '<div class="no-results">Error loading tabs</div>';
  }
}

// Score a fuzzy match of searchChars against text. Returns score or -1 if no match.
function fuzzyScore(searchChars, text) {
  let score = 0;
  let lastMatchIndex = -1;

  for (const char of searchChars) {
    const index = text.indexOf(char, lastMatchIndex + 1);
    if (index === -1) return -1;

    // Consecutive match bonus
    if (lastMatchIndex !== -1 && index === lastMatchIndex + 1) {
      score += 10;
    } else {
      score += 1;
      // Gap penalty: penalize distance between non-consecutive matches
      if (lastMatchIndex !== -1) {
        score -= (index - lastMatchIndex - 1);
      }
    }

    // Word boundary bonus (after space, dot, slash, dash, underscore, or start)
    if (index === 0 || /[\s.\-_\/]/.test(text[index - 1])) {
      score += 5;
    }

    lastMatchIndex = index;
  }

  return score;
}

// Fuzzy search with separate title/URL scoring. URL matches weighted x2.
function fuzzySearch(searchTerm, tabs) {
  if (!searchTerm.trim()) {
    return tabs;
  }

  const searchLower = searchTerm.toLowerCase();
  const searchChars = searchLower.split('');

  // Exact substring bonus value
  const SUBSTRING_BONUS = 20;
  // URL weight multiplier (user remembers domains more than titles)
  const URL_WEIGHT = 2;
  const TITLE_WEIGHT = 1;

  const results = tabs.map(tab => {
    const title = (tab.title || '').toLowerCase();
    const url = (tab.url || '').toLowerCase();

    // Score title and URL separately
    const titleScore = fuzzyScore(searchChars, title);
    const urlScore = fuzzyScore(searchChars, url);

    // No match in either
    if (titleScore === -1 && urlScore === -1) return null;

    // Add substring bonus if search term appears as exact substring
    let titleTotal = titleScore !== -1
      ? (titleScore + (title.includes(searchLower) ? SUBSTRING_BONUS : 0)) * TITLE_WEIGHT
      : -1;
    let urlTotal = urlScore !== -1
      ? (urlScore + (url.includes(searchLower) ? SUBSTRING_BONUS : 0)) * URL_WEIGHT
      : -1;

    // Use the best score between title and URL
    const score = Math.max(titleTotal, urlTotal);

    return { tab, score };
  })
  .filter(result => result !== null)
  .sort((a, b) => {
    // Sort purely by relevance score when searching
    if (b.score !== a.score) return b.score - a.score;

    // Tie-break by lastAccessed
    return (b.tab.lastAccessed || 0) - (a.tab.lastAccessed || 0);
  })
  .map(result => result.tab);

  return results;
}

// Highlight matched characters in text
function highlightMatches(text, searchTerm) {
  if (!searchTerm.trim()) {
    return escapeHtml(text);
  }

  const searchLower = searchTerm.toLowerCase();
  const textLower = text.toLowerCase();
  const searchChars = searchLower.split('');

  let result = '';
  let lastIndex = 0;
  let searchCharIndex = 0;

  for (let i = 0; i < text.length && searchCharIndex < searchChars.length; i++) {
    if (textLower[i] === searchChars[searchCharIndex]) {
      // Add text before match
      result += escapeHtml(text.substring(lastIndex, i));
      // Add highlighted match
      result += `<span class="highlight">${escapeHtml(text[i])}</span>`;
      lastIndex = i + 1;
      searchCharIndex++;
    }
  }

  // Add remaining text
  result += escapeHtml(text.substring(lastIndex));

  return result;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Render tabs in the results container
function renderTabs() {
  if (filteredTabs.length === 0) {
    resultsContainer.innerHTML = '<div class="no-results">No tabs found</div>';
    return;
  }

  const searchTerm = searchInput.value;

  resultsContainer.innerHTML = filteredTabs.map((tab, index) => {
    const isSelected = index === selectedIndex;
    const faviconUrl = tab.favIconUrl || '';
    const title = tab.title || 'Untitled';
    const url = tab.url || '';

    // Get domain from URL
    let domain = '';
    try {
      domain = new URL(url).hostname;
    } catch (e) {
      domain = url;
    }

    return `
      <div class="tab-item ${isSelected ? 'selected' : ''}" data-index="${index}" data-tab-id="${tab.id}">
        ${faviconUrl
          ? `<img src="${faviconUrl}" class="tab-favicon" alt="">`
          : `<div class="tab-favicon default">🌐</div>`
        }
        <div class="tab-content">
          <div class="tab-title">${highlightMatches(title, searchTerm)}</div>
          <div class="tab-url">${highlightMatches(domain, searchTerm)}</div>
        </div>
        <div class="tab-indicators">
          ${tab.audible ? `
            <svg class="audio-indicator" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 2a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-1 0v-11A.5.5 0 0 1 8 2zM5 5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-1 0v-5A.5.5 0 0 1 5 5zm6 0a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-1 0v-5A.5.5 0 0 1 11 5zm-8 2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1A.5.5 0 0 1 3 7zm10 0a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1A.5.5 0 0 1 13 7z"/>
            </svg>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');

  // Scroll selected item into view
  scrollToSelected();
}

// Update tab count in footer
function updateTabCount() {
  const total = allTabs.length;
  const filtered = filteredTabs.length;

  if (filtered === total) {
    tabCountElement.textContent = `${total} tabs`;
  } else {
    tabCountElement.textContent = `${filtered} of ${total} tabs`;
  }
}

// Scroll selected item into view
function scrollToSelected() {
  const selectedElement = resultsContainer.querySelector('.tab-item.selected');
  if (selectedElement) {
    selectedElement.scrollIntoView({ block: 'nearest' });
  }
}

// Setup event listeners
function setupEventListeners() {
  // Search input
  searchInput.addEventListener('input', handleSearch);

  // Keyboard navigation
  document.addEventListener('keydown', handleKeyboard);

  // Hide broken favicon images (error doesn't bubble, must use capture)
  resultsContainer.addEventListener('error', (e) => {
    if (e.target.classList.contains('tab-favicon') && e.target.tagName === 'IMG') {
      const defaultIcon = document.createElement('div');
      defaultIcon.className = 'tab-favicon default';
      defaultIcon.textContent = '🌐';
      e.target.replaceWith(defaultIcon);
    }
  }, true);

  // Click on tab items
  resultsContainer.addEventListener('click', (e) => {
    const tabItem = e.target.closest('.tab-item');
    if (tabItem) {
      const index = parseInt(tabItem.dataset.index);
      selectedIndex = index;
      switchToTab(filteredTabs[index]);
    }
  });

  // Settings button
  const settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn) {
    settingsBtn.addEventListener('click', () => {
      chrome.runtime.openOptionsPage();
    });
  }
}

// Handle search input
function handleSearch() {
  const searchTerm = searchInput.value;
  filteredTabs = fuzzySearch(searchTerm, allTabs);
  selectedIndex = 0; // Reset selection to top
  renderTabs();
  updateTabCount();
}

// Handle keyboard events
function handleKeyboard(e) {
  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, filteredTabs.length - 1);
      renderTabs();
      break;

    case 'ArrowUp':
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      renderTabs();
      break;

    case 'Enter':
      e.preventDefault();
      if (filteredTabs[selectedIndex]) {
        switchToTab(filteredTabs[selectedIndex]);
      }
      break;

    case 'Escape':
      e.preventDefault();
      window.close();
      break;
  }
}

// Switch to selected tab
async function switchToTab(tab) {
  try {
    // Activate the tab
    await chrome.tabs.update(tab.id, { active: true });

    // Focus the window containing the tab
    await chrome.windows.update(tab.windowId, { focused: true });

    // Close the palette
    window.close();
  } catch (error) {
    console.error('Error switching to tab:', error);
  }
}
