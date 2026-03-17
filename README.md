## SmartLog — Frontend (Login/Cadastro)

Frontend em **Next.js (App Router)** com páginas de **Login** e **Cadastro** integradas ao **Supabase Auth**, já com:

- **Rotas**: `/login`, `/cadastro`, `/dashboard` (protegida), `/` (redirect)
- **Validação**: React Hook Form + Zod
- **UI base**: Tailwind + componentes em `src/components/ui`
- **Auth**: Supabase (email/senha) com suporte a refresh via `middleware`

## Requisitos
- Node.js + npm (ou use o Node portable em `../.tools/node` caso esteja sem permissão de admin)

## Setup

Crie um arquivo `.env.local` (você pode copiar de `.env.example`):

```bash
cp .env.example .env.local
```

Preencha:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Rodando

Instale dependências e suba o server:

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Estrutura (o que importa para o time)

- **Rotas**
  - `src/app/(auth)/login/page.tsx`
  - `src/app/(auth)/cadastro/page.tsx`
  - `src/app/(app)/dashboard/page.tsx`
  - `src/app/page.tsx` (redirect baseado na sessão)
  - `src/middleware.ts` (proteção/redirect)

- **Supabase**
  - `src/lib/env.ts` (validação das envs)
  - `src/lib/supabase/client.ts` (browser client)
  - `src/lib/supabase/server.ts` (server client)

- **Camada de Auth (contrato interno do frontend)**
  - `src/features/auth/api.ts` (signIn/signUp/signOut)
  - `src/features/auth/schemas.ts` (Zod)
  - `src/features/auth/types.ts`

## Contrato com o “backend de aplicação” (perfis/usuarios)

Mesmo com Supabase Auth, o projeto SmartLog (documentação) modela `perfis`/`usuarios`/`motoristas`.

### Expectativa mínima de dados (Supabase DB)

- `perfis` (ex.: `ADMIN`, `MOTORISTA`)
- `usuarios`
  - `id_usuario` (PK)
  - `auth_user_id` (UUID, único, referencia `auth.users.id`)
  - `id_perfil` (FK para `perfis`)

### Bootstrap do usuário de aplicação (pós signUp)

Este frontend assume **Opção A (recomendada)**:
- **Trigger/Function** no Supabase cria automaticamente um registro em `usuarios` quando um `auth.users` é criado, com perfil padrão **MOTORISTA**.

Se o time optar por **Opção B**:
- Implementar `POST /api/users/bootstrap` e trocar a estratégia em `src/features/auth/api.ts`.

## Observações
- A rota `/dashboard` é um **stub** proposital, só para validar autenticação e facilitar a evolução para os módulos do SmartLog.

