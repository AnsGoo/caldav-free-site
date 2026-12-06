# 日历与日程

历记本身就是一个完整的 CalDAV 服务器， calendar 数据以标准 `.ics` 对象存储，可以被任何兼容 CalDAV 的客户端读写。任务工作台里的日程视图只是这些数据的另一种展示方式。

## 协议兼容

| 标准 | 支持的能力 |
| --- | --- |
| RFC 4791 CalDAV | principal 发现、calendar-home-set、MKCALENDAR、calendar-query、calendar-multiget、free-busy-query |
| RFC 4918 WebDAV | PROPFIND、PROPPATCH、GET/HEAD、PUT、DELETE、OPTIONS、extended MKCOL |
| RFC 6578 Sync | `sync-collection`、增量同步 token、删除墓碑（tombstone） |

其他细节：

- 强 ETag，支持 `If-Match` / `If-None-Match` 条件请求与 `If-Modified-Since`。
- 日历级 `getctag`（CalendarServer 扩展），以及 Apple `calendar-color` / `calendar-order`。
- `supported-calendar-component-set` 可按日历启用 `VEVENT` / `VTODO` / `VJOURNAL`。
- `calendar-data` 支持 `<expand>` 展开、时间范围过滤、文本/参数/property 过滤。
- REPORT 支持 `calendar-query`、`calendar-multiget`、`sync-collection`、`free-busy-query`。
- 多用户与 owner 隔离，管理员可跨用户管理。
- Basic Auth + PBKDF2-SHA256 密码哈希，认证结果短期缓存，改密立即失效。

## 重复事件与时区

- 重复规则支持 RRULE、RDATE、EXDATE、RECURRENCE-ID 覆盖、COUNT/UNTIL、BYSETPOS/BYDAY 等。
- 内嵌 IANA tzdata，支持 VTIMEZONE 回退、Windows TZID 映射与 DST 展开。
- 重复日程支持「仅此次 / 整个系列」编辑与删除，工作台与 CalDAV 客户端的例外双向同步。

## 工作台里的日历视图

工作台日历叠加当前用户所有 CalDAV 日历的 `VEVENT`（重复事件会展开）与任务到期时间，支持：

- 月、周、2 周、3 日、日、日程、年七种视图；日程视图展示未来 30 天。
- 外部 ICS 日历订阅与内置节假日日历；订阅与节假日事件只读，但可查看详情。
- 月视图支持农历与节气，移动端用紧凑圆点展示事件密度。
- 直接在工作台新建、编辑、删除日程，维护参与人邮箱。
- 拖拽改期、拖动事件底部边缘调整时长。
- 日程可写 CalDAV `VALARM` 提醒：页面打开时触发浏览器通知，服务端也会写入站内通知并投递 Web Push / 邮件，通知可直接打开对应日程实例。

::: tip 管理页与工作台的分工
新建日程请到任务工作台。管理后台的日历详情页保留的是跨用户管理、CalDAV URL 查看、删除日历与原始 ICS 编辑这些能力。
:::

## 服务端端点速查

| 路径 | 说明 |
| --- | --- |
| `/.well-known/caldav` | 301 → `/`，principal 发现 |
| `/` | PROPFIND 返回当前用户 `current-user-principal` |
| `/principals/{user}/` | principal，返回 `calendar-home-set` |
| `/calendars/{user}/` | 日历集合（calendar home） |
| `/calendars/{user}/{calendar}/` | 日历集合，支持 GET 聚合 ICS |
| `/calendars/{user}/{calendar}/{name}.ics` | 日历对象资源 |
| `/api/admin/tasks/calendar` | 指定日期范围内的事件（展开重复） |

完整端点列表见 [HTTP API](/dev/api)。
