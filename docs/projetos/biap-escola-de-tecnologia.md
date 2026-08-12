---
sidebar_position: 4
title: BIAP - Escola de Tecnologia
description: Landing page institucional em React para uma escola de tecnologia.
---

# BIAP - Escola de Tecnologia

## Visao geral

O projeto **BIAP - Escola de Tecnologia** e uma aplicacao web desenvolvida como landing page institucional para uma escola de tecnologia. A proposta foi construir uma experiencia moderna, visualmente atrativa e organizada, capaz de apresentar cursos, valores da instituicao, depoimentos, formulario de contato e fluxo inicial de matricula.

Mais do que uma pagina estatica, a ideia foi trabalhar o projeto como uma interface completa de apresentacao: com rotas separadas, componentes reutilizaveis, animacoes, tema claro/escuro e secoes pensadas para conduzir o usuario ate uma acao principal.

## Tecnologias do projeto

![Vite](https://img.shields.io/badge/Vite-0f172a?style=for-the-badge&logo=vite&logoColor=646cff)
![React](https://img.shields.io/badge/React-0f172a?style=for-the-badge&logo=react&logoColor=61dafb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)

## Objetivo do projeto

O objetivo principal foi simular a presenca digital de uma escola de tecnologia, criando uma pagina que transmitisse inovacao, confianca e praticidade. A interface precisava comunicar rapidamente:

- Quais cursos a escola oferece.
- Qual e a proposta de ensino.
- Quais beneficios o aluno encontra.
- Como o visitante pode entrar em contato ou iniciar uma matricula.

Ao mesmo tempo, o projeto tambem serviu como exercicio pratico de organizacao de uma aplicacao React, componentizacao de interface, uso de bibliotecas modernas de animacao e construcao de uma identidade visual consistente com Tailwind CSS.

## Tecnologias utilizadas

O projeto foi construido com uma stack focada em frontend moderno:

- **React** para construcao da interface em componentes.
- **Vite** como ferramenta de build e ambiente de desenvolvimento rapido.
- **React Router DOM** para controle das rotas internas da aplicacao.
- **Tailwind CSS** para estilizar a interface com classes utilitarias.
- **Framer Motion** para animacoes de entrada, transicoes e efeitos de interacao.
- **NextUI** como base complementar para estrutura visual e provider de interface.
- **JavaScript** como linguagem principal da aplicacao.

Essa combinacao permitiu criar uma aplicacao leve, modular e facil de evoluir.

## Estrutura geral

A aplicacao foi organizada em torno de paginas e componentes. O arquivo principal registra as rotas da aplicacao e envolve tudo com providers globais, como o provider de tema e a configuracao do NextUI.

As principais rotas do projeto sao:

- `/` - pagina inicial com hero, cursos, sobre, chamada para acao e secoes de destaque.
- `/cursos` - pagina dedicada aos cursos oferecidos.
- `/sobre` - apresentacao institucional da escola.
- `/depoimentos` - area com relatos e prova social.
- `/contato` - formulario de contato, newsletter e informacoes institucionais.
- `/matricula` - formulario inicial para demonstrar o fluxo de interesse em matricula.

Essa separacao evita que todo o conteudo fique preso em uma unica tela e facilita a manutencao, ja que cada area pode evoluir de forma independente.

## Decisoes de interface

A identidade visual foi pensada para representar tecnologia e educacao ao mesmo tempo. Por isso, a interface usa bastante contraste entre fundos claros e escuros, gradientes, elementos com movimento e imagens relacionadas a dispositivos, codigo, redes e ambientes de estudo.

Algumas decisoes importantes:

- Uso de um **header fixo** com blur, mantendo a navegacao sempre acessivel.
- Criacao de uma **hero section** forte, com chamada direta e botoes de acao.
- Uso de **cards animados** para apresentar cursos e beneficios.
- Separacao visual das secoes com fundos alternados.
- Inclusao de **dark mode**, respeitando preferencia salva no navegador.
- Formularios com campos controlados para contato e matricula.
- Animacoes sutis para dar sensacao de modernidade sem prejudicar a leitura.

O cuidado aqui foi equilibrar impacto visual com clareza. A pagina precisava parecer moderna, mas ainda ser simples de navegar.

## Componentizacao

Um ponto importante do projeto foi a criacao de componentes reutilizaveis. Em vez de repetir blocos de interface manualmente, partes recorrentes foram isoladas em componentes especificos.

Entre os componentes principais estao:

- **Header**: concentra a navegacao, logo, botao de matricula e alternancia de tema.
- **Footer**: fecha a experiencia com informacoes complementares.
- **ThemeToggle**: controla a troca entre tema claro e escuro.
- **ScrollToTop**: melhora a experiencia ao navegar entre rotas.
- **AnimatedCard**: card com animacao de entrada e efeito no hover.
- **AnimatedGradientBorder**: wrapper visual com borda em gradiente animado.
- **GradientButton**, **AnimatedButton** e **PulseButton**: botoes com variacoes de interacao.
- **GradientText**, **AnimatedText** e **AnimatedCharacters**: componentes para textos com destaque visual.

Essa abordagem deixa o projeto mais organizado e mostra dominio sobre um principio essencial do React: quebrar a interface em pecas menores, reutilizaveis e mais faceis de manter.

## Sistema de tema

O projeto possui suporte a tema claro e escuro por meio de um contexto global. A preferencia do usuario e salva no `localStorage`, permitindo que a escolha continue ativa mesmo depois de recarregar a pagina.

Quando nao existe uma preferencia salva, a aplicacao consulta a configuracao do sistema operacional com `prefers-color-scheme`. Depois disso, o estado do tema controla a aplicacao da classe `dark` no elemento `html`, permitindo que o Tailwind alterne os estilos automaticamente.

Essa solucao mostra uma preocupacao com experiencia de usuario e consistencia visual, sem depender de uma estrutura complexa demais para o tamanho do projeto.

## Formularios e interatividade

O projeto inclui formularios nas paginas de contato e matricula. Eles foram implementados com estado local em React, usando campos controlados. Isso permite capturar os dados digitados, limpar os campos apos o envio e exibir feedback visual para o usuario.

Na pagina de contato, tambem existe uma simulacao de inscricao em newsletter, com estado de carregamento, sucesso e exibicao temporaria de notificacao. Mesmo sendo uma simulacao, esse comportamento ajuda a demonstrar como a interface reagiria em um fluxo real de envio.

Optei por manter essa parte no frontend porque o foco do projeto era a experiencia visual e a organizacao da interface, nao a integracao com um backend real.

## Animacoes

As animacoes foram feitas principalmente com Framer Motion. Elas aparecem em entradas de secoes, cards, imagens, textos e elementos de destaque.

O objetivo das animacoes nao foi apenas decorar a pagina, mas melhorar a percepcao de fluidez. Elementos entram suavemente na tela, cards respondem ao hover e alguns recursos visuais usam movimentos leves para reforcar a ideia de tecnologia e dinamismo.

Tambem foram criadas animacoes CSS personalizadas, como o efeito de flutuacao usado em imagens decorativas. Esse tipo de detalhe ajuda a dar personalidade para a interface sem exigir uma estrutura pesada.

## Principais aprendizados

Esse projeto ajudou a reforcar alguns pontos importantes do desenvolvimento frontend:

- Como estruturar uma aplicacao React com multiplas rotas.
- Como criar componentes reutilizaveis para manter consistencia visual.
- Como usar Tailwind CSS para acelerar a criacao de layouts responsivos.
- Como aplicar dark mode de forma persistente.
- Como usar Framer Motion para deixar a experiencia mais fluida.
- Como organizar formularios com estado local.
- Como transformar uma ideia institucional em uma interface navegavel e apresentavel.

O projeto tambem mostrou a importancia de pensar na experiencia como um todo. Nao basta apenas colocar conteudo na tela; e preciso guiar o usuario, criar hierarquia visual e manter uma linguagem consistente entre as secoes.

## O que eu faria em uma proxima evolucao

Em uma versao mais completa, eu evoluiria o projeto com recursos como:

- Integracao real dos formularios com uma API ou servico de email.
- Validacao mais robusta dos campos.
- Area administrativa para cadastrar cursos e depoimentos.
- Conteudo vindo de um CMS ou banco de dados.
- Melhorias de acessibilidade em componentes interativos.
- Otimizacao das imagens externas e estrategia de fallback.
- Testes automatizados para os principais fluxos.
- Deploy em uma plataforma como Vercel ou Netlify.

Essas melhorias transformariam a landing page em uma aplicacao mais proxima de um produto real.

## Conclusao

O **BIAP - Escola de Tecnologia** foi desenvolvido como uma landing page moderna, componentizada e responsiva, com foco em apresentar uma instituicao educacional de tecnologia de forma profissional.

O projeto demonstra dominio de conceitos importantes do frontend moderno, como rotas, componentes, estados, formularios, tema global, animacoes e estilizacao utilitaria. Ao mesmo tempo, mantem uma estrutura simples o suficiente para ser compreendida, mantida e expandida com facilidade.

Para o meu portfolio, esse projeto representa minha capacidade de transformar uma proposta visual e institucional em uma interface funcional, organizada e pronta para evoluir.
