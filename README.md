# Mind Eval

เว็บแอป Google Apps Script สำหรับแบบประเมินผลหลังเข้าร่วมอบรมสุขภาพจิตนักเรียน โรงเรียนจอมทอง ใช้ Google Sheets เป็นฐานข้อมูล และสร้างเกียรติบัตรจาก Google Slides/Docs template หลังส่งแบบประเมินสำเร็จ

## ความสามารถหลัก

- แบบประเมินออนไลน์สำหรับผู้เข้าร่วมอบรม
- ตรวจสอบข้อมูลพื้นฐาน เช่น ชื่อ-นามสกุล และอีเมล์โดเมนโรงเรียน
- บันทึกคำตอบลง Google Sheets
- สร้างเลขที่เกียรติบัตรอัตโนมัติในรูปแบบ `C.T.-MH-2569-0001`
- สร้างไฟล์เกียรติบัตรลง Google Drive
- ส่งเกียรติบัตรทางอีเมล์
- ค้นหาและดาวน์โหลดเกียรติบัตร
- Dashboard สรุปผลแบบประเมินพร้อมกราฟ
- ธีมสีส้ม พร้อม skeleton loading สำหรับพื้นที่ข้อมูล

## โครงสร้างไฟล์

```text
code.gs           Apps Script ฝั่ง server, Sheets, Drive, Email, Certificate
appscript-index.html
                  โครงหน้าเว็บและฟอร์มหลักสำหรับนำไปใช้เป็น index.html ใน Apps Script
index.html        หน้า wrapper/landing เดิมของ repo สำหรับ embed Web App
css.html          สไตล์ UI, theme, responsive, skeleton loading
javascript.html   logic ฝั่ง client, navigation, validation, dashboard, search
*.docx            เอกสารต้นทางคำถามแบบประเมิน
README.md         เอกสารโปรเจค
```

## เทคโนโลยีที่ใช้

- Google Apps Script
- Google Sheets
- Google Drive
- Google MailApp
- HTML/CSS/JavaScript
- Tailwind CSS CDN
- Font Awesome
- Chart.js
- Noto Sans Thai

## การตั้งค่าใน Apps Script

1. สร้าง Google Apps Script project
2. สร้างไฟล์ตามนี้ใน Apps Script editor
   - `code.gs`
   - `index.html`
   - `css.html`
   - `javascript.html`
3. คัดลอกโค้ดจาก repo ไปใส่ไฟล์ Apps Script
   - `code.gs` ไปที่ `code.gs`
   - `appscript-index.html` ไปที่ไฟล์ `index.html` ใน Apps Script editor
   - `css.html` ไปที่ `css.html`
   - `javascript.html` ไปที่ `javascript.html`
4. แก้ค่าที่ `CONFIG` ใน `code.gs`

```js
const CONFIG = {
  SHEET_ID: "Google Sheet ID",
  FOLDER_ID: "Google Drive folder ID สำหรับเก็บเกียรติบัตร",
  TEMPLATE_ID: "Google Slides/Docs template ID",
  SURVEY_SHEET_NAME: "SurveyResponses",
  CERTIFICATES_SHEET_NAME: "Certificates",
  LOGO_FILE_ID: "Logo file ID",
  LOGO_URL: "Logo public URL"
};
```

5. รันฟังก์ชัน `setupSheets()` หนึ่งครั้ง เพื่อสร้าง/ตั้งค่าหัวตาราง
6. Deploy เป็น Web app
   - Execute as: Me
   - Who has access: Anyone หรือกำหนดตามนโยบายของโรงเรียน

## โครงสร้างข้อมูลใน Google Sheets

### `SurveyResponses`

เก็บข้อมูลแบบประเมิน ประกอบด้วยข้อมูลทั่วไป คะแนนด้านวิทยากร คะแนนด้านเนื้อหา คะแนนด้านสถานที่/เวลา/อาหาร ข้อเสนอแนะ และสถานะเกียรติบัตร

### `Certificates`

เก็บรายการเกียรติบัตร เช่น เลขที่เกียรติบัตร ชื่อ อีเมล์ วันที่สร้าง ลิงก์ไฟล์ File ID สถานะส่งอีเมล์ และระดับชั้น

## หมวดแบบประเมิน

- ส่วนที่ 1: ข้อมูลทั่วไป
- ส่วนที่ 2: ด้านวิทยากร
- ส่วนที่ 3: ด้านเนื้อหาของโครงการ/หลักสูตรการอบรม
- ส่วนที่ 4: ด้านสถานที่ / ระยะเวลา / อาหาร
- ส่วนที่ 5: ข้อเสนอแนะ

## ฟังก์ชันสำคัญ

- `doGet()` แสดงหน้าเว็บ
- `setupSheets()` สร้างหัวตารางใน Google Sheets
- `submitSurvey(data)` บันทึกแบบประเมิน
- `createCertificateAfterSurvey(data)` สร้างเกียรติบัตรหลังส่งแบบประเมิน
- `searchCertificates(searchData)` ค้นหาเกียรติบัตร
- `getSurveyDashboard()` สรุปข้อมูล dashboard
- `processMissingCertificates()` ตรวจสอบและสร้างเกียรติบัตรที่ตกหล่น
- `resendFailedEmails()` ส่งอีเมล์ซ้ำสำหรับรายการที่ส่งไม่สำเร็จ

## หมายเหตุการใช้งาน

- ต้องตั้ง permission ของไฟล์ template, logo และ folder ให้ Apps Script เข้าถึงได้
- ถ้าใช้โลโก้จาก Google Drive ควรเปิดสิทธิ์ให้แสดงผลผ่าน URL ได้
- ควรทดสอบการสร้างเกียรติบัตรและการส่งอีเมล์ด้วยข้อมูลตัวอย่างก่อนเปิดใช้งานจริง
- หากเปลี่ยนจำนวนข้อคำถาม ต้องปรับทั้ง schema ใน `code.gs`, form ใน `appscript-index.html` และ dashboard ใน `javascript.html`

## ผู้พัฒนา

Chonnatee Boonta
