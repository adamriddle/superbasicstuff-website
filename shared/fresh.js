// Browsers keep a page for 10 minutes. This asks the server for the current one, and reloads once if this copy is old.
{
  const tag = 'meta[name="build"]', mine = document.querySelector(tag)?.content;
  if (mine) fetch(location.pathname, {cache: 'no-cache'}).then(r => r.ok ? r.text() : '').then(html => {
    const now = new DOMParser().parseFromString(html, 'text/html').querySelector(tag)?.content;
    if (!now || now === mine) return;
    if (sessionStorage.getItem('sbs-build') === now) return; // already tried, never loop
    sessionStorage.setItem('sbs-build', now);
    location.reload();
  }).catch(() => {});
}
