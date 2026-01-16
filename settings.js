// Settings page script

// DOM elements
const themeSelect = document.getElementById('theme-select');
const customizeShortcutsBtn = document.getElementById('customize-shortcuts');
const resetSettingsBtn = document.getElementById('reset-settings');
const closeSettingsBtn = document.getElementById('close-settings');

// Default settings
const DEFAULT_SETTINGS = {
  theme: 'dark'
};

// Initialize on load
document.addEventListener('DOMContentLoaded', async () => {
  await loadSettings();
  setupEventListeners();
});

// Load settings from chrome.storage
async function loadSettings() {
  try {
    const result = await chrome.storage.sync.get('settings');
    const settings = result.settings || DEFAULT_SETTINGS;

    // Apply theme
    applyTheme(settings.theme);

    // Update UI
    themeSelect.value = settings.theme;
  } catch (error) {
    console.error('Error loading settings:', error);
  }
}

// Save settings to chrome.storage
async function saveSettings(settings) {
  try {
    await chrome.storage.sync.set({ settings });
    console.log('Settings saved:', settings);
  } catch (error) {
    console.error('Error saving settings:', error);
  }
}

// Apply theme
function applyTheme(theme) {
  // Remove existing theme classes
  document.body.classList.remove('light-theme', 'dark-theme');

  if (theme === 'auto') {
    // Use system preference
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

// Setup event listeners
function setupEventListeners() {
  // Theme change
  themeSelect.addEventListener('change', async (e) => {
    const theme = e.target.value;
    applyTheme(theme);

    // Save to storage
    const settings = { theme };
    await saveSettings(settings);
  });

  // Customize shortcuts button
  customizeShortcutsBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
  });

  // Reset settings button
  resetSettingsBtn.addEventListener('click', async () => {
    if (confirm('Reset all settings to defaults?')) {
      await saveSettings(DEFAULT_SETTINGS);
      await loadSettings();
    }
  });

  // Close settings button
  closeSettingsBtn.addEventListener('click', () => {
    window.close();
  });

  // Listen to system theme changes (for auto mode)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', async () => {
    const result = await chrome.storage.sync.get('settings');
    const settings = result.settings || DEFAULT_SETTINGS;
    if (settings.theme === 'auto') {
      applyTheme('auto');
    }
  });
}
