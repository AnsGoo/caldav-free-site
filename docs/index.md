---
layout: home

hero:
  name: 历记
  text: 自托管的日历与任务服务器
  tagline: Go 编写、单二进制、内置任务工作台。把日程、待办、习惯与专注收进自己的服务器，用标准 CalDAV 协议同步到所有设备。
  image:
    src: /logo-horizontal.svg
    alt: 历记 Logo
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 客户端下载
      link: /download
    - theme: alt
      text: 功能特性
      link: /features/tasks

features:
  - icon: /caldav-free-site/icons/tasks.svg
    title: 任务工作台
    details: 滴答清单风格的清单、看板、日历、四象限与时间线视图；子任务、重复、提醒、笔记、共享协作与自然语言快速添加。
    link: /features/tasks
    linkText: 了解任务工作台
  - icon: /caldav-free-site/icons/calendar.svg
    title: 日历与日程
    details: 完整兼容 RFC 4791 / 4918 / 6578；VEVENT、VTODO、时区、重复事件展开、增量同步令牌，Apple 日历与 DAVx5 开箱即用。
    link: /features/calendar
    linkText: 查看日历能力
  - icon: /caldav-free-site/icons/life.svg
    title: 习惯 · 专注 · 倒数
    details: 习惯打卡与热力图、番茄专注计时与统计、倒数纪念日与农历节日，全部与任务同屏协作。
    link: /features/life
    linkText: 查看生活模块
  - icon: /caldav-free-site/icons/notes.svg
    title: 笔记与 AI 助手
    details: Markdown 所见即所得笔记、共享与评论；OpenAI 兼容接口驱动的工具调用 AI，可直接查询和创建任务。
    link: /features/notes-ai
    linkText: 了解笔记与 AI
  - icon: /caldav-free-site/icons/sync.svg
    title: 多端同步
    details: 增量 pull/push 协议、ETag 乐观并发与 opId 幂等；Flutter 客户端覆盖 Android、iOS、macOS、Windows、鸿蒙。
    link: /dev/sync
    linkText: 查看同步协议
  - icon: /caldav-free-site/icons/private.svg
    title: 自己掌控数据
    details: 单二进制、SQLite 单文件数据库、无 CGO；支持裸机、Docker 与飞牛 NAS 原生安装包，数据始终留在自己的机器上。
    link: /guide/getting-started
    linkText: 开始部署
---
