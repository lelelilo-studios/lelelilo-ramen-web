const SAVED = 'lelelilo-ramen', PLACE = 'lelelilo-ramen-place';
const NAMES = ['alley', 'station', 'harbour', 'festival', 'snow'];
const files = new Map();
const canvas = document.getElementById('lelelilo');
let game = null, table = null, build = '', worker = null;
const get = key => { try { return localStorage.getItem(key); } catch { return null; } };
const put = (key, value) => { try { localStorage.setItem(key, value); } catch {  } };
async function fetched(url, got) {
for (let tries = 0; ; tries++) {
let mine = 0;
try {
const res = await fetch(`./${url}?v=${build}`);
if (!res.ok) throw new Error(`Could not download the game (${res.status})`);
const reader = res.body.getReader(), parts = [];
let size = 0;
for (;;) {
const { done, value } = await reader.read();
if (done) break;
parts.push(value); size += value.length; mine += value.length; got?.(value.length);
}
const all = new Uint8Array(size);
let at = 0;
for (const p of parts) { all.set(p, at); at += p.length; }
return all;
} catch (e) {
got?.(-mine);
if (tries >= 3) throw e;
await new Promise(r => setTimeout(r, 600 * 2 ** tries));
}
}
}
export async function start(id, sizes, progress) {
build = id;
const first = Math.min(4, Math.max(0, Number(get(PLACE)) || 0));
const need = { wasm: 'pkg/ramen_bg.wasm', core: 'core.pak', pictures: 'pictures.webp', [`place${first}`]: `${NAMES[first]}.pak` };
const whole = Object.values(need).reduce((n, url) => n + (sizes[url] || 0), 0) || 6e6;
let have = 0;
const got = n => { have += n; progress(Math.min(1, have / whole)); };
const [glue, module] = await Promise.all([
import(`./pkg/ramen.js?v=${build}`),
fetched(need.wasm, got).then(b => WebAssembly.compile(b)),
...Object.entries(need).filter(([k]) => k !== 'wasm').map(async ([k, url]) => files.set(k, await fetched(url, got))),
]);
game = glue;
addEventListener('lelelilo-ready', () => { files.clear(); rest(module, first); }, { once: true });
await glue.default({ module_or_path: module });
}
async function rest(module, first) {
try {
table = game.sound_table();
worker = new Worker(`./band.js?v=${build}`, { type: 'module' });
worker.onmessage = heard;
worker.postMessage({ open: module });
unpack(await fetched('sound.pak'));
} catch (e) { console.warn('no sound:', e); }
for (let i = 0; i < NAMES.length; i++) {
if (i !== first) try { game.place_arrived(i, await fetched(`${NAMES[i]}.pak`)); } catch (e) { console.warn(NAMES[i], e); }
}
}
const clips = new Map();
let ctx = null, bus = null;
let volume = { music: 1, effects: 1 }, tune = { song: -1, gain: 1 };
const wishes = new Map(), loops = new Map(), decks = new Map(), speaking = new Map();
let seeds = 0, quietAt = 0, guestsAt = 0;
const buffer = clip => {
const b = new AudioBuffer({ length: Math.max(1, clip.channels[0].length), numberOfChannels: clip.channels.length, sampleRate: clip.rate });
clip.channels.forEach((c, i) => b.copyToChannel(c, i));
return b;
};
function resampled(clip, rate) {
if (clip.rate === rate) return clip;
const step = clip.rate / rate;
return {
rate,
channels: clip.channels.map(c => Float32Array.from({ length: Math.floor((c.length - 1) / step) }, (_, i) => {
const at = i * step, k = Math.floor(at);
return (c[k] + (c[k + 1] - c[k]) * (at - k)) * step;
})),
};
}
async function unpack(pak) {
const read = new DataView(pak.buffer, pak.byteOffset, pak.byteLength), text = new TextDecoder();
const all = [];
let at = 4;
for (let n = read.getUint32(0, true); n > 0; n--) {
const long = read.getUint16(at, true), name = text.decode(pak.subarray(at + 2, at + 2 + long)), size = read.getUint32(at + 2 + long, true);
at += 6 + long;
all.push([name, pak.slice(at, at + size).buffer]);
at += size;
}
const reader = new OfflineAudioContext(1, 1, 48000);
const index = new Map(table.sounds.map((s, i) => [s.name, i]));
const files = new Set();
all.sort((a, b) => a[1].byteLength - b[1].byteLength);
for (const [name, bytes] of all) {
const voice = name.startsWith('voice/'), base = name.slice(name.indexOf('/') + 1).replace(/\.ogg$/, '');
const cut = base.lastIndexOf('_'), sound = index.get(base.slice(0, cut));
const key = voice ? base : `s${sound}_${base.slice(cut + 1)}`;
if (!voice && sound === undefined) continue;
try {
const b = await reader.decodeAudioData(bytes);
files.add(key);
if (voice) worker.postMessage({ line: base, samples: b.getChannelData(0).slice(), rate: b.sampleRate });
else { clips.set(key, b); wake(sound); }
} catch {  }
}
table.sounds.forEach((s, i) => {
for (let v = 0; v < s.variants; v++) if (!files.has(`s${i}_${v}`)) worker.postMessage({ sound: i, variant: v });
});
}
function heard({ data }) {
if (data.key) { clips.set(data.key, buffer(data.clip)); if (data.sound !== undefined) wake(data.sound); }
if (data.bar !== undefined) barCame(data.bar, buffer(data.clip));
}
function open() {
if (ctx || !table) return;
ctx = new AudioContext({ latencyHint: 'interactive' });
const gain = (v, to) => { const g = new GainNode(ctx, { gain: v }); g.connect(to); return g; };
const last = gain(1, ctx.destination), T = 20 * Math.log10(table.LIMIT);
last.gain.value = 10 ** (0.6 * (T - T / 20) / 20);
const limiter = new DynamicsCompressorNode(ctx, { threshold: T, ratio: 20, knee: 0, attack: 0.002, release: table.LIMIT_RELEASE });
limiter.connect(last);
const master = gain(table.MASTER, limiter);
const room = new ConvolverNode(ctx, { disableNormalization: true, buffer: buffer(resampled(game.room(), ctx.sampleRate)) });
room.connect(master);
const loud = gain(volume.effects, master), radio = gain(volume.music * table.MUSIC, master);
bus = {
loud, radio,
effects: gain(table.EFFECTS, loud), ambience: gain(table.AMBIENCE, loud), voice: gain(table.VOICE, loud), music: gain(1, radio),
};
bus.guests = gain(1, bus.voice);
const send = (from, much) => { const g = gain(much, room); from.connect(g); return g; };
bus.roomEffects = send(bus.effects, table.ROOM_EFFECTS * volume.effects);
bus.roomVoice = send(bus.voice, table.ROOM_VOICE * volume.effects);
bus.roomMusic = send(bus.music, table.ROOM_MUSIC * table.MUSIC * volume.music);
for (const s of wishes.keys()) wake(s);
music(tune.song, tune.gain);
setInterval(radioOn, 250);
}
const glide = (param, to, time, at = ctx.currentTime) => param.setTargetAtTime(to, at, time);
function source(b, gain, pan, rate, to) {
const s = new AudioBufferSourceNode(ctx, { buffer: b, playbackRate: rate });
const g = new GainNode(ctx, { gain }), p = new StereoPannerNode(ctx, { pan: Math.max(-1, Math.min(1, pan)) });
s.connect(g).connect(p).connect(to);
return { s, g, p };
}
function wake(sound) {
const wish = wishes.get(sound), b = clips.get(`s${sound}_0`);
if (!ctx || !wish || !b || loops.has(sound) || wish[0] <= 0) return;
const info = table.sounds[sound];
const l = source(b, 0, wish[1], wish[2], info.ambience ? bus.ambience : bus.effects);
l.s.loop = true;
const long = info.seconds ?? b.duration;
if (b.duration > long + table.margin) { l.s.loopStart = table.margin; l.s.loopEnd = table.margin + long; }
l.s.start(ctx.currentTime, l.s.loopStart + (sound * 0.37) % Math.max(0.1, long * 0.9));
glide(l.g.gain, wish[0], table.GLIDE);
loops.set(sound, l);
}
function music(song, gain) {
tune = { song, gain };
if (!ctx) return;
for (const [key, d] of decks) {
glide(d.gain.gain, d.song === song ? gain : 0, table.CROSSFADE);
if (d.song !== song && !d.over) d.over = ctx.currentTime + 5;
if (d.song === song) d.over = 0;
if (d.over && d.over < ctx.currentTime) { d.gain.disconnect(); decks.delete(key); }
}
if (song >= 0 && ![...decks.values()].some(d => d.song === song)) {
const key = ++seeds, g = new GainNode(ctx, { gain: decks.size ? 0 : gain });
g.connect(bus.music);
glide(g.gain, gain, table.CROSSFADE);
decks.set(key, { song, gain: g, next: 0, waiting: true, over: 0 });
worker.postMessage({ band: key, song, seed: (Date.now() / 1000 & 0xffff) + key });
}
}
function radioOn() {
if (!ctx || ctx.state !== 'running') return;
for (const [key, d] of decks) {
if (d.over && d.over < ctx.currentTime) { d.gain.disconnect(); decks.delete(key); worker.postMessage({ close: key }); }
else if (!d.waiting && d.next - ctx.currentTime < 2.5) { d.waiting = true; worker.postMessage({ bar: key }); }
}
}
function barCame(key, b) {
const d = decks.get(key);
if (!d || !ctx) return;
d.waiting = false;
if (d.next < ctx.currentTime + 0.03) d.next = ctx.currentTime + 0.08;
const s = new AudioBufferSourceNode(ctx, { buffer: b });
s.connect(d.gain);
s.start(d.next);
d.next += b.length / b.sampleRate;
radioOn();
}
function say(id, gain, pan) {
const b = clips.get(id);
if (!ctx || !b) return;
const now = ctx.currentTime, hero = !id.startsWith('guest_'), who = hero ? 'hero' : id.slice(0, 7);
const before = speaking.get(who);
if (before) { before.g.gain.cancelScheduledValues(now); before.g.gain.setValueAtTime(before.g.gain.value, now); before.g.gain.linearRampToValueAtTime(0, now + table.VOICE_CUT); }
const v = source(b, gain, pan, 1, hero ? bus.voice : bus.guests);
v.s.start();
speaking.set(who, v);
v.s.onended = () => { if (speaking.get(who) === v) speaking.delete(who); };
const make = (param, down, until) => { param.cancelScheduledValues(now); glide(param, down, table.DUCK_DOWN); glide(param, 1, table.DUCK_UP, until + table.DUCK_HOLD); };
quietAt = Math.max(quietAt, now + b.duration);
make(bus.music.gain, table.DUCK_MUSIC, quietAt);
bus.ambience.gain.cancelScheduledValues(now);
glide(bus.ambience.gain, table.AMBIENCE * table.DUCK_AMBIENCE, table.DUCK_DOWN);
glide(bus.ambience.gain, table.AMBIENCE, table.DUCK_UP, quietAt + table.DUCK_HOLD);
if (hero) { guestsAt = now + b.duration; make(bus.guests.gain, table.DUCK_GUESTS, guestsAt); }
}
window.lelelilo = {
file: name => files.get(name),
play(sound, variant, gain, pan, rate, delay) {
const b = clips.get(`s${sound}_${variant % table?.sounds[sound].variants}`);
if (!ctx || !b || ctx.state !== 'running') return;
source(b, gain, pan, rate, table.sounds[sound].ambience ? bus.ambience : bus.effects).s.start(ctx.currentTime + delay);
},
say,
loop(sound, gain, pan, rate) {
wishes.set(sound, [gain, pan, rate]);
const l = loops.get(sound);
if (!l) return wake(sound);
glide(l.g.gain, gain, table.GLIDE); glide(l.p.pan, pan, table.GLIDE); glide(l.s.playbackRate, rate, table.GLIDE);
},
music,
volume(m, e) {
volume = { music: m, effects: e };
if (!ctx) return;
glide(bus.loud.gain, e, table.GLIDE); glide(bus.radio.gain, m * table.MUSIC, table.GLIDE);
glide(bus.roomEffects.gain, table.ROOM_EFFECTS * e, table.GLIDE); glide(bus.roomVoice.gain, table.ROOM_VOICE * e, table.GLIDE);
glide(bus.roomMusic.gain, table.ROOM_MUSIC * table.MUSIC * m, table.GLIDE);
},
buzz(pattern) { if (navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) try { navigator.vibrate([...pattern]); } catch {  } },
save(text, place) { put(SAVED, text); put(PLACE, String(place)); },
saved: () => get(SAVED) ?? undefined,
insets() {
const s = getComputedStyle(document.getElementById('safe'));
return new Float32Array([parseFloat(s.paddingTop) || 0, parseFloat(s.paddingBottom) || 0]);
},
checked(fingers, state) { (window.__lelelilo_fingers ??= []).push(...fingers); window.__lelelilo_state = state; },
sounds: () => ({ state: ctx?.state, clips: clips.size, loops: loops.size, decks: decks.size }),
};
const unlock = () => { open(); if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume(); };
for (const type of ['pointerdown', 'pointerup', 'touchend']) addEventListener(type, unlock, { passive: true });
document.addEventListener('visibilitychange', () => {
if (document.hidden) { game?.page_hidden(); ctx?.suspend(); } else ctx?.resume();
});
const fingers = new Map();
let count = 0;
function finger(e, phase) {
if (phase === 0) { fingers.set(e.pointerId, ++count); try { canvas.setPointerCapture(e.pointerId); } catch {  } }
const id = fingers.get(e.pointerId);
if (id === undefined || !game) return;
if (phase > 1) fingers.delete(e.pointerId);
const r = canvas.getBoundingClientRect();
game.finger(id, phase, (e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height);
}
['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach((type, phase) => canvas.addEventListener(type, e => finger(e, phase)));
