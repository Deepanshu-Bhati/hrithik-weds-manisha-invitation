import { useEffect, useState } from 'react'
export default function Lightbox({ items, index, onClose, onIndex }) {
  const [zoom, setZoom] = useState(1)
  const n = items.length
  const go = (d) => onIndex((index + d + n) % n)
  useEffect(() => setZoom(1), [index])
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (n > 1 && e.key === 'ArrowLeft') go(-1)
      if (n > 1 && e.key === 'ArrowRight') go(1)
      if (e.key === '+') setZoom((z) => Math.min(3, z + 0.5))
      if (e.key === '-') setZoom((z) => Math.max(1, z - 0.5))
    }
    document.addEventListener('keydown', k)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = prev }
  })
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={onClose}>
      <button className="lb-btn close" onClick={onClose} aria-label="Close">✕</button>
      {n > 1 && <button className="lb-btn prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous">‹</button>}
      <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
        <img src={items[index]} alt={`Image ${index + 1} of ${n}`} style={{ transform: `scale(${zoom})` }} onClick={() => setZoom((z) => (z > 1 ? 1 : 2))} />
      </div>
      {n > 1 && <button className="lb-btn next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next">›</button>}
      <div className="lb-zoom" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => setZoom((z) => Math.max(1, z - 0.5))} aria-label="Zoom out">−</button>
        <button onClick={() => setZoom((z) => Math.min(3, z + 0.5))} aria-label="Zoom in">+</button>
      </div>
    </div>
  )
}
