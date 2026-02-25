const AGENTS = [
  { icon: '🏕️', name: 'Colônia de Férias', status: 'done' },
  { icon: '🎉', name: 'Aniversário',        status: 'done' },
  { icon: '🎂', name: '15 Anos',             status: 'next' },
  { icon: '💍', name: 'Casamento',           status: 'planned' },
  { icon: '🎭', name: 'Corporativo',         status: 'planned' },
]

const STATUS_STYLES = {
  done:    { card: { border: '2px solid var(--sage)', background: '#F0FDF4' }, badge: { background: 'var(--sage)', color: 'var(--forest)' }, label: '✓ Concluído' },
  next:    { card: { border: '2px solid var(--amber)', background: '#FFFBEB' }, badge: { background: 'var(--amber)', color: 'var(--forest)' }, label: 'Em progresso' },
  planned: { card: { border: '2px solid #E5E7EB', background: '#fff' }, badge: { background: '#E5E7EB', color: 'var(--stone)' }, label: 'Planejado' },
}

function AgentCard({ icon, name, status }) {
  const st = STATUS_STYLES[status]
  return (
    <div style={{
      ...st.card,
      borderRadius: '14px', padding: '18px 14px', textAlign: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)', transition: 'transform 0.15s',
      cursor: 'default',
    }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <div style={{ fontSize: '28px', marginBottom: '8px' }}>{icon}</div>
      <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--forest)', marginBottom: '6px' }}>{name}</div>
      <span style={{ ...st.badge, display: 'inline-block', padding: '2px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {st.label}
      </span>
    </div>
  )
}

const GANTT_ROWS = [
  { type: 'divider', label: '✓ JÁ ENTREGUE' },
  { icon: '🏕️', label: 'Agente Colônia',       w1: { type: 'done', label: 'Concluído ✓', ml: 0, w: 100 }, w2: null },
  { icon: '🎉', label: 'Agente Aniversário',    w1: { type: 'done', label: 'Concluído ✓', ml: 0, w: 100 }, w2: null },
  { icon: '🔧', label: 'Fluxo Base + CRM',      w1: { type: 'done', label: 'Fluxo completo ✓', ml: 0, w: 100 }, w2: null },
  { type: 'divider', label: '→ SEMANA 1' },
  { icon: '🎂', label: 'Agente 15 Anos',        w1: { type: 'next', label: 'Desenvolvimento', ml: 0, w: 100 }, w2: null },
  { icon: '💍', label: 'Agente Casamento',      w1: { type: 'next', label: 'Desenvolvimento', ml: 20, w: 80 }, w2: null },
  { icon: '🧪', label: 'Testes S1',             w1: { type: 'review', label: 'Testes', ml: 65, w: 35 }, w2: null },
  { type: 'divider', label: '→ SEMANA 2' },
  { icon: '🎭', label: 'Agente Corporativo',    w1: null, w2: { type: 'next', label: 'Desenvolvimento', ml: 0, w: 100 } },
  { icon: '🔗', label: 'Integração + Roteamento', w1: null, w2: { type: 'review', label: 'Todos os agentes', ml: 0, w: 100 } },
  { icon: '🧪', label: 'QA Final',              w1: null, w2: { type: 'review', label: 'QA Completo', ml: 50, w: 50 } },
  { icon: '🚀', label: 'Go Live',               w1: null, w2: { type: 'launch', label: '🚀', ml: 88, w: 12 } },
]

const BAR_COLORS = {
  done:    { bg: 'var(--sage)',   color: '#fff' },
  next:    { bg: 'var(--amber)',  color: 'var(--forest)' },
  review:  { bg: 'var(--pine)',   color: '#fff' },
  launch:  { bg: 'var(--forest)', color: '#fff' },
  planned: { bg: '#E5E7EB',       color: 'var(--stone)' },
}

function Bar({ type, label, ml, w }) {
  if (!type) return null
  const c = BAR_COLORS[type]
  return (
    <div style={{
      height: '26px', borderRadius: '6px',
      background: c.bg, color: c.color,
      marginLeft: `${ml}%`, width: `${w}%`,
      display: 'flex', alignItems: 'center',
      padding: '0 8px', fontSize: '11px', fontWeight: 600,
      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      transition: 'filter 0.15s', cursor: 'default',
      minWidth: type === 'launch' ? '32px' : 'auto',
      justifyContent: type === 'launch' ? 'center' : 'flex-start',
    }}
      onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.06)'}
      onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}
    >
      {type !== 'launch' && (
        <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'rgba(255,255,255,0.55)', marginRight: '6px', flexShrink: 0 }} />
      )}
      {label}
    </div>
  )
}

const NOTES = [
  {
    border: 'var(--sage)',
    icon: '⚡',
    title: 'Velocidade',
    text: 'Colônia e Aniversário são base de template. Os 3 novos agentes seguem o mesmo padrão — reaproveitamento máximo de prompt e lógica de fluxo.',
    tag: 'reuso de código',
  },
  {
    border: 'var(--amber)',
    icon: '⚠️',
    title: 'Dependências',
    text: 'Agente de Casamento e 15 Anos requerem briefing do cliente com pacotes, cardápio e capacidade de convidados adultos definidos.',
    tag: 'bloqueio de conteúdo',
  },
  {
    border: '#C9705A',
    icon: '🎯',
    title: 'Critério de Entrega',
    text: 'Cada agente validado com 3 fluxos completos de teste: produto → dúvidas → qualificação → encerramento com dados corretos no CRM.',
    tag: 'definição de pronto',
  },
]

export default function SectionPlanoAcao() {
  return (
    <div style={{ background: 'var(--parchment)' }}>
      {/* Section header */}
      <div style={{
        background: 'linear-gradient(180deg, #eae7e2 0%, var(--parchment) 100%)',
        padding: '60px 48px 40px',
        borderBottom: '1px solid #e5e7eb',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 12px', background: 'var(--dew)',
            border: '1px solid var(--mist)', borderRadius: '20px',
            fontSize: '11px', color: 'var(--pine)',
            fontFamily: "'DM Mono', monospace", letterSpacing: '0.08em',
            textTransform: 'uppercase', marginBottom: '10px',
          }}>📅 &nbsp;03</div>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '36px', color: 'var(--forest)', lineHeight: 1.2,
          }}>Plano de Ação</h2>
          <p style={{
            fontSize: '14px', color: 'var(--stone)', fontWeight: 300,
            maxWidth: '480px', lineHeight: 1.7, marginTop: '8px',
          }}>
            Cronograma de implementação das 5 modalidades — 2 entregues, 3 em desenvolvimento nas próximas 2 semanas.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 48px 80px' }}>

        {/* Status Cards */}
        <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '20px', color: 'var(--forest)', marginBottom: '20px' }}>
          📍 Status dos Agentes
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', marginBottom: '52px' }}>
          {AGENTS.map(a => <AgentCard key={a.name} {...a} />)}
        </div>

        {/* Gantt */}
        <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '20px', color: 'var(--forest)', marginBottom: '20px' }}>
          📅 Cronograma — 2 Semanas
        </h3>
        <div style={{
          background: '#fff', borderRadius: '16px',
          border: '1px solid #e5e7eb', overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          marginBottom: '16px',
        }}>
          {/* Week headers */}
          <div style={{
            display: 'grid', gridTemplateColumns: '180px 1fr 1fr',
            background: 'var(--forest)', borderBottom: '2px solid var(--sage)',
          }}>
            <div style={{ padding: '10px 18px', fontSize: '10px', fontWeight: 600, color: 'var(--moss)', letterSpacing: '0.1em', textTransform: 'uppercase', borderRight: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center' }}>
              Atividade
            </div>
            <div style={{ padding: '10px 16px', fontSize: '11px', fontWeight: 600, color: 'var(--amber)', fontFamily: "'DM Mono', monospace", borderRight: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center' }}>
              ● Semana 1 · 13–17 Jan
            </div>
            <div style={{ padding: '10px 16px', fontSize: '11px', fontWeight: 600, color: 'var(--amber)', fontFamily: "'DM Mono', monospace", display: 'flex', alignItems: 'center' }}>
              ● Semana 2 · 20–24 Jan
            </div>
          </div>

          {/* Rows */}
          {GANTT_ROWS.map((row, i) => {
            if (row.type === 'divider') {
              return (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '180px 1fr 1fr',
                  background: 'var(--dew)', borderBottom: '1px solid #d1d5db',
                }}>
                  <div style={{ gridColumn: '1/-1', padding: '7px 18px', fontSize: '10px', fontWeight: 700, color: 'var(--pine)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {row.label}
                  </div>
                </div>
              )
            }
            return (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '180px 1fr 1fr',
                borderBottom: '1px solid #f0f0f0', minHeight: '50px',
                background: i % 2 === 0 ? '#FAFAFA' : '#fff',
              }}>
                <div style={{
                  padding: '10px 18px', fontSize: '12px', fontWeight: 500,
                  color: 'var(--forest)', borderRight: '2px solid var(--dew)',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <span style={{ fontSize: '15px' }}>{row.icon}</span>
                  {row.label}
                </div>
                <div style={{ padding: '10px 8px', display: 'flex', alignItems: 'center', borderRight: '1px solid #e5e7eb' }}>
                  {row.w1 && <Bar {...row.w1} />}
                </div>
                <div style={{ padding: '10px 8px', display: 'flex', alignItems: 'center' }}>
                  {row.w2 && <Bar {...row.w2} />}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div style={{
          display: 'flex', gap: '20px', flexWrap: 'wrap',
          padding: '14px 18px', background: '#fff',
          borderRadius: '10px', border: '1px solid #e5e7eb',
          marginBottom: '48px',
        }}>
          {[
            { bg: 'var(--sage)',   label: 'Concluído' },
            { bg: 'var(--amber)',  label: 'Em desenvolvimento' },
            { bg: 'var(--pine)',   label: 'Revisão / QA' },
            { bg: 'var(--forest)', label: 'Lançamento' },
          ].map(({ bg, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--stone)' }}>
              <div style={{ width: '28px', height: '11px', borderRadius: '3px', background: bg }} />
              {label}
            </div>
          ))}
        </div>

        {/* Notes */}
        <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '20px', color: 'var(--forest)', marginBottom: '20px' }}>
          📌 Notas do Plano
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {NOTES.map(n => (
            <div key={n.title} style={{
              background: '#fff', borderRadius: '12px',
              padding: '20px', border: '1px solid #e5e7eb',
              borderLeft: `4px solid ${n.border}`,
              boxShadow: '0 2px 6px rgba(0,0,0,0.04)',
            }}>
              <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--forest)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {n.icon} {n.title}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--stone)', lineHeight: 1.65 }}>
                {n.text}
              </div>
              <div style={{
                display: 'inline-block', marginTop: '12px',
                padding: '2px 8px', borderRadius: '4px',
                fontSize: '10px', fontWeight: 600,
                background: 'var(--dew)', color: 'var(--pine)',
                fontFamily: "'DM Mono', monospace",
              }}>
                {n.tag}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
