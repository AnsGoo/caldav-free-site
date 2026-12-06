# 配置说明

大多数情况下不需要额外配置，安装后直接用管理员账号登录即可。本节列出可能需要调整的选项，适合 Docker、systemd 或飞牛 NAS 部署时参考。

## 常用设置

| 设置项 | 环境变量 | 默认值 | 说明 |
| --- | --- | --- | --- |
| 监听端口 | `CALDAV_ADDR` | `:5232` | 网页与 CalDAV 服务共用的端口 |
| 数据目录 | `CALDAV_DATA` | `./data` | 数据库文件保存位置 |
| 管理员用户名 | `CALDAV_ADMIN_USER` | `admin` | 仅首次启动生效 |
| 管理员密码 | `CALDAV_ADMIN_PASSWORD` | 随机生成 | 仅首次启动生效，至少 8 位 |
| 管理员邮箱 | `CALDAV_ADMIN_EMAIL` | 空 | 用于日历里的账户地址 |
| 对外地址 | `CALDAV_EXTERNAL_URL` | 自动推导 | 管理后台里显示的访问地址 |
| CalDAV 地址 | `CALDAV_PUBLIC_URL` | 自动推导 | 管理后台里展示给客户端的地址 |

数据库文件保存在数据目录下的 `caldav-free.db`。

## 提醒设置

提醒默认开启。通常直接在管理后台的「提醒设置」里配置即可，保存后以页面设置为准。

| 环境变量 | 默认值 | 说明 |
| --- | --- | --- |
| `CALDAV_REMINDERS` | 开启 | 设为 `off` 可关闭服务端提醒 |
| `CALDAV_REMINDER_INTERVAL` | `30s` | 提醒检查间隔 |
| `CALDAV_PUSH_SUBJECT` | `mailto:admin@example.com` | 后台推送的联系人，建议改成自己的邮箱或站点地址 |
| `CALDAV_SMTP_ENABLED` | `0` | 设为 `1` 启用邮件提醒 |
| `CALDAV_SMTP_HOST` | 空 | 发件邮箱服务器 |
| `CALDAV_SMTP_PORT` | `587` | 邮箱服务器端口 |
| `CALDAV_SMTP_USER` | 空 | 邮箱账号 |
| `CALDAV_SMTP_PASSWORD` | 空 | 邮箱密码或授权码 |
| `CALDAV_SMTP_FROM` | 空 | 发件人显示名称 |
| `CALDAV_SMTP_SECURITY` | `starttls` | 加密方式：`starttls` / `tls` / `none` |

::: tip 邮件提醒
多数邮箱服务需要使用「应用专用授权码」而不是登录密码。
:::

## AI 助手

AI 助手的配置在管理后台的「AI 设置」里完成。也可以用环境变量预先填好：

| 环境变量 | 说明 |
| --- | --- |
| `CALDAV_AI_BASE_URL` | 模型服务的接口地址（兼容 OpenAI 格式） |
| `CALDAV_AI_MODEL` | 使用的模型名称 |
| `CALDAV_AI_API_KEY` | 模型的 API Key |

## 反向代理与 HTTPS

公网部署建议使用 HTTPS，这样账户密码不会以明文传输。也可以在启动时同时提供 `-tls-cert` 和 `-tls-key`，由服务端直接启用 HTTPS。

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

启动时不加 `-external-url` 也没关系，管理后台会自动推导。如果使用反向代理，建议显式加 `-external-url https://dav.example.com`，这样后台显示的接入地址更准确。

::: warning 常见问题
如果客户端一直提示密码错误，多半是反向代理没有把认证信息转发给后端。
:::
