import { memo, useMemo } from 'react'
const r = (a, b) => a + Math.random() * (b - a)
function FallingPetals({ count = 16, burst = false }) {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => {
    const marigold = i % 4 === 0
    const s = marigold ? r(6, 11) : r(10, 20)
    return { id: i, marigold, style: {
      left: r(0, 100) + 'vw', width: s, height: marigold ? s : s * 1.3, opacity: r(0.45, 0.9),
      animationDuration: (burst ? r(2.5, 4.5) : r(9, 18)) + 's',
      animationDelay: (burst ? r(0, 1.2) : -r(0, 18)) + 's',
      '--dx': r(-90, 90) + 'px', '--rot': r(180, 720) + 'deg',
    } }
  }), [count, burst])
  return (
    <div className={'petals' + (burst ? ' burst' : '')} aria-hidden="true">
      {items.map((p) => <i key={p.id} className={'petal ' + (p.marigold ? 'marigold' : 'rose')} style={p.style} />)}
    </div>
  )
}
export default memo(FallingPetals)
