/**
 * config.js — จุดตั้งค่าสำหรับเชื่อมต่อหลังบ้าน
 * แก้ค่า BASE_URL และเปิด USE_API เป็น true เมื่อต้องการเชื่อมระบบจริง
 */
window.APP_CONFIG = {
  // โหมดการทำงาน:
  // false = ใช้ข้อมูลจำลองในเบราว์เซอร์ (เดโม)
  // true  = เรียก API หลังบ้านจริง
  USE_API: false,

  // URL หลักของหลังบ้าน เช่น "https://api.example.com"
  BASE_URL: "",

  // เส้นทาง API (ปรับให้ตรงกับหลังบ้านของคุณ)
  ENDPOINTS: {
    login: "/api/login",
    register: "/api/register",
    me: "/api/me",
    logout: "/api/logout",
    products: "/api/products",
    createOrder: "/api/orders"
  },

  // ถ้าหลังบ้านใช้ cookie session ให้เป็น true
  CREDENTIALS: "include" // "include" | "same-origin" | "omit"
};
