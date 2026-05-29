// Windchill PowerTools - 公共工具函数

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @returns {Promise<boolean>} 是否复制成功
 */
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    // 降级方案：使用 textarea
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand("copy");
    textarea.remove();
    return success;
  } catch {
    return false;
  }
}

/**
 * 在新标签页中打开 URL
 * @param {string} url - 要打开的 URL
 */
export function openInNewTab(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

/**
 * 获取当前页面的基础 URL
 * @param {string} marker - URL 中的标记路径
 * @returns {string} 基础 URL
 */
export function getBaseUrl(marker) {
  const href = window.location.href;
  const index = href.indexOf(marker);
  if (index >= 0) {
    return href.slice(0, index + marker.length);
  }
  return new URL(marker, window.location.origin).toString();
}

/**
 * 检查当前页面是否为日志查看器页面
 * @returns {boolean}
 */
export function isLogViewerPage() {
  const href = window.location.href.toLowerCase();
  const logPagePatterns = [
    "/windchill/wtcore/jsp/jmx/logfiles.jsp",
    "/windchill/wtcore/jsp/jmx/viewlogfile.jsp"
  ];
  return logPagePatterns.some(pattern => href.includes(pattern));
}

/**
 * 防抖函数
 * @param {Function} fn - 要防抖的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 防抖后的函数
 */
export function debounce(fn, delay = 100) {
  let timer = null;
  return function (...args) {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * HTML 转义
 * @param {string} value - 要转义的字符串
 * @returns {string} 转义后的字符串
 */
export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
