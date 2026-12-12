import { useState } from 'react'
import { Section, Flower } from './ui'
import Lightbox from './Lightbox'
function Tile({ src, i, onOpen }) {
  const [bad, setBad] = useState(false)
  return (
    <button className="tile" onClick={() => !bad && onOpen(i)} aria-label={`Open photo ${i + 1}`} style={{ '--i': i }}>
      {bad ? <span className="ph"><Flower size={56} /></span> : <img src={src} alt={`Wedding photograph ${i + 1}`} loading="lazy" decoding="async" onError={() => setBad(true)} />}
    </button>
  )
}
export default function PhotoGallery({ data }) {
  const [idx, setIdx] = useState(null)
  return (
    <Section id="gallery" eyebrow="Moments" title="Photo Gallery">
      <div className="gallery">{data.gallery.map((s, i) => <Tile key={s} src={s} i={i} onOpen={setIdx} />)}</div>
      {idx !== null && <Lightbox items={data.gallery} index={idx} onIndex={setIdx} onClose={() => setIdx(null)} />}
    </Section>
  )
}
