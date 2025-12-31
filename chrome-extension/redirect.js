// This script will redirect the current page to archive.ph and preserve history
(function() {
  const archiveUrl = window.__ARCHIVE_PH_URL__;
  if (archiveUrl) {
    window.location.href = archiveUrl;
  }
})();
