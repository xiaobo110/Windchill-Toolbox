// Windchill PowerTools - 内容脚本

(async () => {
  if (window.__windchillPowerToolsLoaded) {
    return;
  }

  window.__windchillPowerToolsLoaded = true;

  // 动态加载模块
  const loadModule = async (file) => import(chrome.runtime.getURL(file));
  const [{ createOverlay }, { scanJcaDebug, correlateHoverTarget, formatParsedDetails }, { analyzeLogText, extractVisibleLogText, buildResolutionSearches }, { copyToClipboard, openInNewTab, getBaseUrl, isLogViewerPage, debounce }, zhCN] = await Promise.all([
    loadModule("uiOverlay.js"),
    loadModule("customizationScanner.js"),
    loadModule("logAnalyzer.js"),
    loadModule("utils.js"),
    loadModule("locales/zh-CN.js")
  ]);

  // 使用中文语言包
  const locale = zhCN.default || zhCN;

  const state = {
    debugBlocks: [],
    lastParsedDetails: null,
    highlightedElement: null,
    logAnalysis: null,
    logSearches: [],
    overlayState: null,
    theme: "dark"
  };

  // JMX 快捷方式 - 使用语言包
  const JMX_SHORTCUTS = locale.jmxShortcuts;

  const overlay = createOverlay({
    onAction: handleAction,
    onCopyParsedDetails: copyParsedDetails,
    onOpenShortcut: openShortcut,
    onAnalyzeLog: analyzeVisibleLog,
    onCopyLogAnalysis: copyLogAnalysis,
    onOpenResolutionSearch: openResolutionSearch,
    onOpenAllResolutionSearches: openAllResolutionSearches,
    onOverlayStateChange: persistOverlayState,
    onThemeChange: persistTheme
  }, locale);

  initialize();

  async function initialize() {
    state.theme = await loadTheme();
    overlay.setTheme(state.theme);
    state.overlayState = await loadOverlayState();
    overlay.restoreState(state.overlayState);
    refreshDebugBlocks();
    overlay.updateShortcuts(buildShortcutPayload());
    overlay.updateLogAnalysis(null, isLogViewerPage());
    overlay.updateResolutionSearches([]);

    const observer = new MutationObserver(debounce(() => {
      refreshDebugBlocks();
      overlay.updateLogAnalysis(state.logAnalysis, isLogViewerPage());
    }, 200));

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true
    });

    document.addEventListener("mouseover", handleHover, true);
  }

  function handleAction(action) {
    switch (action) {
      case "toggle-jca-debug":
        toggleUrlFlag("jcaDebug");
        break;
      case "toggle-js-debug":
        toggleUrlFlag("jsDebug");
        break;
      default:
        overlay.log(`${locale.messages.unknownAction.replace("{action}", action)}`);
    }
  }

  function refreshDebugBlocks() {
    const result = scanJcaDebug(document);
    state.debugBlocks = result.blocks;

    const url = new URL(window.location.href);
    overlay.updateStatus({
      [locale.status.jcaDebugEnabled]: url.searchParams.get("jcaDebug") === "true" ? locale.status.yes : locale.status.no,
      [locale.status.jsDebugEnabled]: url.searchParams.get("jsDebug") === "true" ? locale.status.yes : locale.status.no,
      [locale.status.parsedDebugBlocks]: result.count,
      [locale.status.logAnalysisAvailable]: isLogViewerPage() ? locale.status.yes : locale.status.no
    });
  }

  const handleHover = debounce((event) => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("jcaDebug") !== "true") {
      clearHighlight();
      return;
    }

    const target = event.target;
    if (!(target instanceof Element) || target.closest("#windchill-powertools-root")) {
      return;
    }

    const correlation = correlateHoverTarget(target, state.debugBlocks);
    if (!correlation.matchedBlock) {
      return;
    }

    if (state.highlightedElement !== correlation.container) {
      clearHighlight();
      state.highlightedElement = correlation.container;
      state.highlightedElement.dataset.wptOutlineBackup = state.highlightedElement.style.outline || "";
      state.highlightedElement.style.outline = "2px solid #48d1a2";
      state.highlightedElement.style.outlineOffset = "2px";
    }

    state.lastParsedDetails = formatParsedDetails(correlation.matchedBlock, correlation.score);
    overlay.updateParsedDetails(state.lastParsedDetails);
  }, 50);

  function clearHighlight() {
    if (!state.highlightedElement) {
      return;
    }

    state.highlightedElement.style.outline = state.highlightedElement.dataset.wptOutlineBackup || "";
    delete state.highlightedElement.dataset.wptOutlineBackup;
    state.highlightedElement = null;
  }

  function toggleUrlFlag(flagName) {
    const url = new URL(window.location.href);
    const enabled = url.searchParams.get(flagName) === "true";

    if (enabled) {
      url.searchParams.delete(flagName);
    } else {
      url.searchParams.set(flagName, "true");
    }

    window.location.href = url.toString();
  }

  async function copyParsedDetails() {
    if (!state.lastParsedDetails) {
      overlay.log(locale.parsedDetails.hoverFirst);
      return;
    }

    const text = JSON.stringify(state.lastParsedDetails, null, 2);
    const success = await copyToClipboard(text);

    if (success) {
      overlay.log(locale.parsedDetails.copied);
    }
  }

  function buildShortcutPayload() {
    const base = getBaseUrl("/Windchill/wtcore/jsp/jmx/");
    return JMX_SHORTCUTS.map(([label, relativePath, description]) => ({
      label,
      description,
      url: new URL(relativePath, base).toString()
    }));
  }

  function openShortcut(url) {
    openInNewTab(url);
  }

  async function analyzeVisibleLog() {
    if (!isLogViewerPage()) {
      overlay.log(locale.logAnalysis.onlyOnLogPage);
      return;
    }

    const visibleLogText = extractVisibleLogText(document);
    if (!visibleLogText) {
      overlay.log(locale.logAnalysis.noLogText);
      return;
    }

    overlay.log(locale.logAnalysis.analyzing);
    state.logAnalysis = await analyzeLogText(visibleLogText, locale);
    state.logSearches = buildResolutionSearches(visibleLogText, state.logAnalysis, locale);
    overlay.updateLogAnalysis(state.logAnalysis, true);
    overlay.updateResolutionSearches(state.logSearches);
    overlay.log(locale.logAnalysis.completed);
  }

  async function copyLogAnalysis() {
    if (!state.logAnalysis) {
      overlay.log(locale.logAnalysis.runAnalysisFirst);
      return;
    }

    const text = JSON.stringify(state.logAnalysis, null, 2);
    const success = await copyToClipboard(text);

    if (success) {
      overlay.log(locale.logAnalysis.copied);
    }
  }

  function openResolutionSearch(url) {
    openInNewTab(url);
  }

  function openAllResolutionSearches() {
    if (!state.logSearches.length) {
      overlay.log(locale.logAnalysis.runAnalysisFirst);
      return;
    }

    state.logSearches.slice(0, 3).forEach((group) => {
      group.searches.slice(0, 2).forEach((search) => {
        openInNewTab(search.url);
      });
    });
    overlay.log(locale.logAnalysis.openedSearches);
  }

  async function persistOverlayState(nextState) {
    state.overlayState = nextState;
    await chrome.storage.local.set({
      windchillPowertoolsOverlayState: {
        open: Boolean(nextState?.open),
        left: Number.isFinite(nextState?.left) ? nextState.left : null,
        top: Number.isFinite(nextState?.top) ? nextState.top : null
      }
    });
  }

  async function loadOverlayState() {
    const stored = await chrome.storage.local.get("windchillPowertoolsOverlayState");
    return stored.windchillPowertoolsOverlayState || null;
  }

  async function persistTheme(nextTheme) {
    state.theme = nextTheme === "light" ? "light" : "dark";
    await chrome.storage.local.set({
      windchillPowertoolsTheme: state.theme
    });
  }

  async function loadTheme() {
    const stored = await chrome.storage.local.get("windchillPowertoolsTheme");
    return stored.windchillPowertoolsTheme === "light" ? "light" : "dark";
  }
})();
