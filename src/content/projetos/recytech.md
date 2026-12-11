---
titulo: RecyTech
resumo: Plataforma de coleta sustentável para catadores e cooperativas, com duas APIs, uma sobre SQL e outra sobre Mongo, mapa de pontos de coleta e demonstração publicada.
cor: pink
capa: recytech
ordem: 4
destaque: true
tipo: fullstack
papel: Backend e APIs (principal), apoio no frontend
equipe: Equipe, Projeto Integrador da Fatec
periodo: '2025'
ano: '2025'
status: código aberto
stack: [NestJS, PostgreSQL, MongoDB, React, Leaflet]
links:
  - { rotulo: demo, url: 'https://recy-tech-web.vercel.app' }
  - { rotulo: web, url: 'https://github.com/OtavioMR/RecyTechWeb' }
  - { rotulo: API SQL, url: 'https://github.com/OtavioMR/RecyTechAPIBack' }
  - { rotulo: API Mongo, url: 'https://github.com/OtavioMR/RecyTechAPIMongo' }
---
## Contexto

Projeto Integrador da Fatec, em grupo, para apoiar a coleta sustentável e o trabalho de catadores e cooperativas: registrar coletas, padronizar informações e dar mais eficiência à operação. O requisito era usar bancos de tipos diferentes, então dividimos o domínio em duas APIs.

## O que construí

Fiquei principalmente com o backend: da modelagem inicial às funcionalidades principais. Duas APIs em NestJS, uma relacional (TypeORM e PostgreSQL, documentada em Swagger) e uma documental com MongoDB (Mongoose). Cadastro, autenticação com JWT, gerenciamento de usuários, pedidos de coleta e tipos de material reciclável. No frontend em React, dei apoio, e os pontos de coleta aparecem num mapa feito com Leaflet.

## Decisões

- **Dois bancos porque os dados são de dois tipos.** O cadastro precisa de integridade. O restante varia de formato.
- **Regras de negócio e rotinas na API.** A consistência dos dados é garantida no backend, não depende de quem consome.
