import { useRef, useEffect, useState } from 'react'

const s = {
  wrap: {
    background: 'var(--parchment)',
    padding: '80px 48px',
    maxWidth: '1300px',
    margin: '0 auto',
  },
  sectionHead: {
    marginBottom: '48px',
    borderBottom: '2px solid var(--dew)',
    paddingBottom: '28px',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '16px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '4px 12px',
    background: 'var(--dew)',
    border: '1px solid var(--mist)',
    borderRadius: '20px',
    fontSize: '11px',
    color: 'var(--pine)',
    fontFamily: "'DM Mono', monospace",
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: '10px',
  },
  title: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: '36px',
    color: 'var(--forest)',
    lineHeight: 1.2,
  },
  desc: {
    fontSize: '14px',
    color: 'var(--stone)',
    fontWeight: 300,
    maxWidth: '480px',
    lineHeight: 1.7,
    marginTop: '8px',
  },
  legend: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '36px',
    padding: '16px 20px',
    background: '#fff',
    borderRadius: '12px',
    border: '1px solid #e5e7eb',
  },
  legItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
    fontSize: '11px',
    color: 'var(--stone)',
    fontWeight: 500,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  legDot: {
    width: '12px',
    height: '12px',
    borderRadius: '3px',
    flexShrink: 0,
  },
  block: {
    background: '#fff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '28px 32px',
    marginBottom: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    animation: 'slideUp 0.5s ease both',
  },
  blockHead: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '2px solid var(--dew)',
  },
  blockIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
    flexShrink: 0,
  },
  blockTitle: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: '17px',
    color: 'var(--forest)',
  },
  blockDesc: {
    fontSize: '12px',
    color: 'var(--stone)',
    fontWeight: 300,
  },
  hFlow: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '0',
  },
  node: {
    padding: '10px 16px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: 500,
    textAlign: 'center',
    minWidth: '130px',
    maxWidth: '170px',
    cursor: 'default',
    lineHeight: 1.4,
    transition: 'transform 0.15s, box-shadow 0.15s',
    animation: 'fadeIn 0.4s ease both',
  },
  arrow: {
    color: 'var(--stone)',
    fontSize: '16px',
    padding: '0 6px',
    flexShrink: 0,
  },
  arrowDown: {
    display: 'flex',
    justifyContent: 'center',
    color: 'var(--stone)',
    fontSize: '16px',
    padding: '4px 0',
  },
  grid2: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '32px',
  },
  grid5: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '12px',
  },
  centeredFlow: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  branch: {
    display: 'flex',
    gap: '12px',
    width: '100%',
    marginTop: '8px',
  },
  branchSide: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    flex: 1,
  },
  branchSim: {
    background: '#DCFCE7',
    color: '#166534',
    padding: '2px 8px',
    borderRadius: '4px',
    fontSize: '10px',
    fontWeight: 600,
    fontFamily: "'DM Mono', monospace",
  },
  branchNao: {
    background: '#FEE2E2',
    color: '#991B1B',
    padding: '2px 8px',
    borderRadius: '4px',
    fontSize: '10px',
    fontWeight: 600,
    fontFamily: "'DM Mono', monospace",
  },
  phaseTag: {
    display: 'inline-block',
    padding: '3px 10px',
    borderRadius: '20px',
    fontSize: '10px',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '10px',
  },
  agentCard: {
    background: 'var(--forest)',
    color: '#fff',
    borderRadius: '12px',
    padding: '16px 12px',
    textAlign: 'center',
  },
  connV: {
    width: '2px',
    height: '20px',
    background: 'var(--mist)',
    margin: '0 auto',
  },
}

const nodeStyles = {
  entry:    { background: 'var(--forest)', color: '#fff', border: '2px solid var(--forest)' },
  process:  { background: '#fff', color: 'var(--ink)', border: '2px solid var(--mist)' },
  crm:      { background: '#EDE9FE', color: '#5B21B6', border: '2px solid #C4B5FD' },
  db:       { background: '#FEF3C7', color: '#92400E', border: '2px solid #FCD34D' },
  decision: {
    background: 'var(--amber)', color: '#fff', border: '2px solid #B8860B',
    clipPath: 'polygon(50% 0%,100% 50%,50% 100%,0% 50%)',
    minWidth: '110px', minHeight: '70px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '6px', fontSize: '10px', borderRadius: 0,
  },
  ai:       { background: 'var(--pine)', color: '#fff', border: '2px solid var(--sage)' },
  message:  { background: 'var(--dew)', color: 'var(--forest)', border: '2px solid var(--moss)', fontSize: '11px' },
  stop:     { background: '#FEE2E2', color: '#991B1B', border: '2px solid #FCA5A5', borderRadius: '50px', fontSize: '11px', minWidth: '80px', padding: '8px 14px' },
  timeout:  { background: '#FFF7ED', color: '#9A3412', border: '2px solid #FDBA74' },
}

function Node({ type = 'process', children, style = {} }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      style={{
        ...s.node,
        ...nodeStyles[type],
        ...(hovered ? { transform: 'translateY(-2px)', boxShadow: '0 8px 20px rgba(0,0,0,0.13)', zIndex: 5 } : {}),
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </div>
  )
}

const Arrow = () => <div style={s.arrow}>→</div>
const ArrowDown = () => <div style={s.arrowDown}>↓</div>
const ConnV = () => <div style={s.connV} />

export default function SectionSistema() {
  return (
    <div style={{ background: 'var(--parchment)', paddingTop: '0', paddingBottom: '0' }}>
      {/* Section header strip */}
      <div style={{
        background: 'linear-gradient(180deg, #f0ede8 0%, var(--parchment) 100%)',
        padding: '60px 48px 40px',
        borderBottom: '1px solid #e5e7eb',
      }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
          <div style={s.badge}>⚙️ &nbsp;01</div>
          <h2 style={s.title}>Fluxo do Sistema</h2>
          <p style={s.desc}>Arquitetura técnica completa do pipeline de atendimento — do recebimento da mensagem até o roteamento para os agentes especialistas.</p>
        </div>
      </div>

      <div style={s.wrap}>

        {/* Legend */}
        <div style={s.legend}>
          {[
            { color: 'var(--forest)', label: 'Entrada / Sistema' },
            { color: '#C4B5FD',       label: 'CRM (Agendor)' },
            { color: '#FCD34D',       label: 'Banco de Dados' },
            { color: 'var(--amber)', label: 'Decisão' },
            { color: 'var(--pine)',  label: 'IA / Processamento' },
            { color: 'var(--moss)',  label: 'Mensagem ao Cliente' },
            { color: '#FCA5A5',      label: 'Parar / Aguardar' },
          ].map(({ color, label }) => (
            <div key={label} style={s.legItem}>
              <div style={{ ...s.legDot, background: color }} />
              {label}
            </div>
          ))}
        </div>

        {/* BLOCK 1 */}
        <div style={{ ...s.block, animationDelay: '0.05s' }}>
          <div style={s.blockHead}>
            <div style={{ ...s.blockIcon, background: 'var(--dew)' }}>📡</div>
            <div>
              <div style={s.blockTitle}>1. Entrada & Identificação</div>
              <div style={s.blockDesc}>Primeira camada: validação do contato e carregamento de contexto</div>
            </div>
          </div>
          <div style={s.hFlow}>
            <Node type="entry">Mensagem<br /><span style={{ fontSize: '10px', opacity: 0.7 }}>WhatsApp</span></Node>
            <Arrow /><Node type="process">Valida ID<br />× Número</Node>
            <Arrow /><Node type="process">Carrega<br />Variáveis</Node>
            <Arrow /><Node type="crm">Busca no<br />CRM (Agendor)</Node>
            <Arrow /><Node type="db">Busca no<br />Banco de Dados</Node>
          </div>
        </div>

        {/* BLOCK 2 */}
        <div style={{ ...s.block, animationDelay: '0.1s' }}>
          <div style={s.blockHead}>
            <div style={{ ...s.blockIcon, background: '#EDE9FE' }}>🗃️</div>
            <div>
              <div style={s.blockTitle}>2. Verificação & Cadastro</div>
              <div style={s.blockDesc}>Garante registro em ambos os sistemas antes de prosseguir</div>
            </div>
          </div>
          <div style={s.grid2}>
            <div style={s.centeredFlow}>
              <div style={{ fontSize: '11px', color: 'var(--stone)', fontWeight: 600, marginBottom: '8px' }}>VERIFICAÇÃO CRM</div>
              <Node type="decision" style={{ fontSize: '10px' }}>Existe<br />no CRM?</Node>
              <div style={s.branch}>
                <div style={s.branchSide}>
                  <span style={s.branchSim}>SIM</span>
                  <ArrowDown /><Node type="crm" style={{ fontSize: '11px' }}>Usa cadastro existente</Node>
                </div>
                <div style={s.branchSide}>
                  <span style={s.branchNao}>NÃO</span>
                  <ArrowDown /><Node type="crm" style={{ fontSize: '11px' }}>Cria Contato CRM</Node>
                  <ArrowDown /><Node type="crm" style={{ fontSize: '11px' }}>Cria Negócio CRM</Node>
                </div>
              </div>
            </div>
            <div style={s.centeredFlow}>
              <div style={{ fontSize: '11px', color: 'var(--stone)', fontWeight: 600, marginBottom: '8px' }}>VERIFICAÇÃO BANCO</div>
              <Node type="decision" style={{ fontSize: '10px' }}>Existe<br />no BD?</Node>
              <div style={s.branch}>
                <div style={s.branchSide}>
                  <span style={s.branchSim}>SIM</span>
                  <ArrowDown /><Node type="db" style={{ fontSize: '11px' }}>Carrega dados</Node>
                </div>
                <div style={s.branchSide}>
                  <span style={s.branchNao}>NÃO</span>
                  <ArrowDown /><Node type="db" style={{ fontSize: '11px' }}>Cria contato no BD</Node>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BLOCK 3 */}
        <div style={{ ...s.block, animationDelay: '0.15s' }}>
          <div style={s.blockHead}>
            <div style={{ ...s.blockIcon, background: '#FFF7ED' }}>⏱️</div>
            <div>
              <div style={s.blockTitle}>3. Controle de Intervenção Humana</div>
              <div style={s.blockDesc}>Evita conflito entre bot e atendente — janela de 30 minutos</div>
            </div>
          </div>
          <div style={{ ...s.hFlow, gap: '4px', flexWrap: 'wrap' }}>
            <Node type="decision" style={{ fontSize: '10px' }}>Mensagem<br />própria?</Node>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '0 8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={s.branchSim}>SIM</span>
                <Arrow />
                <Node type="timeout" style={{ fontSize: '11px', minWidth: '120px' }}>Seta contador<br />(30min)</Node>
              </div>
            </div>
            <Arrow />
            <Node type="timeout">Busca Timeout</Node>
            <Arrow />
            <Node type="decision" style={{ fontSize: '10px' }}>Timeout<br />vazio?</Node>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', margin: '0 8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={s.branchSim}>SIM</span><Arrow />
                <Node type="timeout" style={{ fontSize: '11px', minWidth: '110px' }}>Guarda hora<br />no Timeout</Node>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={s.branchNao}>NÃO</span><Arrow />
                <Node type="decision" style={{ fontSize: '10px' }}>Dentro<br />30min?</Node>
                <Arrow />
                <span style={s.branchNao}>NÃO</span><Arrow />
                <Node type="stop">PARAR</Node>
              </div>
            </div>
          </div>
        </div>

        {/* BLOCK 4 */}
        <div style={{ ...s.block, animationDelay: '0.2s' }}>
          <div style={s.blockHead}>
            <div style={{ ...s.blockIcon, background: 'var(--dew)' }}>⚡</div>
            <div>
              <div style={s.blockTitle}>4. Roteamento & Processamento</div>
              <div style={s.blockDesc}>Debounce de 3s agrupa mensagens consecutivas antes de processar</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px' }}>
            <Node type="decision" style={{ fontSize: '10px' }}>Tipo de<br />mensagem?</Node>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', margin: '0 10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ ...s.branchSim, background: '#DBEAFE', color: '#1E40AF' }}>TEXTO</span>
                <Arrow /><Node type="ai" style={{ fontSize: '11px', minWidth: '110px' }}>Armazena na fila</Node>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ ...s.branchSim, background: '#FCE7F3', color: '#9D174D' }}>ÁUDIO/IMG</span>
                <Arrow /><Node type="ai" style={{ fontSize: '11px', minWidth: '110px' }}>Conversão com IA</Node>
                <Arrow /><Node type="ai" style={{ fontSize: '11px', minWidth: '110px' }}>Armazena na fila</Node>
              </div>
            </div>
            <Arrow />
            <Node type="process" style={{ background: '#F3F4F6', borderColor: '#D1D5DB', minWidth: '100px', fontSize: '11px' }}>⏳ Timer<br />3 segundos</Node>
            <Arrow />
            <Node type="ai">Recupera Lista<br />de Mensagens</Node>
          </div>
        </div>

        {/* BLOCK 5 */}
        <div style={{ ...s.block, animationDelay: '0.25s' }}>
          <div style={s.blockHead}>
            <div style={{ ...s.blockIcon, background: 'var(--dew)' }}>🗺️</div>
            <div>
              <div style={s.blockTitle}>5. Fases do Atendimento</div>
              <div style={s.blockDesc}>Máquina de estados — cada resposta avança a fase no banco</div>
            </div>
          </div>
          <div style={s.centeredFlow}>
            <Node type="decision" style={{ fontSize: '11px' }}>Valida Fase<br />do Atendimento</Node>
            <ConnV />
          </div>
          <div style={s.grid2}>
            <div>
              <span style={{ ...s.phaseTag, background: 'var(--dew)', color: 'var(--forest)' }}>Fase 1 · Primeiro Contato</span>
              <div style={s.centeredFlow}>
                <Node type="message">Boas-vindas<br /><span style={{ fontSize: '10px' }}>(imagem + vídeo + texto)</span></Node>
                <ArrowDown />
                <Node type="message">Redes Sociais<br /><span style={{ fontSize: '10px' }}>Instagram + Site</span></Node>
                <ArrowDown />
                <Node type="message">Solicita E-mail</Node>
                <ArrowDown />
                <Node type="db">Atualiza fase no banco</Node>
                <ArrowDown />
                <Node type="stop">PARAR</Node>
              </div>
            </div>
            <div>
              <span style={{ ...s.phaseTag, background: '#F0FDF4', color: '#166534' }}>Fase 2 · Captura de E-mail</span>
              <div style={s.centeredFlow}>
                <Node type="process">Normaliza e-mail<br /><span style={{ fontSize: '10px' }}>código Java</span></Node>
                <ArrowDown />
                <Node type="decision" style={{ fontSize: '10px' }}>E-mail<br />válido?</Node>
                <div style={s.branch}>
                  <div style={s.branchSide}>
                    <span style={s.branchSim}>SIM</span>
                    <ArrowDown /><Node type="db" style={{ fontSize: '11px' }}>Atualiza BD</Node>
                    <ArrowDown /><Node type="crm" style={{ fontSize: '11px' }}>Busca + Atualiza CRM</Node>
                    <ArrowDown /><Node type="message" style={{ fontSize: '11px' }}>Envia Menu<br />de Produtos</Node>
                    <ArrowDown /><Node type="stop">PARAR</Node>
                  </div>
                  <div style={s.branchSide}>
                    <span style={s.branchNao}>NÃO</span>
                    <ArrowDown />
                    <Node type="message" style={{ fontSize: '11px', borderColor: '#FCA5A5', background: '#FEF2F2', color: '#991B1B' }}>Solicita<br />novamente</Node>
                    <ArrowDown /><Node type="stop">PARAR</Node>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BLOCK 6 */}
        <div style={{ ...s.block, animationDelay: '0.3s' }}>
          <div style={s.blockHead}>
            <div style={{ ...s.blockIcon, background: 'var(--dew)' }}>🤖</div>
            <div>
              <div style={s.blockTitle}>6. Agentes Especialistas</div>
              <div style={s.blockDesc}>IA interpreta a intenção e roteia para o agente da modalidade correta</div>
            </div>
          </div>
          <div style={{ ...s.centeredFlow, marginBottom: '20px' }}>
            <Node type="ai">Agente interpreta<br />modalidade solicitada</Node>
          </div>
          <div style={s.grid5}>
            {[
              { icon: '🏕️', name: 'Colônia de Férias', done: true },
              { icon: '🎉', name: 'Aniversário',        done: true },
              { icon: '🎂', name: '15 Anos',             done: false },
              { icon: '💍', name: 'Casamento',           done: false },
              { icon: '🎭', name: 'Corporativo',         done: false },
            ].map(a => (
              <div key={a.name} style={{ ...s.agentCard, opacity: a.done ? 1 : 0.75 }}>
                <div style={{ fontSize: '26px', marginBottom: '8px' }}>{a.icon}</div>
                <div style={{ fontWeight: 600, fontSize: '12px', marginBottom: '6px' }}>{a.name}</div>
                <span style={{
                  display: 'inline-block', padding: '2px 8px', borderRadius: '20px',
                  fontSize: '10px', fontWeight: 600,
                  background: a.done ? 'var(--sage)' : '#374151',
                  color: a.done ? 'var(--forest)' : '#9CA3AF',
                }}>
                  {a.done ? '✓ Pronto' : 'Em breve'}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '2px solid var(--dew)' }}>
            <div style={{ ...s.centeredFlow }}>
              <div style={{ fontSize: '11px', color: 'var(--stone)', marginBottom: '10px' }}>Cada agente executa o Fluxo de Venda específico</div>
              <div style={s.hFlow}>
                <Node type="ai" style={{ fontSize: '11px', minWidth: '110px' }}>Trata mensagem<br />de saída</Node>
                <Arrow />
                <Node type="process" style={{ fontSize: '11px', minWidth: '90px' }}>Loop<br />de envio</Node>
                <Arrow />
                <Node type="message" style={{ minWidth: '110px' }}>Envio<br />final</Node>
                <Arrow />
                <Node type="stop">PARAR</Node>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
