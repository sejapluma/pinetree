import { useState } from 'react'

const PHASES = [
  { id: 1, label: 'Boas-vindas',        color: '#52B788' },
  { id: 2, label: 'Captura de E-mail',  color: '#74C69D' },
  { id: 3, label: 'Apresentar Produtos',color: '#D4A853' },
  { id: 4, label: 'Agente de Aniversário', color: '#C9705A' },
  { id: 4.5,label: 'Tira-dúvidas',      color: '#C9705A' },
  { id: 5, label: 'Qualificação',        color: '#2D6A4F' },
  { id: 6, label: 'Encerramento',        color: '#1a3d2b' },
]

const STATS = [
  { num: '27', label: 'Mensagens' },
  { num: '27min', label: 'Duração' },
  { num: '6', label: 'Fases' },
  { num: '5', label: 'Coletas' },
]

function PhaseDivider({ label, color }) {
  const isDark = color === '#1a3d2b'
  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '18px 0 12px' }}>
      <div style={{
        padding: '4px 14px', borderRadius: '20px', fontSize: '10px',
        fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
        background: color, color: isDark || color === '#2D6A4F' || color === '#C9705A' || color === '#1a3d2b' ? '#fff' : '#1a3d2b',
        boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
      }}>
        {label}
      </div>
    </div>
  )
}

function BotBubble({ first, sender, children, time }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '2px', marginTop: first ? '8px' : '1px' }}>
      <div style={{
        maxWidth: '78%', padding: '8px 11px',
        background: '#fff', color: '#111',
        borderRadius: first ? '0 8px 8px 8px' : '8px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
        fontSize: '13.5px', lineHeight: 1.5,
      }}>
        {first && sender && (
          <div style={{ fontSize: '11px', fontWeight: 700, color: '#2D6A4F', marginBottom: '3px' }}>
            {sender}
          </div>
        )}
        {children}
        {time && (
          <div style={{ fontSize: '10px', color: '#999', textAlign: 'right', marginTop: '3px' }}>{time}</div>
        )}
      </div>
    </div>
  )
}

function UserBubble({ children, time }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2px' }}>
      <div style={{
        maxWidth: '78%', padding: '8px 11px',
        background: '#DCF8C6', color: '#111',
        borderRadius: '8px 0 8px 8px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
        fontSize: '13.5px', lineHeight: 1.5,
      }}>
        {children}
        <div style={{ fontSize: '10px', color: '#999', textAlign: 'right', marginTop: '3px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '3px' }}>
          {time} <span style={{ color: '#34B7F1' }}>✓✓</span>
        </div>
      </div>
    </div>
  )
}

function MenuItem({ children }) {
  return (
    <div style={{
      padding: '5px 10px', margin: '3px 0',
      background: '#D8F3DC', borderLeft: '3px solid #52B788',
      borderRadius: '0 6px 6px 0', fontSize: '13px', color: '#1a3d2b',
    }}>
      {children}
    </div>
  )
}

export default function SectionConversacional() {
  return (
    <div style={{ background: '#f0ede8', paddingBottom: '0' }}>
      {/* Section header */}
      <div style={{
        background: 'linear-gradient(180deg, #e8e4de 0%, #f0ede8 100%)',
        padding: '60px 48px 40px',
        borderBottom: '1px solid #ddd',
      }}>
        <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 12px', background: 'rgba(82,183,136,0.12)',
            border: '1px solid rgba(82,183,136,0.25)', borderRadius: '20px',
            fontSize: '11px', color: 'var(--pine)',
            fontFamily: "'DM Mono', monospace", letterSpacing: '0.08em',
            textTransform: 'uppercase', marginBottom: '10px',
          }}>💬 &nbsp;02</div>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '36px', color: 'var(--forest)', lineHeight: 1.2,
          }}>Fluxo Conversacional</h2>
          <p style={{
            fontSize: '14px', color: 'var(--stone)', fontWeight: 300,
            maxWidth: '480px', lineHeight: 1.7, marginTop: '8px',
          }}>
            Simulação fiel da conversa de atendimento — da abordagem inicial à qualificação completa do lead.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '1300px', margin: '0 auto', padding: '60px 48px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '40px', alignItems: 'start' }}>

          {/* SIDEBAR */}
          <div style={{ position: 'sticky', top: '80px' }}>

            {/* Phases card */}
            <div style={{
              background: '#fff', borderRadius: '16px', padding: '20px',
              border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              marginBottom: '14px',
            }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '14px', color: 'var(--forest)', marginBottom: '12px' }}>
                📍 Fases do Atendimento
              </div>
              {PHASES.map(p => (
                <div key={p.id + p.label} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '7px 8px', borderRadius: '7px', marginBottom: '3px', fontSize: '13px',
                }}>
                  <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', color: 'var(--stone)', minWidth: '16px' }}>
                    {p.id}
                  </span>
                  <span style={{ fontSize: '12px' }}>{p.label}</span>
                </div>
              ))}
            </div>

            {/* Stats card */}
            <div style={{
              background: '#fff', borderRadius: '16px', padding: '20px',
              border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              marginBottom: '14px',
            }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '14px', color: 'var(--forest)', marginBottom: '12px' }}>
                📊 Dados da Conversa
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {STATS.map(s => (
                  <div key={s.label} style={{
                    background: 'var(--dew)', borderRadius: '8px', padding: '10px 12px', textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--forest)', lineHeight: 1 }}>{s.num}</div>
                    <div style={{ fontSize: '10px', color: 'var(--stone)', marginTop: '3px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lead result */}
            <div style={{
              background: '#fff', borderRadius: '16px', padding: '20px',
              border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '14px', color: 'var(--forest)', marginBottom: '12px' }}>
                🎯 Lead Qualificado
              </div>
              {[
                ['Modalidade', 'Aniversário'],
                ['Data', '15/02'],
                ['Crianças', '70'],
                ['Adultos', '5'],
                ['Tema', 'Natureza'],
                ['E-mail', 'evanz@gmail.com'],
              ].map(([k, v]) => (
                <div key={k} style={{ fontSize: '12px', color: 'var(--stone)', lineHeight: 1.8 }}>
                  {k}: <strong style={{ color: 'var(--forest)' }}>{v}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* PHONE */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '100%', maxWidth: '400px',
              borderRadius: '24px', overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.18), 0 0 0 8px #1a1a1a, 0 0 0 10px #2a2a2a',
              animation: 'phoneIn 0.6s cubic-bezier(0.22,1,0.36,1) both',
            }}>

              {/* WA Header */}
              <div style={{
                background: '#075E54', padding: '11px 14px',
                display: 'flex', alignItems: 'center', gap: '11px',
              }}>
                <div style={{
                  width: '38px', height: '38px', background: 'var(--sage)', borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0,
                }}>🌲</div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#fff', fontSize: '14px', fontWeight: 600 }}>LocAgora VVLV AUTO</div>
                  <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>online</div>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.8)', display: 'flex', gap: '14px', fontSize: '17px' }}>
                  <span>📹</span><span>📞</span><span>⋮</span>
                </div>
              </div>

              {/* WA Body */}
              <div style={{
                background: '#ECE5DD',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c8b8a8' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
                padding: '14px 11px',
                maxHeight: '620px',
                overflowY: 'auto',
              }}>
                {/* FASE 1 */}
                <PhaseDivider label="Fase 1 · Boas-vindas" color="#52B788" />
                <UserBubble time="15:35">oi</UserBubble>
                <BotBubble first sender="🌲 Pine Tree Bot" time="15:35">Olá! Bem-vindo à Pinetree Farm!</BotBubble>
                <BotBubble time="15:35">
                  ✨ Antes de seguirmos, conheça nossas redes sociais!<br />
                  <div style={{ color: '#2D6A4F', fontSize: '12px', marginTop: '4px' }}>📸 instagram.com/pine_tree_farm/</div>
                  <div style={{ color: '#2D6A4F', fontSize: '12px' }}>🌐 pinetreefarm.com.br</div>
                </BotBubble>

                {/* FASE 2 */}
                <PhaseDivider label="Fase 2 · Captura de E-mail" color="#74C69D" />
                <BotBubble first sender="🌲 Pine Tree Bot" time="15:35">📧 Para continuarmos, poderia nos fornecer seu melhor e-mail?</BotBubble>
                <UserBubble time="15:35">evanz@gmail.com</UserBubble>

                {/* FASE 3 */}
                <PhaseDivider label="Fase 3 · Apresentar Produtos" color="#D4A853" />
                <BotBubble first sender="🌲 Pine Tree Bot" time="15:35">
                  Perfeito! Está interessado em qual serviço?
                  <div style={{ marginTop: '6px' }}>
                    <MenuItem>🏕️ Colônia de Férias</MenuItem>
                    <MenuItem>🎉 Aniversário</MenuItem>
                    <MenuItem>🎂 Aniversário de 15 anos</MenuItem>
                    <MenuItem>💍 Casamento</MenuItem>
                    <MenuItem>🎭 Evento corporativo</MenuItem>
                  </div>
                </BotBubble>
                <UserBubble time="15:36">aniversario</UserBubble>

                {/* FASE 4 */}
                <PhaseDivider label="Fase 4 · Agente de Aniversário" color="#C9705A" />
                <BotBubble first sender="🎉 Agente Aniversário" time="15:36">Que bacana que quer conhecer sobre o Aniversário aqui na PineTree!</BotBubble>
                <BotBubble time="15:36">Tenho certeza que vai adorar essa experiência!</BotBubble>
                <BotBubble time="15:36">
                  🎉 <strong>Estrutura da Festa:</strong> Ambiente preparado especialmente para as crianças, com espaços ao ar livre e infraestrutura completa.
                </BotBubble>
                <BotBubble time="15:36">
                  🎂 <strong>Alimentação:</strong> Opções conforme o pacote — doces, salgados, bolo e buffet completo.
                </BotBubble>
                <BotBubble time="15:37">
                  🎈 <strong>Tema:</strong> Personalize com o tema que a criança escolher. Nossa equipe cuida de tudo.
                </BotBubble>
                <BotBubble time="15:37">Tem alguma dúvida ou posso preparar uma proposta personalizada?</BotBubble>

                {/* FASE 4b */}
                <PhaseDivider label="Fase 4b · Tira-dúvidas" color="#C9705A" />
                <UserBubble time="15:39">Cara, tenho duvidas: quais os temas que posso escolher?</UserBubble>
                <BotBubble first sender="🎉 Agente Aniversário" time="15:39">
                  Claro! Temos acervo próprio com <strong>Natureza, Harry Potter e Princesas</strong>. Para decorações elaboradas, indicamos nossos parceiros afiliados 🎨✨
                </BotBubble>
                <BotBubble time="15:39">Tirou suas dúvidas? Podemos seguir para uma proposta personalizada?</BotBubble>

                {/* FASE 5 */}
                <PhaseDivider label="Fase 5 · Qualificação do Lead" color="#2D6A4F" />
                <UserBubble time="15:45">bora lá! quero a proposta</UserBubble>
                <BotBubble first sender="🎉 Agente Aniversário" time="15:46">Perfeito! Preciso de algumas informações: 📋</BotBubble>
                <BotBubble time="15:46">📅 Qual a data desejada para a festa?</BotBubble>
                <UserBubble time="15:47">15 de fevereiro</UserBubble>
                <BotBubble first time="15:47">🎂 Qual a idade do aniversariante?</BotBubble>
                <UserBubble time="15:47">13</UserBubble>
                <BotBubble first time="15:47">👶 Quantas crianças participarão? <span style={{ color: '#999', fontSize: '11px' }}>(a partir de 3 anos)</span></BotBubble>
                <UserBubble time="15:47">são 70</UserBubble>
                <BotBubble first time="15:48">👨‍👩‍👧‍👦 Quantos adultos participarão?</BotBubble>
                <UserBubble time="15:53">5</UserBubble>
                <BotBubble first time="15:53">🎨 Tem algum tema preferido? <span style={{ color: '#999', fontSize: '11px' }}>(Natureza, Harry Potter, Princesas…)</span></BotBubble>
                <UserBubble time="15:54">pode ser natureza</UserBubble>
                <BotBubble first sender="🎉 Agente Aniversário" time="15:54">
                  Ótimo! Confirmando as informações:<br /><br />
                  📅 Data: 15 de fevereiro<br />
                  🎂 Idade: 13 anos<br />
                  👶 Crianças: 70 &nbsp;|&nbsp; 👨‍👩‍👧‍👦 Adultos: 5<br />
                  🎨 Tema: Natureza<br /><br />
                  Está tudo correto?
                </BotBubble>
                <UserBubble time="15:57">tudo certo</UserBubble>

                {/* FASE 6 */}
                <PhaseDivider label="Fase 6 · Encerramento" color="#1a3d2b" />
                <BotBubble first sender="🎉 Agente Aniversário" time="15:57">Perfeito! Coletamos todas as informações necessárias! 🎉</BotBubble>
                <BotBubble time="15:57">Nossa equipe vai entrar em contato em breve com a proposta personalizada.</BotBubble>
                <BotBubble time="15:57">Fique atento ao seu telefone e email! 📞📧</BotBubble>

                <div style={{ height: '8px' }} />
              </div>

              {/* WA Footer */}
              <div style={{
                background: '#F0F0F0', padding: '9px 11px',
                display: 'flex', alignItems: 'center', gap: '8px',
                borderTop: '1px solid #ddd',
              }}>
                <span style={{ fontSize: '20px', color: '#555' }}>😊</span>
                <div style={{
                  flex: 1, background: '#fff', borderRadius: '24px',
                  padding: '8px 16px', fontSize: '14px', color: '#999',
                }}>Mensagem</div>
                <span style={{ fontSize: '18px', color: '#555' }}>📎</span>
                <div style={{
                  width: '38px', height: '38px', background: '#075E54',
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '17px',
                }}>🎤</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
