# Archive.ph Submitter Chrome Extension

This extension adds a toolbar button to Chrome/Brave that lets you quickly submit the current page to [archive.ph](https://archive.ph) for archiving or viewing.

## Features
- Click the extension button to archive the current tab’s page on archive.ph
- Loads the archive page in the same tab, preserving the original page in your history (so the back button works)
- Minimal, privacy-respecting: no data is sent anywhere except archive.ph

## How it works
- On click, the extension injects a script into the current tab that redirects to `https://archive.ph/submit/?url=...` using `window.location.href`, so the original page remains in your browser history.
- Uses a simple red lowercase "a" icon in a Futura-like style.

## Installation
1. Clone or download this repository.
2. In Chrome/Brave, go to `chrome://extensions`.
3. Enable "Developer mode" (top right).
4. Click "Load unpacked" and select the `chrome-extension` folder.

## Development
- Main files:
  - `chrome-extension/manifest.json`: Extension configuration
  - `chrome-extension/background.js`: Handles button click and script injection
  - `chrome-extension/redirect.js`: Redirects the page to archive.ph
  - `chrome-extension/icon.svg` and PNGs: Extension icon

## Customization
- To change the icon, replace the SVG/PNGs in the `chrome-extension` folder.
- To change the archive service, update the URL in `background.js`.

## License
MIT
