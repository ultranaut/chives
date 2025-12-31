chrome.action.onClicked.addListener((tab) => {
  if (tab && tab.id && tab.url) {
    const archiveUrl = `https://archive.ph/submit/?url=${encodeURIComponent(tab.url)}`;
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (url) => { window.__ARCHIVE_PH_URL__ = url; },
      args: [archiveUrl],
    }, () => {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["redirect.js"]
      });
    });
  }
});
