# OpenCLI Adapter: coolcarrot.best

## Purpose
Provide CLI access to coolcarrot.best (coolcarrot 的个人网站) including announcements, forum browsing, games, programming resources, user notifications, and debugging tools.

## Commands

### Public Commands (No Login Required)

| Command | Description | Example |
|---------|-------------|---------|
| `coolcarrot announcement` | Get latest website announcement | `coolcarrot announcement` |
| `coolcarrot forum list` | List forum categories | `coolcarrot forum list` |
| `coolcarrot forum category <id>` | View forum category | `coolcarrot forum category 1` |
| `coolcarrot forum topic <id>` | View forum topic | `coolcarrot forum topic 1` |
| `coolcarrot forum search <query>` | Search forum | `coolcarrot forum search "python"` |
| `coolcarrot games` | List games | `coolcarrot games` |
| `coolcarrot program` | List programming languages | `coolcarrot program` |
| `coolcarrot dji` | List DJI products | `coolcarrot dji` |
| `coolcarrot hamster` | Show hamster info 🐹 | `coolcarrot hamster` |
| `coolcarrot open` | Open website in browser | `coolcarrot open` |

### Authentication Commands (Login Required)

| Command | Description | Example |
|---------|-------------|---------|
| `coolcarrot login -u <user> -p <pass>` | Login to account | `coolcarrot login -u myuser -p mypass` |
| `coolcarrot logout` | Logout from account | `coolcarrot logout` |
| `coolcarrot me` | Get current user info | `coolcarrot me` |
| `coolcarrot notifications` | Get notifications list | `coolcarrot notifications` |
| `coolcarrot unread` | Get unread notification count | `coolcarrot unread` |

### Debug & Diagnostics Commands

| Command | Description | Example |
|---------|-------------|---------|
| `coolcarrot debug health` | Full website health check | `coolcarrot debug health` |
| `coolcarrot debug api` | Test all public APIs | `coolcarrot debug api` |
| `coolcarrot debug test <endpoint>` | Test single endpoint | `coolcarrot debug test /api/get_user_info.php` |
| `coolcarrot debug bug announcement` | Diagnose announcement feature | `coolcarrot debug bug announcement` |
| `coolcarrot debug bug auth` | Diagnose authentication | `coolcarrot debug bug auth` |
| `coolcarrot debug bug forum` | Diagnose forum feature | `coolcarrot debug bug forum` |
| `coolcarrot debug bug user` | Diagnose user feature | `coolcarrot debug bug user` |
| `coolcarrot debug bug notification` | Diagnose notification feature | `coolcarrot debug bug notification` |
| `coolcarrot debug bug all` | Diagnose all features | `coolcarrot debug bug all` |

## Forum Categories

- 1: 编程 (Programming)
- 2: AI (Artificial Intelligence)
- 3: 游戏 (Games)
- 4: DJI/无人机 (Drones)
- 5: 下载 (Downloads)
- 6: 其他 (Other)

## API Endpoints

### Public Endpoints
- `GET /`
- `GET /announcements/announcement_api.php?action=get`
- `GET /login/get_csrf_token.php`
- `GET /login/captcha.php?action=image`
- `GET /forum/forum.php`
- `GET /forum/category.php?id=<id>`
- `GET /forum/topic.php?id=<id>`
- `GET /forum/search.php?q=<query>`

### Authenticated Endpoints
- `GET /api/get_user_info.php`
- `GET /api/notifications.php?action=get_notifications`
- `GET /api/notifications.php?action=get_unread_count`
- `POST /api/notifications.php?action=mark_as_read`

### Authentication Endpoints
- `POST /login/login_process.php`
- `GET /login/logout.php`

## Debug Features

### Health Check
Performs comprehensive health check on:
- Announcement API
- Authentication system (CSRF, CAPTCHA)
- Forum functionality
- User info API
- Notification system

Returns summary with:
- OK count
- Warning count
- Error count
- Total check time

### API Testing
Tests all public API endpoints for:
- HTTP status code
- Response time
- Response data format

### Bug Diagnosis
Diagnoses specific features for:
- API accessibility
- Response format validation
- Data integrity
- Error suggestions

## Notes

- Website uses CSRF protection for all POST requests
- Session-based authentication with PHP sessions
- Cloudflare protection requires proper browser headers
- CAPTCHA may be required for login
- Debug commands help identify and fix issues

## Website

https://coolcarrot.best

## Author

coolcarrot
