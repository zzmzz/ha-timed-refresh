var HaTimedRefreshVersion = "1.0.1";

(function() {
  var LOG = "[HA Timed Refresh]";

  // 全局单例：防止 reload 后脚本重新执行导致 timer 叠加
  if (window.__haTimedRefreshTimer) {
    clearInterval(window.__haTimedRefreshTimer);
    window.__haTimedRefreshTimer = null;
  }

  function doRefresh() {
    console.log(LOG, "Refreshing...");

    // 优先使用 HA 前端路由刷新（不走浏览器 reload，避免 WebView 资源泄漏）
    var ha = document.querySelector("home-assistant");
    if (ha && ha.shadowRoot) {
      var main = ha.shadowRoot.querySelector("home-assistant-main");
      if (main && main.shadowRoot) {
        var panel = main.shadowRoot.querySelector("ha-panel-lovelace");
        if (panel && panel.lovelace) {
          // 触发 lovelace 重新加载配置并渲染
          var lovelace = panel.lovelace;
          if (lovelace.fetchConfig) {
            lovelace.fetchConfig(false).then(function() {
              console.log(LOG, "Lovelace config reloaded.");
            });
            return;
          }
        }
      }
    }

    // 回退方案：通过修改 URL hash 强制导航刷新
    var path = window.location.pathname;
    history.replaceState(null, "", path + "?_r=" + Date.now());
    history.replaceState(null, "", path);
    window.dispatchEvent(new PopStateEvent("popstate"));

    // 最终回退：硬刷新
    setTimeout(function() {
      window.location.href = window.location.pathname;
    }, 200);
  }

  class TimedRefreshCard extends HTMLElement {
    constructor() {
      super();
    }

    set hass(hass) {}

    setConfig(config) {
      var seconds = config.refresh_interval || 300;
      if (seconds < 10) {
        console.warn(LOG, "refresh_interval must be >= 10, got", seconds);
        return;
      }

      // 清除已有全局 timer，确保只有一个在运行
      if (window.__haTimedRefreshTimer) {
        clearInterval(window.__haTimedRefreshTimer);
      }

      console.log(LOG, "v" + HaTimedRefreshVersion + " - Refresh every", seconds, "seconds.");

      window.__haTimedRefreshTimer = setInterval(doRefresh, seconds * 1000);
      window.__haTimedRefreshInterval = seconds;
    }

    connectedCallback() {
      this.style.display = "none";

      // 重新进入视图时，如果全局 timer 丢失则重建
      if (!window.__haTimedRefreshTimer && window.__haTimedRefreshInterval) {
        var s = window.__haTimedRefreshInterval;
        console.log(LOG, "Reconnected. Restarting timer:", s, "seconds.");
        window.__haTimedRefreshTimer = setInterval(doRefresh, s * 1000);
      }
    }

    disconnectedCallback() {
      // 不清除全局 timer —— 切换视图后仍需刷新当前页面
    }

    getCardSize() {
      return 0;
    }

    static getStubConfig() {
      return { refresh_interval: 300 };
    }
  }

  if (!customElements.get("ha-timed-refresh")) {
    customElements.define("ha-timed-refresh", TimedRefreshCard);

    window.customCards = window.customCards || [];
    window.customCards.push({
      type: "ha-timed-refresh",
      name: "Timed Refresh",
      description: "Periodically refresh the dashboard page"
    });
  }
})();
