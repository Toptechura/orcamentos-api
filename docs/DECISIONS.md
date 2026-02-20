# Registro de Decisões de Arquitetura (ADR) - orcamentos-api

Este documento registra as principais decisões de arquitetura tomadas durante o desenvolvimento da API de orçamentos (`orcamentos-api`).

## 1. ADR 001: Escolha da Stack Tecnológica Backend

-   **Data:** 2026-02-20
-   **Status:** Aceito
-   **Contexto:** A necessidade de uma API robusta, escalável e de alta performance para o sistema de orçamentos da TopTechUra.
-   **Decisão:** Utilizar Node.js com TypeScript e o framework Express.
-   **Justificativa:**
    -   **Node.js:** Excelente para APIs RESTful, com modelo de I/O não bloqueante, ideal para aplicações com muitas requisições simultâneas. Grande ecossistema de pacotes (npm).
    -   **TypeScript:** Adiciona tipagem estática ao JavaScript, melhorando a manutenibilidade, detecção de erros em tempo de desenvolvimento e colaboração em equipes maiores. Essencial para um projeto de médio a grande porte.
    -   **Express:** Framework web minimalista e flexível para Node.js, amplamente adotado e com vasta documentação e comunidade. Permite construir APIs de forma rápida e eficiente.
-   **Alternativas Consideradas:**
    -   **Python com Django/Flask:** Boa para prototipagem rápida e ciência de dados, mas pode ter desempenho inferior ao Node.js para I/O-bound operations.
    -   **.NET com C#:** Robusto e performático, mas com curva de aprendizado maior para a equipe e ecossistema menos flexível para o perfil do projeto.
    -   **Go com Gin/Echo:** Excelente performance e concorrência, mas com menor maturidade de ecossistema e curva de aprendizado mais acentuada para a equipe atual.

## 2. ADR 002: Estrutura de Projeto e Modularidade

-   **Data:** 2026-02-20
-   **Status:** Aceito
-   **Contexto:** A necessidade de organizar o código de forma lógica e escalável, facilitando a adição de novas funcionalidades e a manutenção.
-   **Decisão:** Adotar uma estrutura baseada em domínios (`src/domains`), seguindo princípios de Domain-Driven Design (DDD) e Clean Architecture.
-   **Justificativa:**
    -   **DDD:** Centraliza a lógica de negócio nos domínios, tornando o sistema mais compreensível e alinhado com as regras de negócio.
    -   **Clean Architecture:** Garante a separação de responsabilidades entre as camadas (domínio, aplicação, infraestrutura, apresentação), tornando o código independente de frameworks e bancos de dados. Facilita testes e refatorações.
    -   **Modularidade:** Cada domínio é um módulo autocontido, com suas próprias rotas, controladores, serviços e modelos, reduzindo o acoplamento e aumentando a coesão.
-   **Alternativas Consideradas:**
    -   **Estrutura por Tipo (controllers/, services/, models/):** Mais simples para projetos pequenos, mas pode levar a um alto acoplamento e dificuldade de manutenção em projetos maiores, pois a lógica de um domínio se espalha por várias pastas.

## 3. ADR 003: Gerenciamento de Banco de Dados com Neon Postgres e Database Branching

-   **Data:** 2026-02-20
-   **Status:** Aceito
-   **Contexto:** A necessidade de um banco de dados PostgreSQL robusto e um fluxo de trabalho eficiente para ambientes de desenvolvimento e preview, sem impactar o ambiente de produção.
-   **Decisão:** Utilizar Neon Postgres com o recurso de *database branching*.
-   **Justificativa:**
    -   **Neon Postgres:** Oferece um PostgreSQL totalmente gerenciado com escalabilidade e performance. O recurso de *database branching* é crucial para o fluxo de CI/CD.
    -   **Database Branching:** Permite criar um branch de banco de dados isolado para cada Pull Request (PR) ou ambiente de preview. Isso garante que os testes em ambientes de staging sejam realizados em dados isolados, evitando conflitos e garantindo a integridade do ambiente de produção. Facilita o desenvolvimento paralelo e a revisão de código.
-   **Alternativas Consideradas:**
    -   **PostgreSQL tradicional em VM:** Exige gerenciamento manual de instâncias e backups, e não oferece *database branching* nativamente, dificultando o fluxo de preview.
    -   **Outros provedores de DBaaS:** Muitos oferecem PostgreSQL gerenciado, mas poucos com a funcionalidade de *database branching* integrada de forma tão eficiente quanto o Neon.

## 4. ADR 004: CI/CD com GitHub Actions, Vercel e Render

-   **Data:** 2026-02-20
-   **Status:** Aceito
-   **Contexto:** A necessidade de automatizar o processo de integração contínua, deploy contínuo e provisionamento de ambientes de preview para frontend e backend.
-   **Decisão:** Utilizar GitHub Actions para CI, Vercel para deploy do frontend e Render para deploy do backend.
-   **Justificativa:**
    -   **GitHub Actions:** Ferramenta de CI/CD nativa do GitHub, fácil de configurar e integrar com o fluxo de trabalho de desenvolvimento. Permite automatizar testes, linting e builds.
    -   **Vercel (Frontend):** Plataforma otimizada para Next.js, oferece *Preview Deployments* automáticos por PR, o que é essencial para o fluxo de staging. Integra-se facilmente com o GitHub e Neon (para database branching).
    -   **Render (Backend):** Plataforma de deploy para serviços web, com suporte a *Preview Environments* por PR (quando disponível no plano). Permite deploy automático da branch `main` e configuração de health checks.
-   **Alternativas Consideradas:**
    -   **Outras plataformas de CI/CD (Jenkins, GitLab CI):** Mais complexas de configurar e manter para este projeto.
    -   **Outras plataformas de deploy (Netlify, AWS Amplify, Heroku):** Vercel e Render foram escolhidas pela integração nativa com Next.js/Node.js e suporte a *Preview Deployments/Environments*.

## 5. ADR 005: Autenticação e Autorização (Admin Único e PIN Financeiro)

-   **Data:** 2026-02-20
-   **Status:** Aceito
-   **Contexto:** Requisito de segurança para ter um único usuário administrador e proteger operações financeiras com um PIN.
-   **Decisão:** Implementar autenticação baseada em JWT para um único usuário administrador, com um PIN de 6 dígitos adicional para acesso ao módulo financeiro.
-   **Justificativa:**
    -   **Usuário Único Admin:** Simplifica o gerenciamento de usuários para o escopo inicial do projeto, focando na funcionalidade principal. A criação de novos usuários via UI/API será bloqueada.
    -   **JWT:** Padrão da indústria para autenticação, leve e escalável. Permite que a API seja stateless.
    -   **PIN Financeiro:** Adiciona uma camada extra de segurança para operações sensíveis, conforme requisito. O PIN será verificado no backend antes de qualquer transação financeira.
-   **Alternativas Consideradas:**
    -   **OAuth2/OpenID Connect:** Mais complexo do que o necessário para um único usuário administrador.
    -   **Sessões baseadas em cookies:** Exige gerenciamento de estado no servidor, o que pode ser menos escalável para APIs RESTful.

## 6. ADR 006: Padrões de Qualidade de Código

-   **Data:** 2026-02-20
-   **Status:** Aceito
-   **Contexto:** Garantir a qualidade, legibilidade e manutenibilidade do código-fonte.
-   **Decisão:** Adotar TypeScript end-to-end, validação por schema, logs estruturados, erros padronizados, rate limiting e CORS adequado.
-   **Justificativa:**
    -   **TypeScript End-to-End:** Garante consistência e segurança de tipos desde o frontend até o backend.
    -   **Validação por Schema:** Previne dados inválidos na aplicação, tanto na entrada da API quanto na UI.
    -   **Logs Estruturados:** Facilita a depuração e o monitoramento em ambientes de produção.
    -   **Erros Padronizados:** Melhora a experiência do desenvolvedor e do usuário ao lidar com erros de forma consistente.
    -   **Rate Limiting:** Protege a API contra ataques de força bruta e uso excessivo.
    -   **CORS Adequado:** Garante que o frontend possa se comunicar com o backend de forma segura.
-   **Alternativas Consideradas:** Nenhuma alternativa foi considerada, pois estas são consideradas boas práticas padrão para desenvolvimento de software moderno.
