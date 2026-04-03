# coolcarrot.best CLI Adapter

OpenCLI adapter for coolcarrot.best - coolcarrot 的个人网站

## Installation

```bash
npm install -g @coolcarrot/opencli-coolcarrot
```

## Commands

### Public (无需登录)

```bash
# 获取公告
coolcarrot announcement

# 论坛
coolcarrot forum list                    # 论坛分类列表
coolcarrot forum category <id>           # 查看分类
coolcarrot forum topic <id>              # 查看帖子
coolcarrot forum search <query>          # 搜索论坛

# 内容浏览
coolcarrot games                         # 游戏列表
coolcarrot program                       # 编程语言
coolcarrot dji                           # DJI 产品
coolcarrot hamster                       # 鼠条🐹

# 打开网站
coolcarrot open
```

### Authentication (需要登录)

```bash
# 登录
coolcarrot login -u <username> -p <password>

# 用户信息
coolcarrot me

# 通知
coolcarrot notifications                 # 通知列表
coolcarrot unread                        # 未读通知数

# 登出
coolcarrot logout
```

### Debug & Diagnostics (调试和诊断)

```bash
# 网站健康检查
coolcarrot debug health                  # 检查所有功能状态
coolcarrot debug check                   # 同上

# API 测试
coolcarrot debug api                     # 测试所有公开 API

# 单端点测试
coolcarrot debug test <endpoint>         # 测试单个端点
                                         # 例: coolcarrot debug test /api/get_user_info.php

# Bug 诊断
coolcarrot debug bug announcement        # 诊断公告功能
coolcarrot debug bug auth                # 诊断认证功能
coolcarrot debug bug forum               # 诊断论坛功能
coolcarrot debug bug user                # 诊断用户功能
coolcarrot debug bug notification        # 诊断通知功能
coolcarrot debug bug all                 # 诊断所有功能
```

## API Endpoints

### Public
- `GET /` - 首页
- `GET /announcements/announcement_api.php?action=get` - 公告
- `GET /login/get_csrf_token.php` - CSRF Token
- `GET /login/captcha.php?action=image` - 验证码
- `GET /forum/forum.php` - 论坛首页
- `GET /forum/category.php?id=<id>` - 论坛分类
- `GET /forum/topic.php?id=<id>` - 论坛帖子
- `GET /forum/search.php?q=<query>` - 论坛搜索

### Authenticated
- `GET /api/get_user_info.php` - 用户信息
- `GET /api/notifications.php?action=get_notifications` - 通知列表
- `GET /api/notifications.php?action=get_unread_count` - 未读数
- `POST /api/notifications.php?action=mark_as_read` - 标记已读
- `POST /login/login_process.php` - 登录
- `GET /login/logout.php` - 登出

## Forum Categories

| ID | Name |
|----|------|
| 1 | 编程 |
| 2 | AI |
| 3 | 游戏 |
| 4 | DJI/无人机 |
| 5 | 下载 |
| 6 | 其他 |

## Debug Features

### Health Check
检查网站所有功能的健康状态:
- 公告 API
- 认证系统 (CSRF, 验证码)
- 论坛功能
- 用户信息
- 通知系统

### API Testing
测试所有公开 API 端点的可用性、响应时间和响应数据。

### Bug Diagnosis
针对每个功能进行详细的 bug 诊断:
- 检查 API 返回格式
- 验证数据完整性
- 提供修复建议

## Author

coolcarrot
