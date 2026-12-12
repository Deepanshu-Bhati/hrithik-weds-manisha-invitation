// No drawings: shows an optional photo (weddingCard.ganesh.image) with a gentle float/glow, plus an animated mantra.
export default function Ganesh({ data, size = 'md' }) {
  const g = data.weddingCard.ganesh || {}
  return (
    <div className={'ganesh-wrap ' + size}>
      {g.image && <img className="ganesh-img" src={g.image} alt="Lord Ganesha" loading="lazy" />}
      {g.mantra && <p className="mantra">{g.mantra}</p>}
    </div>
  )
}
