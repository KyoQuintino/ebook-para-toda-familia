# E-book para toda família

Loja digital em português do Brasil, com frontend React/Vite e API FastAPI.

## Estrutura

- `frontend/`: React 19, TypeScript, Vite e Tailwind.
- `backend/`: FastAPI, MongoDB (Motor), autenticação Clerk e assistente de leitura.
- `tests/`: configuração de testes end-to-end Playwright.

## Execução local

### Frontend
```bash
cd frontend
corepack enable
yarn install --frozen-lockfile
yarn dev
```

### Backend
```bash
cd backend
python -m venv .venv
# Ative o ambiente virtual e instale as dependências:
pip install -r requirements.txt
cp .env.example .env
# Preencha MONGO_URL, DB_NAME e as chaves necessárias antes de iniciar.
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

O Vite encaminha `/api` para `http://localhost:8001` durante o desenvolvimento.

## Publicação na Vercel

O repositório é um monorepo. Foram preparados dois projetos Git-linked na equipe Quintino:

| Projeto | Root Directory | Função |
|---|---|---|
| `ebook-para-toda-familia` | `frontend` | Loja React/Vite |
| `ebook-para-toda-familia-api` | `backend` | API FastAPI |

A API precisa ser publicada e receber as variáveis de ambiente antes de conectar o frontend. No projeto frontend, configure uma regra de rewrite de `/api/:path*` para o domínio público da API, mantendo frontend e API no mesmo domínio de origem para que o proxy do Clerk funcione.

### Variáveis do backend

Configure em **Vercel → Project → Settings → Environment Variables** (não grave segredos no Git):

- `MONGO_URL`: URI de conexão do MongoDB.
- `DB_NAME`: nome do banco.
- `EMERGENT_LLM_KEY`: chave de acesso ao serviço de IA usado pelo assistente.
- `CLERK_PUBLISHABLE_KEY` e `CLERK_SECRET_KEY`: chaves do Clerk.
- `CORS_ORIGINS`: origem pública da loja; use a URL exata do frontend.

O `ADMIN_EMAIL` pode ser configurado para o e-mail autorizado como administrador, conforme a lógica de permissões do backend.

### Catálogo e pagamentos

Os registros atuais de seed são conteúdo demonstrativo. Antes de vender, substitua-os pelos e-books reais, capas autorizadas, descrições finais e links individuais de checkout Hotmart. Não publique depoimentos demonstrativos como avaliações reais.

### Antes de promover para produção

1. Configure as variáveis de ambiente e o banco.
2. Execute o seed somente depois de confirmar o conteúdo demonstrativo que deve permanecer.
3. Conecte o rewrite do frontend ao domínio da API.
4. Valide login, permissões do painel, catálogo, assistente e checkout.
5. Faça um teste de compra controlado e confirme entrega e garantia na própria Hotmart.
6. Só então promova a implantação para produção.

## Verificações automatizadas

O workflow em `.github/workflows/ci.yml` executa verificação de tipos, lint, build do frontend, compilação Python e testes unitários do recomendador.
