# 客户端下载

历记的客户端安装包统一发布在本仓库的 GitHub Releases。源码仓库是私有的，但**安装包公开可下载**。

<a href="https://github.com/AnsGoo/caldav-free-site/releases/latest" target="_blank" rel="noopener">前往最新版下载 →</a>

## 平台与产物

| 平台 | 安装包 | 说明 |
| --- | --- | --- |
| Android | `.apk` | 可直接安装；另有 AAB 上传商店用 |
| iPhone / iPad | `.zip` | 未签名，需自行签名或用 TestFlight |
| macOS | `.dmg` | 通用包（Intel + Apple Silicon） |
| Windows | `.exe` | x64 安装包 |
| HarmonyOS NEXT | `.hap` | 未签名 |
| 飞牛 NAS | `.fpk` | `amd64` / `arm64` 两种架构 |

每个 Release 还会产出 Docker 镜像（`ghcr.io/ansgoo/caldav-free`，多架构），以及供 CalDAV 客户端使用的服务端二进制。

## 选择哪个包？

- **NAS 用户**：优先用飞牛 `.fpk`，在应用中心手动安装即可，不需要 Docker。按机器架构选 `amd64`（Intel/AMD）或 `arm64`（RK3588 等）。打包细节见 [打包与发布](/dev/packaging)。
- **手机**：Android 直接装 `.apk`；iOS 因签名限制只提供未签名包。
- **电脑**：macOS 用通用 `.dmg`，Windows 用 x64 `.exe`。
- **只想用标准协议**：任何 CalDAV 客户端都能连服务端，不必装原生客户端，见 [客户端接入](/guide/clients)。

## 版本与更新

版本号以 GitHub Releases 上的最新 tag 为准。Releases 页同时提供更新说明，建议升级前先看一眼。

原生客户端走专用增量同步协议，升级后首次启动会按游标拉取变更；离线超过 90 天的客户端需要全量同步，详见 [客户端同步协议](/dev/sync)。

## 关于签名

iOS 与 HarmonyOS 的安装包未签名，需要用自己的开发者账号签名后才能安装。macOS 的 `.dmg` 未公证，首次打开可能需要在「系统设置 → 隐私与安全性」里手动允许。
