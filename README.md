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

---

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse: http://localhost:5173

---

## Deploy na Netlify

### Opção 1 — Drag & Drop (mais simples)

```bash
npm run build
```

Arraste a pasta `dist/` para [netlify.com/drop](https://app.netlify.com/drop)

### Opção 2 — Conectar GitHub (recomendado)

1. Suba este repositório no GitHub
2. Em [app.netlify.com](https://app.netlify.com), clique em **"Add new site" → "Import an existing project"**
3. Conecte o repositório
4. As configurações de build são detectadas automaticamente via `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Clique em **Deploy**

---

## Senha de acesso

```
Pinetree@123
```

A senha é verificada no cliente (sessionStorage). Para alterar, edite `src/App.jsx`:

```js
const CORRECT_PASSWORD = 'Pinetree@123'
```

---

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
