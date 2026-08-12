---
sidebar_position: 2
title: Controle Financeiro
description: Projeto web para acompanhamento de financas pessoais com dashboard, API e Supabase.
---

import ProjectGallery from '@site/src/components/ProjectGallery';

# Controle Financeiro

## Visão geral

O **Controle Financeiro** é um projeto web criado para centralizar o acompanhamento de finanças pessoais em uma interface clara, visual e orientada à tomada de decisão. A proposta não era apenas registrar entradas e saídas, mas transformar dados financeiros em leitura rápida: saldo, cartões, orçamentos, alertas, categorias e planejamento no tempo.

O projeto foi desenvolvido como um estudo de produto full-cycle, passando por estruturação de experiência, arquitetura de interface, integração com API e organização dos dados financeiros. A ideia principal foi construir uma solução que parecesse simples para o usuário final, mesmo lidando com vários contextos ao mesmo tempo.

## Tecnologias do projeto

![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)
![Node.js](https://img.shields.io/badge/Node.js-0f172a?style=for-the-badge&logo=nodedotjs&logoColor=5fa04e)
![TypeScript](https://img.shields.io/badge/TypeScript-0f172a?style=for-the-badge&logo=typescript&logoColor=3178c6)
![API](https://img.shields.io/badge/API-0f172a?style=for-the-badge&logo=openapiinitiative&logoColor=6ba539)
![Supabase](https://img.shields.io/badge/Supabase-0f172a?style=for-the-badge&logo=supabase&logoColor=3ecf8e)

## Galeria do projeto

<ProjectGallery
  items={[
    {
      src: '/img/projetos/controle-financeiro/cover.webp',
      alt: 'Tela de login do Controle Financeiro com formulario centralizado e identidade visual do projeto',
      caption: 'Tela de login',
    },
    {
      src: '/img/projetos/controle-financeiro/logo.png',
      alt: 'Logo do projeto Desafio Controle Financeiro',
      caption: 'Identidade visual do projeto',
      variant: 'logo',
    },
    {
      src: '/img/projetos/controle-financeiro/screenshot-01.png',
      alt: 'Landing page do Controle Financeiro com chamada principal e previa do dashboard',
      caption: 'Landing page e previa do dashboard',
    },
    {
      src: '/img/projetos/controle-financeiro/screenshot-02.png',
      alt: 'Dashboard principal do Controle Financeiro com saldo, alertas, cartoes e saude financeira',
      caption: 'Dashboard principal',
    },
    {
      src: '/img/projetos/controle-financeiro/screenshot-03.png',
      alt: 'Tela de contas e cartoes do Controle Financeiro',
      caption: 'Contas e cartoes',
    },
    {
      src: '/img/projetos/controle-financeiro/screenshot-04.png',
      alt: 'Tela de orcamentos do Controle Financeiro com progresso por categoria',
      caption: 'Orcamentos por categoria',
    },
    {
      src: '/img/projetos/controle-financeiro/screenshot-05.png',
      alt: 'Calendario financeiro do Controle Financeiro com eventos e saldos do mes',
      caption: 'Calendario financeiro',
    },
    {
      src: '/img/projetos/controle-financeiro/screenshot-06.png',
      alt: 'Central de notificacoes do Controle Financeiro com alertas financeiros',
      caption: 'Central de notificacoes',
    },
  ]}
/>

## Objetivo do projeto

O objetivo central foi criar um painel financeiro que ajudasse o usuário a responder perguntas práticas do dia a dia:

- Quanto dinheiro eu tenho disponível?
- Onde estou gastando mais?
- Quais categorias estão próximas do limite?
- Existem contas, cartões ou compromissos financeiros que exigem atenção?
- Como minhas receitas e despesas se distribuem ao longo do tempo?

Ao invés de montar uma experiência parecida com uma planilha complexa, o projeto foi pensado para reduzir carga cognitiva. Cada área da interface tem uma função clara: mostrar o estado atual, indicar riscos e facilitar uma próxima ação.

## Minha atuação

Atuei na parte de **arquitetura, backend, frontend e organização da experiência**, com foco em construir uma base consistente entre produto e engenharia. O projeto também contou com colaboração de **Paulo Tartari**, contribuindo para a construção e evolução da solução.

Minha responsabilidade principal foi pensar o sistema de ponta a ponta: desde como as informações financeiras deveriam ser organizadas até como esses dados seriam exibidos de forma compreensível no dashboard.

## Stack utilizada

As principais tecnologias e ferramentas utilizadas foram:

- **TypeScript** para garantir mais previsibilidade no desenvolvimento e reduzir erros em estruturas de dados.
- **Node.js** para a construção da API e centralização das regras de comunicação com os dados financeiros.
- **Tailwind CSS** para acelerar a construção visual da interface mantendo consistência entre componentes.
- **Supabase** como base para persistência e estruturação dos dados.
- **API própria** para separar responsabilidades entre interface, dados e regras de negócio.
- **Vercel** para publicação e disponibilização do projeto em ambiente web.

Essa stack foi escolhida por permitir velocidade de desenvolvimento sem abrir mão de uma arquitetura organizada e preparada para evoluir.

## Estrutura da experiência

A interface foi organizada em blocos principais de decisão, cada um com uma responsabilidade específica dentro do fluxo financeiro.

### Visão geral

A visão geral funciona como o primeiro ponto de leitura do usuário. Ela concentra indicadores como saldo, saúde financeira, alertas e cartões em uma única tela. A intenção foi permitir que a pessoa entendesse rapidamente a situação atual sem precisar navegar por várias páginas.

### Contas e cartões

A área de contas e cartões foi pensada para reunir os principais meios financeiros do usuário. Essa separação ajuda a visualizar onde estão concentrados os valores, quais cartões impactam o orçamento e como cada recurso participa da vida financeira.

### Orçamento por categoria

Uma das partes mais importantes do projeto é o controle por categoria. A ideia foi permitir que o usuário defina limites e acompanhe o consumo de cada categoria com feedback visual.

Foram utilizados elementos como barras de progresso, cores e alertas para mostrar quando uma categoria está saudável, próxima do limite ou acima do esperado. Isso torna a informação mais acionável, porque o usuário não precisa interpretar apenas números soltos.

### Calendário financeiro

O calendário foi criado para dar uma leitura temporal às finanças. Em vez de enxergar receitas e despesas apenas como registros isolados, o usuário consegue perceber quando os eventos financeiros acontecem e identificar padrões no mês.

Essa abordagem ajuda no planejamento, principalmente em cenários com vencimentos, recebimentos, compras parceladas ou despesas recorrentes.

### Central de alertas

A central de alertas tem o papel de chamar atenção para pontos críticos. Ela reforça a ideia de que o dashboard não deve ser apenas uma tela de consulta, mas uma ferramenta que ajuda o usuário a agir antes que o problema fique maior.

## Decisões de produto e UX

Uma das principais decisões foi tratar o dashboard como uma experiência de leitura rápida. Em projetos financeiros, é fácil cair no excesso de tabelas, filtros e números. Neste projeto, busquei uma organização mais guiada por contexto.

Algumas decisões importantes foram:

- Priorizar hierarquia visual para separar informação principal, secundária e crítica.
- Usar cores e barras como sinalização de risco, não apenas como decoração.
- Dividir o produto em frentes claras: visão geral, contas, cartões, orçamentos, calendário e alertas.
- Evitar que o usuário precise interpretar muitos dados crus ao mesmo tempo.
- Criar uma base que pudesse evoluir para metas, notificações e automações.

O foco foi construir uma experiência onde a pessoa entende primeiro o cenário e depois decide o que fazer.

## Decisões técnicas

No lado técnico, a separação entre frontend e API foi importante para manter o projeto mais organizado. A interface fica responsável pela experiência e apresentação dos dados, enquanto a API centraliza a comunicação e prepara a base para regras de negócio.

Essa divisão facilita futuras evoluções, como:

- autenticação de usuários;
- importação de dados financeiros;
- criação de metas;
- envio de notificações;
- automações para alertas e recorrências;
- histórico financeiro mais robusto.

O uso de TypeScript ajudou a manter os dados financeiros mais previsíveis, principalmente porque esse tipo de aplicação lida com entidades diferentes, como contas, cartões, categorias, despesas, receitas, limites e alertas.

## Principais desafios

O maior desafio foi organizar muitos contextos financeiros sem deixar a interface pesada. Um dashboard financeiro precisa ser completo, mas também precisa ser rápido de ler. Se a tela fica cheia demais, o usuário perde o foco; se fica simples demais, o produto perde profundidade.

Outro desafio foi transformar números em sinais úteis. Mostrar um valor é simples, mas mostrar se aquele valor representa risco, equilíbrio ou oportunidade exige uma camada maior de pensamento de produto.

Também foi necessário pensar na escalabilidade da estrutura. Mesmo sendo um projeto conceitual, ele foi desenhado como uma base que poderia receber funcionalidades mais avançadas sem precisar recomeçar do zero.

## O que o projeto demonstra

Este projeto demonstra domínio em diferentes camadas de desenvolvimento:

- pensamento de produto aplicado a um problema real;
- modelagem de uma experiência com múltiplos contextos;
- construção de interface com foco em clareza e ação;
- integração entre frontend e API;
- organização de dados financeiros;
- uso de feedback visual para melhorar tomada de decisão;
- preparação da arquitetura para evolução futura.

Mais do que uma tela bonita, o Controle Financeiro mostra a capacidade de transformar um problema cotidiano em uma solução estruturada, navegável e tecnicamente coerente.

## Possíveis evoluções

Algumas melhorias planejadas ou possíveis para uma próxima versão seriam:

- onboarding para ajudar o usuário a configurar suas primeiras contas e categorias;
- metas financeiras personalizadas;
- notificações para vencimentos, estouro de orçamento e mudanças relevantes;
- importação automática ou semi-automática de transações;
- relatórios históricos por período;
- comparação entre meses;
- automações para despesas recorrentes;
- área de insights com recomendações baseadas no comportamento financeiro.

Essas evoluções seguiriam a mesma lógica do projeto original: não apenas adicionar mais dados, mas tornar a leitura financeira mais útil e mais fácil de agir.

## Resumo para portfólio

O **Controle Financeiro** é um sistema web desenvolvido com **TypeScript, Node.js, Tailwind CSS, API própria e Supabase**. O projeto organiza contas, cartões, orçamentos, alertas e calendário financeiro em uma experiência voltada para clareza, redução de atrito e melhor tomada de decisão.

O principal valor do projeto está na combinação entre engenharia, produto e UX: uma solução que não se limita a exibir dados, mas estrutura informações financeiras para que o usuário entenda sua situação e tome decisões com mais segurança.
