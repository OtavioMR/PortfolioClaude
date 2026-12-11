---
titulo: HobbiesHub
resumo: Rede para quem tem hobbies em comum, com grupos por interesse e mensagens em tempo real. Foi o TCC do técnico.
cor: sky
capa: hobbies
ordem: 7
destaque: false
tipo: academico
papel: Desenvolvimento full stack
equipe: Projeto do TCC
periodo: '2024'
ano: '2024'
status: código aberto
stack: [C#, ASP.NET, Firebase]
links:
  - { rotulo: repositório, url: 'https://github.com/OtavioMR/HobbiesHub-ASP.NET-' }
---
## Contexto

Trabalho de conclusão do Técnico em Informática. A ideia era juntar pessoas por hobby, não por rede de contatos: você entra num grupo porque gosta da mesma coisa que os outros.

## O que construí

Uma aplicação em C# com ASP.NET com perfis, criação de grupos por interesse, feed de atividades e autenticação de usuários. As mensagens trocadas nos grupos chegam em tempo real pelo Firebase Realtime Database.

## Decisões

- **Firebase para o chat.** Mensagens instantâneas pedem sincronização em tempo real, que o Realtime Database já entrega.
- **Versionamento no GitHub.** O desenvolvimento foi versionado com Git e GitHub, o que me fez organizar melhor o código e as boas práticas.
