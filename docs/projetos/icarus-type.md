---
sidebar_position: 6
title: Icarus Type
description: Aplicacao gamificada para praticar digitacao e ingles usando letras de musica.
---

import ProjectGallery from '@site/src/components/ProjectGallery';

# Icarus Type

## Visao geral

O **Icarus Type** e um projeto web criado para transformar pratica de digitacao em ingles em uma experiencia mais musical, interativa e acompanhavel. A ideia central e simples: o usuario escolhe uma musica, recebe a letra como material de pratica e digita acompanhando o texto, enquanto o sistema mede desempenho, progresso, consistencia e evolucao.

Apesar de parecer apenas um jogo de typing, o projeto foi pensado como uma plataforma completa de treino. Ele combina busca de musicas, letras, traducao, modos de pratica, autenticacao, perfis, favoritos, progresso por XP, desafios diarios, ranking, compartilhamento de resultados e duelos entre jogadores.

O objetivo nao foi criar somente uma tela bonita, mas um produto com fluxo real de uso: entrar, escolher uma musica, praticar, medir resultado, salvar historico, comparar evolucao e voltar depois para continuar melhorando.

## Tecnologias do projeto

![HTML5](https://img.shields.io/badge/HTML5-0f172a?style=for-the-badge&logo=html5&logoColor=e34f26)
![CSS3](https://img.shields.io/badge/CSS3-0f172a?style=for-the-badge&logo=css3&logoColor=1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-0f172a?style=for-the-badge&logo=javascript&logoColor=f7df1e)
![Supabase](https://img.shields.io/badge/Supabase-0f172a?style=for-the-badge&logo=supabase&logoColor=3ecf8e)
![APIs](https://img.shields.io/badge/APIs-0f172a?style=for-the-badge&logo=openapiinitiative&logoColor=6ba539)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)

## Galeria do projeto

<ProjectGallery
  items={[
    {
      src: '/img/projetos/icarus-type/screenshot-1.webp',
      alt: 'Tela inicial do Icarus Type com busca, artistas recentes e atalhos de modo',
      caption: 'Tela inicial com busca e artistas recentes',
    },
    {
      src: '/img/projetos/icarus-type/screenshot-2.webp',
      alt: 'Tela de spotlight de artista do Icarus Type com lista de musicas e status de sincronizacao',
      caption: 'Spotlight de artista e lista de musicas',
    },
    {
      src: '/img/projetos/icarus-type/screenshot-3.webp',
      alt: 'Tela de pratica do Icarus Type com letra, metricas de digitacao, teclado virtual e player Spotify',
      caption: 'Modo de pratica com letra, metricas e player',
    },
  ]}
/>

## Proposito do projeto

O projeto nasceu da vontade de juntar tres interesses em uma unica experiencia:

- **Aprendizado de ingles**, usando letras de musica como contexto real de vocabulario.
- **Pratica de digitacao**, com metricas como WPM, precisao, erros e consistencia.
- **Gamificacao**, usando XP, niveis, streaks, conquistas, desafios e ranking para manter o usuario engajado.

Em vez de tratar a digitacao como um exercicio mecanico, o Icarus Type tenta dar um motivo para o usuario praticar: ele digita algo que reconhece, acompanha musicas, salva palavras, revisita erros e consegue enxergar progresso.

## Principais funcionalidades

### Pratica de digitacao com letras

O nucleo do projeto e o modo de jogo, onde a letra da musica e quebrada em palavras e linhas para que o usuario digite em sequencia. Durante a partida, o app acompanha:

- palavra atual;
- caracteres corretos e incorretos;
- caracteres extras;
- tempo total;
- WPM;
- precisao;
- historico de velocidade;
- consistencia da digitacao;
- resultado final da rodada.

Tambem existe suporte a diferentes modos de pratica, como:

- **Normal**, focado em digitacao direta da letra.
- **Cloze**, onde partes do texto podem ser ocultadas para estimular memoria e compreensao.
- **Rhythm**, com uma proposta mais proxima de acompanhar o ritmo da musica.
- **Practice errors**, para revisar pontos em que o usuario teve dificuldade.

### Busca de musicas e letras

O projeto utiliza varias fontes externas para melhorar a chance de encontrar conteudo util para o usuario. Entre as integracoes e estrategias presentes no app estao:

- busca por artista e titulo;
- sugestoes de artistas e musicas;
- consulta de letras por APIs externas;
- fallback entre provedores quando uma fonte nao retorna resultado;
- uso de catalogos auxiliares como iTunes e Deezer para enriquecer metadados;
- suporte a letras customizadas inseridas manualmente pelo usuario.

Essa abordagem evita que o app dependa de uma unica API. Se uma fonte falha, o sistema tenta outras alternativas antes de desistir.

### Integracao com Spotify

O projeto tambem possui integracao com Spotify usando fluxo OAuth com PKCE. Essa escolha e importante porque permite autenticar o usuario sem expor segredo de cliente no frontend.

A integracao permite trabalhar com:

- login via Spotify;
- tokens de acesso e refresh token;
- escopos obrigatorios e opcionais;
- historico de musicas recentes;
- sincronizacao de tokens com o perfil do usuario;
- preferencia de player no perfil.

O codigo tambem trata expiracao de token, renovacao e validacao de escopos, o que mostra uma preocupacao maior com fluxo real de autenticacao, nao apenas com uma chamada simples para API.

## Arquitetura geral

O Icarus Type foi construido como uma aplicacao web com HTML, CSS e JavaScript modular. A estrutura principal separa configuracoes, servicos, utilitarios, recursos de interface e integracoes externas.

Alguns pontos importantes da organizacao:

- `index.html`: estrutura principal da interface e modais.
- `scripts/main.js`: orquestracao da experiencia, estado da aplicacao, fluxo de jogo e integracoes.
- `scripts/services/spotifyAuth.js`: autenticacao com Spotify via PKCE.
- `scripts/services/spotifyApi.js`: chamadas auxiliares para API do Spotify.
- `scripts/config`: configuracoes de app, temas, Supabase, Spotify e presets.
- `styles`: estilos globais, componentes e sistema de temas.
- `api`: funcoes serverless usadas no deploy.
- `supabase/schema.sql`: modelagem do banco, politicas de seguranca e funcoes RPC.

Mesmo sendo um projeto frontend, ele possui uma camada backend importante via Supabase e funcoes serverless, principalmente para autenticacao, persistencia, ranking, progresso e recursos sociais.

## Backend, dados e seguranca

O Supabase e usado como base para autenticacao, banco de dados, storage e funcoes RPC. O schema cobre varias areas do produto:

- perfis de usuario;
- avatar, bio e preferencias;
- progresso de XP e niveis;
- historico de partidas;
- sessoes de jogo;
- streaks;
- desafios diarios;
- ranking semanal e mensal;
- favoritos;
- resultados compartilhados;
- amizades;
- duelos;
- tokens OAuth vinculados ao usuario.

Um ponto importante do projeto e o uso de **Row Level Security (RLS)**. Em vez de deixar tabelas abertas para o cliente, as regras definem o que cada usuario pode ler, inserir ou alterar. Para operacoes mais sensiveis, o projeto usa funcoes RPC com `security definer`, centralizando regras de negocio no banco.

Isso aparece, por exemplo, em acoes como:

- aplicar progresso apos uma partida;
- atualizar streak;
- reivindicar recompensa de desafio diario;
- criar e buscar resultados compartilhados;
- gerenciar amizades;
- criar, entrar e atualizar progresso em salas de duelo.

Essa escolha melhora a confiabilidade da aplicacao, porque calculos importantes nao ficam totalmente dependentes do frontend.

## Sistema de progresso

A gamificacao do projeto foi pensada para dar continuidade ao uso. O usuario nao apenas joga uma partida isolada; ele acumula historico e progride.

O sistema inclui:

- XP por partida;
- penalidades por erro;
- recuperacao parcial de XP em praticas posteriores;
- niveis;
- prestigio;
- badges;
- streaks diarios;
- desafios diarios com recompensa;
- estatisticas de desempenho;
- ranking por periodo.

A ideia e transformar cada sessao em uma pequena contribuicao para o progresso geral do usuario.

## Interface e experiencia do usuario

O projeto possui uma interface com varios detalhes voltados para uso continuo:

- onboarding para novos usuarios;
- modais de perfil, configuracoes, pratica e resultados;
- teclado virtual visual;
- popover de palavra com significado, traducao e audio;
- modo OpenDyslexic para acessibilidade;
- sons opcionais;
- seletor de temas;
- preview e estatisticas durante a partida;
- feedback visual de erros e acertos;
- telas de compartilhamento e perfil publico.

O sistema de temas tambem foi desenhado de forma centralizada. Cada tema parte de uma paleta base de cinco cores, e o restante da interface usa tokens derivados. Isso evita espalhar cores fixas pelo projeto e facilita manter consistencia visual.

## Recursos sociais

Uma parte mais ambiciosa do Icarus Type e a camada social. O projeto nao se limita ao usuario individual; ele tambem inclui:

- perfis publicos por slug;
- compartilhamento de resultados;
- solicitacoes de amizade;
- lista de amigos com estatisticas;
- snapshot de perfil de amigos;
- salas de duelo;
- convites para duelo;
- progresso de duelo em tempo quase real.

Esses recursos aproximam o projeto de uma plataforma, nao apenas de uma ferramenta local.

## Desafios tecnicos

Alguns dos principais desafios do projeto foram:

- sincronizar estado de jogo, interface e metricas em tempo real;
- lidar com APIs externas instaveis ou com respostas incompletas;
- implementar autenticacao OAuth com PKCE no navegador;
- persistir progresso sem permitir manipulacao simples pelo cliente;
- modelar ranking, XP, desafios e duelos no banco;
- manter a interface responsiva mesmo com muitos modais e estados;
- criar um sistema de temas flexivel sem hardcode visual espalhado;
- equilibrar gamificacao com utilidade real para aprendizado.

## Decisoes de implementacao

Algumas decisoes que definem bem o projeto:

- **JavaScript modular sem framework pesado**, para manter controle direto sobre estado, DOM e fluxo do jogo.
- **Supabase como backend principal**, aproveitando Auth, Postgres, RLS, Storage e RPC.
- **Spotify com PKCE**, por ser mais adequado para aplicacoes publicas no navegador.
- **Fallbacks para busca de conteudo**, evitando dependencia de uma unica fonte de letras ou metadados.
- **Sistema de temas por tokens**, facilitando evolucao visual.
- **Regras de progresso no backend**, reduzindo risco de manipulacao de XP e estatisticas.

## O que este projeto demonstra

O Icarus Type mostra dominio em varias frentes:

- construcao de aplicacao web interativa;
- manipulacao de DOM e eventos em tempo real;
- integracao com APIs externas;
- autenticacao OAuth;
- modelagem relacional no Supabase/Postgres;
- uso de RLS e funcoes RPC;
- gamificacao e sistemas de progressao;
- design de experiencia de usuario;
- organizacao de codigo frontend;
- preocupacao com acessibilidade e personalizacao.

Mais do que uma prova de conceito, o projeto demonstra capacidade de transformar uma ideia em um produto com fluxo completo, regras, persistencia, identidade visual e recursos sociais.

## Possiveis proximos passos

Algumas evolucoes naturais para o projeto seriam:

- separar melhor a logica de jogo em modulos menores;
- criar testes automatizados para calculo de XP, WPM e fluxo de progresso;
- melhorar a sincronizacao em tempo real dos duelos usando canais realtime;
- adicionar mais provedores de musica ou letras;
- criar uma area dedicada de revisao de vocabulario salvo;
- expandir conquistas e missoes;
- melhorar a documentacao tecnica de deploy e variaveis de ambiente;
- evoluir a arquitetura para facilitar manutencao conforme o app crescer.

## Resumo para portfolio

O **Icarus Type** e uma aplicacao web gamificada para praticar digitacao e ingles usando letras de musica. O projeto combina frontend interativo, integracao com Spotify, busca de letras, traducao, perfis de usuario, progresso por XP, ranking, desafios diarios, favoritos, compartilhamento e duelos. A base tecnica utiliza JavaScript modular, Supabase, funcoes RPC, Row Level Security, funcoes serverless e um sistema de temas baseado em tokens.

Esse projeto representa uma exploracao completa entre produto, aprendizado, musica e tecnologia, mostrando nao apenas a implementacao visual, mas tambem a preocupacao com arquitetura, seguranca, persistencia de dados e experiencia real de usuario.
