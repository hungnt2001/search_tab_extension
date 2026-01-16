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
  // Get the current window
  const currentWindow = await chrome.windows.getCurrent();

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

  // Calculate centered position
  const width = 700;
  const height = 500;
  const left = Math.round((currentWindow.width - width) / 2) + (currentWindow.left || 0);
  const top = Math.round((currentWindow.height - height) / 3) + (currentWindow.top || 0);

  // Create new popup window
  chrome.windows.create({
    url: 'popup.html',
    type: 'popup',
    width: width,
    height: height,
    left: left,
    top: top,
    focused: true
  });
}
