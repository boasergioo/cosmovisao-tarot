# Cosmovisao Tarot

Base web criada com Vite, React, Supabase e configuracao de deploy para Netlify.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Variaveis de ambiente

Crie um arquivo `.env` baseado em `.env.example`:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

## Deploy

O Netlify usa `npm run build` e publica a pasta `dist`, conforme `netlify.toml`.
