interface HomeAssistant {
  callService(domain: string, service: string, data?: object): Promise<void>;
}

interface CardConfig {
  type: string;
  refresh_interval?: number;
}

const LOG_PREFIX = "[HA Timed Refresh]";

const logger = {
  log: (msg: string, ...args: unknown[]) =>
    console.log(`${LOG_PREFIX} ${msg}`, ...args),
  warn: (msg: string, ...args: unknown[]) =>
    console.warn(`${LOG_PREFIX} ${msg}`, ...args),
};

class TimedRefreshCard extends HTMLElement {
  private _timer: ReturnType<typeof setInterval> | null = null;

  set hass(_hass: HomeAssistant) {}

  setConfig(config: CardConfig) {

    const seconds = config.refresh_interval ?? 300;
    if (seconds < 10) {
      logger.warn(`refresh_interval must be >= 10 seconds, got ${seconds}`);
      return;
    }

    this._startTimer(seconds);
  }

  private _startTimer(seconds: number) {
    if (this._timer) clearInterval(this._timer);

    logger.log(`Started. Page will refresh every ${seconds} seconds.`);

    this._timer = setInterval(() => {
      logger.log("Refreshing page...");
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
      logger.log("Stopped.");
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

(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: "ha-timed-refresh",
  name: "Timed Refresh",
  description: "Periodically refresh the dashboard page",
});
