# Cosmovisao Tarot

MVP de tiragens de tarot com IA, foco em reflexao simbolica, autoconhecimento e historico pessoal.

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

No Netlify, configure tambem `SUPABASE_SERVICE_ROLE_KEY` para as Functions debitarem creditos e salvarem leituras com seguranca.

## Banco de dados

A migration em `supabase/migrations` cria:

- `users`
- `user_credits`
- `readings`
- `payments`

Ela tambem habilita RLS, cria o trigger de perfil apos cadastro e deixa o primeiro usuario cadastrado como admin.

## IA

A Function `/api/generate-reading` usa o prompt interno em `src/lib/readingPrompt.js`. Se `OPENAI_BASE_URL`/Netlify AI Gateway ou `OPENAI_API_KEY` estiverem disponiveis, ela usa IA; caso contrario, usa uma leitura simbolica local para manter o MVP funcional.

## Deploy

O Netlify usa `npm run build` e publica a pasta `dist`, conforme `netlify.toml`.
