---
sidebar_position: 5
title: BlazeRate
description: Aplicacao web para explorar, favoritar, avaliar e comentar filmes e series.
---

# BlazeRate

## Visao geral

O **BlazeRate** e uma aplicacao web para explorar, pesquisar, favoritar, marcar como assistidos, avaliar e comentar filmes e series. A ideia nasceu como uma releitura pessoal de plataformas como Letterboxd, mas com foco em construir uma experiencia propria usando React, consumo de API externa e persistencia de dados do usuario.

O projeto foi pensado como uma vitrine tecnica: ele mostra dominio de frontend moderno, integracao com servicos externos, organizacao de componentes reutilizaveis, roteamento SPA, controle de estado local, autenticacao e modelagem basica de dados com regras de seguranca.

## Tecnologias do projeto

![Vite](https://img.shields.io/badge/Vite-0f172a?style=for-the-badge&logo=vite&logoColor=646cff)
![React](https://img.shields.io/badge/React-0f172a?style=for-the-badge&logo=react&logoColor=61dafb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)
![APIs](https://img.shields.io/badge/APIs-0f172a?style=for-the-badge&logo=openapiinitiative&logoColor=6ba539)

## Objetivo do projeto

O objetivo principal foi criar uma plataforma de catalogo audiovisual com uma experiencia fluida para o usuario final. Em vez de ser apenas uma tela de busca consumindo uma API, o BlazeRate foi desenvolvido para simular um produto mais completo, com navegacao por categorias, pagina de detalhes rica, interacoes pessoais e recursos sociais.

Na pratica, o projeto resolve alguns desafios comuns em aplicacoes reais:

- Consumir uma API publica de grande volume de dados.
- Normalizar filmes e series em uma mesma experiencia.
- Trabalhar com rotas dinamicas para detalhes de conteudo.
- Criar componentes reaproveitaveis para cards, avaliacoes, comentarios, login e perfil.
- Persistir preferencias locais, como favoritos e assistidos.
- Integrar autenticacao e banco de dados para funcionalidades de usuario.
- Manter a interface responsiva, visualmente consistente e agradavel em desktop e mobile.

## Stack utilizada

- **React 19** como base da interface.
- **Vite** para ambiente de desenvolvimento e build.
- **React Router DOM** para navegacao SPA e rotas dinamicas.
- **Styled Components** para componentes estilizados e temas.
- **Axios** para comunicacao HTTP com a API do TMDB.
- **Supabase** para autenticacao, perfis, avaliacoes e comentarios.
- **LocalStorage** para persistencia rapida de favoritos, assistidos e preferencia de tema.
- **ESLint** para manter uma base minima de qualidade e padronizacao.

## Arquitetura geral

A aplicacao segue uma estrutura simples e direta, separando responsabilidades por tipo de arquivo:

```txt
src/
├── components/      # Componentes reutilizaveis da interface
├── contexts/        # Contextos globais, como autenticacao e tema
├── hooks/           # Hooks customizados
├── pages/           # Paginas principais da aplicacao
├── services/        # Camada de comunicacao com APIs externas
└── main.jsx         # Ponto de entrada da aplicacao
```

Essa organizacao ajuda a manter o projeto legivel conforme ele cresce. As paginas ficam responsaveis por montar a experiencia de cada rota, enquanto componentes e services concentram partes reutilizaveis.

## Principais funcionalidades

### Exploracao de filmes e series

A pagina inicial e as paginas de categorias consomem dados do TMDB para exibir conteudos populares, lancamentos, mais bem avaliados e tendencias. A aplicacao trabalha tanto com filmes quanto com series, tratando diferencas de campos como `title` e `name` sem expor essa complexidade para o usuario.

### Busca

O sistema de busca permite procurar filmes e series usando os endpoints do TMDB. A experiencia foi pensada para ser rapida e objetiva, com resultados em grid e filtros por tipo de midia.

### Pagina de detalhes

A pagina de detalhes e uma das partes mais importantes do projeto. Ela reune poster, backdrop, sinopse, generos, elenco, nota media, trailer, recomendacoes e acoes pessoais do usuario.

Esse fluxo usa rotas dinamicas como:

```txt
/movie/:id
/tv/:id
```

A partir do tipo da rota, a aplicacao decide se deve buscar detalhes de filme ou serie.

### Favoritos e assistidos

O projeto possui um hook customizado, `useFavorites`, responsavel por gerenciar favoritos e conteudos assistidos. Esses dados sao salvos no `localStorage`, o que permite uma experiencia simples e persistente sem exigir login.

Essa escolha foi proposital: favoritos e assistidos sao interacoes leves, entao podem funcionar localmente. Ja comentarios e avaliacoes exigem identificacao do usuario e ficam ligados ao Supabase.

### Autenticacao e perfil

A autenticacao foi implementada com Supabase, oferecendo login por email/senha e login com Google. O contexto de autenticacao normaliza os dados do usuario para que o restante da aplicacao consiga consumir informacoes como `uid`, `email`, `displayName` e `photoURL` sem depender diretamente do formato interno retornado pelo Supabase.

Tambem existe uma camada de perfil, onde os dados basicos do usuario sao criados ou atualizados na tabela `profiles`.

### Avaliacoes e comentarios

O banco Supabase possui tabelas para `ratings` e `comments`. As avaliacoes usam uma restricao unica por usuario, conteudo e tipo de midia, evitando multiplas avaliacoes duplicadas para o mesmo item.

Os comentarios sao vinculados ao usuario autenticado e ao conteudo comentado. Para manter seguranca basica, o schema usa Row Level Security, permitindo leitura publica, mas restringindo criacao, atualizacao ou exclusao ao proprio usuario quando necessario.

### Tema claro e escuro

O projeto possui um `ThemeContext` com suporte a tema claro e escuro. A preferencia do usuario e salva no `localStorage`, e as cores sao aplicadas por meio de tokens de tema usados pelos componentes estilizados.

## Integracao com o TMDB

A API do TMDB e usada como fonte principal de dados audiovisuais. A camada `tmdbApi.js` centraliza endpoints como:

- Filmes populares.
- Filmes mais bem avaliados.
- Filmes em cartaz.
- Series populares.
- Busca por filmes, series e multi-resultados.
- Detalhes de filmes e series.
- Creditos, videos, recomendacoes e imagens.
- Pessoas populares e detalhes de elenco.

Centralizar essa comunicacao em um service evita espalhar chamadas HTTP pelas paginas e facilita manutencao, troca de parametros e tratamento de URLs de imagem.

## Modelagem no Supabase

O schema do Supabase foi separado em tres entidades principais:

- `profiles`: guarda dados publicos basicos do usuario.
- `ratings`: guarda avaliacoes de 1 a 5 e uma anotacao opcional.
- `comments`: guarda comentarios vinculados a filmes ou series.

O uso de Row Level Security foi importante para aproximar o projeto de um cenario real. Mesmo sendo um projeto de portfolio, a regra de negocio nao fica apenas no frontend: o banco tambem participa da protecao dos dados.

## Decisoes tecnicas importantes

### Separacao entre estado local e estado remoto

Nem toda interacao precisa ir para o banco. Favoritos e assistidos foram mantidos no navegador por simplicidade e velocidade. Ja avaliacoes e comentarios usam Supabase porque sao dados ligados a identidade e podem ser compartilhados entre sessoes.

### Normalizacao do usuario autenticado

O Supabase retorna usuarios com uma estrutura propria. Para evitar que a aplicacao inteira dependa diretamente desse formato, o `AuthContext` cria um objeto normalizado. Isso reduz acoplamento e facilita futuras trocas ou ajustes na autenticacao.

### Componentizacao da interface

Elementos como cards, estrela de avaliacao, comentarios, modal de pessoa, header e toggle de tema foram separados em componentes. Isso melhora a manutencao e permite repetir padroes visuais sem duplicar logica em varias paginas.

### Service dedicado para APIs

As chamadas para TMDB e Supabase ficam em arquivos de service. Essa decisao deixa as paginas mais limpas e concentra detalhes tecnicos, como endpoints, parametros, URLs de imagem e operacoes de banco.

## Principais desafios

Um dos maiores desafios foi lidar com a diferenca entre filmes e series mantendo uma experiencia unificada. Embora parecam entidades parecidas, elas usam campos e endpoints diferentes no TMDB. Foi necessario tratar essas diferencas com cuidado para nao duplicar telas desnecessariamente.

Outro ponto importante foi equilibrar funcionalidades locais e autenticadas. O projeto precisava funcionar bem para visitantes, mas tambem oferecer recursos extras para usuarios logados.

Tambem houve cuidado na experiencia visual: a aplicacao usa backdrops, posters, grades responsivas, animacoes suaves e temas para criar uma sensacao de produto finalizado, nao apenas um prototipo funcional.

## O que este projeto demonstra

Este projeto demonstra conhecimento em:

- Criacao de SPA com React.
- Organizacao de projeto frontend por camadas.
- Consumo de API REST externa.
- Roteamento dinamico.
- Hooks customizados.
- Context API.
- Persistencia com `localStorage`.
- Autenticacao com Supabase.
- Modelagem de tabelas e politicas de seguranca.
- Interface responsiva com Styled Components.
- Tratamento de dados diferentes dentro de uma experiencia unica.

## Melhorias futuras

Algumas evolucoes naturais para o BlazeRate seriam:

- Migrar favoritos e assistidos para o Supabase quando o usuario estiver logado.
- Criar listas personalizadas de filmes e series.
- Adicionar pagina publica de perfil.
- Implementar feed de atividade.
- Melhorar tratamento de erros e estados vazios.
- Criar testes para hooks e services principais.
- Adicionar PWA para uso offline parcial.
- Proteger melhor variaveis de ambiente e separar configuracoes por ambiente.

## Conclusao

O BlazeRate foi construido como uma aplicacao de catalogo audiovisual com cara de produto real. Mais do que consumir uma API e renderizar cards, o projeto explora arquitetura de frontend, estado global, persistencia local, autenticacao, banco de dados, seguranca basica e experiencia de usuario.

Ele representa bem minha forma de construir projetos: primeiro garantindo uma base funcional, depois refinando organizacao, interface e fluxos para que a aplicacao pareca completa, coerente e facil de evoluir.
