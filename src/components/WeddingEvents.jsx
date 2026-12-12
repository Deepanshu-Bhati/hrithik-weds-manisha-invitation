import { Section } from './ui'
import { fmtDate, fmtDay, fmtTime, calendarUrl } from '../lib/format'
export default function WeddingEvents({ data }) {
  return (
    <Section id="events" eyebrow="Join us for" title="Wedding Events">
      <div className="events">
        {data.events.map((e) => (
          <article className="arch" key={e.id}>
            <h3>{e.title}</h3>
            <p className="big-date">{fmtDate(e.startISO)}</p>
            <p>{fmtDay(e.startISO)} · {e.time || fmtTime(e.startISO)}</p>
            <p className="venue-name">{e.venueName}</p>
            <p className="addr">{e.address}</p>
            {e.dressCode && <p className="dress">Dress code: {e.dressCode}</p>}
            <div className="actions">
              <a className="btn small" href={e.mapsUrl} target="_blank" rel="noreferrer">Get Directions</a>
              <a className="btn small ghost" href={calendarUrl(e)} target="_blank" rel="noreferrer">Add to Calendar</a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
