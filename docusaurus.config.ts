import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Grow A Chicken Fighter Wiki',
  tagline: 'Wiki, Guide, dan Tier List tidak resmi untuk Grow A Chicken Fighter (Roblox)',
  // Favicon masih menunjuk ke file bawaan (static/img/favicon.ico) sampai favicon custom disediakan.
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://aidilrmdhni.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/chicken-fighter-wiki/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'aidilrmdhni', // GitHub org/user name.
  projectName: 'chicken-fighter-wiki', // Repo name.
  // Branch tujuan untuk perintah `docusaurus deploy` (metode CLI legacy).
  // Tidak digunakan oleh workflow GitHub Actions (.github/workflows/deploy.yml),
  // tapi tetap diset agar konsisten jika suatu saat metode CLI dipakai.
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Remove this to remove the "edit this page" links.
          editUrl: 'https://github.com/aidilrmdhni/chicken-fighter-wiki/edit/main/docs/',
        },
        // Plugin blog dimatikan: konten blog bawaan sudah dihapus dan semua
        // link Blog telah dibersihkan dari navbar/footer agar tidak ada
        // broken link (onBrokenLinks: 'throw').
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Grow A Chicken Fighter Wiki',
      logo: {
        alt: 'Grow A Chicken Fighter Wiki Logo',
        src: 'img/logo.svg',
      },
      items: [
        {to: '/docs/karakter', label: 'Karakter', position: 'left'},
        {to: '/docs/item', label: 'Item', position: 'left'},
        {to: '/docs/tier-list', label: 'Tier List', position: 'left'},
        {to: '/docs/panduan', label: 'Panduan', position: 'left'},
        {
          href: 'https://github.com/aidilrmdhni/chicken-fighter-wiki',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Karakter',
              to: '/docs/karakter',
            },
            {
              label: 'Item',
              to: '/docs/item',
            },
            {
              label: 'Tier List',
              to: '/docs/tier-list',
            },
            {
              label: 'Panduan',
              to: '/docs/panduan',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/aidilrmdhni/chicken-fighter-wiki',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Grow A Chicken Fighter Wiki. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
