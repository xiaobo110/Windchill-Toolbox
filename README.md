# Windchill Toolbox 中文版

轻量级浏览器端 Windchill 调试与诊断工具箱扩展，无需修改 Windchill 服务器配置，仅在 `*://*/Windchill/*` 页面上运行。本扩展集成了 JCA/JS 调试开关、组件详情解析、日志智能分析、系统健康监控快捷方式等功能，为 Windchill 开发人员和运维人员提供一站式调试诊断体验。

## 功能特性

### 核心调试功能

| 功能           | 说明                                     |
| ------------ | -------------------------------------- |
| **JCA 调试**   | 一键切换 `jcaDebug=true`，启用 JCA 组件调试模式     |
| **JS 调试**    | 一键切换 `jsDebug=true`，启用 JavaScript 调试模式 |
| **JCA 详情解析** | 鼠标悬停在调试标记的元素上，自动解析组件详情                 |
| **详情复制**     | 将解析的 JCA 详情导出为 JSON 格式                 |

### JCA 调试信息解析

支持解析以下 JCA 调试信息：

| 字段                     | 说明        |
| ---------------------- | --------- |
| JSP                    | 页面文件路径    |
| MVC Builder            | MVC 构建器类名 |
| ComponentConfigBuilder | 组件配置构建器   |
| TableBuilder           | 表格构建器     |
| Data Builder           | 数据构建器     |
| ComponentDataBuilder   | 组件数据构建器   |
| DataUtility            | 数据工具类     |
| Validator              | 验证器       |
| FormProcessor          | 表单处理器     |
| ActionModel            | 操作模型      |
| Resource Bundle        | 资源包       |
| Component Id           | 组件 ID     |
| Column Id              | 列 ID      |
| Attribute Name         | 属性名称      |

### 日志分析功能

| 功能         | 说明                            |
| ---------- | ----------------------------- |
| **日志分析**   | 在日志文件查看器页面，分析可见日志内容           |
| **智能分类**   | 自动识别错误、警告、异常、堆栈跟踪等            |
| **摘要生成**   | 生成日志分析摘要和下一步建议                |
| **解决方案搜索** | 自动生成 Google/PTC 搜索链接，快速查找解决方案 |

### 日志分析结果

| 分析类型     | 说明           |
| -------- | ------------ |
| **错误检测** | 识别错误和异常行     |
| **警告检测** | 识别警告信息       |
| **异常签名** | 识别主要异常类名     |
| **堆栈跟踪** | 检测 Java 堆栈跟踪 |
| **时间范围** | 显示日志时间跨度     |

### 系统健康快捷方式

提供 Windchill JMX 管理工具的快速访问：

| 快捷方式                | JSP 文件                       | 说明           |
| ------------------- | ---------------------------- | ------------ |
| 服务器状态页面             | serverStatus.jsp             | 关键服务器进程状态概览  |
| Windchill 缓存统计      | cacheStatistics.jsp          | 缓存使用情况统计     |
| 性能反馈设置              | settings.jsp                 | 实时性能反馈配置     |
| 日志级别                | logLevel.jsp                 | 查看和设置日志级别    |
| 日志备注                | logComment.jsp               | 向服务器日志记录备注   |
| 日志文件查看器             | logFiles.jsp                 | 查找、搜索和查看日志文件 |
| 持久化日志事件             | logEvents.jsp                | 查看持久化日志      |
| 日志事件直方图             | logEventsHistogram.jsp       | 日志事件统计图表     |
| 方法上下文与 Servlet 请求采样 | listSamples.jsp              | 方法和请求采样数据    |
| 集群堆栈跟踪              | clusterStacks.jsp            | 集群完整堆栈跟踪     |
| Top SQL 采样间隔        | viewTopSQL.jsp               | 最耗资源的 SQL 语句 |
| Java 进程信息           | javaProcesses.jsp            | Java 服务器进程详情 |
| 客户端 User-Agent 使用统计 | userAgents.jsp               | 客户端浏览器统计     |
| 导出性能表到客户端           | exportPerfTablesToClient.jsp | 导出性能数据       |
| 导出性能表到支持            | exportPerfTables.jsp         | 导出支持数据       |

### 界面特性

| 特性        | 说明               |
| --------- | ---------------- |
| **可拖拽面板** | 支持自由拖动定位，位置自动保存  |
| **主题切换**  | 支持浅色/深色主题，自动记住偏好 |
| **响应式设计** | 适配桌面和移动设备        |
| **活动日志**  | 记录操作历史，带时间戳      |
| **状态显示**  | 实时显示调试模式状态       |
| **快捷键提示** | 显示当前已解析的调试块数量    |

## 安装方法

### Chrome 浏览器

1. 打开 Chrome，访问 `chrome://extensions`
2. 开启 **开发者模式**
3. 点击 **加载已解压的扩展程序**
4. 选择 `windchill-powertools-main` 文件夹
5. 打开 Windchill 页面（URL 匹配 `*://*/Windchill/*`）

### Edge 浏览器

1. 打开 Edge，访问 `edge://extensions`
2. 开启 **开发人员模式**
3. 点击 **加载解压缩**
4. 选择 `windchill-powertools-main` 文件夹

## 使用说明

### 启用调试模式

1. 点击页面右下角的 🛠 图标打开面板
2. 点击 **JCA 调试** 或 **JS 调试** 按钮
3. 页面将自动刷新并启用相应的调试模式
4. 状态区域会显示当前调试模式是否已启用

### 解析 JCA 组件

1. 确保 JCA 调试模式已启用
2. 将鼠标悬停在带有调试标记的元素上（绿色边框高亮）
3. 面板将显示解析后的组件详情
4. 点击 **复制解析详情** 按钮导出 JSON

### 分析日志

1. 导航到 Windchill 日志文件查看器页面（logFiles.jsp）
2. 在页面中选择要分析的日志内容
3. 点击 **分析可见日志** 按钮
4. 查看分析结果和下一步建议
5. 点击 **搜索解决方案** 获取在线帮助

### 使用系统健康快捷方式

1. 在面板中点击 **系统健康快捷方式** 展开
2. 选择需要的快捷方式，点击 **打开** 按钮
3. 新标签页将打开对应的 JMX 管理页面

## 项目结构

```
windchill-powertools-main/
├── locales/
│   └── zh-CN.js              # 中文语言包
├── utils.js                  # 公共工具函数
├── manifest.json             # Chrome 扩展配置
├── contentScript.js          # 内容脚本（主逻辑）
├── uiOverlay.js              # 浮动面板 UI
├── logAnalyzer.js            # 日志分析器
├── customizationScanner.js   # JCA 调试信息扫描器
├── icons/                    # 扩展图标
└── docs/                     # 文档
```

### 文件说明

| 文件                        | 说明                        |
| ------------------------- | ------------------------- |
| `manifest.json`           | Chrome 扩展配置文件，定义权限和脚本注入规则 |
| `contentScript.js`        | 内容脚本，负责与页面交互和模块加载         |
| `uiOverlay.js`            | 浮动面板 UI，包含所有界面元素和交互逻辑     |
| `logAnalyzer.js`          | 日志分析器，提供日志分类和摘要生成         |
| `customizationScanner.js` | JCA 调试信息扫描器，解析调试元数据       |
| `utils.js`                | 公共工具函数（剪贴板、URL、防抖等）       |
| `locales/zh-CN.js`        | 中文语言包，集中管理所有翻译文本          |

## 技术栈

- **Chrome Extension Manifest V3** - 扩展架构
- **ES Modules** - 模块化开发
- **Shadow DOM** - UI 隔离，避免样式冲突
- **CSS Custom Properties** - 主题支持
- **Clipboard API** - 剪贴板操作
- **MutationObserver** - 监听 DOM 变化
- **Debounce** - 性能优化

## 隐私说明

- 所有解析和分析操作均在本地浏览器执行
- 不会向外部服务器传输任何 PLM 数据
- 搜索功能仅打开公开的搜索引擎页面
- 面板状态（位置、主题）仅保存在本地存储

## 开发者

**Xiaobo**

如需帮助或反馈问题，请通过邮件zhaohb2025@outlook.com联系。

## 许可证

MIT License
