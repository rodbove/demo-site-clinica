# Site Institucional - Clínica Médica

Site institucional para clínica médica com agendamento online, blog e painel admin.

## Stack

- Next.js 16 (App Router, SSR/SSG para SEO)
- Supabase (Auth, Database)
- Tailwind CSS 4

## Setup

### 1. Supabase

Crie um projeto no [Supabase](https://supabase.com) e rode a migration em `supabase/migrations/001_initial.sql`.

Crie um usuário admin em **Authentication > Users > Add user**.

### 2. Variáveis de ambiente

```bash
cp .env.example .env.local
```

### 3. Rodar

```bash
npm install
npm run dev
```

### 4. Seed

```bash
curl -X POST http://localhost:3000/api/seed
```

## Funcionalidades

- **Páginas institucionais** — Home, Sobre, Especialidades, Contato
- **Formulário de agendamento** — grava no Supabase
- **Blog** — listagem + página individual
- **Schema markup** — JSON-LD (MedicalBusiness)
- **SEO** — meta tags, Open Graph
- **Google Maps** — integrado na página de contato
- **WhatsApp** — botão fixo
- **Painel admin** (`/admin`) — gerenciar agendamentos
- **Mobile-first**, responsivo
