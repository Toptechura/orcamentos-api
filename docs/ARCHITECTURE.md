# Arquitetura da API de Orçamentos

## 1. Visão Geral

A API de Orçamentos (`orcamentos-api`) é o componente de backend do sistema TopTechUra, responsável por gerenciar a lógica de negócios e a persistência de dados para orçamentos, ordens de serviço, clientes, produtos/serviços e o módulo financeiro. A arquitetura foi projetada para ser modular, escalável e de fácil manutenção, seguindo princípios de Domain-Driven Design (DDD) e Clean Architecture, onde os domínios de negócio são o centro da aplicação.

## 2. Camadas da Aplicação

A aplicação é estruturada em camadas distintas para promover a separação de responsabilidades e a modularidade:

### 2.1. Camada de Domínio (`src/domains`)

Esta é a camada central, contendo a lógica de negócio pura e as entidades do sistema. Cada domínio (e.g., `clientes`, `orcamentos`, `financeiro`) possui sua própria pasta, encapsulando:

-   **Entidades:** Representações dos objetos de negócio.
-   **Serviços de Domínio:** Lógica de negócio que não pertence a uma única entidade.
-   **Repositórios (Interfaces):** Contratos para acesso a dados, abstraindo a implementação de persistência.
-   **Casos de Uso (Application Services):** Orquestram as operações de domínio para atender às necessidades da aplicação.

### 2.2. Camada de Infraestrutura

Responsável por detalhes técnicos como persistência de dados, comunicação externa e frameworks. Inclui:

-   **Configuração (`src/config`):** Gerenciamento de variáveis de ambiente e configurações gerais da aplicação.
-   **Middlewares (`src/middleware`):** Funções que processam requisições HTTP antes ou depois de serem tratadas pelas rotas (e.g., CORS, tratamento de erros, autenticação).
-   **Adaptadores de Persistência:** Implementações concretas das interfaces de repositório, utilizando um ORM ou driver de banco de dados (a ser implementado).
-   **Adaptadores Externos:** Integrações com serviços externos (e.g., provedores de NFS-e, serviços de e-mail).

### 2.3. Camada de Apresentação (API)

Define os endpoints da API e a forma como a aplicação interage com clientes externos. Utiliza o Express para roteamento e tratamento de requisições HTTP.

-   **Rotas (`src/domains/*/routes.ts`):** Definição dos endpoints e mapeamento para os casos de uso da camada de domínio.
-   **Controladores:** Funções que recebem as requisições, validam os dados de entrada, invocam os casos de uso apropriados e formatam as respostas.

## 3. Fluxo de Requisição

1.  **Requisição HTTP:** Um cliente envia uma requisição para um endpoint da API.
2.  **Middleware:** A requisição passa por middlewares globais (CORS, autenticação, etc.).
3.  **Roteamento:** O Express direciona a requisição para o controlador apropriado.
4.  **Controlador:** O controlador valida os dados de entrada e invoca um caso de uso da camada de domínio.
5.  **Caso de Uso:** O caso de uso orquestra as operações de domínio, utilizando serviços de domínio e interfaces de repositório.
6.  **Repositório (Implementação):** A implementação do repositório interage com o banco de dados (Neon Postgres) para persistir ou recuperar dados.
7.  **Resposta:** O resultado é retornado através das camadas, e o controlador formata a resposta HTTP para o cliente.

## 4. Banco de Dados (Neon Postgres)

Utilizamos Neon Postgres para o banco de dados, aproveitando seus recursos de *database branching*. Para cada *preview deployment* do frontend (Vercel) e *preview environment* do backend (Render), um branch de banco de dados isolado será criado, garantindo que os testes em ambientes de preview não afetem o ambiente de produção ou outros previews.

## 5. CI/CD (GitHub Actions e Render)

### 5.1. GitHub Actions

Workflows de CI são configurados para cada repositório (`orcamentos-api` e `orcamentos-web`). Eles são acionados em `push` para `main` e `develop`, e em `pull_request` para `main` e `develop`. As etapas incluem:

-   Checkout do código.
-   Configuração do ambiente Node.js.
-   Instalação de dependências.
-   Execução de linter e verificação de tipos (`npm run lint`).
-   Execução de testes unitários e de integração (`npm test`).
-   Build da aplicação (`npm run build`).
-   Upload de cobertura de testes (Codecov).

### 5.2. Render

-   **Deploy de Produção:** A branch `main` é configurada para deploy automático na Render, garantindo que as últimas alterações aprovadas sejam rapidamente disponibilizadas em produção.
-   **Preview Environments:** A Render suporta *Preview Environments* por Pull Request. Para cada PR, uma nova instância da API é provisionada, apontando para o respectivo branch de banco de dados Neon. Isso permite testar as alterações em um ambiente isolado antes do merge.

## 6. Qualidade e Boas Práticas

-   **TypeScript End-to-End:** Uso rigoroso de TypeScript para garantir segurança de tipos em toda a aplicação.
-   **Validação por Schema:** Implementação de validação de dados de entrada e saída usando schemas (e.g., Zod, Joi - a ser implementado).
-   **Logs:** Geração de logs estruturados para facilitar o monitoramento e a depuração.
-   **Erros Padronizados:** Tratamento e resposta de erros de forma consistente em toda a API.
-   **Rate Limiting:** Proteção contra abusos e sobrecarga em rotas sensíveis (a ser implementado).
-   **CORS:** Configuração adequada para permitir requisições do frontend.
-   **Testes:** Cobertura de testes unitários e de integração para garantir a robustez da aplicação.

## 7. Segurança

-   **Variáveis de Ambiente:** Configurações sensíveis são gerenciadas via variáveis de ambiente e nunca commitadas no repositório.
-   **Autenticação/Autorização:** Implementação de JWT para autenticação e controle de acesso baseado em funções (a ser implementado).
-   **PIN Financeiro:** Módulo financeiro protegido por PIN pessoal de 6 dígitos.

## 8. Considerações Futuras

-   **Integração NFS-e:** Arquitetura preparada para futura integração com provedores de Nota Fiscal de Serviço Eletrônica.
-   **Módulos de Domínio:** Expansão dos domínios com a lógica de negócio completa para `auth`, `clientes`, `produtos`, `orcamentos`, `ordens-servico`, `financeiro`, `configuracoes`, `relatorios`, `notificacoes`.
