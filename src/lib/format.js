const f = (iso, o) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...o }).format(new Date(iso))
export const fmtDate = (i) => f(i, { day: 'numeric', month: 'long', year: 'numeric' })
export const fmtDay = (i) => f(i, { weekday: 'long' })
export const fmtTime = (i) => f(i, { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase()
const ics = (d) => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, '')
export const calendarUrl = (e) => {
  const end = e.endISO || new Date(new Date(e.startISO).getTime() + 3 * 36e5).toISOString()
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.title) +
    '&dates=' + ics(e.startISO) + '/' + ics(end) +
    '&location=' + encodeURIComponent([e.venueName, e.address].filter(Boolean).join(', '))
}
export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const fmtDayNum = (i) => f(i, { day: 'numeric' })
export const fmtMonthYear = (i) => f(i, { month: 'long', year: 'numeric' })
export const fmtMonth = (i) => f(i, { month: 'long' })
export const fmtYear = (i) => f(i, { year: 'numeric' })
