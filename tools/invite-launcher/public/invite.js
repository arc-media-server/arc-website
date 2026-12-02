export function readInvite(fragment) {
  if (!fragment.startsWith('#') || fragment.length > 4096) return null;
  try {
    const destination = new URL(decodeURIComponent(fragment.slice(1)));
    if (destination.protocol !== 'https:' || destination.hostname === 'app.arcmediaserver.org' ||
        destination.username || destination.password || destination.search || destination.hash ||
        !/^\/invite\/[A-Za-z0-9_-]{43}\/?$/.test(destination.pathname)) return null;
    return destination;
  } catch {
    return null;
  }
}

if (typeof document !== 'undefined') {
  const invite = readInvite(location.hash);
  if (invite) {
    document.querySelector('#server').textContent = invite.host;
    document.querySelector('#continue').href = invite.href;
    document.querySelector('#invite').hidden = false;
    history.replaceState(null, '', location.pathname);
  } else {
    document.querySelector('#invalid').hidden = false;
  }
}
