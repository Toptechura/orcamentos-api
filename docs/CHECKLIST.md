# Checklist de Aceite e Smoke Test - orcamentos-api

Este documento detalha o checklist de aceite e o plano de smoke test para a API de orçamentos (`orcamentos-api`).

## 1. Checklist de Aceite

### 1.1. Configuração e Inicialização

-   [ ] Repositório `orcamentos-api` criado no GitHub sob o perfil `Toptechura`.
-   [ ] Estrutura de diretórios conforme `ARCHITECTURE.md`.
-   [ ] Arquivo `.env.example` presente e atualizado.
-   [ ] Dependências instaladas (`npm install`) sem erros críticos.
-   [ ] Build da aplicação (`npm run build`) concluído com sucesso.
-   [ ] Aplicação inicia em modo de desenvolvimento (`npm run dev`) sem erros.

### 1.2. Health Checks

-   [ ] `GET /` retorna status `200` e informações básicas da API.
-   [ ] `GET /health` retorna status `200` e `status: 'ok'`.
-   [ ] `GET /health/live` retorna status `200` e `status: 'alive'`.
-   [ ] `GET /health/ready` retorna status `200` e `status: 'ready'`.

### 1.3. Qualidade de Código e Testes

-   [ ] `npm run lint` (type-check) executa sem erros.
-   [ ] `npm test` executa todos os testes unitários e de integração com sucesso.
-   [ ] Cobertura de testes mínima para cálculo financeiro e numeração sequencial.
-   [ ] Pelo menos um teste de integração para a API.

### 1.4. CI/CD

-   [ ] Workflow de GitHub Actions (`.github/workflows/ci.yml`) configurado para `push` e `pull_request` nas branches `main` e `develop`.
-   [ ] CI executa `lint`, `test` e `build` com sucesso no GitHub Actions.
-   [ ] Branch protection rules configuradas (a ser documentado no README).

### 1.5. Documentação

-   [ ] `README.md` completo com instruções de setup local, scripts e deploy.
-   [ ] `docs/ARCHITECTURE.md` descrevendo a arquitetura do backend.
-   [ ] `docs/DECISIONS.md` registrando as decisões de arquitetura.

## 2. Plano de Smoke Test

O smoke test visa verificar as funcionalidades críticas da API após o deploy.

### 2.1. Testes Manuais (Pós-Deploy)

1.  **Verificar Deploy:** Acessar a URL da API em produção (Render) e confirmar que está online.
2.  **Health Check:** Enviar uma requisição `GET` para `/health` e verificar se o status é `200 OK` e o corpo da resposta indica `status: 'ok'`.
3.  **Rota Raiz:** Enviar uma requisição `GET` para `/` e verificar se o status é `200 OK` e a mensagem de boas-vindas da API é exibida.
4.  **CORS:** Tentar fazer uma requisição `OPTIONS` de um domínio diferente (simulando o frontend) para qualquer rota e verificar se os cabeçalhos CORS estão corretos.

### 2.2. Testes Automatizados (CI/CD)

Os testes automatizados configurados no GitHub Actions (`npm test`) já servem como um smoke test robusto, garantindo que as funcionalidades básicas e os health checks estejam operacionais após cada alteração no código.
