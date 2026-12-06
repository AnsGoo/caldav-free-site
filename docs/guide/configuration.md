# 配置说明

服务端同时支持命令行参数与环境变量。命令行参数优先级更高；环境变量适合 Docker、systemd 与飞牛 NAS 部署。

## 核心参数

| 参数 | 环境变量 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `-addr` | `CALDAV_ADDR` | `:5232` | HTTP 监听地址 |
| `-data` | `CALDAV_DATA` | `./data` | 数据目录（SQLite 文件位置） |
| `-admin-user` | `CALDAV_ADMIN_USER` | `admin` | 首次启动创建的管理员用户名 |
| `-admin-pass` | `CALDAV_ADMIN_PASSWORD` | 随机生成 | 首次启动管理员密码（至少 8 位） |
| `-admin-email` | `CALDAV_ADMIN_EMAIL` | 空 | 管理员邮箱，用于 `calendar-user-address-set` |
| `-external-url` | `CALDAV_EXTERNAL_URL` | 自动推导 | 管理后台展示的对外地址 |
| `-caldav-url` | `CALDAV_PUBLIC_URL` | 自动推导 | 管理后台展示的 CalDAV 公网地址 |
| `-tls-cert` | — | 空 | TLS 证书，与 `-tls-key` 同时提供时启用 HTTPS |
| `-tls-key` | — | 空 | TLS 私钥 |
| `-debug` | — | `false` | 调试日志 |
| `-version` | — | — | 输出版本号 |

数据库文件位于 `<data>/caldav-free.db`，使用 WAL 模式。

## 提醒与通知

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `CALDAV_REMINDERS` | 开启 | 设为 `off` 关闭服务端提醒调度器 |
| `CALDAV_REMINDER_INTERVAL` | `30s` | 调度器检查间隔，最小 `10s` |
| `CALDAV_PUSH_SUBJECT` | `mailto:admin@example.com` | VAPID 联系人，建议改成真实邮箱或站点 URL |
| `CALDAV_SMTP_ENABLED` | `0` | 设为 `1` 启用邮件提醒 |
| `CALDAV_SMTP_HOST` | 空 | SMTP 服务器 |
| `CALDAV_SMTP_PORT` | `587` | SMTP 端口 |
| `CALDAV_SMTP_USER` | 空 | SMTP 用户名 |
| `CALDAV_SMTP_PASSWORD` | 空 | SMTP 密码或授权码 |
| `CALDAV_SMTP_FROM` | 空 | 发件人，缺省使用用户名 |
| `CALDAV_SMTP_SECURITY` | `starttls` | `starttls` / `tls` / `none` |

::: tip 页面配置优先
邮件与 Web Push 提醒也可以在管理后台页面里设置，保存后以页面配置为准。
:::

## AI 助手

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `CALDAV_AI_BASE_URL` | 空 | AI 接口 Base URL（OpenAI 兼容） |
| `CALDAV_AI_MODEL` | 空 | AI 模型名称 |
| `CALDAV_AI_API_KEY` | 空 | API Key（页面保存优先） |

## 反向代理与 HTTPS

公网部署请务必启用 HTTPS——Basic Auth 密码只应通过 TLS 传输。也可以在启动时同时提供 `-tls-cert` 和 `-tls-key` 由服务端自己 terminated TLS。

**Caddy：**

```text
dav.example.com {
    reverse_proxy 127.0.0.1:5232
}
```

**Nginx：**

```nginx
server {
    listen 443 ssl;
    server_name dav.example.com;
    client_max_body_size 20m;

    location / {
        proxy_pass http://127.0.0.1:5232;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_read_timeout 120s;
    }
}
```

启动时加 `-external-url https://dav.example.com`，让管理后台展示正确的接入地址。DAV 响应本身使用相对路径，不受此参数影响。

::: warning 不要丢掉 Authorization 头
反向代理必须把 `Authorization` 头透传给后端，否则客户端会一直提示密码错误。
:::

## 安全说明

- 密码使用 PBKDF2-SHA256（210,000 次迭代、随机盐）存储。
- 管理后台会话为服务端内存会话，12 小时过期；重启后需重新登录。
- 所有管理 POST 请求校验 CSRF token。
- 响应带 CSP、`X-Frame-Options: DENY`、`X-Content-Type-Options: nosniff`。
- 路径分段校验，拒绝 `..`、斜杠与控制字符；对象名有长度限制。
- 请求体上限 12 MiB；XML 解析不启用外部实体。
- Basic Auth 失败统一返回 401，未知用户也执行一次等价开销的校验。

公网部署请配置 HTTPS，并定期备份 `<data>/caldav-free.db`。
