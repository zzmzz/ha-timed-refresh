var HaTimedRefreshVersion = "1.0.0";

class TimedRefreshCard extends HTMLElement {
  constructor() {
    super();
    this._timer = null;
  }

  set hass(hass) {}

  setConfig(config) {
    const seconds = config.refresh_interval || 300;
    if (seconds < 10) {
      console.warn("[HA Timed Refresh] refresh_interval must be >= 10 seconds, got", seconds);
      return;
    }

    if (this._timer) clearInterval(this._timer);

    console.log(`[HA Timed Refresh] v${HaTimedRefreshVersion} - Page will refresh every ${seconds} seconds.`);

    this._timer = setInterval(() => {
      console.log("[HA Timed Refresh] Refreshing page...");
      window.location.reload();
    }, seconds * 1000);
  }

  connectedCallback() {
    this.style.display = "none";
  }

  disconnectedCallback() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
      console.log("[HA Timed Refresh] Stopped.");
    }
  }

  getCardSize() {
    return 0;
  }

  static getStubConfig() {
    return { refresh_interval: 300 };
  }
}

customElements.define("ha-timed-refresh", TimedRefreshCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "ha-timed-refresh",
  name: "Timed Refresh",
  description: "Periodically refresh the dashboard page"
});
