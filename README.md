# Timed Refresh

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)

定时刷新 Home Assistant 仪表盘页面的 Lovelace 自定义卡片。在 dashboard 中添加一个隐藏的 card，即可实现定时自动刷新。

适用于 App、壁挂平板、Kiosk 显示屏等需要长期展示的场景。

## 功能

- 通过卡片 YAML 配置刷新间隔
- 卡片完全隐藏，不占用任何页面空间
- 静默刷新，无 UI 干扰
- 极轻量（单文件，无依赖）

## 安装

### HACS 安装（推荐）

1. 打开 HACS → 前端
2. 右上角三点菜单 → 自定义存储库
3. 添加此仓库 URL，类别选 **Dashboard**
4. 搜索 "Timed Refresh" 并下载

### 手动安装

1. 将 `ha-timed-refresh.js` 复制到 Home Assistant 的 `config/www/` 目录
2. 进入 **Settings** → **Dashboards** → **右上角三点菜单** → **Resources** → **Add Resource**：
   - **URL**: `/local/ha-timed-refresh.js`
   - **Resource Type**: JavaScript Module

## 使用

在需要定时刷新的 Dashboard 视图中添加一张卡片：

```yaml
type: custom:ha-timed-refresh
refresh_interval: 300
```

### 配置项

| 名称 | 类型 | 默认值 | 说明 |
| ---- | ---- | ------ | ---- |
| refresh_interval | integer | 300 | 刷新间隔（秒），最小 10 秒 |

### 常用配置

| refresh_interval | 刷新间隔 |
|-----------------|----------|
| 30 | 30 秒 |
| 60 | 1 分钟 |
| 300 | 5 分钟（默认） |
| 600 | 10 分钟 |

### 禁用

删除该卡片或从视图中移除即可停止定时刷新。

## Credits

参考 [ha-auto-refresh](https://github.com/czetech/ha-auto-refresh) 项目开发。
