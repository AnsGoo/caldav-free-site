import { defineConfig } from 'vitepress'

// 站点部署在 GitHub Pages：https://ansgoo.github.io/caldav-free-site/
export default defineConfig({
  title: '历记',
  description: '历记（caldav-free）—— 自托管的 CalDAV 日历与任务服务器，内置任务工作台、习惯打卡、专注计时与多端同步。',
  lang: 'zh-CN',
  base: '/caldav-free-site/',
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/caldav-free-site/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2F55E8' }],
    ['meta', { property: 'og:title', content: '历记 · 自托管 CalDAV 日历与任务服务器' }],
    ['meta', { property: 'og:description', content: 'Go 编写、单二进制、内置 Web 管理后台与任务工作台，兼容 Apple 日历、Thunderbird、DAVx5 等标准客户端。' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '历记',
    nav: [
      { text: '指南', link: '/guide/getting-started', activeMatch: '/guide/' },
      { text: '功能', link: '/features/tasks', activeMatch: '/features/' },
      { text: '下载', link: '/download' },
      { text: '开发', link: '/dev/architecture', activeMatch: '/dev/' },
    ],
    sidebar: [
      {
        text: '快速上手',
        items: [
          { text: '快速开始', link: '/guide/getting-started' },
          { text: '配置说明', link: '/guide/configuration' },
          { text: '客户端接入', link: '/guide/clients' },
        ],
      },
      {
        text: '功能特性',
        items: [
          { text: '任务工作台', link: '/features/tasks' },
          { text: '日历与日程', link: '/features/calendar' },
          { text: '习惯 · 专注 · 倒数', link: '/features/life' },
          { text: '笔记与 AI', link: '/features/notes-ai' },
          { text: '管理后台', link: '/features/admin' },
        ],
      },
      { text: '客户端下载', link: '/download' },
      {
        text: '开发文档',
        items: [
          { text: '架构设计', link: '/dev/architecture' },
          { text: 'HTTP API', link: '/dev/api' },
          { text: '客户端同步协议', link: '/dev/sync' },
          { text: '跨端客户端', link: '/dev/client' },
          { text: '打包与发布', link: '/dev/packaging' },
          { text: 'Docker 镜像', link: '/dev/docker' },
          { text: '路线图', link: '/dev/roadmap' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/AnsGoo/caldav-free-site' },
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档',
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '未找到相关结果',
                footer: {
                  selectText: '选择',
                  selectKeyAriaLabel: '回车',
                  navigateText: '切换',
                  navigateUpKeyAriaLabel: '上箭头',
                  navigateDownKeyAriaLabel: '下箭头',
                  closeText: '关闭',
                  closeKeyAriaLabel: 'Esc',
                },
              },
            },
          },
        },
      },
    },
    footer: {
      message: '历记 · 自托管的 CalDAV 日历与任务服务器',
      copyright: 'Copyright © 2026 AnsGoo',
    },
    outline: [2, 3],
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },
  },
})
