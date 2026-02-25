# 🌲 Pine Tree Farm — Sistema de Atendimento

Documentação visual do sistema de atendimento automatizado via WhatsApp. Single-page app com 3 seções:

1. **Fluxo do Sistema** — Diagrama técnico completo da arquitetura
2. **Fluxo Conversacional** — Simulação estilo WhatsApp da jornada do cliente
3. **Plano de Ação** — Cronograma de implementação com Gantt

Acesso protegido por senha.

---

## Stack

- **React 18** + **Vite**
- CSS-in-JS (inline styles)
- Google Fonts: DM Serif Display, DM Mono, Outfit

## Estrutura do projeto

```
pinetree-deck/
├── index.html
├── netlify.toml
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx              # Auth gate
    ├── index.css            # Variables + animations
    ├── components/
    │   ├── LoginScreen.jsx  # Tela de login
    │   └── MainLayout.jsx   # Navbar + hero + layout
    └── sections/
        ├── SectionSistema.jsx        # Diagrama técnico
        ├── SectionConversacional.jsx # Simulação WhatsApp
        └── SectionPlanoAcao.jsx      # Gantt + status
```

---

Plexo × Pine Tree Farm · Janeiro 2026
