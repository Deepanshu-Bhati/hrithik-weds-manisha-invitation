import { useState } from 'react'
import { Section, Divider } from './ui'
import Lightbox from './Lightbox'
import Ganesh from './Ganesh'
export default function InvitationCard({ data }) {
  const c = data.weddingCard
  const [open, setOpen] = useState(false)
  return (
    <Section id="invitation" eyebrow="With the blessings of" title="Wedding Invitation">
      <div className="paper">
        <Ganesh data={data} />
        <p className="shloka">{c.shloka.map((l, i) => <span key={i}>{l}</span>)}</p>
        <div className="grand">{c.grandparents.map((g, i) => <div key={i}>{g}</div>)}</div>
        <Divider />
        <p className="msg">{c.message}</p>
        <div className="families">
          <div><h3 className="script">{c.groom.name}</h3><p>{c.groom.parents}</p></div>
          <i>&amp;</i>
          <div><h3 className="script">{c.bride.name}</h3><p>{c.bride.parents}</p></div>
        </div>
      </div>
      {c.scannedImage && <button className="btn ghost" onClick={() => setOpen(true)}>View Original Scanned Card</button>}
      {open && <Lightbox items={[c.scannedImage]} index={0} onClose={() => setOpen(false)} onIndex={() => {}} />}
    </Section>
  )
}
