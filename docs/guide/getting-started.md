# 快速开始

历记是一个自托管的 CalDAV 服务器。服务端是单个 Go 二进制，前端已编译进去，数据存放在一个 SQLite 文件里。有三种常见部署方式，按需选择。

## 方式一：飞牛 NAS（最省事）

在飞牛 NAS 的应用中心手动安装 `.fpk` 安装包，桌面出现「历记」入口，点开即用，不需要 Docker。

1. 到 [客户端下载页](/download) 下载对应架构的安装包：`amd64`（Intel/AMD）或 `arm64`（RK3588 等 ARM 机器）。
2. 飞牛应用中心 → 手动安装 → 选择 `.fpk`。
3. 打开桌面上的「历记」，用初始管理员账号登录。

安装包的目录结构、生命周期脚本与自行打包方法见 [打包与发布](/dev/packaging)。

## 方式二：Docker

镜像随 Release 一起产出，支持 `linux/amd64` 与 `linux/arm64`：

```bash
docker pull ghcr.io/ansgoo/caldav-free:latest
```

用 `docker run` 启动：

```bash
docker run -d --name caldav \
  -p 5232:5232 \
  -v "$PWD/data:/data" \
  -e CALDAV_ADMIN_PASSWORD='a-strong-password' \
  -e CALDAV_EXTERNAL_URL='https://dav.example.com' \
  ghcr.io/ansgoo/caldav-free:latest
```

仓库内也提供了 `docker compose`：

```bash
docker compose up -d --build
```

## 方式三：二进制 / 源码编译

直接运行（数据库会自动创建在 `./data`）：

```bash
go run ./cmd/caldav-free -data ./data -addr :5232
```

也可以显式指定初始管理员：

```bash
go run ./cmd/caldav-free \
  -addr :5232 \
  -data ./data \
  -admin-user admin \
  -admin-pass 'a-strong-password' \
  -external-url 'https://dav.example.com'
```

编译静态二进制：

```bash
make build                          # 产出 bin/caldav-free
CGO_ENABLED=0 go build -trimpath \
  -ldflags="-s -w" -o caldav-free ./cmd/caldav-free
```

::: warning 关于前端产物
`internal/web/dist` 是构建产物，不会提交到仓库。首次构建或修改前端后请先执行 `make web-build`，否则 `/admin` 会返回 `admin UI is not built`。
:::

前端开发模式：

```bash
cd web && npm run dev    # http://localhost:5175/admin/
```

## 首次登录

首次启动会创建管理员账号。若没有通过 `-admin-pass` 或 `CALDAV_ADMIN_PASSWORD` 指定密码，会生成随机密码并打印在终端：

```text
Initial admin password (save it now):
xxxxxxxxxxxxxxxx
```

打开 `http://localhost:5232/admin` 登录管理后台。登录后先做两件事：

1. 在「用户」页创建日常使用的账号（账号密码即 CalDAV 凭据）。
2. 进入 `/admin/tasks` 任务工作台，开始添加任务和日程。

::: tip 只有空库才会创建初始管理员
数据库里已有任何用户时，启动参数中的初始管理员配置会被忽略。后续账号请到管理后台创建。
:::

## 接入客户端

所有客户端使用同一套 CalDAV 账户与 Basic Auth，详见 [客户端接入](/guide/clients)。配置可用环境变量见 [配置说明](/guide/configuration)。
