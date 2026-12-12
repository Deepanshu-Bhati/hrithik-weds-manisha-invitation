// Background music + a soft chime. Music starts from the "Open Invitation" tap (browsers require a user gesture).
let audio = null, cfg = null, playing = false, wasPlaying = false
const subs = new Set()
const emit = () => subs.forEach((f) => f())
export const subscribe = (f) => { subs.add(f); return () => subs.delete(f) }
export const isPlaying = () => playing
export const hasMusic = () => !!audio
export function initMusic(c) {
  if (audio || !c?.src) return
  cfg = c
  audio = new Audio(c.src)
  audio.loop = true; audio.preload = 'auto'; audio.volume = c.volume ?? 0.5
  audio.addEventListener('error', () => { audio = null; playing = false; emit() })
  document.addEventListener('visibilitychange', () => {
    if (!audio) return
    if (document.hidden) { wasPlaying = playing; audio.pause() } else if (wasPlaying) audio.play().catch(() => {})
  })
}
export function playMusic() {
  if (!audio) return
  audio.play().then(() => { playing = true; emit() }).catch(() => { playing = false; emit() })
}
export function toggleMusic() {
  if (!audio) return
  if (playing) { audio.pause(); playing = false; wasPlaying = false; emit() } else playMusic()
}
export function chime() {
  if (cfg && cfg.chime === false) return
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * 0.14
      o.type = 'sine'; o.frequency.value = f
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4)
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 1.5)
    })
    setTimeout(() => ctx.close(), 2500)
  } catch { /* sound is optional */ }
}
