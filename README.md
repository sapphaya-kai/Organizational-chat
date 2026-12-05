# วงคุย

ต้นแบบเว็บแชตภาษาไทยสำหรับองค์กร รองรับห้องทีม แชตส่วนตัว การตอบกลับ รีแอ็กชัน ค้นหาข้อความและเพื่อนร่วมงาน และแนบไฟล์

## ลองใช้ในเครื่อง

เปิด `index.html` ในเบราว์เซอร์สมัยใหม่ได้โดยตรง หากต้องการทดสอบบน HTTP ให้รันจากโฟลเดอร์โครงการเมื่อมี Python แล้วเปิด `http://localhost:8000`

```sh
python -m http.server 8000
```

ใช้ `Ctrl + K` หรือ `⌘ + K` เพื่อค้นหา ใช้ `Enter` เพื่อส่งข้อความ และ `Shift + Enter` เพื่อขึ้นบรรทัดใหม่ ไฟล์แนบมีขนาดสูงสุด 2 MB ต่อไฟล์ พื้นที่จัดเก็บรวมขึ้นอยู่กับเบราว์เซอร์

## ขึ้น GitHub Pages

1. นำ `index.html`, `styles.css`, `app.js` และโฟลเดอร์ `assets/` ขึ้น repo ของคุณ โดยให้ `index.html` อยู่ที่ระดับบนสุด
2. ที่หน้า repo เปิด **Settings → Pages** เลือก **Deploy from a branch** แล้วเลือกสาขาที่อัปโหลดไฟล์และโฟลเดอร์ **/ (root)** จากนั้นกด **Save**
3. เมื่อ GitHub แสดง URL ที่หน้า Pages ให้เปิด URL นั้นเพื่อทดลองใช้งาน

[คู่มือกำหนดแหล่งเผยแพร่ของ GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

ตัวเว็บใช้ HTML, CSS และ JavaScript และไม่ต้องติดตั้งแพ็กเกจ รูป ฟอนต์ และไฟล์ตัวอย่างอยู่ใน `assets/`

## ขอบเขตของต้นแบบ

ชื่อองค์กร รายชื่อพนักงาน ข้อความ และไฟล์เริ่มต้นเป็นข้อมูลสมมติ การส่งข้อความ การตั้งสถานะ และการปิดเสียงแจ้งเตือนจำลองและบันทึกในเบราว์เซอร์ของผู้ใช้แต่ละคน ระบบจริงสำหรับพนักงานหลายคนต้องมีเซิร์ฟเวอร์ ฐานข้อมูล ระบบบัญชีองค์กร และสิทธิ์เข้าถึงห้องสนทนา

ภาพโปรไฟล์จำลองสร้างด้วย ImageGen ฟอนต์ Noto Sans Thai ใช้ตามใบอนุญาต SIL Open Font License ใน `assets/OFL-NotoSansThai.txt`



คำสั่งสร้างภาพโปรไฟล์ด้วย ImageGen

> Photorealistic studio contact sheet for a fictional Thai workplace chat. Exact 2 by 2 square grid of four tightly framed shoulder-up headshots, each centered within its own square with ample separation at the edges. Top left: smiling Thai woman in her late 20s, long dark hair, pale lavender studio background. Top right: friendly Thai man in early 30s, swept black hair and dark indigo shirt against muted pale blue. Bottom left: smiling Thai woman in her early 30s, middle-parted black hair, light cream shirt on soft sage. Bottom right: smiling young Thai man with glasses and wavy black hair, pale peach backdrop. Soft natural editorial light, individual modern styling and authentic skin texture. Four equal edge-to-edge tiles with no border, no gaps, no text, no graphics.
