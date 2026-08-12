import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Mec's Wiki",
  tagline: 'Projetos, infraestrutura, gestao e Linux em um so lugar',
  favicon: 'img/favicon-light.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://meus-docs.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  organizationName: 'meconi',
  projectName: 'meus-docs',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],
  clientModules: ['./src/clientModules/themeFavicon.ts'],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: "Mec's Wiki",
      logo: {
        alt: "Mec's Wiki Logo",
        src: 'img/mecs-logo-black.png',
        srcDark: 'img/mecs-logo-white.png',
      },
      items: [
        {
          to: '/docs/projetos',
          position: 'left',
          label: 'Projetos desenvolvidos',
        },
        {
          to: '/docs/infraestrutura-devops',
          position: 'left',
          label: 'Infraestrutura e DevOps',
        },
        {
          to: '/docs/gestao-projetos-pessoas',
          position: 'left',
          label: 'Gestao de projetos & pessoas',
        },
        {
          to: '/docs/linux',
          position: 'left',
          label: 'Linux',
        },
        {
          type: 'custom-navbarSearch',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Projetos desenvolvidos',
              to: '/docs/projetos',
            },
            {
              label: 'Infraestrutura e DevOps',
              to: '/docs/infraestrutura-devops',
            },
            {
              label: 'Gestao de projetos & pessoas',
              to: '/docs/gestao-projetos-pessoas',
            },
            {
              label: 'Linux',
              to: '/docs/linux',
            },
          ],
        },
        {
          title: 'Contato',
          items: [
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/tiagomeconi/',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/tiagomeconi',
            },
            {
              label: 'Portfolio',
              href: 'https://mecs-projects.vercel.app/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Mec's Wiki. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
