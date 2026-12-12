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

RecyTech, Sistema de Gestão e Coleta Inteligente, é o Projeto Integrador da Fatec. Uma plataforma para apoiar a coleta sustentável e o trabalho de catadores e cooperativas: facilitar o registro de coletas, padronizar informações e aumentar a eficiência operacional, contribuindo com iniciativas de reciclagem e responsabilidade ambiental. O requisito era usar bancos de tipos diferentes, então dividimos o domínio em duas APIs.

## O que construí

Atuei da modelagem inicial até as funcionalidades principais, principalmente no backend. Defini a arquitetura, modelei as entidades, implementei as regras de negócio e criei rotinas que garantem consistência e confiabilidade dos dados. Desenvolvi fluxos de cadastro, autenticação, gerenciamento de usuários, estruturação de pedidos de coleta e organização dos tipos de materiais recicláveis. São duas APIs em NestJS, uma relacional (PostgreSQL) e uma documental (MongoDB). No frontend em React, dei apoio, e os pontos de coleta aparecem num mapa feito com Leaflet.

## Decisões

- **Dois bancos porque os dados são de dois tipos.** O cadastro precisa de integridade. O restante varia de formato.
- **Regras de negócio e rotinas na API.** A consistência dos dados é garantida no backend, não depende de quem consome.
