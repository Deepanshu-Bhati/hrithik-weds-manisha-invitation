import { useEffect, useRef } from 'react'
export const Flower = ({ size = 40, className = '' }) => (
  <span className={'flower ' + className} style={{ fontSize: size * 0.6 }} aria-hidden="true">❁</span>
)
export const Divider = () => (
  <div className="divider" aria-hidden="true"><span /><Flower size={34} /><span /></div>
)
export function Section({ id, eyebrow, title, children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section id={id} ref={ref} className={'section reveal ' + className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {title && <h2 className="h2">{title}</h2>}
      <Divider />
      {children}
    </section>
  )
}
