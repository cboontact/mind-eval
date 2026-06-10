// กำหนดค่าการตั้งค่าระบบ
const CONFIG = {
  SHEET_ID: "1YJws8MwVsdSQbGnga3x7C5VvXgtI0RVka3KMGVccag4",
  FOLDER_ID: "12zPBeCMbYxcTewbaHQwcZIhcaY__gU_M",
  TEMPLATE_ID: "1xhL616sq-G51oB9xhx9yvtO8fSlQ4LoJgzloHEv4BGU",
  SURVEY_SHEET_NAME: "SurveyResponses",
  CERTIFICATES_SHEET_NAME: "Certificates",
  LOGO_FILE_ID: "1RORBWOuhmqDvKI9YjtaszcvmfkDaiilP", // ใช้โลโก้เดิมไปก่อน หรือถ้ามีใหม่ค่อยเปลี่ยน
  LOGO_URL:
    "https://lh3.googleusercontent.com/d/1RORBWOuhmqDvKI9YjtaszcvmfkDaiilP",
};

const PROJECT_TITLE = 'การส่งเสริมภูมิคุ้มกันทางจิตใจและเฝ้าระวังปัญหาสุขภาพจิตวัยรุ่น ผ่านระบบเครือข่ายนักเรียนแกนนำ';
const PROJECT_DATE = "13 – 14 มิถุนายน พ.ศ. 2569";
const CERTIFICATE_PREFIX = "C.T.-MH-2569-";
const CERTIFICATE_COUNTER_KEY = "CERT_COUNTER_MH_2569";
const SURVEY_STATUS_COLUMN = 25;

// ฟังก์ชันสำหรับตั้งค่า Sheets เบื้องต้น
function setupSheets() {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);

    // ตั้งค่า Survey Sheet
    let surveySheet = ss.getSheetByName(CONFIG.SURVEY_SHEET_NAME);
    if (!surveySheet) {
      surveySheet = ss.insertSheet(CONFIG.SURVEY_SHEET_NAME);
    }

    const surveyHeaders = [
      "ลำดับ",
      "Timestamp",
      "ชื่อ-นามสกุล",
      "อีเมล์",
      "เพศ",
      "ระดับชั้น",
      // ด้านวิทยากร (6 ข้อ)
      "วิทยากร_ความรู้ประสบการณ์ตรงหัวข้อ",
      "วิทยากร_ลำดับเนื้อหาเข้าใจง่ายต่อเนื่อง",
      "วิทยากร_เทคนิคฝึกอบรมน่าสนใจ",
      "วิทยากร_เปิดโอกาสให้ซักถาม",
      "วิทยากร_ตอบคำถามตรงประเด็น",
      "วิทยากร_เอกสารสื่ออุปกรณ์เหมาะสม",
      // ด้านเนื้อหาของโครงการ/หลักสูตรการอบรม (7 ข้อ)
      "เนื้อหา_ตรงความต้องการและความสนใจ",
      "เนื้อหา_เหมาะสมกับสถานการณ์ปัจจุบัน",
      "เนื้อหา_ความเข้าใจก่อนอบรม",
      "เนื้อหา_ความเข้าใจหลังอบรม",
      "เนื้อหา_นำไปใช้ในการปฏิบัติงาน",
      "เนื้อหา_เผยแพร่ถ่ายทอดได้",
      "เนื้อหา_ความพึงพอใจโดยรวม",
      // ด้านสถานที่ / ระยะเวลา / อาหาร (4 ข้อ)
      "สถานที่_เหมาะสม",
      "สถานที่_อุปกรณ์โสตทัศนูปกรณ์พร้อม",
      "สถานที่_ระยะเวลาเหมาะสม",
      "สถานที่_อาหารอาหารว่างเหมาะสม",
      // ข้อเสนอแนะ
      "ข้อเสนอแนะ",
      "สถานะเกียรติบัตร",
    ];

    surveySheet
      .getRange(1, 1, 1, surveyHeaders.length)
      .setValues([surveyHeaders]);
    surveySheet.getRange(1, 1, 1, surveyHeaders.length).setFontWeight("bold");

    // ตั้งค่า Certificates Sheet
    let certSheet = ss.getSheetByName(CONFIG.CERTIFICATES_SHEET_NAME);
    if (!certSheet) {
      certSheet = ss.insertSheet(CONFIG.CERTIFICATES_SHEET_NAME);
    }

    const certHeaders = [
      "ลำดับ",
      "เลขที่เกียรติบัตร",
      "ชื่อ-นามสกุล",
      "อีเมล์",
      "วันที่สร้าง",
      "ลิงค์ไฟล์",
      "File ID",
      "สถานะส่งอีเมล์",
      "Survey Row ID",
      "ระดับชั้น",
    ];

    certSheet.getRange(1, 1, 1, certHeaders.length).setValues([certHeaders]);
    certSheet.getRange(1, 1, 1, certHeaders.length).setFontWeight("bold");

    Logger.log("Sheets setup completed successfully");
    return JSON.stringify({ success: true, message: "Sheets setup completed" });
  } catch (error) {
    Logger.log("Error in setupSheets: " + error.toString());
    return JSON.stringify({ success: false, message: error.toString() });
  }
}

// ฟังก์ชันสำหรับแสดงหน้าเว็บ
function doGet() {
  const template = HtmlService.createTemplateFromFile("index");

  // ใช้ Google Drive Thumbnail URL (แบบ public thumbnail)
  template.logoUrl = `https://lh3.googleusercontent.com/d/${CONFIG.LOGO_FILE_ID}`;

  return template
    .evaluate()
    .setTitle("แบบประเมินผลหลังเข้าร่วมอบรมสุขภาพจิตนักเรียน - โรงเรียนจอมทอง")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ฟังก์ชันสำหรับรวมไฟล์ HTML
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// สร้างเลขที่เกียรติบัตร (รัดกุม - ไม่มี fallback เลขสุ่ม)
function generateCertificateNumber() {
  const MAX_RETRIES = 3;
  const LOCK_TIMEOUT_MS = 30000; // 30 วินาที
  const properties = PropertiesService.getScriptProperties();
  const counterKey = CERTIFICATE_COUNTER_KEY;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const lock = LockService.getScriptLock();
    try {
      lock.waitLock(LOCK_TIMEOUT_MS);

      // อ่าน counter จาก Properties (เร็วกว่าอ่าน Sheet)
      let counter = parseInt(properties.getProperty(counterKey) || "0", 10);

      // ซิงค์กับ Sheet เพื่อความถูกต้อง (เผื่อกรณี Properties ถูกรีเซ็ตหรือหาย)
      const counterInfo = getCertificateNumberInfo();
      if (counterInfo.maxNumber > counter) {
        counter = counterInfo.maxNumber;
        Logger.log("Counter synced from Sheet: " + counter);
      }

      // เพิ่ม counter และสร้างเลขเกียรติบัตร
      let certificateNumber;
      do {
        counter++;
        certificateNumber = CERTIFICATE_PREFIX + String(counter).padStart(4, "0");
      } while (counterInfo.existingNumbers[certificateNumber]);

      // บันทึก counter ใหม่ทันที
      properties.setProperty(counterKey, counter.toString());

      Logger.log("Generated certificate number: " + certificateNumber + " (attempt " + attempt + ")");
      return certificateNumber;
    } catch (lockError) {
      Logger.log("Attempt " + attempt + " failed: " + lockError.toString());
      if (attempt === MAX_RETRIES) {
        throw new Error("ไม่สามารถสร้างเลขเกียรติบัตรได้ ระบบมีผู้ใช้งานพร้อมกันมาก กรุณาลองใหม่อีกครั้ง");
      }
      // รอสักครู่ก่อน retry
      Utilities.sleep(1000 * attempt);
    } finally {
      try {
        lock.releaseLock();
      } catch (e) {
        // lock อาจหมดอายุแล้ว
      }
    }
  }
}

// ฟังก์ชันซิงค์ counter
function syncCounter() {
  try {
    const counterInfo = getCertificateNumberInfo();
    PropertiesService.getScriptProperties().setProperty(
      CERTIFICATE_COUNTER_KEY,
      counterInfo.maxNumber.toString()
    );
    Logger.log("Counter synced to: " + counterInfo.maxNumber);
  } catch (error) {
    Logger.log("Error syncing counter: " + error.toString());
  }
}

function resetCertificateCounter(options) {
  try {
    if (typeof options === "string") {
      options = JSON.parse(options);
    }
  } catch (parseError) {
    Logger.log("resetCertificateCounter parse error: " + parseError.toString());
    options = null;
  }

  const isForce = options && options.force === true;
  const properties = PropertiesService.getScriptProperties();
  const counterKey = CERTIFICATE_COUNTER_KEY;
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const counterInfo = getCertificateNumberInfo();
    if (counterInfo.maxNumber > 0 && !isForce) {
      const message =
        "ยังมีเลขเกียรติบัตรอยู่ใน Sheet หากต้องการรีเซ็ตให้แน่ใจว่าเคลียร์ข้อมูลแล้ว หรือส่ง force=true";
      Logger.log(message);
      return JSON.stringify({
        success: false,
        message: message,
        maxNumberFound: counterInfo.maxNumber,
      });
    }

    properties.setProperty(counterKey, "0");

    Logger.log("Certificate counter reset to 0");
    return JSON.stringify({
      success: true,
      message: "รีเซ็ตเลขเกียรติบัตรเรียบร้อย",
      counter: 0,
      forced: isForce,
    });
  } catch (error) {
    Logger.log("Error resetting certificate counter: " + error.toString());
    return JSON.stringify({
      success: false,
      message: "เกิดข้อผิดพลาดในการรีเซ็ต: " + error.toString(),
    });
  } finally {
    lock.releaseLock();
  }
}

function forceResetCertificateCounter() {
  return resetCertificateCounter({ force: true });
}

function getCertificateNumberInfo(existingSheet) {
  try {
    const sheet =
      existingSheet ||
      SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName(
        CONFIG.CERTIFICATES_SHEET_NAME
      );

    if (!sheet || sheet.getLastRow() <= 1) {
      return {
        maxNumber: 0,
        existingNumbers: {},
      };
    }

    const data = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
    let maxNumber = 0;
    const existingNumbers = {};

    for (let i = 0; i < data.length; i++) {
      const certNumber = data[i][0];
      if (certNumber) {
        const certText = String(certNumber).trim();
        if (certText.startsWith(CERTIFICATE_PREFIX)) {
          existingNumbers[certText] = true;

          const numberPart = certText.slice(CERTIFICATE_PREFIX.length);
          if (numberPart && /^\d{4}$/.test(numberPart)) {
            const num = parseInt(numberPart, 10);
            if (!isNaN(num) && num > maxNumber) {
              maxNumber = num;
            }
          }
        }
      }
    }

    return {
      maxNumber: maxNumber,
      existingNumbers: existingNumbers,
    };
  } catch (error) {
    Logger.log("Error getting certificate numbers: " + error.toString());
    return {
      maxNumber: 0,
      existingNumbers: {},
    };
  }
}

// ฟังก์ชันส่งแบบประเมิน
function submitSurvey(data) {
  try {
    if (typeof data === "string") {
      data = JSON.parse(data);
    }

    Logger.log("Survey submit data: " + JSON.stringify(data));

    // ตรวจสอบรูปแบบอีเมล์และโดเมน chomthong.ac.th
    const emailRegex = /^[^\s@]+@chomthong\.ac\.th$/i;
    if (!emailRegex.test(data.email)) {
      return JSON.stringify({
        success: false,
        message: "กรุณาใช้อีเมล์ @chomthong.ac.th เท่านั้น",
      });
    }

    // ตรวจสอบคำนำหน้าชื่อ
    const allowedPrefixes = [
      "นาย",
      "นาง",
      "นางสาว",
      "น.ส.",
      "ว่าที่ร้อยตรี",
      "ว่าที่ร้อยโท",
      "ว่าที่ร้อยเอก",
      "เด็กชาย",
      "เด็กหญิง",
      "ด.ช.",
      "ด.ญ.",
      "ร.ต.",
      "ร.ท.",
      "ร.อ.",
      "พ.ต.",
      "พ.ท.",
      "พ.อ.",
    ];

    const fullName = String(data.fullName || "").trim();
    const hasPrefix = allowedPrefixes.some(function (prefix) {
      return fullName.toLowerCase().indexOf(prefix.toLowerCase()) === 0;
    });

    if (!hasPrefix) {
      return JSON.stringify({
        success: false,
        message:
          "กรุณาใส่คำนำหน้าชื่อ (นาย, นาง, นางสาว, น.ส., ว่าที่ร้อยตรี, เด็กชาย, เด็กหญิง, ด.ช., ด.ญ. ฯลฯ)",
      });
    }

    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const sheet = ss.getSheetByName(CONFIG.SURVEY_SHEET_NAME);

    // ตรวจสอบว่า email นี้เคยส่งแบบประเมินแล้วหรือยัง
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const emailCol = 4; // คอลัมน์อีเมล์
      const existingEmails = sheet
        .getRange(2, emailCol, lastRow - 1, 1)
        .getValues()
        .map(function (row) {
          return String(row[0]).trim().toLowerCase();
        });
      if (
        existingEmails.indexOf(data.email.trim().toLowerCase()) !== -1
      ) {
        return JSON.stringify({
          success: false,
          message:
            "อีเมล์นี้เคยส่งแบบประเมินแล้ว หากต้องการแก้ไขกรุณาติดต่อผู้ดูแลระบบ",
        });
      }
    }

    const nextRow = sheet.getLastRow() + 1;
    const currentDate = new Date();

    const rowData = [
      nextRow - 1,
      currentDate,
      data.fullName,
      data.email,
      data.gender,
      data.position,
      // วิทยากร (6)
      data.speaker_1,
      data.speaker_2,
      data.speaker_3,
      data.speaker_4,
      data.speaker_5,
      data.speaker_6,
      // เนื้อหาของโครงการ/หลักสูตร (7)
      data.content_1,
      data.content_2,
      data.content_3,
      data.content_4,
      data.content_5,
      data.content_6,
      data.content_7,
      // สถานที่ (4)
      data.venue_1,
      data.venue_2,
      data.venue_3,
      data.venue_4,
      // ข้อเสนอแนะ
      data.suggestion || "-",
      "รอสร้างเกียรติบัตร",
    ];

    sheet.getRange(nextRow, 1, 1, rowData.length).setValues([rowData]);

    return JSON.stringify({
      success: true,
      message: "ส่งแบบประเมินสำเร็จ!",
      surveyRowId: nextRow,
      data: {
        fullName: data.fullName,
        email: data.email,
      },
    });
  } catch (error) {
    Logger.log("Error submitting survey: " + error.toString());
    return JSON.stringify({
      success: false,
      message: "เกิดข้อผิดพลาดในการส่งแบบประเมิน: " + error.toString(),
    });
  }
}

// ฟังก์ชันสร้างเกียรติบัตรหลังจากส่งแบบประเมิน
function createCertificateAfterSurvey(data) {
  try {
    if (typeof data === "string") {
      data = JSON.parse(data);
    }

    Logger.log("=== เริ่มสร้างเกียรติบัตร ===");
    Logger.log("ข้อมูลที่ได้รับ: " + JSON.stringify(data));

    if (!data.fullName || !data.email || !data.surveyRowId) {
      throw new Error("ข้อมูลไม่ครบถ้วน");
    }

    const fullName = data.fullName.trim();
    const email = data.email.trim();
    const surveyRowId = data.surveyRowId;

    // ตรวจสอบว่า email นี้มีเกียรติบัตรอยู่แล้วหรือไม่ (ป้องกันสร้างซ้ำ)
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const certSheet = ss.getSheetByName(CONFIG.CERTIFICATES_SHEET_NAME);
    if (certSheet && certSheet.getLastRow() > 1) {
      const certEmailCol = 4; // คอลัมน์อีเมล์ใน Certificates sheet
      const certData = certSheet
        .getRange(2, 1, certSheet.getLastRow() - 1, 8)
        .getValues();
      for (let i = 0; i < certData.length; i++) {
        if (
          String(certData[i][certEmailCol - 1])
            .trim()
            .toLowerCase() === email.toLowerCase()
        ) {
          Logger.log("พบเกียรติบัตรที่มีอยู่แล้วสำหรับ: " + email);
          return JSON.stringify({
            success: true,
            message: "คุณมีเกียรติบัตรอยู่แล้ว",
            certificateNumber: certData[i][1], // เลขที่เกียรติบัตร (col 2)
            fileId: certData[i][6] || "", // File ID (col 7)
            fileUrl: certData[i][5] || "", // ลิงค์ไฟล์ (col 6)
          });
        }
      }
    }

    const certificateNumber = generateCertificateNumber();
    Logger.log("เลขที่เกียรติบัตรที่สร้าง: " + certificateNumber);

    const templateId = CONFIG.TEMPLATE_ID;

    let template, folder;
    try {
      template = DriveApp.getFileById(templateId);
      Logger.log("พบเทมเพลต: " + template.getName());
    } catch (templateError) {
      throw new Error(
        "ไม่สามารถเข้าถึงเทมเพลตได้: " + templateError.toString()
      );
    }

    try {
      folder = DriveApp.getFolderById(CONFIG.FOLDER_ID);
      Logger.log("พบโฟลเดอร์: " + folder.getName());
    } catch (folderError) {
      throw new Error("ไม่สามารถเข้าถึงโฟลเดอร์ได้: " + folderError.toString());
    }

    const fileName =
      "เกียรติบัตร_" +
      fullName.replace(/[\/\\:*?"<>|]/g, "_") +
      "_" +
      certificateNumber;
    Logger.log("ชื่อไฟล์: " + fileName);

    const copy = template.makeCopy(fileName, folder);
    Logger.log("คัดลอกเทมเพลตสำเร็จ ID: " + copy.getId());

    Utilities.sleep(1000);

    const presentation = SlidesApp.openById(copy.getId());
    const slides = presentation.getSlides();

    if (slides.length === 0) {
      throw new Error("เทมเพลตไม่มี slide");
    }

    Logger.log("จำนวน slides: " + slides.length);

    const currentDate = PROJECT_DATE;

    const replacements = {
      "{{FULL_NAME}}": fullName,
      "{{CERTIFICATE_NUMBER}}": certificateNumber,
      "{{DATE}}": currentDate,
      // เผื่อไว้สำหรับ template ที่อาจใช้ชื่อตัวแปรอื่น
      "{{NAME}}": fullName,
      "{{NO}}": certificateNumber,
    };

    Logger.log("ข้อมูลที่จะแทนที่: " + JSON.stringify(replacements));

    let totalReplacements = 0;
    for (const [placeholder, value] of Object.entries(replacements)) {
      try {
        const numReplacements = presentation.replaceAllText(placeholder, value);
        totalReplacements += numReplacements;
      } catch (replaceError) {
        Logger.log(
          `ข้อผิดพลาดในการแทนที่ ${placeholder}: ${replaceError.toString()}`
        );
      }
    }

    presentation.saveAndClose();
    Logger.log("บันทึกการนำเสนอเสร็จสิ้น");

    Utilities.sleep(2000);

    Logger.log("เริ่มแปลงเป็น PDF...");
    const slidesFile = DriveApp.getFileById(copy.getId());

    let pdfFile;
    try {
      const pdfBlob = slidesFile.getAs("application/pdf");
      pdfBlob.setName(fileName + ".pdf");
      pdfFile = folder.createFile(pdfBlob);
      Logger.log("สร้าง PDF สำเร็จ ID: " + pdfFile.getId());
    } catch (pdfError) {
      throw new Error("ไม่สามารถสร้าง PDF ได้: " + pdfError.toString());
    }

    Logger.log("บันทึกข้อมูลลง Certificates Sheet...");
    try {
      const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
      const certSheet = ss.getSheetByName(CONFIG.CERTIFICATES_SHEET_NAME);
      const nextRow = certSheet.getLastRow() + 1;
      const currentDateTime = new Date();

      const rowData = [
        nextRow - 1,
        certificateNumber,
        fullName,
        email,
        currentDateTime,
        "https://drive.google.com/file/d/" + pdfFile.getId() + "/view",
        pdfFile.getId(),
        "รอส่ง",
        surveyRowId,
        data.position || "",
      ];

      certSheet.getRange(nextRow, 1, 1, rowData.length).setValues([rowData]);

      const surveySheet = ss.getSheetByName(CONFIG.SURVEY_SHEET_NAME);
      // Update status in survey sheet (assuming last column is status)
      if (surveySheet && surveyRowId) {
        surveySheet.getRange(surveyRowId, SURVEY_STATUS_COLUMN).setValue("สร้างเกียรติบัตรแล้ว");
      }

      Logger.log("เริ่มส่งอีเมล์...");
      const emailSent = sendCertificateEmail(
        email,
        fullName,
        certificateNumber,
        pdfFile
      );

      // Update email status
      certSheet
        .getRange(nextRow, 8) // คอลัมน์ 8 คือ สถานะส่งอีเมล์
        .setValue(emailSent ? "ส่งแล้ว" : "ส่งไม่สำเร็จ");
    } catch (sheetError) {
      Logger.log("ข้อผิดพลาดในการบันทึกข้อมูล: " + sheetError.toString());
    }

    try {
      DriveApp.getFileById(copy.getId()).setTrashed(true);
      Logger.log("ลบไฟล์ Slides เดิมแล้ว");
    } catch (deleteError) {
      Logger.log("ไม่สามารถลบไฟล์ Slides เดิม: " + deleteError.toString());
    }

    return JSON.stringify({
      success: true,
      message: "สร้างเกียรติบัตรสำเร็จ!",
      certificateNumber: certificateNumber,
      fileName: fileName + ".pdf",
      fileUrl: "https://drive.google.com/file/d/" + pdfFile.getId() + "/view",
      fileId: pdfFile.getId(),
      emailSent: true,
    });
  } catch (error) {
    Logger.log("Error createCertificate: " + error.toString());
    return JSON.stringify({
      success: false,
      message: "เกิดข้อผิดพลาด: " + error.toString(),
    });
  }
}

// ฟังก์ชันสร้างวันที่ภาษาไทย
function getCurrentThaiDate() {
  const currentDate = new Date();
  const thaiMonths = [
    "มกราคม",
    "กุมภาพันธ์",
    "มีนาคม",
    "เมษายน",
    "พฤษภาคม",
    "มิถุนายน",
    "กรกฎาคม",
    "สิงหาคม",
    "กันยายน",
    "ตุลาคม",
    "พฤศจิกายน",
    "ธันวาคม",
  ];

  const day = currentDate.getDate();
  const month = thaiMonths[currentDate.getMonth()];
  const year = currentDate.getFullYear() + 543;

  return `${day} ${month} ${year}`;
}

// ฟังก์ชันส่งอีเมล์
function sendCertificateEmail(
  email,
  fullName,
  certificateNumber,
  pdfFile
) {
  try {
    const subject =
      'เกียรติบัตรการอบรม "' + PROJECT_TITLE + '" - ' +
      fullName;
    const fileUrl = pdfFile.getUrl();

    const htmlBody = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
      </head>
      <body style="margin: 0; padding: 0; font-family: 'Noto Sans Thai', Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <img src="${CONFIG.LOGO_URL}" alt="โรงเรียนจอมทอง" style="width: 100px; height: auto; margin-bottom: 15px;">
            <h2 style="color: #ff5a00; margin: 10px 0;">โรงเรียนจอมทอง</h2>
          </div>

          <div style="background: #fff4e6; border-left: 4px solid #ff7a00; padding: 20px; margin: 20px 0; border-radius: 8px;">
            <h3 style="color: #d83b00; margin-top: 0;">
              <span style="font-size: 24px; margin-right: 8px;">&#127942;</span>ยินดีด้วย!
            </h3>
            <p>เรียน <strong>${fullName}</strong></p>
            <p><span style="font-size: 18px; margin-right: 5px;">&#128196;</span> ขอแสดงความยินดีที่คุณได้รับเกียรติบัตร</p>
            <p><strong>"${PROJECT_TITLE}"</strong></p>
            <p><span style="font-size: 18px; margin-right: 5px;">&#128179;</span> <strong>เลขที่เกียรติบัตร:</strong> ${certificateNumber}</p>
            <p><span style="font-size: 18px; margin-right: 5px;">&#128197;</span> <strong>วันที่:</strong> ${PROJECT_DATE}</p>
          </div>

          <div style="text-align: center; margin: 30px 0;">
            <p style="margin-bottom: 15px;">คลิกปุ่มด้านล่างเพื่อดูและดาวน์โหลดเกียรติบัตรของคุณ</p>
            <a href="${fileUrl}" style="background: linear-gradient(135deg, #ff5a00 0%, #ffb000 100%); color: white; padding: 12px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold; box-shadow: 0 8px 16px rgba(255,90,0,0.35);">
              <span style="margin-right: 8px;">&#128196;</span>ดูเกียรติบัตร
            </a>
          </div>

          <div style="border-top: 1px solid #fed7aa; padding-top: 20px; font-size: 14px; color: #7c2d12;">
             <p style="text-align: center; margin-top: 20px;">
              <span style="font-size: 18px; margin-right: 5px; color: #ffd9b3;">&#127979;</span>
              <strong style="color: #ff5a00;">โรงเรียนจอมทอง</strong><br>
            </p>
          </div>
        </div>
      </body>
      </html>
    `;

    GmailApp.sendEmail(email, subject, "", {
      htmlBody: htmlBody,
      name: "โรงเรียนจอมทอง - อบรมสุขภาพจิตนักเรียน",
    });

    return true;
  } catch (error) {
    Logger.log("Error sending email: " + error.toString());
    return false;
  }
}

// ฟังก์ชันค้นหาเกียรติบัตร
function searchCertificates(searchData) {
  try {
    if (typeof searchData === "string") {
      searchData = JSON.parse(searchData);
    }

    if (!searchData) {
      searchData = {};
    }

    const searchName = searchData.searchName || "";
    const filterStatus = searchData.filterStatus || "ทั้งหมด";
    const filterClassLevel = searchData.filterClassLevel || "ทั้งหมด";

    Logger.log("Search input: " + JSON.stringify(searchData));

    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const sheet = ss.getSheetByName(CONFIG.CERTIFICATES_SHEET_NAME);

    if (!sheet) {
      return JSON.stringify({
        success: false,
        message: "ไม่พบ Sheet",
        data: [],
      });
    }

    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return JSON.stringify({ success: true, data: [] });
    }

    const data = sheet.getRange(2, 1, lastRow - 1, 10).getValues();

    let results = [];
    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      if (row[0] && row[1]) {
        results.push({
          id: i + 2,
          order: row[0],
          certificateNumber: String(row[1] || ""),
          fullName: String(row[2] || ""),
          email: String(row[3] || ""),
          createDate: row[4] ? new Date(row[4]).toISOString() : "",
          fileUrl: String(row[5] || ""),
          fileId: String(row[6] || ""),
          emailStatus: String(row[7] || "ไม่ทราบ"),
          surveyRowId: row[8] || "",
          classLevel: String(row[9] || ""),
        });
      }
    }

    if (searchName && searchName.trim() !== "") {
      const searchTerm = searchName.trim().toLowerCase();
      results = results.filter(function (item) {
        return (
          item.fullName.toLowerCase().indexOf(searchTerm) >= 0 ||
          item.certificateNumber.toLowerCase().indexOf(searchTerm) >= 0
        );
      });
    }

    if (filterStatus && filterStatus !== "ทั้งหมด") {
      results = results.filter(function (item) {
        return item.status === filterStatus;
      });
    }

    // Filter by class level (Position)
    if (filterClassLevel && filterClassLevel !== "ทั้งหมด") {
      results = results.filter(function (item) {
        return item.classLevel === filterClassLevel;
      });
    }

    results.sort(function (a, b) {
      return new Date(b.createDate) - new Date(a.createDate);
    });

    return JSON.stringify({ success: true, data: results });
  } catch (error) {
    Logger.log("Search error: " + error.toString());
    return JSON.stringify({
      success: false,
      message: error.toString(),
      data: [],
    });
  }
}

// ฟังก์ชันดาวน์โหลดไฟล์ PDF
function downloadPDF(fileId) {
  try {
    const file = DriveApp.getFileById(fileId);
    const blob = file.getBlob();

    return JSON.stringify({
      success: true,
      fileName: file.getName(),
      mimeType: blob.getContentType(),
      data: Utilities.base64Encode(blob.getBytes()),
    });
  } catch (error) {
    Logger.log("Error downloading PDF: " + error.toString());
    return JSON.stringify({ success: false, message: error.toString() });
  }
}

// ฟังก์ชันดึงข้อมูลสรุปแบบประเมิน
function getSurveyDashboard() {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const sheet = ss.getSheetByName(CONFIG.SURVEY_SHEET_NAME);

    if (!sheet || sheet.getLastRow() <= 1) {
      return JSON.stringify({
        success: false,
        message: "ยังไม่มีข้อมูลการประเมิน",
        data: null,
      });
    }

    const dataRange = sheet.getRange(
      2,
      1,
      sheet.getLastRow() - 1,
      sheet.getLastColumn()
    );
    const data = dataRange.getValues();

    const summary = processSurveyData(data);

    return JSON.stringify({
      success: true,
      data: summary,
    });
  } catch (error) {
    return JSON.stringify({
      success: false,
      message: "เกิดข้อผิดพลาดในการดึงข้อมูล: " + error.toString(),
      data: null,
    });
  }
}

// ฟังก์ชันประมวลผลข้อมูลแบบประเมิน
function processSurveyData(data) {
  const totalResponses = data.length;

  // ส่วนที่ 2: ด้านวิทยากร (6 ข้อ - คอลัมน์ 6-11)
  const speakerScores = {
    q1: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q2: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q3: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q4: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q5: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q6: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
  };

  // ส่วนที่ 3: ด้านเนื้อหาของโครงการ/หลักสูตรการอบรม (7 ข้อ - คอลัมน์ 12-18)
  const contentScores = {
    q1: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q2: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q3: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q4: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q5: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q6: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q7: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
  };

  // ส่วนที่ 4: ด้านสถานที่/ระยะเวลา/อาหาร (4 ข้อ - คอลัมน์ 19-22)
  const venueScores = {
    q1: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q2: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q3: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
    q4: { sum: 0, count: 0, scores: [0, 0, 0, 0, 0] },
  };

  const genderCount = {};
  const positionCount = {};
  const suggestions = [];

  data.forEach((row) => {
    // โครงสร้างคอลัมน์:
    // row[0] = ลำดับ
    // row[1] = Timestamp
    // row[2] = ชื่อ-นามสกุล
    // row[3] = อีเมล์
    // row[4] = เพศ
    // row[5] = ระดับชั้น
    // row[6-11] = วิทยากร (6 ข้อ)
    // row[12-18] = เนื้อหา/หลักสูตร (7 ข้อ)
    // row[19-22] = สถานที่/ระยะเวลา/อาหาร (4 ข้อ)
    // row[23] = ข้อเสนอแนะ
    // row[24] = สถานะเกียรติบัตร

    const gender = normalizeDemographicValue(row[4]);
    const position = normalizeDemographicValue(row[5]);

    genderCount[gender] = (genderCount[gender] || 0) + 1;
    positionCount[position] = (positionCount[position] || 0) + 1;

    // คำนวณคะแนน - วิทยากร (คอลัมน์ 6-11)
    for (let i = 0; i < 6; i++) {
      processScores(Object.values(speakerScores)[i], parseInt(row[6 + i]));
    }

    // คำนวณคะแนน - เนื้อหา/หลักสูตร (คอลัมน์ 12-18)
    for (let i = 0; i < 7; i++) {
      processScores(Object.values(contentScores)[i], parseInt(row[12 + i]));
    }

    // คำนวณคะแนน - สถานที่/ระยะเวลา/อาหาร (คอลัมน์ 19-22)
    for (let i = 0; i < 4; i++) {
      processScores(Object.values(venueScores)[i], parseInt(row[19 + i]));
    }

    // ข้อเสนอแนะ (คอลัมน์ 23)
    const suggestionText = row[23];
    if (
      suggestionText &&
      suggestionText !== "-" &&
      String(suggestionText).trim() !== ""
    ) {
      suggestions.push({ text: String(suggestionText).trim() });
    }
  });

  return {
    totalResponses: totalResponses,
    speaker: calculateCategoryResults(speakerScores),
    content: calculateCategoryResults(contentScores),
    venue: calculateCategoryResults(venueScores),
    genderDistribution: genderCount,
    positionDistribution: positionCount,
    suggestions: suggestions,
  };
}

function processScores(scoreObj, score) {
  if (score >= 1 && score <= 5) {
    scoreObj.sum += score;
    scoreObj.count++;
    scoreObj.scores[score - 1]++;
  }
}

function normalizeDemographicValue(value) {
  if (value === null || value === undefined) {
    return "ไม่ระบุ";
  }

  const text = String(value).trim();
  if (text === "" || text === "-" || text.toLowerCase() === "n/a") {
    return "ไม่ระบุ";
  }

  return text;
}

function calculateCategoryResults(scores) {
  const results = {};
  let totalSum = 0;
  let totalCount = 0;

  for (const [key, data] of Object.entries(scores)) {
    const mean = data.count > 0 ? data.sum / data.count : 0;
    let sumSquaredDifference = 0;

    for (let score = 1; score <= 5; score++) {
      const count = data.scores[score - 1];
      sumSquaredDifference += count * Math.pow(score - mean, 2);
    }

    const sd =
      data.count > 0 ? Math.sqrt(sumSquaredDifference / data.count) : 0;
    const percentages = data.scores.map((count) =>
      data.count > 0 ? (count / data.count) * 100 : 0
    );

    results[key] = {
      mean: mean.toFixed(2),
      sd: sd.toFixed(2),
      counts: data.scores,
      percentages: percentages.map((p) => p.toFixed(2)),
      level: getLevel(mean),
      total: data.count,
    };

    totalSum += data.sum;
    totalCount += data.count;
  }

  const overallMean = totalCount > 0 ? totalSum / totalCount : 0;

  return {
    results: results,
    overall: {
      mean: overallMean.toFixed(2),
      level: getLevel(overallMean),
    },
  };
}

function getLevel(mean) {
  if (mean >= 4.51) return "มากที่สุด";
  if (mean >= 3.51) return "มาก";
  if (mean >= 2.51) return "ปานกลาง";
  if (mean >= 1.51) return "น้อย";
  return "น้อยที่สุด";
}

// ฟังก์ชันสำหรับดึงโลโก้เป็น base64 สำหรับหน้าเว็บ (ใช้ thumbnail)
function getLogoBase64() {
  try {
    const logoFile = DriveApp.getFileById(CONFIG.LOGO_FILE_ID);
    const thumbnail = logoFile.getThumbnail();
    const logoBytes = thumbnail.getBytes();
    const logoBase64 =
      "data:image/png;base64," + Utilities.base64Encode(logoBytes);

    return JSON.stringify({
      success: true,
      logoBase64: logoBase64,
    });
  } catch (error) {
    Logger.log("Error getting logo: " + error.toString());
    return JSON.stringify({
      success: false,
      message: error.toString(),
    });
  }
}

// ฟังก์ชันตรวจสอบและสร้างเกียรติบัตรที่ตกหล่น
function processMissingCertificates() {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const surveySheet = ss.getSheetByName(CONFIG.SURVEY_SHEET_NAME);
    const certSheet = ss.getSheetByName(CONFIG.CERTIFICATES_SHEET_NAME);

    if (!surveySheet || !certSheet) {
      return JSON.stringify({
        success: false,
        message: "ไม่พบ Sheet ที่ต้องการ",
      });
    }

    const surveyLastRow = surveySheet.getLastRow();
    const certLastRow = certSheet.getLastRow();

    if (surveyLastRow <= 1) {
      return JSON.stringify({
        success: true,
        message: "ไม่มีข้อมูลในแบบประเมิน",
        processed: 0,
      });
    }

    // อ่านข้อมูลจาก Survey Sheet
    const surveyData = surveySheet
      .getRange(2, 1, surveyLastRow - 1, surveySheet.getLastColumn())
      .getValues();

    // อ่านข้อมูลจาก Certificates Sheet และสร้าง Set ของอีเมล์ที่มีเกียรติบัตรแล้ว
    const certEmails = new Set();
    if (certLastRow > 1) {
      const certData = certSheet
        .getRange(2, 1, certLastRow - 1, certSheet.getLastColumn())
        .getValues();

      certData.forEach((row) => {
        const email = String(row[3] || "")
          .trim()
          .toLowerCase(); // คอลัมน์ 4 (index 3) คืออีเมล์
        if (email) {
          certEmails.add(email);
        }
      });
    }

    let processedCount = 0;
    let errorCount = 0;
    const errors = [];

    Logger.log("=== เริ่มตรวจสอบเกียรติบัตรที่ตกหล่น (เปรียบเทียบอีเมล์) ===");
    Logger.log(`จำนวนแบบประเมิน: ${surveyLastRow - 1}`);
    Logger.log(`จำนวนเกียรติบัตร: ${certLastRow - 1}`);
    Logger.log(`อีเมล์ที่มีเกียรติบัตร: ${certEmails.size}`);

    for (let i = 0; i < surveyData.length; i++) {
      const row = surveyData[i];
      const rowNumber = i + 2; // แถวจริงใน Sheet (เริ่มที่ 2)

      const fullName = String(row[2] || "").trim();
      const email = String(row[3] || "").trim();
      const position = String(row[5] || "").trim();

      if (!fullName || !email) {
        Logger.log(`ข้ามแถว ${rowNumber}: ข้อมูลไม่ครบถ้วน`);
        continue;
      }

      // ตรวจสอบว่าอีเมล์นี้มีในระบบเกียรติบัตรหรือไม่
      const emailLower = email.toLowerCase();
      if (!certEmails.has(emailLower)) {
        Logger.log(`พบรายการที่ไม่มีเกียรติบัตร: ${fullName} (${email})`);

        try {
          // เรียกฟังก์ชันสร้างเกียรติบัตร
          const certData = {
            fullName: fullName,
            email: email,
            position: position,
            surveyRowId: rowNumber,
          };

          const result = createCertificateAfterSurvey(certData);
          const resultObj =
            typeof result === "string" ? JSON.parse(result) : result;

          if (resultObj.success) {
            processedCount++;
            Logger.log(`✅ สร้างเกียรติบัตรสำเร็จ: ${fullName}`);
          } else {
            errorCount++;
            errors.push({
              row: rowNumber,
              name: fullName,
              email: email,
              error: resultObj.message,
            });
            Logger.log(`❌ สร้างเกียรติบัตรไม่สำเร็จ: ${resultObj.message}`);
          }

          // หน่วงเวลาเล็กน้อยเพื่อไม่ให้ API โดน rate limit
          Utilities.sleep(2000);
        } catch (error) {
          errorCount++;
          errors.push({
            row: rowNumber,
            name: fullName,
            email: email,
            error: error.toString(),
          });
          Logger.log(`❌ Error ที่แถว ${rowNumber}: ${error.toString()}`);
        }
      }
    }

    Logger.log("=== สรุปผลการประมวลผล ===");
    Logger.log(`สร้างเกียรติบัตรสำเร็จ: ${processedCount} รายการ`);
    Logger.log(`เกิดข้อผิดพลาด: ${errorCount} รายการ`);

    return JSON.stringify({
      success: true,
      message: `ประมวลผลเสร็จสิ้น: สร้างสำเร็จ ${processedCount} รายการ, ล้มเหลว ${errorCount} รายการ`,
      processed: processedCount,
      errors: errorCount,
      errorDetails: errors,
    });
  } catch (error) {
    Logger.log("Error in processMissingCertificates: " + error.toString());
    return JSON.stringify({
      success: false,
      message: "เกิดข้อผิดพลาด: " + error.toString(),
    });
  }
}

// ฟังก์ชันส่งอีเมล์ซ้ำสำหรับรายการที่ส่งไม่สำเร็จ
function resendFailedEmails() {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const certSheet = ss.getSheetByName(CONFIG.CERTIFICATES_SHEET_NAME);

    if (!certSheet) {
      return JSON.stringify({
        success: false,
        message: "ไม่พบ Sheet Certificates",
      });
    }

    const lastRow = certSheet.getLastRow();
    if (lastRow <= 1) {
      return JSON.stringify({
        success: true,
        message: "ไม่มีข้อมูลในระบบ",
        resent: 0,
      });
    }

    // อ่านข้อมูลทั้งหมด
    const certData = certSheet
      .getRange(2, 1, lastRow - 1, certSheet.getLastColumn())
      .getValues();

    let resentCount = 0;
    let errorCount = 0;
    const errors = [];

    Logger.log("=== เริ่มส่งอีเมล์ซ้ำ ===");

    for (let i = 0; i < certData.length; i++) {
      const row = certData[i];
      const rowNumber = i + 2;
      const emailStatus = String(row[7] || "").trim(); // คอลัมน์ 8 (index 7)

      // ตรวจสอบว่าเป็นรายการที่ต้องส่งซ้ำหรือไม่
      if (emailStatus === "รอส่ง" || emailStatus === "ส่งไม่สำเร็จ") {
        Logger.log(`พบรายการที่ต้องส่งอีเมล์ซ้ำ: แถว ${rowNumber}`);

        const certificateNumber = String(row[1] || "");
        const fullName = String(row[2] || "");
        const email = String(row[3] || "");
        const fileId = String(row[6] || "");

        if (!email || !fileId) {
          Logger.log(`ข้ามแถว ${rowNumber}: ข้อมูลไม่ครบถ้วน`);
          errorCount++;
          errors.push({
            row: rowNumber,
            name: fullName,
            error: "ข้อมูลไม่ครบถ้วน",
          });
          continue;
        }

        try {
          // ดึงไฟล์ PDF
          const pdfFile = DriveApp.getFileById(fileId);

          // ส่งอีเมล์
          const emailSent = sendCertificateEmail(
            email,
            fullName,
            certificateNumber,
            pdfFile
          );

          if (emailSent) {
            // อัพเดทสถานะ
            certSheet.getRange(rowNumber, 8).setValue("ส่งแล้ว");
            resentCount++;
            Logger.log(`✅ ส่งอีเมล์สำเร็จ: ${email}`);
          } else {
            errorCount++;
            errors.push({
              row: rowNumber,
              name: fullName,
              error: "ส่งอีเมล์ไม่สำเร็จ",
            });
            Logger.log(`❌ ส่งอีเมล์ไม่สำเร็จ: ${email}`);
          }

          // หน่วงเวลาเล็กน้อย
          Utilities.sleep(1000);
        } catch (error) {
          errorCount++;
          errors.push({
            row: rowNumber,
            name: fullName,
            error: error.toString(),
          });
          Logger.log(`❌ Error ที่แถว ${rowNumber}: ${error.toString()}`);
        }
      }
    }

    Logger.log("=== สรุปผลการส่งอีเมล์ ===");
    Logger.log(`ส่งอีเมล์สำเร็จ: ${resentCount} รายการ`);
    Logger.log(`เกิดข้อผิดพลาด: ${errorCount} รายการ`);

    return JSON.stringify({
      success: true,
      message: `ส่งอีเมล์เสร็จสิ้น: สำเร็จ ${resentCount} รายการ, ล้มเหลว ${errorCount} รายการ`,
      resent: resentCount,
      errors: errorCount,
      errorDetails: errors,
    });
  } catch (error) {
    Logger.log("Error in resendFailedEmails: " + error.toString());
    return JSON.stringify({
      success: false,
      message: "เกิดข้อผิดพลาด: " + error.toString(),
    });
  }
}

// ฟังก์ชันตรวจสอบสถานะเกียรติบัตร (Diagnostic)
function checkCertificateStatus() {
  try {
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const surveySheet = ss.getSheetByName(CONFIG.SURVEY_SHEET_NAME);
    const certSheet = ss.getSheetByName(CONFIG.CERTIFICATES_SHEET_NAME);

    if (!surveySheet || !certSheet) {
      return JSON.stringify({
        success: false,
        message: "ไม่พบ Sheet ที่ต้องการ",
      });
    }

    const surveyLastRow = surveySheet.getLastRow();
    const certLastRow = certSheet.getLastRow();

    const totalSurveys = surveyLastRow - 1; // ลบแถว header
    const totalCerts = certLastRow - 1; // ลบแถว header

    Logger.log("=== ตรวจสอบสถานะเกียรติบัตร ===");
    Logger.log(`จำนวนแบบประเมิน: ${totalSurveys}`);
    Logger.log(`จำนวนเกียรติบัตร: ${totalCerts}`);
    Logger.log(`ขาดหาย: ${totalSurveys - totalCerts}`);

    // อ่านข้อมูลจาก Survey Sheet
    const surveyData = surveySheet
      .getRange(2, 1, totalSurveys, surveySheet.getLastColumn())
      .getValues();

    // นับสถานะต่าง ๆ
    const statusCount = {};
    const missingCerts = [];

    for (let i = 0; i < surveyData.length; i++) {
      const row = surveyData[i];
      const rowNumber = i + 2;
      const certificateStatus = String(row[SURVEY_STATUS_COLUMN - 1] || "").trim();
      const fullName = String(row[2] || "").trim();
      const email = String(row[3] || "").trim();

      // นับสถานะ
      if (!statusCount[certificateStatus]) {
        statusCount[certificateStatus] = 0;
      }
      statusCount[certificateStatus]++;

      // เก็บรายการที่ยังไม่มีเกียรติบัตร
      if (
        certificateStatus === "รอสร้างเกียรติบัตร" ||
        certificateStatus === ""
      ) {
        missingCerts.push({
          row: rowNumber,
          name: fullName,
          email: email,
          status: certificateStatus || "(ว่างเปล่า)",
        });
      }
    }

    Logger.log(`=== สถานะในคอลัมน์ที่ ${SURVEY_STATUS_COLUMN} ===`);
    for (const [status, count] of Object.entries(statusCount)) {
      Logger.log(`"${status}": ${count} รายการ`);
    }

    Logger.log("=== รายการที่ยังไม่มีเกียรติบัตร ===");
    missingCerts.forEach((item) => {
      Logger.log(
        `แถว ${item.row}: ${item.name} (${item.email}) - สถานะ: ${item.status}`
      );
    });

    return JSON.stringify({
      success: true,
      totalSurveys: totalSurveys,
      totalCerts: totalCerts,
      missing: totalSurveys - totalCerts,
      statusBreakdown: statusCount,
      missingCertificates: missingCerts,
      message: `พบแบบประเมิน ${totalSurveys} รายการ, เกียรติบัตร ${totalCerts} รายการ, ขาดหาย ${
        totalSurveys - totalCerts
      } รายการ`,
    });
  } catch (error) {
    Logger.log("Error in checkCertificateStatus: " + error.toString());
    return JSON.stringify({
      success: false,
      message: "เกิดข้อผิดพลาด: " + error.toString(),
    });
  }
}
