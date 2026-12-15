/**
 * api.js — ชั้นเชื่อมต่อหลังบ้าน (Service layer)
 * Model จะเรียกผ่านฟังก์ชันนี้ เพื่อให้สลับจากเดโม -> API จริงได้ที่ config.js จุดเดียว
 */
(function () {
  const cfg = window.APP_CONFIG || {};

  function isApiMode() {
    return !!(cfg.USE_API && cfg.BASE_URL);
  }

  function urlOf(key) {
    const base = (cfg.BASE_URL || "").replace(/\/$/, "");
    const path = (cfg.ENDPOINTS && cfg.ENDPOINTS[key]) || "";
    return base + path;
  }

  async function request(key, options) {
    const res = await fetch(urlOf(key), {
      headers: { "Content-Type": "application/json", ...(options && options.headers || {}) },
      credentials: cfg.CREDENTIALS || "same-origin",
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const message = data.message || data.error || "Request failed";
      throw new Error(message);
    }
    return data;
  }

  const ApiService = {
    mode() { return isApiMode() ? "api" : "mock"; },
    isApiMode,

    // Auth
    async login(payload) { return request("login", { method: "POST", body: JSON.stringify(payload) }); },
    async register(payload) { return request("register", { method: "POST", body: JSON.stringify(payload) }); },
    async me() { return request("me", { method: "GET" }); },
    async logout() { return request("logout", { method: "POST" }); },

    // Products / Orders
    async getProducts() { return request("products", { method: "GET" }); },
    async createOrder(payload) { return request("createOrder", { method: "POST", body: JSON.stringify(payload) }); }
  };

  window.ApiService = ApiService;
})();
