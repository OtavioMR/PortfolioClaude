---
titulo: Chamada USP
resumo: Sistema de presença por QR Code, com API em NestJS e interface em React, usado em aula de verdade.
cor: sky
capa: chamada
ordem: 3
destaque: true
tipo: fullstack
papel: API e interface web
equipe: Solo, com uso real
periodo: '2026'
ano: '2026'
status: em uso
stack: [NestJS, React, TypeScript, QR Code, Google APIs]
links:
  - { rotulo: API, url: 'https://github.com/OtavioMR/Chamada-USP-API' }
  - { rotulo: web, url: 'https://github.com/OtavioMR/ChamadaUSP-WEB' }
---
## Contexto

Fazer chamada em sala toma tempo e dá margem a erro. A solução precisava funcionar com o celular que o aluno já tem, sem instalar nada.

## O que construí

O professor abre a chamada na interface web, o aluno escaneia o QR Code e a presença é registrada. A API em NestJS cuida da autenticação (JWT, com senhas protegidas por bcrypt), das chamadas e da geração do QR Code, e se integra às APIs do Google. A interface em React, com React Router e TypeScript, serve para abrir chamadas e consultar os registros.

## Decisões

- **QR Code em vez de aplicativo.** Quem tem câmera já pode usar, e não há loja de aplicativos no caminho.
- **Google APIs.** Os professores já vivem nas ferramentas do Google. Pedir que mudem de lugar é o que faz sistema novo não ser usado.

## Em uso

O sistema é usado em aulas. O código está em dois repositórios, um para a API e outro para a interface web.
