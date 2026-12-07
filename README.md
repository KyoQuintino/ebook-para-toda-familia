# E-book para toda família

Loja digital em português (pt-BR) de e-books para famílias — histórias infantis, contos,
aventuras juvenis e guias para pais, com checkout **Hotmart**, assistente de leitura com
**IA (OpenAI GPT-5.2)** e painel administrativo protegido.

## Stack

- **Backend**: FastAPI + motor (MongoDB) + Pydantic v2 — catálogo, checkout por clique,
  formulário de contato, assistente de IA em streaming (SSE) e métricas.
- **Frontend**: Vite + React 19 + TypeScript strict + Tailwind v4 + shadcn/ui — Home, Loja,
  Vitrine, Galeria, Depoimentos, Vídeos, Perguntas Frequentes, Contato e Painel.
- **Auth**: Emergent-managed Clerk (e-mail/senha + Google) com papéis `admin`/`member`.

## Rodando

```bash
cd backend && uvicorn server:app --port 8001 --reload   # API em http://localhost:8001
cd frontend && yarn dev                                  # Web em http://localhost:3000
```

Configure `backend/.env` a partir de `backend/.env.example` e popule o catálogo com
`python seed.py`.

> **Nota**: `backend/.env` nunca é versionado (segredos do Clerk e chave da LLM).

## Estrutura

```
backend/   API FastAPI (routers/, models/, lib/) + seed.py
frontend/  Loja React (src/pages, src/components, src/lib/api.ts)
tests/     Playwright e2e + fixtures
```
