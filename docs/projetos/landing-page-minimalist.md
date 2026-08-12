---
sidebar_position: 3
title: Landing Page Minimalist
description: Landing page minimalista multipagina com HTML, CSS, JavaScript, tema e microinteracoes.
---

# Landing Page Minimalist

## Visao geral

O **Landing Page Minimalist** e um projeto de front-end desenvolvido com o objetivo de criar uma experiencia visual limpa, rapida e objetiva para apresentacao de um estudio ficticio de design e desenvolvimento chamado **lstfm.**.

A proposta principal do projeto foi construir uma landing page com estetica minimalista, boa hierarquia visual, navegacao simples e pequenas interacoes que deixam a interface mais agradavel sem comprometer performance ou clareza.

Mesmo sendo um projeto estatico, ele foi pensado como uma peca de portfolio: a estrutura demonstra dominio sobre HTML semantico, CSS responsivo, organizacao visual, acessibilidade basica, microinteracoes e manipulacao simples de comportamento com JavaScript.

## Tecnologias do projeto

![HTML5](https://img.shields.io/badge/HTML5-0f172a?style=for-the-badge&logo=html5&logoColor=e34f26)
![CSS3](https://img.shields.io/badge/CSS3-0f172a?style=for-the-badge&logo=css3&logoColor=1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-0f172a?style=for-the-badge&logo=javascript&logoColor=f7df1e)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)

## Objetivo do projeto

O objetivo foi desenvolver uma pagina institucional com cara profissional, usando tecnologias fundamentais da web:

- HTML para estruturar o conteudo de forma clara.
- CSS para construir layout, responsividade, tema visual e animacoes.
- JavaScript para adicionar comportamento interativo.

A ideia nao foi criar apenas uma pagina bonita, mas sim uma interface que comunicasse um conceito: **menos ruido visual, mais foco no conteudo**.

O projeto trabalha com uma linguagem visual simples, tipografia forte, espacos bem definidos, uso pontual de cor e imagens em composicao para criar impacto sem depender de excesso de elementos.

## Principais funcionalidades

### Navegacao entre paginas

O projeto possui uma estrutura multipagina, com arquivos dedicados para secoes como:

- `index.html`, pagina principal.
- `produto.html`, apresentacao de produto.
- `produtos.html`, area de loja ou listagem.
- `sobre.html`, pagina institucional.
- `contato.html`, canal de contato.

Essa divisao ajuda a simular uma estrutura real de site institucional, em vez de concentrar tudo em uma unica pagina. Tambem permite trabalhar consistencia entre cabecalho, navegacao, estilos e chamadas de acao.

### Hero visual com composicao de imagens

A primeira dobra da pagina usa uma composicao com imagem principal, imagens secundarias e um elemento circular de destaque.

Essa escolha reforca o conceito visual do projeto: poucos elementos, mas com posicionamento cuidadoso. A composicao usa sobreposicao, profundidade, sombra e movimento sutil para criar uma sensacao mais sofisticada.

### Alternancia de tema

O projeto inclui um botao para alternar entre tema claro e tema escuro.

A implementacao usa classes no elemento raiz da pagina e armazena a preferencia no `localStorage`, permitindo que a escolha do usuario continue ativa ao recarregar a pagina. Tambem existe uma leitura inicial da preferencia do sistema, usando `prefers-color-scheme`.

Esse ponto mostra atencao a experiencia do usuario, porque o site nao apenas muda visualmente: ele respeita preferencias e mantem consistencia entre sessoes.

### Animacoes e microinteracoes

O projeto usa animacoes suaves para entrada de conteudo, hover em botoes, revelacao de elementos ao rolar a pagina e movimento parallax na area principal.

Essas interacoes foram pensadas para dar vida a interface sem transformar a experiencia em algo pesado. O foco continua sendo a leitura e a navegacao.

Tambem ha cuidado com usuarios que preferem menos movimento, usando `prefers-reduced-motion` para reduzir animacoes quando necessario.

### Contador animado

Na area de indicadores, o projeto trabalha com numeros de destaque, como percentual de satisfacao. Esse tipo de recurso ajuda a trazer uma camada de credibilidade visual para a landing page.

Do ponto de vista tecnico, esse recurso mostra como pequenos scripts podem enriquecer a experiencia sem depender de bibliotecas externas.

## Decisoes de desenvolvimento

### HTML semantico

A estrutura do HTML usa elementos como `header`, `nav`, `main`, `section`, `figure`, `aside` e `footer`. Isso torna o conteudo mais organizado e ajuda tanto na manutencao quanto na acessibilidade.

Tambem foram utilizados atributos como `aria-label`, `aria-current`, `aria-pressed` e textos alternativos em imagens, reforcando uma preocupacao inicial com navegacao assistiva.

### CSS baseado em variaveis

O arquivo `style.css` utiliza variaveis CSS para centralizar cores, espacamentos, sombras, raio de borda e largura maxima do container.

Essa abordagem facilita a manutencao do visual. Em vez de repetir valores em varios pontos, o projeto define tokens visuais reutilizaveis, como:

- cor de fundo;
- cor de superficie;
- cor de texto;
- cor secundaria;
- cor de marca;
- sombra;
- raio de borda;
- largura do container.

Esse tipo de organizacao se aproxima de uma logica de design system, mesmo em um projeto pequeno.

### Responsividade

O layout foi construido com grid, containers flexiveis e uso de `clamp()` para adaptar tamanhos de texto em diferentes telas.

A pagina principal usa uma estrutura em duas colunas no desktop, criando equilibrio entre texto e imagem. Em telas menores, a interface pode se reorganizar para preservar legibilidade e evitar que o conteudo fique apertado.

### Performance

Algumas escolhas demonstram preocupacao com carregamento e percepcao de velocidade:

- uso de fontes externas com `preconnect`;
- `prefetch` para antecipar carregamento de uma pagina interna;
- CSS centralizado em um unico arquivo;
- JavaScript leve e sem frameworks;
- imagens carregadas diretamente de servicos externos otimizados.

O projeto foi desenvolvido com tecnologias nativas, o que reduz dependencias e torna a pagina mais simples de hospedar, testar e manter.

## O que eu aprendi com este projeto

Este projeto ajudou a consolidar conceitos importantes de front-end, principalmente na relacao entre design e implementacao.

Alguns aprendizados principais foram:

- como criar uma pagina visualmente forte usando poucos elementos;
- como usar hierarquia tipografica para guiar a leitura;
- como organizar estilos com variaveis CSS;
- como aplicar animacoes sem prejudicar a experiencia;
- como persistir preferencias do usuario com `localStorage`;
- como estruturar um site multipagina mantendo consistencia visual;
- como pensar acessibilidade desde a marcacao HTML.

Mais do que praticar codigo, o projeto serviu como exercicio de criterio: decidir o que entra, o que fica de fora e como cada detalhe contribui para a experiencia final.

## Pontos tecnicos de destaque

O projeto demonstra conhecimento em:

- estrutura HTML semantica;
- navegacao acessivel;
- CSS Grid e Flexbox;
- variaveis CSS;
- responsividade;
- animacoes com `@keyframes`;
- transicoes e estados de hover;
- manipulacao de classes com JavaScript;
- persistencia local com `localStorage`;
- deteccao de preferencia de tema do sistema;
- uso de `IntersectionObserver` para animacoes ao rolar a pagina.

Esses recursos mostram uma base solida de desenvolvimento front-end, especialmente para criacao de interfaces institucionais, landing pages e paginas de portfolio.

## Cuidados de acessibilidade

Apesar de ser um projeto visual, a acessibilidade foi considerada em pontos importantes:

- uso de `alt` em imagens;
- navegacao principal identificada com `aria-label`;
- indicacao da pagina atual com `aria-current`;
- botao de tema com `aria-pressed`;
- contraste controlado por variaveis;
- suporte a reducao de movimento com `prefers-reduced-motion`;
- estrutura semantica para melhorar leitura por tecnologias assistivas.

Esses detalhes tornam o projeto mais inclusivo e demonstram uma visao alem da aparencia da interface.

## Possiveis melhorias futuras

Algumas evolucoes possiveis para o projeto seriam:

- refatorar scripts inline para um unico arquivo JavaScript organizado;
- melhorar a navegacao mobile com menu dedicado;
- adicionar validacao real ao formulario de contato;
- otimizar imagens locais para nao depender apenas de URLs externas;
- criar componentes reutilizaveis para cabecalho e rodape;
- adicionar metadados de SEO e Open Graph;
- revisar todo o fluxo com ferramentas de auditoria como Lighthouse;
- publicar o projeto em uma plataforma de hospedagem estatica.

Essas melhorias poderiam transformar o projeto em uma base ainda mais profissional para landing pages comerciais.

## Conclusao

O **Landing Page Minimalist** e um projeto que mostra como uma interface simples pode carregar bastante intencao tecnica e visual.

Ele combina fundamentos essenciais do front-end com boas praticas de experiencia do usuario: estrutura clara, visual consistente, responsividade, tema persistente, animacoes suaves e preocupacao inicial com acessibilidade.

Para o portfolio, esse projeto funciona como uma demonstracao de capacidade em criar paginas modernas, leves e bem organizadas, sem depender de frameworks ou solucoes complexas. E um exemplo de como dominar o basico da web ainda e uma das formas mais fortes de construir experiencias eficientes.
