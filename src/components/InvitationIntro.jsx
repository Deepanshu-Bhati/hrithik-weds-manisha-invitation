
import { useMemo, useState } from 'react'
import FallingPetals from './FallingPetals'
import { prefersReduced } from '../lib/format'

export default function InvitationIntro({ data, onDone, onOpen }) {
  const [phase, setPhase] = useState('idle')

  const sparks = useMemo(
    () =>
      Array.from({ length: 24 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        '--d': `${Math.random() * 4}s`,
        '--size': `${2 + Math.random() * 3}px`,
      })),
    []
  )

  const open = () => {
    if (phase !== 'idle') return

    const reduced = prefersReduced()
    setPhase('opening')
    onOpen?.()

    setTimeout(() => setPhase('leaving'), reduced ? 50 : 1200)
    setTimeout(onDone, reduced ? 100 : 1800)
  }

  return (
    <main className={`minimal-intro ${phase}`}>

      {/* Animated background */}
      <div className="intro-glow" />

      <div className="intro-sparkles" aria-hidden="true">
        {sparks.map((spark, i) => (
          <span
            key={i}
            className="intro-sparkle"
            style={spark}
          />
        ))}
      </div>

      <FallingPetals count={18} />

      {/* Main invitation */}
      <section className="welcome-card">

        <div className="top-decoration">
          <span>✦</span>
          <span>✧</span>
          <span>✦</span>
        </div>

        <p className="welcome-eyebrow">
          WITH LOVE AND BLESSINGS
        </p>

        <h1 className="welcome-heading">
          A Warm Invitation
        </h1>

        <div className="gold-divider">
          <span />
          <i>♥</i>
          <span />
        </div>

        <p className="welcome-description">
          The Bhadana Family
          <br />
          joyfully invites you to celebrate
          <br />
          a beautiful new beginning.
        </p>
        <p className="welcome-date">
  11 · 12 · 2026
</p>

        <div className="wedding-monogram">
          <span>H</span>
          <i>&</i>
          <span>M</span>
        </div>

        <p className="welcome-subtitle">
          TWO HEARTS · ONE BEAUTIFUL JOURNEY
        </p>

        <div className="bottom-decoration">
          ❦
        </div>

        <button
          className="minimal-open-btn"
          onClick={open}
          disabled={phase !== 'idle'}
        >
          <span>
            {phase === 'idle' ? 'OPEN INVITATION' : 'OPENING...'}
          </span>
          <span className="btn-arrow">→</span>
        </button>

        <p className="welcome-footer">
          WE LOOK FORWARD TO CELEBRATING WITH YOU
        </p>

      </section>
    </main>
  )
}
