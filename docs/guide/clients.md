# 客户端接入

历记是标准 CalDAV 服务端，可直接被 Apple 日历、iOS/macOS、Thunderbird、DAVx5、GNOME Evolution 等客户端接入。所有客户端使用同一套 **CalDAV 账户 + Basic Auth**，不需要在客户端登录 Web 后台。

## 连接信息

| 项目 | 值 |
| --- | --- |
| 服务器 / Principal URL | `https://dav.example.com/principals/{用户名}/` |
| Calendar Home | `https://dav.example.com/calendars/{用户名}/` |
| 用户名 | 后台创建的用户名（不区分大小写，存储为小写） |
| 密码 | 后台设置的密码 |
| 传输 | 推荐 HTTPS |

把 `dav.example.com` 换成你自己的域名或 IP:端口。管理后台「控制台」页提供了一键复制的接入地址。

## Apple 日历（macOS）

1. 打开「日历」→ 菜单「账户」→「添加账户」。
2. 选择「其他 CalDAV 账户」。
3. 服务器地址填 Calendar Home URL，输入用户名与密码。

## iPhone / iPad

1. 设置 → 日历 → 账户 → 添加账户 → 其他 → 添加 CalDAV 账户。
2. 服务器填 `https://dav.example.com`，账户与密码填后台创建的凭据。
3. 路径通常可以留空，系统会自动走 `/.well-known/caldav` 发现。

## Thunderbird

新建日历 → 位于网络上 → CalDAV → 填写用户名与 Calendar Home URL。

## DAVx5（Android）

添加账户 → 使用 URL 和用户名登录 → 选择 CalDAV → 填入 Calendar Home URL。

::: tip 服务端不提供 CardDAV
DAVx5 里选择仅日历即可，通讯录同步需要另配 CardDAV 服务。
:::

## 历记原生客户端

除了协议接入，项目还提供 Flutter 多端客户端，覆盖 Android、iOS、macOS、Windows 与鸿蒙。客户端走专用的增量同步协议（pull / push），支持离线操作与冲突检测，体验比通用 CalDAV 客户端更完整。

到 [客户端下载页](/download) 获取安装包。客户端同步机制见 [客户端同步协议](/dev/sync)。

## 排错

| 现象 | 排查方向 |
| --- | --- |
| 一直提示密码错误 | 检查反向代理是否透传 `Authorization` 头；用 `curl -u 用户:密码 <principal-url>` 直接验证 |
| 找不到日历 | 确认填的是 Calendar Home URL（`.../calendars/{用户名}/`）而不是服务器根地址 |
| 证书不受信任 | 自签名证书需要把 CA 装到设备上，或改用受信任的证书 |
| 同步不到任务 | 任务工作台通过自动创建的 `caldav-tasks` 日历同步 `VTODO`，确认客户端勾选了该日历 |
