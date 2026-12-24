import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Game Guides',
  description: 'Converted game guides — browsable, searchable, print-friendly.',
  cleanUrls: true,
  vite: {
    server: {
      host: true,
      port: 5173
    }
  },
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guides', link: '/guides/' }
    ],
    sidebar: {
      '/guides/zelda/ocarina-of-time/': [
        { text: 'Ocarina of Time', link: '/guides/zelda/ocarina-of-time/' }
      ]
    },
    search: {
      provider: 'local'
    },
    outline: {
      level: [2, 3]
    }
  }
})
