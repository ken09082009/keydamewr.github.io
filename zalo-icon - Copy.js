document.addEventListener('DOMContentLoaded', function() {
  const zaloLink = document.getElementById('zaloLink');
  if (zaloLink) {
    const icon = zaloLink.querySelector('i');
    if (icon) {
      icon.classList.remove('fa-zalo');
      icon.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.93 14.57c-.6.6-1.41.93-2.27.93H9.33c-.86 0-1.67-.33-2.27-.93-.6-.6-.93-1.41-.93-2.27V9.33c0-.86.33-1.67.93-2.27.6-.6 1.41-.93 2.27-.93h5.33c.86 0 1.67.33 2.27.93.6.6.93 1.41.93 2.27v5.33c0 .86-.33 1.67-.93 2.27zM12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>';
    }
  }
});