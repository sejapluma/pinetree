import { useState } from 'react'

const styles = {
  page: {
    minHeight: '100vh',
    background: 'var(--forest)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  bg: {
    position: 'absolute',
    inset: 0,
    backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(82,183,136,0.12) 0%, transparent 60%),
      radial-gradient(ellipse at 80% 20%, rgba(45,106,79,0.2) 0%, transparent 50%)`,
    pointerEvents: 'none',
  },
  treesRow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    opacity: 0.06,
    pointerEvents: 'none',
  },
  card: {
    position: 'relative',
    zIndex: 1,
    background: 'rgba(255,255,255,0.04)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(82,183,136,0.2)',
    borderRadius: '24px',
    padding: '52px 48px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 32px 80px rgba(0,0,0,0.4)',
    animation: 'fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both',
  },
  logoWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '40px',
    gap: '12px',
  },
  logoCircle: {
    width: '72px',
    height: '72px',
    background: 'linear-gradient(135deg, var(--sage), var(--pine))',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
    boxShadow: '0 8px 32px rgba(82,183,136,0.3)',
    animation: 'treeSway 4s ease-in-out infinite',
  },
  title: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: '26px',
    color: '#fff',
    textAlign: 'center',
    letterSpacing: '0.02em',
  },
  subtitle: {
    fontSize: '12px',
    color: 'var(--moss)',
    textAlign: 'center',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    fontWeight: 300,
  },
  divider: {
    height: '1px',
    background: 'linear-gradient(90deg, transparent, rgba(82,183,136,0.3), transparent)',
    marginBottom: '32px',
  },
  label: {
    display: 'block',
    fontSize: '11px',
    fontFamily: "'DM Mono', monospace",
    color: 'var(--moss)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginBottom: '10px',
  },
  inputWrap: {
    position: 'relative',
    marginBottom: '24px',
  },
  input: {
    width: '100%',
    padding: '14px 48px 14px 18px',
    background: 'rgba(255,255,255,0.06)',
    border: '1.5px solid rgba(82,183,136,0.25)',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '15px',
    fontFamily: "'Outfit', sans-serif",
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  inputFocus: {
    borderColor: 'var(--sage)',
    boxShadow: '0 0 0 3px rgba(82,183,136,0.15)',
  },
  eyeBtn: {
    position: 'absolute',
    right: '14px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: 'var(--moss)',
    cursor: 'pointer',
    fontSize: '18px',
    padding: '4px',
    lineHeight: 1,
  },
  btn: {
    width: '100%',
    padding: '15px',
    background: 'linear-gradient(135deg, var(--sage), var(--pine))',
    border: 'none',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '14px',
    fontWeight: 600,
    fontFamily: "'Outfit', sans-serif",
    letterSpacing: '0.05em',
    cursor: 'pointer',
    transition: 'transform 0.15s, box-shadow 0.15s, opacity 0.15s',
    boxShadow: '0 4px 20px rgba(82,183,136,0.3)',
  },
  btnHover: {
    transform: 'translateY(-1px)',
    boxShadow: '0 8px 28px rgba(82,183,136,0.4)',
  },
  error: {
    marginTop: '14px',
    padding: '10px 14px',
    background: 'rgba(201,112,90,0.15)',
    border: '1px solid rgba(201,112,90,0.3)',
    borderRadius: '8px',
    color: '#f08070',
    fontSize: '13px',
    textAlign: 'center',
    animation: 'fadeIn 0.2s ease',
  },
  footer: {
    marginTop: '28px',
    textAlign: 'center',
    fontSize: '11px',
    color: 'rgba(116,198,157,0.4)',
    fontFamily: "'DM Mono', monospace",
    letterSpacing: '0.05em',
  },
}

const Tree = ({ h }) => (
  <svg width={h * 0.6} height={h} viewBox="0 0 60 100">
    <polygon points="30,0 60,60 40,60 50,100 10,100 20,60 0,60" fill="#52B788" />
  </svg>
)

export default function LoginScreen({ onLogin }) {
  const [pw, setPw] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [focused, setFocused] = useState(false)
  const [btnHovered, setBtnHovered] = useState(false)
  const [shaking, setShaking] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const ok = onLogin(pw)
    if (!ok) {
      setError('Senha incorreta. Tente novamente.')
      setShaking(true)
      setTimeout(() => setShaking(false), 500)
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.bg} />
      <div style={styles.treesRow}>
        {[80, 120, 160, 100, 140, 90, 110, 150, 85, 130].map((h, i) => (
          <Tree key={i} h={h} />
        ))}
      </div>

      <div style={{
        ...styles.card,
        animation: shaking
          ? 'shake 0.4s ease'
          : 'fadeUp 0.6s cubic-bezier(0.22,1,0.36,1) both',
      }}>
        <style>{`
          @keyframes shake {
            0%,100%{transform:translateX(0)}
            20%{transform:translateX(-8px)}
            40%{transform:translateX(8px)}
            60%{transform:translateX(-6px)}
            80%{transform:translateX(6px)}
          }
          input::placeholder{color:rgba(116,198,157,0.4)}
        `}</style>

        <div style={styles.logoWrap}>
          <div style={styles.logoCircle}>🌲</div>
          <div>
            <div style={styles.title}>Pine Tree Farm</div>
            <div style={styles.subtitle}>Sistema de Atendimento</div>
          </div>
        </div>

        <div style={styles.divider} />

        <form onSubmit={submit}>
          <label style={styles.label}>Senha de acesso</label>
          <div style={styles.inputWrap}>
            <input
              type={show ? 'text' : 'password'}
              value={pw}
              onChange={e => { setPw(e.target.value); setError('') }}
              placeholder="Digite a senha..."
              style={{
                ...styles.input,
                ...(focused ? styles.inputFocus : {}),
              }}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              autoComplete="current-password"
            />
            <button
              type="button"
              style={styles.eyeBtn}
              onClick={() => setShow(s => !s)}
              tabIndex={-1}
            >
              {show ? '🙈' : '👁️'}
            </button>
          </div>

          <button
            type="submit"
            style={{
              ...styles.btn,
              ...(btnHovered ? styles.btnHover : {}),
            }}
            onMouseEnter={() => setBtnHovered(true)}
            onMouseLeave={() => setBtnHovered(false)}
          >
            Entrar →
          </button>
        </form>

        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.footer}>
          Plexo × Pine Tree Farm · 2026
        </div>
      </div>
    </div>
  )
}
