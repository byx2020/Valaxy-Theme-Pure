import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  lang: 'zh-CN',
  languages: ['zh-CN'],
  title: 'Valaxy Theme Pure',
  url: 'https://www.byx2020.com/',
  timezone: 'Asia/Shanghai',
  author: {
    avatar: '/favicon.svg',
    name: '边缘星2020',
    link: 'https://github.com/byx2020',
  },
  description: 'Valaxy Theme Pure 主题本地预览站点。',
  social: [
    {
      name: '文档',
      link: 'https://docs.byx2020.com/pure/',
      icon: 'i-ri-book-open-line',
      color: '#9200D1',
    },
    {
      name: 'GitHub',
      link: 'https://github.com/byx2020/Valaxy-Theme-Pure',
      icon: 'i-ri-github-line',
      color: '#181717',
    },
  ],
  search: {
    enable: true,
    provider: 'fuse',
  },
  fuse: {
    pattern: 'pages/posts/**/*.md',
    options: {
      keys: ['title', 'tags', 'excerpt', 'content'],
    },
  },
  pageSize: 10,
  statistics: {
    enable: true,
    readTime: {
      speed: {
        cn: 200,
        en: 200,
      },
    },
  },
  mediumZoom: {
    enable: true,
    selector: '.markdown-body img:not(.no-zoom)',
    options: {
      background: 'hsl(var(--pure-background) / 0.9)',
    },
  },
  comment: {
    enable: false,
  },
})
