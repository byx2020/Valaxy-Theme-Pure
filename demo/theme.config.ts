import { defineThemeConfig } from 'valaxy-theme-pure'

/**
 * Demo 主题配置（主题专属配置集中在此文件；也可直接写在 valaxy.config.ts 的 themeConfig 中）
 * 所有字段均可省略，未配置项使用主题默认值，详见：
 * https://docs.byx2020.com/pure/guide/configuration
 */
export default defineThemeConfig({
  // 全站统一字体（可选）：填写字体名、字体名数组或完整 CSS 字体栈（含通用族）；
  // 留空或删除此项时回退内置「系统字体优先」栈，代码块等宽字体不受影响。
  // font: 'PingFang SC',

  // 全站日期格式（默认 yyyy年MM月dd日；占位符：yyyy 年、MM 月、dd 日）
  // dateFormat: 'yyyy/MM/dd',

  colors: {
    primary: '#9200D1',
  },

  nav: [
    { text: '文章', link: '/posts', icon: 'i-ri-article-line' },
    { text: '归档', link: '/archives', icon: 'i-ri-archive-line' },
    { text: '标签', link: '/tags', icon: 'i-ri-price-tag-3-line' },
    { text: '文档', link: 'https://docs.byx2020.com/pure/', icon: 'i-ri-book-open-line' },
    { text: 'GitHub', link: 'https://github.com/byx2020/Valaxy-Theme-Pure', icon: 'i-ri-github-line' },
  ],

  header: {
    search: 'auto',
  },

  home: {
    avatar: '/favicon.svg',
    author: '边缘星2020',
    quote: {
      enable: true,
      server: '/quotes.json',
      fallback: ['众星罗列夜明深，岩点孤灯月未沉'],
    },
    about: {
      title: '关于',
      paragraphs: [
        'Valaxy Theme Pure 是面向 Valaxy 的 Pure 风格主题，视觉与阅读体验参考上游 astro-theme-pure。',
        '本 demo 展示主题的全部页面与内容组件；安装、配置与开发说明见 <a href="https://docs.byx2020.com/pure/" target="_blank" rel="noopener">主题文档</a>。',
      ],
      moreText: '查看主题文档',
      moreLink: 'https://docs.byx2020.com/pure/',
    },
    projects: {
      title: '主要',
      items: [
        {
          title: 'Pure 主题文档',
          description: '安装、配置、布局、Markdown 与发布说明',
          link: 'https://docs.byx2020.com/pure/',
        },
        {
          title: 'Valaxy Theme Pure',
          description: 'GitHub 源码仓库与问题反馈',
          link: 'https://github.com/byx2020/Valaxy-Theme-Pure',
        },
      ],
    },
    posts: {
      title: '文章',
      limit: 9,
      moreText: '更多我的文章',
      moreLink: '/posts',
    },
  },

  toc: {
    enable: true,
  },

  post: {
    backTo: '/posts',
    copyright: true,
    share: ['weibo', 'x', 'bluesky'],
    // 全站文章正文首行缩进（默认关闭；单篇可用 frontmatter.firstLineIndent 覆盖）
    // firstLineIndent: true,
  },

  // Waline 评论时间格式：默认 'theme' 跟随 dateFormat；可填 'yyyy/MM/dd' 等格式，false 关闭
  // comments: {
  //   walineDateFormat: 'theme',
  // },

  features: {
    pageInfo: true,
    backToTop: true,
    highlightGradient: true,
  },

  ssg: {
    enable: true,
  },

  footer: {
    since: 2020,
    powered: true,
    social: [
      { name: '文档', link: 'https://docs.byx2020.com/pure/', icon: 'i-ri-book-open-line' },
      { name: 'GitHub', link: 'https://github.com/byx2020/Valaxy-Theme-Pure', icon: 'i-ri-github-line' },
    ],
  },
})
