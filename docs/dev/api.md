# HTTP API

历记对外提供三类接口：

1. **CalDAV / WebDAV**：标准协议，供 Apple 日历、Thunderbird、DAVx5 等客户端使用。
2. **管理后台 JSON API**：`/api/admin/*`，会话 + CSRF 认证，供 Web 后台与工作台使用。
3. **客户端同步 API**：`/api/sync/*`，Basic Auth，供原生客户端离线增量同步。

## CalDAV / WebDAV 端点

| 路径 | 说明 |
| --- | --- |
| `/.well-known/caldav` | 301 → `/`，principal 发现 |
| `/` | PROPFIND 返回当前用户 `current-user-principal` |
| `/principals/` | principal 集合 |
| `/principals/{user}/` | principal，返回 `calendar-home-set` |
| `/calendars/{user}/` | 日历集合（calendar home） |
| `/calendars/{user}/{calendar}/` | 日历集合；GET 返回聚合 ICS |
| `/calendars/{user}/{calendar}/{name}.ics` | 日历对象资源 |

支持的方法：`OPTIONS`、`PROPFIND`、`PROPPATCH`、`MKCALENDAR`、`MKCOL`、`REPORT`、`GET`、`HEAD`、`PUT`、`DELETE`。

REPORT 支持 `calendar-query`、`calendar-multiget`、`sync-collection`、`free-busy-query`。

## 管理后台 API

| 路径 | 说明 |
| --- | --- |
| `/api/admin/*` | 用户、日历、事件、统计等后台接口 |
| `/api/admin/tasks` | 任务工作台数据与任务 CRUD |
| `/api/admin/task-lists` | 清单 CRUD（支持文件夹） |
| `/api/admin/task-lists/{id}/shares` | 清单共享成员与角色管理 |
| `/api/admin/task-folders` | 清单文件夹 CRUD |
| `/api/admin/task-filters` | 保存过滤器 CRUD |
| `/api/admin/task-tags` | 标签统计、重命名、删除 |
| `/api/admin/tasks/batch` | 批量完成 / 移动 / 删除 |
| `/api/admin/tasks/reorder` | 手动排序 |
| `/api/admin/tasks/{id}/restore` | 从垃圾桶恢复 |
| `/api/admin/tasks/{id}/purge` | 彻底删除 |
| `/api/admin/tasks/{id}/attachments` | 任务附件列表 / 上传 |
| `/api/admin/tasks/calendar` | 日期范围内的 CalDAV 事件（展开重复） |
| `/api/admin/tasks/stats` | 任务统计 |
| `/api/admin/tasks/summary` | 摘要数据 |
| `/api/admin/tasks/ai/chat` | AI 对话与工具调用 |
| `/api/admin/tasks/ai/chat/stream` | AI 流式对话（SSE） |
| `/api/admin/notifications` | 站内通知列表与未读数 |
| `/api/admin/notifications/stream` | 通知未读数 SSE 流 |

管理 API 使用 HttpOnly / SameSite 会话 Cookie，所有 POST 请求校验 CSRF token。

## 客户端同步 API

| 路径 | 说明 |
| --- | --- |
| `/api/sync/pull` | 按游标增量拉取变更（Basic Auth） |
| `/api/sync/push` | 批量提交离线操作，ETag 冲突检测 + opId 幂等 |
| `/api/sync/calendar` | 日历数据同步 |

接口只接受 Basic Auth，不接受会话 Cookie，因此不适用 CSRF。协议细节见 [客户端同步协议](/dev/sync)。

## 其他

| 路径 | 说明 |
| --- | --- |
| `/healthz` | 健康检查 |
| `/admin` | Vue 管理后台（仅管理员） |
| `/admin/tasks` | 任务工作台 |

## 手动验证示例

```bash
BASE=http://localhost:5232
AUTH='alice:your-password'

# 发现当前 principal
curl -i -u "$AUTH" -X PROPFIND "$BASE/" \
  -H 'Depth: 0' \
  -H 'Content-Type: application/xml' \
  --data '<propfind xmlns="DAV:"><prop><current-user-principal/></prop></propfind>'

# 时间范围查询
curl -s -u "$AUTH" -X REPORT "$BASE/calendars/alice/home/" \
  -H 'Content-Type: application/xml' \
  --data '<calendar-query xmlns="urn:ietf:params:xml:ns:caldav" xmlns:DAV="DAV:">
    <DAV:prop><DAV:getetag/><calendar-data/></DAV:prop>
    <filter><comp-filter name="VCALENDAR"><comp-filter name="VEVENT">
      <time-range start="20260101T000000Z" end="20270101T000000Z"/>
    </comp-filter></comp-filter></filter>
  </calendar-query>'
```
