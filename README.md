# orcamentos-api

## Visão Geral

Este repositório contém o backend da aplicação de orçamentos da TopTechUra. Desenvolvido com Node.js, TypeScript e Express, esta API é responsável por gerenciar dados de orçamentos, ordens de serviço, clientes, produtos/serviços e o módulo financeiro. Ele foi projetado para ser escalável, modular e pronto para produção, com suporte a ambientes de preview/staging automáticos.

## Stack Tecnológica

- **Linguagem:** TypeScript
- **Framework:** Node.js com Express
- **Banco de Dados:** PostgreSQL (via Neon, com database branching)
- **CI/CD:** GitHub Actions
- **Deploy:** Render (produção e Preview Environments)

## Estrutura do Projeto

```
orcamentos-api/
├── src/
│   ├── config/             # Configurações da aplicação
│   │   └── server.ts
│   ├── domains/            # Módulos de domínio (e.g., health, auth, orcamentos)
│   │   └── health/
│   │       └── health.routes.ts
│   ├── middleware/         # Middlewares globais (e.g., CORS, error handling)
│   │   ├── cors.ts
│   │   └── errorHandler.ts
│   ├── utils/              # Utilitários gerais (e.g., types, errors, sequential numbers)
│   │   ├── errors.ts
│   │   ├── sequential.ts
│   │   └── types.ts
│   └── index.ts            # Ponto de entrada da aplicação
├── .github/                # Configurações do GitHub (e.g., Workflows de CI)
│   └── workflows/
│       └── ci.yml
├── .env.example            # Exemplo de variáveis de ambiente
├── package.json            # Dependências e scripts do projeto
├── tsconfig.json           # Configuração do TypeScript
├── jest.config.js          # Configuração do Jest
└── README.md               # Este arquivo
```

## Configuração de Ambiente

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example` e preencha com as suas configurações. **Nunca commite o arquivo `.env`!**

```bash
cp .env.example .env
```

Exemplo de `.env`:

```dotenv
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/orcamentos
JWT_SECRET=seu-secret-jwt-super-seguro-aqui
ADMIN_EMAIL=admin@toptechura.com.br
ADMIN_PASSWORD=senha-admin-segura
CORS_ORIGIN=http://localhost:3001
NFSE_PROVIDER=none
NFSE_API_KEY=
NFSE_API_URL=
TZ=America/Sao_Paulo
```

### Instalação

1.  Clone o repositório:
    ```bash
    git clone https://github.com/Toptechura/orcamentos-api.git
    cd orcamentos-api
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor em modo de desenvolvimento com `ts-node`.
- `npm run build`: Compila o código TypeScript para JavaScript.
- `npm start`: Inicia o servidor em modo de produção (após o build).
- `npm test`: Executa todos os testes unitários e de integração com Jest.
- `npm run test:watch`: Executa testes em modo `watch`.
- `npm run test:coverage`: Gera relatório de cobertura de testes.
- `npm run lint`: Executa a verificação de tipos com TypeScript.
- `npm run type-check`: Alias para `npm run lint`.

## Deploy

### Produção

O deploy em produção é feito automaticamente na Render a partir da branch `main`. Certifique-se de que as variáveis de ambiente estejam configuradas corretamente na Render.

### Preview/Staging por PR

Para cada Pull Request, um Preview Environment será criado na Render (se disponível e configurado). Este ambiente apontará para um branch de banco de dados Neon específico para o PR, garantindo isolamento e testes seguros.

## Health Checks

A API expõe os seguintes endpoints de health check:

- `GET /`: Retorna informações básicas da API.
- `GET /health`: Retorna o status geral da API, timestamp e uptime.
- `GET /health/live`: Retorna `alive` para indicar que a aplicação está em execução.
- `GET /health/ready`: Retorna `ready` para indicar que a aplicação está pronta para receber tráfego.

## Próximos Passos

- Implementação dos domínios de `auth`, `clientes`, `produtos`, `orcamentos`, `ordens-servico`, `financeiro`, `configuracoes`, `relatorios`, `notificacoes`.
- Integração com o banco de dados Neon.
- Implementação de autenticação (JWT).
- Validação de schemas e tratamento de erros mais robusto.
- Rate limiting em rotas sensíveis.
