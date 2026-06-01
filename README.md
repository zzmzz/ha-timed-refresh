# HA Timed Refresh

定时刷新 Home Assistant 仪表盘页面的 Lovelace 自定义卡片。在 dashboard 中添加一个隐藏的 card，即可实现定时自动刷新，App 和浏览器均可用。

## 功能

- Lovelace 自定义卡片，通过 YAML 配置刷新间隔
- 卡片完全隐藏（`display: none`），不占用任何页面空间
- 静默刷新，无 UI 干扰
- 极轻量（< 1KB gzip）
- 适合 App、壁挂平板、kiosk 显示屏等场景

## 安装

### 1. 上传文件

将 `dist/ha-timed-refresh.js` 上传到 Home Assistant 的 `config/www/` 目录。

### 2. 添加资源

进入 **Settings** → **Dashboards** → **右上角三点菜单** → **Resources** → **Add Resource**：

- **URL**: `/local/ha-timed-refresh.js`
- **Resource Type**: JavaScript Module

## 使用

在需要定时刷新的 Dashboard 视图中添加一张卡片：

```yaml
type: custom:ha-timed-refresh
refresh_interval: 300
```

`refresh_interval` 单位为秒（最小 10 秒），以上配置表示每 5 分钟刷新一次页面。

### 常用配置

| refresh_interval | 刷新间隔 |
|-----------------|----------|
| 30 | 30 秒 |
| 60 | 1 分钟 |
| 300 | 5 分钟（默认） |
| 600 | 10 分钟 |

### 禁用

删除该卡片或从视图中移除即可停止定时刷新。

## 开发

```bash
npm install
npm run build
```

构建产物在 `dist/ha-timed-refresh.js`。
