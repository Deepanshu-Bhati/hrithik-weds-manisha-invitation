import { useEffect, useRef } from 'react'
import { fmtDate } from '../lib/format'
import Ganesh from './Ganesh'
export default function WeddingHero({ data }) {
  const ref = useRef(null)
  useEffect(() => {
    let raf
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => ref.current?.style.setProperty('--py', window.scrollY * 0.15 + 'px')) }
    window.addEventListener('scroll', on, { passive: true })
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf) }
  }, [])
  return (
    <header id="home" className="hero" ref={ref}>
      <div className="hero-bg"><img src={data.hero.background} alt="" /></div>
      <div className="hero-inner">
        <Ganesh data={data} size="sm" />
        <p className="eyebrow">THE WEDDING CELEBRATION</p>
        <h1 className="script big">{data.couple.groom}</h1>
        <p className="with">WITH</p>
        <h1 className="script big">{data.couple.bride}</h1>
        <p className="date">{fmtDate(data.events[0].startISO)}</p>
        <p className="hash">{data.couple.hashtag}</p>
      </div>
    </header>
  )
}
