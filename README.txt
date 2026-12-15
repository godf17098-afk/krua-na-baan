ครัวหน้าบ้าน (Krua Na Baan)
เว็บไซต์ขายของสดและของใช้ประจำวัน
เขียนด้วย HTML, CSS, JavaScript (ไม่ใช้ไลบรารีภายนอก)
สถาปัตยกรรม: MVC ฝั่งเบราว์เซอร์

โครงสร้างไฟล์
--------------
krua-na-baan/
├── index.html        หน้าร้าน (ProductModel, CartModel, FilterModel, RouteModel, SessionModel, ShopView, ShopController)
├── login.html        หน้าเข้าสู่ระบบ/สมัครสมาชิก (AuthModel, AuthView, AuthController)
├── README.txt        ไฟล์นี้
├── css/
│   └── style.css     สไตล์ทั้งหมด (อ้างรูปด้วย ../images/...)
└── images/
    ├── shop.ico
    ├── header_bg.gif
    ├── footer_bg.gif
    ├── but.gif
    ├── item_bg.gif
    ├── view_bg.gif
    ├── buy_bg.gif
    ├── bg.gif
    └── news_bg.gif

วิธีใช้งาน
---------
1. แตกไฟล์/เปิดโฟลเดอร์โปรเจกต์
2. ดับเบิลคลิก index.html เพื่อเปิดในเบราว์เซอร์ (ไม่ต้องติดตั้งอะไร)
3. เก็บโครงโฟลเดอร์ไว้ตามเดิม (css/ และ images/ อยู่ระดับเดียวกับ index.html)

บัญชีทดลอง
----------
somchai@mail.com / 123456 (สมชาย)
malee@mail.com   / 123456 (มาลี)

หมายเหตุ
--------
- ระบบล็อกอินตรวจในเบราว์เซอร์ล้วน เหมาะกับงานเรียน/สาธิต
- สถานะล็อกอินส่งผ่าน URL (index.html?user=ชื่อ)
- ข้อมูลตะกร้า สต๊อก และบัญชีที่สมัครใหม่อยู่ในหน่วยความจำ (รีเฟรชแล้วกลับค่าเดิม)
- เลย์เอาต์ความกว้างคงที่ตามเทมเพลตต้นฉบับ

จุดเชื่อมต่อหลังบ้าน (เพิ่มใหม่)
------------------------------
- js/config.js  ตั้งค่าโหมดและ URL หลังบ้าน
  - USE_API: false = ใช้ข้อมูลจำลองในเบราว์เซอร์ (เดโม)
  - USE_API: true  = เรียก API หลังบ้านจริง
  - BASE_URL / ENDPOINTS = กำหนดปลายทาง API

- js/api.js     ชั้น Service สำหรับเรียก API (login/register/products/orders)
  Model จะเรียกผ่านไฟล์นี้ ทำให้เปลี่ยนจากเดโมเป็นหลังบ้านจริงได้โดยแก้ config.js

หมายเหตุ: โหมดเดิมยังทำงานได้เหมือนเดิมเมื่อ USE_API=false
