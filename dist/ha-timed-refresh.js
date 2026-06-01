var o = Object.defineProperty;
var l = (t, e, r) => e in t ? o(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r }) : t[e] = r;
var n = (t, e, r) => l(t, typeof e != "symbol" ? e + "" : e, r);
const a = "[HA Timed Refresh]", s = {
  log: (t, ...e) => console.log(`${a} ${t}`, ...e),
  warn: (t, ...e) => console.warn(`${a} ${t}`, ...e)
};
class d extends HTMLElement {
  constructor() {
    super(...arguments);
    n(this, "_timer", null);
  }
  set hass(r) {
  }
  setConfig(r) {
    const i = r.refresh_interval ?? 300;
    if (i < 10) {
      s.warn(`refresh_interval must be >= 10 seconds, got ${i}`);
      return;
    }
    this._startTimer(i);
  }
  _startTimer(r) {
    this._timer && clearInterval(this._timer), s.log(`Started. Page will refresh every ${r} seconds.`), this._timer = setInterval(() => {
      s.log("Refreshing page..."), window.location.reload();
    }, r * 1e3);
  }
  connectedCallback() {
    this.style.display = "none";
  }
  disconnectedCallback() {
    this._timer && (clearInterval(this._timer), this._timer = null, s.log("Stopped."));
  }
  getCardSize() {
    return 0;
  }
  static getStubConfig() {
    return { refresh_interval: 300 };
  }
}
customElements.define("ha-timed-refresh", d);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "ha-timed-refresh",
  name: "Timed Refresh",
  description: "Periodically refresh the dashboard page"
});
