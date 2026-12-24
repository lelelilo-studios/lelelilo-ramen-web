const { default: init, Band, make_sound, shape_line } = await import(`./pkg/ramen.js${new URL(import.meta.url).search}`);
const bands = new Map();
let ready;
const send = (what, clip) => postMessage({ ...what, clip }, clip.channels.map(c => c.buffer));
onmessage = async ({ data }) => {
if (data.open) { ready = init({ module_or_path: data.open }); return; }
await ready;
if (data.sound !== undefined) send({ key: `s${data.sound}_${data.variant}`, sound: data.sound }, make_sound(data.sound, data.variant));
else if (data.line) send({ key: data.line }, shape_line(data.line, data.samples, data.rate));
else if (data.close) { bands.get(data.close)?.free(); bands.delete(data.close); }
else {
if (data.band) bands.set(data.band, new Band(data.song, data.seed));
const key = data.band ?? data.bar, band = bands.get(key);
if (band) send({ bar: key }, band.bar());
}
};
