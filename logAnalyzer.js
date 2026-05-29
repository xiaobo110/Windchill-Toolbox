// Windchill PowerTools - 日志分析器

/**
 * 分析日志文本
 * @param {string} logText - 日志文本
 * @param {object} locale - 语言包
 * @returns {Promise<object>} 分析结果
 */
export async function analyzeLogText(logText, locale) {
  const normalized = String(logText || "").trim();
  const l = locale?.logAnalyzer || {};

  if (!normalized) {
    return {
      mode: "empty",
      summary: l.emptySummary || "此页面未找到可见的日志文本。",
      findings: [],
      nextSteps: []
    };
  }

  return analyzeHeuristically(normalized, locale);
}

/**
 * 从页面中提取可见的日志文本
 * @param {Document} rootDocument - 文档对象
 * @returns {string} 日志文本
 */
export function extractVisibleLogText(rootDocument) {
  const candidates = [
    ...Array.from(rootDocument.querySelectorAll("pre")),
    ...Array.from(rootDocument.querySelectorAll("textarea")),
    ...Array.from(rootDocument.querySelectorAll("table")),
    rootDocument.body
  ];

  const scored = candidates
    .map((node) => {
      const text = normalize(node?.textContent || node?.value || "");
      return {
        node,
        text,
        score: text.length
      };
    })
    .filter((entry) => entry.text.length > 100)
    .sort((left, right) => right.score - left.score);

  return scored[0]?.text || "";
}

/**
 * 构建解决方案搜索
 * @param {string} logText - 日志文本
 * @param {object} analysis - 分析结果
 * @param {object} locale - 语言包
 * @returns {Array} 搜索列表
 */
export function buildResolutionSearches(logText, analysis, locale) {
  const l = locale?.logAnalyzer || {};
  const searchNames = l.searchNames || {
    google: "Google",
    ptcSupport: "PTC 技术支持",
    ptcCommunity: "PTC 社区"
  };

  const signatures = extractSearchSignatures(logText, analysis, locale);
  return signatures.slice(0, 4).map((signature) => ({
    label: signature,
    searches: [
      {
        name: searchNames.google,
        url: `https://www.google.com/search?q=${encodeURIComponent(`Windchill ${signature}`)}`
      },
      {
        name: searchNames.ptcSupport,
        url: `https://www.ptc.com/cn/support/search/#q=${encodeURIComponent(signature)}`
      },
      {
        name: searchNames.ptcCommunity,
        url: `https://community.ptc.com/t5/forums/searchpage/tab/message?advanced=false&allow_punctuation=false&q=${encodeURIComponent(signature)}`
      }
    ]
  }));
}

/**
 * 启发式分析日志
 * @param {string} logText - 日志文本
 * @param {object} locale - 语言包
 * @returns {object} 分析结果
 */
function analyzeHeuristically(logText, locale) {
  const l = locale?.logAnalyzer || {};
  const categories = l.categories || {};
  const findingsText = l.findings || {};
  const evidenceText = l.evidence || {};
  const nextStepsText = l.nextSteps || {};
  const summaryText = l.summary || {};

  const lines = logText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const errorLines = lines.filter((line) => /(error|exception|fatal|severe)/i.test(line));
  const warnLines = lines.filter((line) => /\bwarn(?:ing)?\b/i.test(line));
  const stackFrames = lines.filter((line) => /^\s*at\s+[\w.$_]+/.test(line));
  const timestamps = lines
    .map((line) => line.match(/\b\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}\b|\b\d{2}:\d{2}:\d{2}\b/))
    .filter(Boolean)
    .map((match) => match[0]);

  const topExceptions = topMatches(
    lines
      .map((line) => line.match(/\b[\w.$]+(?:Exception|Error)\b/))
      .filter(Boolean)
      .map((match) => match[0])
  );

  const findings = [];

  if (errorLines.length) {
    findings.push({
      category: categories.errors || "错误",
      severity: "high",
      title: findingsText.errorDetected || "检测到错误和异常行",
      explanation: findingsText.errorExplanation || "可见日志包含明确的错误或异常标记。",
      evidence: `${errorLines.length} ${evidenceText.matchingLines || "匹配行"}`
    });
  }

  if (warnLines.length) {
    findings.push({
      category: categories.warnings || "警告",
      severity: errorLines.length ? "medium" : "low",
      title: findingsText.warningDetected || "检测到警告行",
      explanation: findingsText.warningExplanation || "警告可能表示性能下降路径或故障前兆。",
      evidence: `${warnLines.length} ${evidenceText.warningLines || "警告行"}`
    });
  }

  if (topExceptions.length) {
    findings.push({
      category: categories.exceptions || "异常",
      severity: "high",
      title: findingsText.topExceptions || "已识别主要异常签名",
      explanation: findingsText.topExceptionsExplanation || "日志显示重复出现的异常或错误类名。",
      evidence: topExceptions.join(", ")
    });
  }

  if (stackFrames.length) {
    findings.push({
      category: categories.stackTrace || "堆栈跟踪",
      severity: "medium",
      title: findingsText.stackTraceDetected || "检测到堆栈跟踪内容",
      explanation: findingsText.stackTraceExplanation || "当前日志文本中至少包含一个 Java 堆栈跟踪。",
      evidence: `${stackFrames.length} ${evidenceText.stackFrameLines || "堆栈帧行"}`
    });
  }

  if (timestamps.length >= 2) {
    findings.push({
      category: categories.timeRange || "时间范围",
      severity: "info",
      title: findingsText.timeRangeDetected || "检测到可见时间范围",
      explanation: findingsText.timeRangeExplanation || "当前日志选择跨越了一个可测量的时间窗口。",
      evidence: `${timestamps[0]} -> ${timestamps[timestamps.length - 1]}`
    });
  }

  const nextSteps = [];
  if (topExceptions.length) {
    const exceptionName = topExceptions[0];
    nextSteps.push(
      (nextStepsText.startWith || "从 {exception} 的首次出现开始，检查周围的堆栈跟踪。")
        .replace("{exception}", exceptionName)
    );
  }
  if (warnLines.length && !errorLines.length) {
    nextSteps.push(nextStepsText.reviewWarnings || "首先查看重复出现的警告，判断是否与特定请求或后台任务相关。");
  }
  nextSteps.push(nextStepsText.searchContext || "向上搜索第一条关键行之前的请求、用户或方法上下文。");
  nextSteps.push(nextStepsText.useSearches || "使用生成的 Google/PTC 搜索查找已知的解决方案。");

  return {
    mode: "heuristic",
    summary: buildSummary(errorLines.length, warnLines.length, topExceptions, locale),
    findings,
    nextSteps
  };
}

/**
 * 从日志和分析结果中提取搜索签名
 * @param {string} logText - 日志文本
 * @param {object} analysis - 分析结果
 * @param {object} locale - 语言包
 * @returns {Array} 搜索签名列表
 */
function extractSearchSignatures(logText, analysis, locale) {
  const signatures = new Set();
  const defaultSearch = locale?.logAnalyzer?.defaultSearch || "Windchill 日志错误";

  (analysis?.findings || []).forEach((finding) => {
    [finding.title, finding.evidence].forEach((value) => {
      const exception = extractExceptionName(value);
      if (exception) {
        signatures.add(exception);
      } else if (value) {
        signatures.add(String(value).slice(0, 100));
      }
    });
  });

  const lines = String(logText || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  lines.forEach((line) => {
    const exception = extractExceptionName(line);
    if (exception && signatures.size < 4) {
      signatures.add(exception);
    }
  });

  if (!signatures.size) {
    signatures.add(defaultSearch);
  }

  return Array.from(signatures)
    .map((value) => value.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

/**
 * 从文本中提取异常名称
 * @param {string} value - 文本
 * @returns {string} 异常名称
 */
function extractExceptionName(value) {
  const match = String(value || "").match(/\b[\w.$]+(?:Exception|Error)\b/);
  return match?.[0] || "";
}

/**
 * 统计并排序匹配项
 * @param {Array} items - 匹配项列表
 * @returns {Array} 排序后的匹配项
 */
function topMatches(items) {
  const counts = new Map();
  items.forEach((item) => counts.set(item, (counts.get(item) || 0) + 1));
  return Array.from(counts.entries())
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3)
    .map(([item, count]) => `${item} (${count})`);
}

/**
 * 构建摘要
 * @param {number} errorCount - 错误数量
 * @param {number} warnCount - 警告数量
 * @param {Array} topExceptions - 主要异常
 * @param {object} locale - 语言包
 * @returns {string} 摘要文本
 */
function buildSummary(errorCount, warnCount, topExceptions, locale) {
  const summaryText = locale?.logAnalyzer?.summary || {};

  if (topExceptions.length) {
    const template = summaryText.withExceptions || "可见日志主要涉及 {exception}，检测到 {errors} 条错误行和 {warnings} 条警告行。";
    return template
      .replace("{exception}", topExceptions[0])
      .replace("{errors}", errorCount)
      .replace("{warnings}", warnCount);
  }
  if (errorCount) {
    const template = summaryText.withErrors || "可见日志包含 {errors} 条错误行和 {warnings} 条警告行。";
    return template
      .replace("{errors}", errorCount)
      .replace("{warnings}", warnCount);
  }
  if (warnCount) {
    return summaryText.withWarnings || "可见日志包含警告，但未发现明显的异常签名。";
  }
  return summaryText.noErrors || "未在可见日志文本中检测到明显的错误签名。";
}

/**
 * 规范化文本
 * @param {string} value - 文本
 * @returns {string} 规范化后的文本
 */
function normalize(value) {
  return String(value || "").replace(/\s+\n/g, "\n").trim();
}
