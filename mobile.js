const root = document.documentElement;
const want = document.querySelector('meta[name="game-orientation"]')?.content || 'portrait';
const standalone = () => matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const request = root.requestFullscreen || root.webkitRequestFullscreen;
const quiet = new URLSearchParams(location.search).has('capture');
let lock = null;
async function awake() {
try { if (navigator.wakeLock && document.visibilityState === 'visible' && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } } catch {  }
}
async function full() {
if (quiet || standalone() || isFull()) { awake(); return; }
try {
if (request) {
await request.call(root, { navigationUI: 'hide' });
try { await screen.orientation.lock(want); } catch {  }
}
} catch {  }
awake();
}
for (const type of ['pointerup', 'touchend', 'click']) addEventListener(type, full, { passive: true });
document.addEventListener('visibilitychange', awake);
for (const type of ['gesturestart', 'contextmenu', 'dblclick']) document.addEventListener(type, e => e.preventDefault());
document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
const iphone = /iPhone|iPod/.test(navigator.userAgent);
if (iphone && !standalone() && !request && !quiet) {
let seen = false; try { seen = !!localStorage.getItem('fullscreen-note'); } catch {  }
if (!seen) addEventListener('lelelilo-ready', () => {
const note = document.createElement('div');
note.id = 'fullscreen-note';
note.textContent = 'For full screen: Share, then Add to Home Screen';
note.addEventListener('pointerup', () => note.remove());
document.body.append(note);
setTimeout(() => note.remove(), 7000);
try { localStorage.setItem('fullscreen-note', '1'); } catch {  }
}, { once: true });
}
