---
titulo: Blog Full Stack
resumo: Blog completo feito sozinho, com login em dois fatores, filas, observabilidade e testes.
cor: yellow
capa: blog
ordem: 1
destaque: true
tipo: fullstack
papel: Tudo, do modelo de dados ao deploy
equipe: Solo
periodo: '2026'
ano: '2026'
status: código aberto
stack: [NestJS, Next, TypeScript, PostgreSQL, Redis, BullMQ, OpenTelemetry]
links:
  - { rotulo: demo (staging), url: 'https://griforio-staging.vercel.app' }
  - { rotulo: repositório do frontend, url: 'https://github.com/OtavioMR/Front-Blog' }
  - { rotulo: repositório do backend, url: 'https://github.com/OtavioMR/Backend-Blog' }
---
## Contexto

Queria um projeto em que eu tivesse que decidir tudo: autenticação, tarefas em segundo plano, monitoramento, testes e publicação. Um blog é simples o bastante para caber na cabeça e grande o bastante para exigir cada uma dessas peças.

## O que construí

Uma API em NestJS com PostgreSQL (TypeORM) e Swagger, e um frontend em Next com React. Login com JWT e segundo fator por TOTP, limite de requisições por cliente, Helmet, fila de tarefas com BullMQ sobre Redis (e-mails e processamento de imagens), health checks, traces com OpenTelemetry e testes com Vitest. O frontend foi publicado na Vercel, em staging.

## Decisões

- **TOTP em vez de código por e-mail.** Não depende de provedor de e-mail e funciona sem internet no celular.
- **BullMQ para o que não precisa responder na hora.** A requisição devolve rápido e o trabalho pesado vai para a fila, com nova tentativa se falhar.
- **OpenTelemetry e health checks.** Traces e verificação de saúde da API fazem parte do projeto desde o começo, não como remendo depois.
- **Limite de requisições na borda da API.** Login e verificação do segundo fator são os alvos óbvios de força bruta.
