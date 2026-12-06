# caldav-free-site

历记（caldav-free）的**项目文档站**与**公开发布仓库**。

源码仓库 `AnsGoo/caldav-free` 是私有的；这个仓库公开，用于：

1. GitHub Pages 上的项目文档（VitePress）。
2. GitHub Releases 上发布客户端安装包与服务端制品。

## 本地开发

```bash
npm install
npm run docs:dev       # http://localhost:5173/caldav-free-site/
```

构建与预览：

```bash
npm run docs:build
npm run docs:preview
```

文档源文件在 `docs/`，配置在 `docs/.vitepress/config.mts`。新增页面后记得同步更新侧边栏。

## 发布文档

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。首次使用请在仓库 Settings → Pages 里把 Source 设为 GitHub Actions。

站点地址：<https://ansgoo.github.io/caldav-free-site/>

## 发布安装包

1. 在私有源码仓库的 CI 里构建各平台产物。
2. 把产物上传到**本仓库**的 Release（不要上传源码归档）。
3. 用 `gh release create vX.Y.Z <assets...> --repo AnsGoo/caldav-free-site` 创建发布。

登录页的客户端下载逻辑会从本仓库的 Releases API 动态读取最新版本号；检测到新 tag 后自动生成本仓库的直链，无需改前端代码。内网或离线环境下会降级跳转到本仓库的 Releases 页。

## 目录结构

```text
docs/
├── .vitepress/
│   ├── config.mts        # 站点配置、导航与侧边栏
│   └── theme/            # 主题与品牌色
├── public/               # Logo、favicon、功能图标
├── guide/                # 快速开始、配置、客户端接入
├── features/             # 功能说明
├── dev/                  # 架构、API、同步协议、打包、路线图
├── download.md           # 客户端下载
└── index.md              # 首页
```
