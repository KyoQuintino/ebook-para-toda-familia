# E-book para toda família

Loja digital em português do Brasil, com frontend React/Vite e API FastAPI.

## Estrutura

- `frontend/`: React 19, TypeScript, Vite e Tailwind.
- `backend/`: FastAPI, MongoDB (Motor), sessão administrativa própria e assistente de leitura.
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
pip install -r requirements.txt
cp .env.example .env
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

O Vite encaminha `/api` para `http://localhost:8001` durante o desenvolvimento.

## Publicação na Vercel

O repositório possui dois projetos Git-linked:

| Projeto | Root Directory | Função |
|---|---|---|
| `ebook-para-toda-familia` | `frontend` | Loja React/Vite |
| `ebook-para-toda-familia-api` | `backend` | API FastAPI |

Configure o rewrite do frontend para encaminhar `/api/:path*` ao domínio público da API. O proxy deve manter frontend e API na mesma origem pública para que o cookie de sessão HTTP-only seja enviado automaticamente.

### Variáveis do backend

Configure em **Vercel → Project → Settings → Environment Variables**. Nunca grave segredos no Git:

- `MONGO_URL`: URI de conexão do MongoDB.
- `DB_NAME`: nome do banco.
- `EMERGENT_LLM_KEY`: chave do assistente, se utilizado.
- `CORS_ORIGINS`: origem pública exata da loja.
- `ADMIN_EMAIL`: e-mail do único administrador.
- `ADMIN_PASSWORD_HASH`: hash bcrypt da senha (não a senha em texto puro).
- `AUTH_SECRET`: segredo aleatório forte com pelo menos 32 caracteres.

O painel usa uma sessão assinada com validade de 8 horas, guardada em cookie HTTP-only, Secure e SameSite=Lax. A loja e o checkout Hotmart permanecem públicos; não há cadastro obrigatório para comprar.

**Atenção:** antes de ativar a nova autenticação, um responsável deve inserir as três variáveis administrativas na configuração sensível do projeto da API e confirmar a conexão do MongoDB. Não envie senhas, hashes ou segredos pelo chat nem os versione no repositório.

### Catálogo e pagamentos

Os registros atuais de seed podem ser demonstrativos. Antes de vender, confirme os e-books, capas autorizadas, descrições e links individuais de checkout Hotmart. Não publique depoimentos demonstrativos como avaliações reais.

## Antes de promover para produção

1. Configure as variáveis de ambiente e confirme a conexão do banco.
2. Execute o seed somente depois de confirmar o conteúdo.
3. Valide login, permissões do painel, catálogo, assistente e checkout.
4. Faça um teste de compra controlado e confirme entrega e garantia na própria Hotmart.
5. Só então promova a implantação para produção.
