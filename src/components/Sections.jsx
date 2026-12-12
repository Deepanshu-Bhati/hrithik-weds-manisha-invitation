import { Section, Flower } from './ui'
export function VenueSection({ data }) {
  const list = data.venues?.length ? data.venues : [data.venue]
  return (
    <Section id="venue" eyebrow="Where" title="The Venue">
      <div className="venues">
        {list.map((v, i) => (
          <div className="venue" key={i}>
            {v.eventTitle && <p className="eyebrow">{v.eventTitle}</p>}
            <h3>{v.name}</h3>
            {(v.date || v.time) && <p className="venue-when">{[v.date, v.time].filter(Boolean).join(' · ')}</p>}
            <p className="addr">{v.address}</p>
            <iframe title={`Map of ${v.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(v.address || v.name)}&output=embed`} />
            <a className="btn small" href={v.mapsUrl} target="_blank" rel="noreferrer">Get Directions</a>
          </div>
        ))}
      </div>
    </Section>
  )
}
export function BlessingSection({ data }) {
  const b = data.blessing
  return (
    <Section id="blessing" eyebrow="Blessings" className="blessing">
      <blockquote className="quote">{b.quote}</blockquote>
      <p className="translation">{b.translation}</p>
    </Section>
  )
}
export function RSVPSection({ data }) {
  return (
    <Section id="rsvp" eyebrow="Kindly respond" title="RSVP">
      <div className="rsvp">
        {data.rsvp.contacts.map((c) => (
          <div className="contact" key={c.name}>
            <h3>{c.name}</h3><p>{c.phone}</p>
            <div className="actions">
              <a className="btn small" href={c.tel}>Call Now</a>
              <a className="btn small wa" href={c.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
export function WeddingFooter({ data }) {
  return (
    <footer className="footer">
      <div className="florals"><Flower size={46} /><Flower size={30} /><Flower size={46} /></div>
      <h2 className="script big">{data.couple.groom} &amp; {data.couple.bride}</h2>
      <p className="hash">{data.couple.hashtag}</p>
      <p className="wishes">{data.familyWishes}</p>
    </footer>
  )
}
