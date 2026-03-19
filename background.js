// Background service worker for Search Tabs Pro extension

// Listen for keyboard command
chrome.commands.onCommand.addListener((command) => {
  if (command === 'search-tabs' || command === '_execute_action') {
    openSearchPalette();
  }
});

// Listen for extension icon click
chrome.action.onClicked.addListener(() => {
  openSearchPalette();
});

// Function to open the search palette
async function openSearchPalette() {
  // Check if a search palette window already exists
  const existingWindows = await chrome.windows.getAll({ populate: true });
  const paletteWindow = existingWindows.find(
    (win) => win.type === 'popup' && win.tabs?.[0]?.url?.includes('popup.html')
  );

  if (paletteWindow) {
    // Focus existing palette window
    chrome.windows.update(paletteWindow.id, { focused: true });
    return;
  }

  // Get the LAST FOCUSED window (not current) - this is the key for multi-monitor
  // getLastFocused returns the window that was most recently focused by user
  const focusedWindow = await chrome.windows.getLastFocused();

  // Calculate centered position relative to focused window
  const width = 700;
  const height = 500;

  // Use focused window's bounds for positioning
  // This ensures popup appears on the same monitor as the focused window
  const winLeft = focusedWindow.left ?? 0;
  const winTop = focusedWindow.top ?? 0;
  const winWidth = focusedWindow.width ?? 1920;
  const winHeight = focusedWindow.height ?? 1080;

  const left = Math.round(winLeft + (winWidth - width) / 2);
  const top = Math.round(winTop + (winHeight - height) / 3);

  // Create new popup window
  chrome.windows.create({
    url: `popup.html?windowId=${focusedWindow.id}`,
    type: 'popup',
    width: width,
    height: height,
    left: left,
    top: top,
    focused: true
  });
}
