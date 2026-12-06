# 管理后台

管理后台入口是 `/admin`，登录后默认进入任务工作台 `/admin/tasks`。技术栈是 Vue 3 + Vite+ + Arco Design Vue，构建产物由 Go `embed` 打进单个二进制。

## 能做什么

| 模块 | 能力 |
| --- | --- |
| 用户 | 创建、资料修改、密码重置、管理员权限、删除 |
| 日历 | 创建、颜色、排序、时区、描述、组件类型、删除；CalDAV 地址一键复制 |
| 事件 | 列表、原始 ICS 编辑、查看源码、删除；当前用户日历可跳任务台新建 / 编辑 |
| 控制台 | 统计概览、客户端接入地址 |
| 任务工作台 | 清单 / 看板 / 日历 / 四象限 / 时间线等全部功能 |

新建日历的默认时区是 `Asia/Shanghai`（东八区），已有日历保持原时区。

::: tip 管理页与工作台的分工
新建任务和事件请到任务工作台，那里支持自然语言添加、重复规则与提醒。管理日历页保留跨用户管理、CalDAV URL、删除日历与原始 ICS 编辑这些工作台没有的能力。
:::

## 安全机制

- JSON API + HttpOnly / SameSite 会话。
- CSRF token 校验所有管理 POST 请求。
- CSP、`X-Frame-Options: DENY`、`X-Content-Type-Options: nosniff` 响应头。
- 登录限速。
- 响应式布局，手机浏览器可以直接管理。

## 工作台视图路由

各视图使用独立路径，支持直接访问、刷新与浏览器前进后退：

| 路径 | 视图 |
| --- | --- |
| `/tasks` | 所有任务 |
| `/tasks/today` | 今天 |
| `/tasks/next7` | 最近 7 天 |
| `/tasks/inbox` | 收集箱 |
| `/tasks/matrix` | 四象限 |
| `/tasks/calendar` | 日历 |
| `/tasks/timeline` | 时间线 |
| `/tasks/habit` | 习惯 |
| `/tasks/countdown` | 倒数纪念日 |
| `/tasks/focus` | 专注 |
| `/tasks/stats` | 统计 |
| `/tasks/list/:id` | 指定清单 |

各视图的详细用法见 [任务工作台](/features/tasks)。接口列表见 [HTTP API](/dev/api)。
