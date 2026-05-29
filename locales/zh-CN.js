// Windchill PowerTools - 中文语言包
export const zhCN = {
  // UI 界面
  launcher: {
    title: "打开 Windchill PowerTools"
  },
  header: {
    title: "Windchill PowerTools",
    subtitle: "JCA 调试、日志分析与快捷工具",
    themeToggle: "切换主题",
    themeLight: "浅色",
    themeDark: "深色",
    close: "关闭"
  },
  toolbar: {
    jcaDebug: "JCA 调试",
    jsDebug: "JS 调试"
  },
  status: {
    title: "状态",
    empty: "暂无状态信息。",
    jcaDebugEnabled: "jcaDebug 已启用",
    jsDebugEnabled: "jsDebug 已启用",
    parsedDebugBlocks: "已解析调试块数",
    logAnalysisAvailable: "日志分析可用",
    yes: "是",
    no: "否"
  },
  parsedDetails: {
    title: "JCA 解析详情",
    copyButton: "复制解析详情",
    empty: "请先启用 jcaDebug，然后将鼠标悬停在调试标记的元素上以解析详情。",
    copied: "解析详情已复制。",
    hoverFirst: "请先将鼠标悬停在 JCA 调试项目上。"
  },
  shortcuts: {
    title: "系统健康快捷方式",
    open: "打开"
  },
  help: {
    title: "需要帮助？",
    description: "Xiaobo 开发的免费工具。如需 Windchill 调试或日志分析帮助，请直接通过邮件联系。",
    emailButton: "发送邮件给 Xiaobo"
  },
  logAnalysis: {
    title: "日志分析",
    analyzeButton: "分析可见日志",
    copyButton: "复制分析结果",
    searchButton: "搜索解决方案",
    available: "请打开日志文件查看器以启用日志分析功能。",
    runFirst: "请在日志查看器页面上点击「分析可见日志」按钮。",
    analyzing: "正在分析可见日志文本...",
    completed: "日志分析已完成（使用本地分类）。",
    noLogText: "未找到可分析的日志文本。",
    onlyOnLogPage: "日志分析功能仅在日志文件查看器页面可用。",
    copied: "日志分析已复制。",
    runAnalysisFirst: "请先运行日志分析。",
    openedSearches: "已打开在线解决方案搜索。",
    noSearches: "暂无在线解决方案搜索。",
    meta: {
      mode: "模式",
      summary: "摘要",
      nextSteps: "下一步建议"
    }
  },
  activityLog: {
    title: "活动日志"
  },
  findings: {
    empty: "暂无分类发现。",
    finding: "发现",
    general: "通用",
    evidence: "证据"
  },
  logAnalyzer: {
    emptySummary: "此页面未找到可见的日志文本。",
    categories: {
      errors: "错误",
      warnings: "警告",
      exceptions: "异常",
      stackTrace: "堆栈跟踪",
      timeRange: "时间范围"
    },
    findings: {
      errorDetected: "检测到错误和异常行",
      errorExplanation: "可见日志包含明确的错误或异常标记。",
      warningDetected: "检测到警告行",
      warningExplanation: "警告可能表示性能下降路径或故障前兆。",
      topExceptions: "已识别主要异常签名",
      topExceptionsExplanation: "日志显示重复出现的异常或错误类名。",
      stackTraceDetected: "检测到堆栈跟踪内容",
      stackTraceExplanation: "当前日志文本中至少包含一个 Java 堆栈跟踪。",
      timeRangeDetected: "检测到可见时间范围",
      timeRangeExplanation: "当前日志选择跨越了一个可测量的时间窗口。"
    },
    evidence: {
      matchingLines: "匹配行",
      warningLines: "警告行",
      stackFrameLines: "堆栈帧行"
    },
    nextSteps: {
      startWith: "从 {exception} 的首次出现开始，检查周围的堆栈跟踪。",
      reviewWarnings: "首先查看重复出现的警告，判断是否与特定请求或后台任务相关。",
      searchContext: "向上搜索第一条关键行之前的请求、用户或方法上下文。",
      useSearches: "使用生成的 Google/PTC 搜索查找已知的解决方案。"
    },
    summary: {
      withExceptions: "可见日志主要涉及 {exception}，检测到 {errors} 条错误行和 {warnings} 条警告行。",
      withErrors: "可见日志包含 {errors} 条错误行和 {warnings} 条警告行。",
      withWarnings: "可见日志包含警告，但未发现明显的异常签名。",
      noErrors: "未在可见日志文本中检测到明显的错误签名。"
    },
    defaultSearch: "Windchill 日志错误",
    searchNames: {
      google: "Google",
      ptcSupport: "PTC 技术支持",
      ptcCommunity: "PTC 社区"
    }
  },
  jmxShortcuts: [
    ["服务器状态页面", "serverStatus.jsp", "关键服务器进程状态概览"],
    ["Windchill 缓存统计", "cacheStatistics.jsp", "Windchill 缓存统计信息"],
    ["性能反馈设置", "settings.jsp", "快速调整性能反馈设置"],
    ["日志级别", "logLevel.jsp", "查看和设置日志级别"],
    ["日志备注", "logComment.jsp", "向服务器日志文件记录备注"],
    ["日志文件查看器", "logFiles.jsp", "查找、搜索和查看日志文件"],
    ["持久化日志事件", "logEvents.jsp", "持久化的日志事件"],
    ["日志事件直方图", "logEventsHistogram.jsp", "持久化日志事件的直方图"],
    ["方法上下文与 Servlet 请求采样", "listSamples.jsp", "持久化的方法上下文和请求采样数据"],
    ["集群堆栈跟踪", "clusterStacks.jsp", "集群的完整堆栈跟踪"],
    ["Top SQL 采样间隔", "viewTopSQL.jsp", "最耗资源的 SQL 语句信息"],
    ["Java 进程信息", "javaProcesses.jsp", "Java 服务器进程信息"],
    ["客户端 User-Agent 使用统计", "userAgents.jsp", "客户端 User-Agent 使用统计"],
    ["导出系统健康/性能表到客户端", "exportPerfTablesToClient.jsp", "将性能表导出到客户端"],
    ["导出系统健康/性能表到支持", "exportPerfTables.jsp", "将性能表导出到支持"]
  ],
  messages: {
    unknownAction: "未知操作: {action}"
  }
};

export default zhCN;
