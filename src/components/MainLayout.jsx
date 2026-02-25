import { useState, useEffect, useRef } from 'react'
import SectionSistema from '../sections/SectionSistema'
import SectionConversacional from '../sections/SectionConversacional'
import SectionPlanoAcao from '../sections/SectionPlanoAcao'

const SECTIONS = [
  { id: 'sistema',         label: 'Fluxo do Sistema',  icon: '⚙️' },
  { id: 'conversacional',  label: 'Conversacional',     icon: '💬' },
  { id: 'plano',           label: 'Plano de Ação',      icon: '📅' },
]

export default function MainLayout() {
  const [active, setActive] = useState('sistema')
  const [scrolled, setScrolled] = useState(false)
  const observerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting && e.intersectionRatio >= 0.3) {
            setActive(e.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observerRef.current.observe(el)
    })
    return () => observerRef.current?.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div>
      {/* ── STICKY NAVBAR ── */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled
          ? 'rgba(26,61,43,0.97)'
          : 'var(--forest)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: '2px solid var(--sage)',
        padding: '0 40px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'background 0.3s',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.25)' : 'none',
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'var(--sage)', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px',
          }}>🌲</div>
          <div>
            <div style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: '16px', color: '#fff', lineHeight: 1.2,
            }}>Pine Tree Farm</div>
            <div style={{
              fontSize: '10px', color: 'var(--moss)',
              letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 300,
            }}>Sistema de Atendimento</div>
          </div>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: '4px' }}>
          {SECTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              style={{
                background: active === s.id
                  ? 'rgba(82,183,136,0.18)'
                  : 'transparent',
                border: active === s.id
                  ? '1px solid rgba(82,183,136,0.4)'
                  : '1px solid transparent',
                borderRadius: '8px',
                padding: '7px 16px',
                color: active === s.id ? 'var(--sage)' : 'rgba(255,255,255,0.6)',
                fontSize: '13px',
                fontWeight: active === s.id ? 600 : 400,
                fontFamily: "'Outfit', sans-serif",
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        {/* Meta */}
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '10px', color: 'var(--moss)',
          opacity: 0.6, textAlign: 'right',
        }}>
          Plexo × Pine Tree · 2026
        </div>
      </nav>

      {/* ── HERO ── */}
      <div style={{
        background: 'var(--forest)',
        paddingTop: '64px',
        padding: '120px 40px 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(ellipse at 30% 60%, rgba(82,183,136,0.1) 0%, transparent 60%),
            radial-gradient(ellipse at 70% 30%, rgba(45,106,79,0.15) 0%, transparent 50%)`,
          pointerEvents: 'none',
        }} />
        {/* Trees silhouette */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end',
          opacity: 0.05, pointerEvents: 'none',
        }}>
          {[60,90,120,80,110,70,100,130,65,95].map((h,i) => (
            <svg key={i} width={h*0.6} height={h} viewBox="0 0 60 100">
              <polygon points="30,0 60,60 40,60 50,100 10,100 20,60 0,60" fill="#52B788"/>
            </svg>
          ))}
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-block',
            padding: '4px 14px',
            background: 'rgba(82,183,136,0.15)',
            border: '1px solid rgba(82,183,136,0.3)',
            borderRadius: '20px',
            fontSize: '11px',
            color: 'var(--moss)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '20px',
            fontFamily: "'DM Mono', monospace",
          }}>Documentação do Projeto</div>
          <h1 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(32px, 5vw, 56px)',
            color: '#fff',
            lineHeight: 1.15,
            marginBottom: '16px',
          }}>
            Sistema de Atendimento<br />
            <em style={{ color: 'var(--sage)' }}>Pine Tree Farm</em>
          </h1>
          <p style={{
            fontSize: '16px', color: 'rgba(255,255,255,0.55)',
            maxWidth: '520px', margin: '0 auto 40px',
            lineHeight: 1.7, fontWeight: 300,
          }}>
            Visão completa do sistema de atendimento automatizado via WhatsApp —
            arquitetura técnica, jornada conversacional e plano de implementação.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {SECTIONS.map(s => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{
                  padding: '11px 22px',
                  background: 'rgba(82,183,136,0.12)',
                  border: '1px solid rgba(82,183,136,0.3)',
                  borderRadius: '10px',
                  color: 'var(--sage)',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  fontFamily: "'Outfit', sans-serif",
                  transition: 'background 0.2s',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}
              >
                {s.icon} {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── SECTIONS ── */}
      <section id="sistema" style={{ scrollMarginTop: '64px' }}>
        <SectionSistema />
      </section>

      <section id="conversacional" style={{ scrollMarginTop: '64px' }}>
        <SectionConversacional />
      </section>

      <section id="plano" style={{ scrollMarginTop: '64px' }}>
        <SectionPlanoAcao />
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        background: 'var(--forest)',
        borderTop: '2px solid var(--sage)',
        padding: '28px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '20px' }}>🌲</span>
          <span style={{
            fontFamily: "'DM Serif Display', serif",
            color: '#fff', fontSize: '15px',
          }}>Pine Tree Farm</span>
        </div>
        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: '11px', color: 'var(--moss)', opacity: 0.6,
        }}>
          Plexo × Pine Tree · Janeiro 2026 · v1.0
        </div>
      </footer>
    </div>
  )
}
