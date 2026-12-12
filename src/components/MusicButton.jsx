import { useSyncExternalStore } from 'react'
import { subscribe, isPlaying, hasMusic, toggleMusic } from '../lib/music'
export default function MusicButton() {
  const on = useSyncExternalStore(subscribe, isPlaying)
  const ok = useSyncExternalStore(subscribe, hasMusic)
  if (!ok) return null
  return (
    <button className={'music-btn' + (on ? ' on' : '')} onClick={toggleMusic} aria-pressed={on} aria-label={on ? 'Mute music' : 'Play music'}>
      <i /><i /><i /><i />
    </button>
  )
}
