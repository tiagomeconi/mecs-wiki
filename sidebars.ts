import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'category',
      label: 'Projetos desenvolvidos',
      link: {type: 'doc', id: 'projetos/index'},
      items: [
        'projetos/dashboard-financeiro',
        'projetos/blazerate',
        'projetos/icarus-type',
        'projetos/biap-escola-de-tecnologia',
        'projetos/landing-page-minimalist',
      ],
    },
    {
      type: 'category',
      label: 'Infraestrutura e DevOps',
      link: {type: 'doc', id: 'infraestrutura-devops/index'},
      items: [],
    },
    {
      type: 'category',
      label: 'Gestao de projetos & pessoas',
      link: {type: 'doc', id: 'gestao-projetos-pessoas/index'},
      items: [],
    },
    {
      type: 'category',
      label: 'Ensinamentos sobre Linux',
      link: {type: 'doc', id: 'linux/index'},
      items: [],
    },
  ],
};

export default sidebars;
