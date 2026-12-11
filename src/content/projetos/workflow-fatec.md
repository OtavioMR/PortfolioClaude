---
titulo: WorkFlow FATEC
resumo: Helpdesk acadêmico com API REST de nível 3, links de ação em cada resposta, tempo real por WebSocket e testes contra um banco de verdade.
cor: mint
capa: workflow
ordem: 2
destaque: true
tipo: backend
papel: Arquitetura da API, rotas, regras de negócio e documentação
equipe: Projeto da faculdade, em equipe
periodo: '2026'
ano: '2026'
status: em construção
stack: [Fastify, Prisma, MySQL, Zod, Argon2, WebSocket, Testcontainers]
links:
  - { rotulo: backend, url: 'https://github.com/4dsm2026/backend_fatecProjeto' }
  - { rotulo: documentação, url: 'https://4dsm2026.github.io/docs_fatecProjeto/' }
---
## Contexto

Um portal de atendimento acadêmico, com chamados, conversa e anexos, catálogo de serviços, setores e papéis. O que me interessava era o desenho da API: queria praticar o nível 3 do modelo de Richardson (HATEOAS) num caso real.

## O que construí

Fiquei com a arquitetura da API, as rotas, as regras de negócio e a documentação. A API usa Fastify, Prisma e MySQL, com entradas validadas por Zod, JWT com refresh token, senhas com Argon2 e Swagger. Há notificações em tempo real por WebSocket, e-mails automáticos e auditoria. Os testes de integração rodam com Vitest e Testcontainers, e o projeto tem Docker e CI.

## Decisões

- **HATEOAS.** Cada resposta traz os links das ações possíveis naquele estado. O frontend deixa de duplicar regras como "este chamado já pode ser encerrado?".
- **Zod nas bordas.** O mesmo esquema valida a entrada e gera o tipo em TypeScript. Um lugar só para mudar.
- **Argon2 em vez de bcrypt.** É o algoritmo recomendado hoje e resiste melhor a hardware especializado.
- **Testcontainers.** Os testes de integração sobem um MySQL de verdade, em vez de simular o banco.
