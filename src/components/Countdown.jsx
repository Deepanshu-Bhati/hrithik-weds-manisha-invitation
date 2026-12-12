import { useEffect, useState } from 'react'
import { Section } from './ui'
const parts = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); return [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Minutes', Math.floor(s / 60) % 60], ['Seconds', s % 60]] }
export default function Countdown({ data }) {
  const target = new Date(data.events[0].startISO).getTime()
  const [left, setLeft] = useState(target - Date.now())
  useEffect(() => { const t = setInterval(() => setLeft(target - Date.now()), 1000); return () => clearInterval(t) }, [target])
  return (
    <Section id="countdown" eyebrow="Counting down to" title="The Big Day">
      <div className="count" role="timer" aria-live="off">
        {parts(left).map(([l, v]) => (
          <div className="count-card" key={l}><span key={v} className="num">{String(v).padStart(2, '0')}</span><small>{l}</small></div>
        ))}
      </div>
    </Section>
  )
}
