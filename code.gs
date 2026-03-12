
/**
 * Handles HTTP GET requests.
 */

// User Management Sheet ID
const USER_SPREADSHEET_ID = '1FCFsy76wKp_BBf2lE3OFOesH5Wkeb3zuG9Ww6uwIySU';
const USER_MASTER_GID = 83788378;

// Fallback IDs (Legacy)
const INCOMING_SHEET_ID = '1vTPb7PmBWH0qkB7nk2QGx0KL2hstIbQNnVWPfKZYsBg';
const INTERMEDIATE_SHEET_ID = '157eJhtH-gBY4ZOrvL5t5wmga2RU7dXQiEW9u1s1btw4';
const PRODUCT_SHEET_ID = '1oi9iEdByRX0mLdhGKATQIPw8X_S--grSC9pnENslzL8';
const PROCESS_LOG_SHEET_ID = '1tEMTNlb_zVleXmw6rdxEMfAxvnFKXL_BIkPE6KASjyM';
const SUPPLIER_SHEET_ID = '1izjm024HBu1qLm7lf7I2HJddWVrFfHhrlqoteSZQ8Wg';

// Configuration Object
const SHEET_CONFIG = {
  // GLASS
  '플로트 판유리': { defaultSsId: INCOMING_SHEET_ID, dataGid: 1389005655, transcriptGid: 760321224, targetCell: 'C4', sheetName: '플로트 판유리' },
  '열선흡수 유리': { defaultSsId: INCOMING_SHEET_ID, dataGid: 67941803, transcriptGid: 1615786631, targetCell: 'C4', sheetName: '열선흡수 유리' },
  '무늬 유리': { defaultSsId: INCOMING_SHEET_ID, dataGid: 1669677513, transcriptGid: 624506479, targetCell: 'C4', sheetName: '무늬 유리' },
  '저방사 유리': { defaultSsId: INCOMING_SHEET_ID, dataGid: 2106098491, transcriptGid: 354026310, targetCell: 'C4', sheetName: '저방사 유리' },
  '스페이서': { defaultSsId: INCOMING_SHEET_ID, dataGid: 1456675208, transcriptGid: 250667044, targetCell: 'C4', sheetName: '스페이서' },
  '건조제': { defaultSsId: INCOMING_SHEET_ID, dataGid: 1100019571, transcriptGid: 890593896, targetCell: 'C4', sheetName: '건조제' },
  '부틸 접착제': { defaultSsId: INCOMING_SHEET_ID, dataGid: 1779555110, transcriptGid: 1733372049, targetCell: 'C4', sheetName: '부틸 접착제' },
  '봉착제': { defaultSsId: INCOMING_SHEET_ID, dataGid: 2639516, transcriptGid: 734667973, targetCell: 'C4', sheetName: '봉착제' },

  'A종 U1': { defaultSsId: INTERMEDIATE_SHEET_ID, dataGid: 929827391, transcriptGid: 1594222167, targetCell: 'B5', sheetName: 'A종 U1' },
  'A종 U2': { defaultSsId: INTERMEDIATE_SHEET_ID, dataGid: 1800181886, transcriptGid: 475713753, targetCell: 'B5', sheetName: 'A종 U2' },
  'B종 U3-1': { defaultSsId: INTERMEDIATE_SHEET_ID, dataGid: 843087895, transcriptGid: 195772027, targetCell: 'B5', sheetName: 'B종 U3-1' },
  'B종 U3-2': { defaultSsId: INTERMEDIATE_SHEET_ID, dataGid: 1881481554, transcriptGid: 183962336, targetCell: 'B5', sheetName: 'B종 U3-2' },

  '제품 A종 U1': { defaultSsId: PRODUCT_SHEET_ID, dataGid: 671646262, transcriptGid: 443218124, targetCell: 'D5', sheetName: '제품 A종 U1' },
  '제품 A종 U2': { defaultSsId: PRODUCT_SHEET_ID, dataGid: 1291056245, transcriptGid: 1563041245, targetCell: 'D5', sheetName: '제품 A종 U2' },
  '제품 B종 U3-1': { defaultSsId: PRODUCT_SHEET_ID, dataGid: 90018035, transcriptGid: 1261928726, targetCell: 'D5', sheetName: '제품 B종 U3-1' },
  '제품 B종 U3-2': { defaultSsId: PRODUCT_SHEET_ID, dataGid: 1619063091, transcriptGid: 467357689, targetCell: 'D5', sheetName: '제품 B종 U3-2' },

  // WINDOW (Changho)
  '형재': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '형재' },
  '호차': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '호차' },
  '크리센트': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '크리센트' },
  '나사못': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '나사못' },
  '부속부품': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '부속부품' },
  
  '중간-창틀': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '중간-창틀' },
  '중간-창짝': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '중간-창짝' },
  '중간-문틀': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '중간-문틀' },
  '중간-문짝': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '중간-문짝' },
  
  '제품-창틀': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '제품-창틀' },
  '제품-창짝': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '제품-창짝' },
  '제품-문틀': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '제품-문틀' },
  '제품-문짝': { defaultSsId: PRODUCT_SHEET_ID, targetCell: 'C4', sheetName: '제품-문짝' },
};

// Supplier Report Mapping
const SUPPLIER_CONFIG = {
  '플로트 판유리': { gid: 156241889 },
  '열선흡수 유리': { gid: 188819781 },
  '무늬 유리': { gid: 1676763967 },
  '저방사 유리': { gid: 1370209666 },
  '스페이서': { gid: 78631118 },
  '건조제': { gid: 1457255073 },
  '부틸 접착제': { gid: 521464809 },
  '봉착제': { gid: 1236559515 },
  '제품 A종 U1': { gid: 629580437 },
  '제품 A종 U2': { gid: 629580437 },
  '제품 B종 U3-1': { gid: 595777652 },
  '제품 B종 U3-2': { gid: 595777652 },
};

// Helper: Get formatted date strictly as YYYY-MM-DD
function getFormattedDate(value) {
  if (!value) return null;
  if (value instanceof Date) {
    return Utilities.formatDate(value, Session.getScriptTimeZone(), "yyyy-MM-dd");
  }
  if (typeof value === 'string') {
    let clean = value.trim();
    clean = clean.replace(/\./g, '-').replace(/\//g, '-').replace(/\s/g, '');
    if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) return clean;
    if (value.includes('T')) {
      const d = new Date(value);
      if (!isNaN(d.getTime())) return Utilities.formatDate(d, Session.getScriptTimeZone(), "yyyy-MM-dd");
    }
  }
  return null;
}

function getSheetByGid(ss, gid) {
  if (!ss) return null;
  const sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getSheetId() == gid) return sheets[i];
  }
  return null;
}

function openSpreadsheet(idOrUrl) {
  try {
    if (idOrUrl.startsWith('http')) {
      return SpreadsheetApp.openByUrl(idOrUrl);
    }
    return SpreadsheetApp.openById(idOrUrl);
  } catch (e) {
    throw new Error("Cannot open spreadsheet: " + idOrUrl);
  }
}

// Helper: Find sheet
function getSheet(ss, config, typeName) {
  let sheet = null;
  if (config.dataGid !== undefined && config.dataGid !== null) {
    sheet = getSheetByGid(ss, config.dataGid);
  }
  if (!sheet && config.sheetName) {
    sheet = ss.getSheetByName(config.sheetName);
  }
  if (!sheet) {
    sheet = ss.getSheetByName(typeName);
  }
  if (!sheet && typeName.includes('-')) {
    sheet = ss.getSheetByName(typeName.split('-')[1]);
  }
  if (!sheet) {
    sheet = ss.getSheetByName('Data') || ss.getSheetByName('검사데이터');
  }
  return sheet;
}

function getTranscriptSheet(ss, config) {
    let sheet = null;
    if (config.transcriptGid !== undefined && config.transcriptGid !== null) {
      sheet = getSheetByGid(ss, config.transcriptGid);
    }
    if (!sheet) {
      sheet = ss.getSheetByName("성적서") || ss.getSheetByName("Transcript") || ss.getSheetByName("Report");
    }
    return sheet;
}

function saveImageToDrive(base64Data, fileName) {
  try {
    const folderName = "KS_App_Photos";
    const folders = DriveApp.getFoldersByName(folderName);
    let folder;
    if (folders.hasNext()) {
      folder = folders.next();
    } else {
      folder = DriveApp.createFolder(folderName);
    }
    
    // Remove header if present (e.g., "data:image/jpeg;base64,")
    const splitBase64 = base64Data.split(',');
    const data = splitBase64.length > 1 ? splitBase64[1] : splitBase64[0];
    const contentType = splitBase64.length > 1 && splitBase64[0].includes('image/png') ? 'image/png' : 'image/jpeg';
    
    const blob = Utilities.newBlob(Utilities.base64Decode(data), contentType, fileName);
    const file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    
    return file.getUrl();
  } catch (e) {
    throw new Error("Image save failed: " + e.message);
  }
}

function doGet(e) {
  const output = (data) => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
  if (!e || !e.parameter) return output({ success: false, message: "Invalid request." });

  try {
    const action = e.parameter.action || 'getReport';

    if (action === 'getLoginOptions') {
        const ss = SpreadsheetApp.openById(USER_SPREADSHEET_ID);
        const sheet = getSheetByGid(ss, USER_MASTER_GID);
        const lastRow = sheet.getLastRow();
        if (lastRow < 2) return output({ success: true, options: [] });
        const data = sheet.getRange(2, 3, lastRow - 1, 1).getValues();
        const options = [...new Set(data.flat().map(String).map(s => s.trim()).filter(s => s.length > 0))];
        return output({ success: true, options: options });
    }
    
    if (action === 'getProcessLogs') {
       const ssId = PROCESS_LOG_SHEET_ID;
       const ss = openSpreadsheet(ssId);
       let sheet = ss.getSheetByName("공정관리") || ss.getSheetByName("ProcessLog") || ss.getSheets()[0];
       const lastRow = sheet.getLastRow();
       if (lastRow < 3) return output({ success: true, logs: [] });
       const data = sheet.getRange(3, 1, lastRow - 2, 14).getDisplayValues();
       const logs = data.map(row => ({
         year: row[0], month: row[1], day: row[2], shift: row[3],
         washingTemp: row[4], fillingAmount: row[5], markPosition1: row[6], markPosition2: row[7],
         spacerMethod: row[8], spacerPosition: row[9], spacerThickness: row[10], gapDistance: row[11],
         sealingStatus: row[12], manager: row[13]
       })).reverse();
       return output({ success: true, logs: logs });
    }
    
    const reportType = e.parameter.type;
    
    if (action === 'getDates') {
       if (!reportType) return output({ success: false, message: "Invalid Report Type" });
       const config = SHEET_CONFIG[reportType] || {};
       const ssId = config.defaultSsId;
       
       const ss = openSpreadsheet(ssId);
       const sheet = getSheet(ss, config, reportType);
       
       if (!sheet) return output({ success: true, dates: [] });
       
       const lastRow = sheet.getLastRow();
       const values = lastRow > 1 ? sheet.getRange("A2:A" + lastRow).getValues() : [];
       const uniqueDates = [...new Set(values.flat().map(c => getFormattedDate(c)).filter(d => d))];
       return output({ success: true, dates: uniqueDates });
    }

    if (action === 'getReport') {
       const dateToFind = e.parameter.date;
       if (!reportType || !dateToFind) return output({ success: false, message: "Missing params" });
       const config = SHEET_CONFIG[reportType] || {};
       const ssId = config.defaultSsId;
       
       const ss = openSpreadsheet(ssId);
       const dataSheet = getSheet(ss, config, reportType);
       const tplSheet = getTranscriptSheet(ss, config);
       
       if (!dataSheet) return output({ success: false, message: `Sheet not found: ${reportType}. Please check the sheet name.` });
       if (!tplSheet) return output({ success: false, message: "Transcript sheet not found." });

       const data = dataSheet.getDataRange().getValues();
       let found = false;
       for (let i = 1; i < data.length; i++) {
         if (getFormattedDate(data[i][0]) === dateToFind) {
           found = true;
           break;
         }
       }
       if (!found) return output({ success: false, message: "No data found for date: " + dateToFind });
       
       const targetCell = config.targetCell || 'C4';
       tplSheet.getRange(targetCell).setValue(dateToFind);
       SpreadsheetApp.flush();
       
       return output({ 
           success: true, 
           transcriptGid: tplSheet.getSheetId()
       });
    }
    
    return output({ success: false, message: "Unknown action" });

  } catch (err) {
    return output({ success: false, message: "Server Error: " + err.message });
  }
}

function doPost(e) {
  const output = (data) => ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);

  try {
    let payload;
    if (e.postData && e.postData.contents) {
        payload = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
        payload = e.parameter;
    } else {
        throw new Error("No data received");
    }

    const action = payload.action;

    if (action === 'login') {
      const ss = SpreadsheetApp.openById(USER_SPREADSHEET_ID);
      const sheet = getSheetByGid(ss, USER_MASTER_GID);
      if (!sheet) return output({ success: false, message: "User DB not configured" });

      const inputId = String(payload.id).trim();
      const inputPw = String(payload.pw).trim();
      const inputProduct = String(payload.product || '').trim();

      const data = sheet.getDataRange().getValues();
      for (let i = 1; i < data.length; i++) {
          const rowId = String(data[i][0]).trim();
          const rowPw = String(data[i][1]).trim();
          const rowProduct = String(data[i][2]).trim();

          if (rowId === inputId && rowPw === inputPw) {
              if (inputProduct && rowProduct !== inputProduct) {
                  return output({ success: false, message: "Selected product does not match account." });
              }
              return output({ 
                  success: true, 
                  productType: rowProduct
              });
          }
      }
      return output({ success: false, message: 'Invalid Credentials' });
    }

    if (action === 'addProcessLog') {
       const ssId = PROCESS_LOG_SHEET_ID;
       const ss = openSpreadsheet(ssId);
       let sheet = ss.getSheetByName("공정관리") || ss.getSheetByName("ProcessLog") || ss.getSheets()[0];
       
       sheet.appendRow([
         payload.year, payload.month, payload.day, payload.shift,
         payload.washingTemp, payload.fillingAmount, payload.markPosition1, payload.markPosition2,
         payload.spacerMethod, payload.spacerPosition, payload.spacerThickness, payload.gapDistance,
         payload.sealingStatus, payload.manager
       ]);
       SpreadsheetApp.flush();
       return output({ success: true, message: "Log saved" });
    }

    if (action === 'addInspectionLog') {
        const reportType = payload.reportType;
        const config = SHEET_CONFIG[reportType] || {};
        const ssId = config.defaultSsId;
        const ss = openSpreadsheet(ssId);
        
        let sheet = getSheet(ss, config, reportType);
        if (!sheet) {
             sheet = ss.getSheetByName('Data');
             if (!sheet) {
                 sheet = ss.insertSheet('Data');
                 if (reportType.includes('중간') || reportType.includes('제품')) {
                    sheet.appendRow(['Date', 'LotSize']);
                 } else {
                    sheet.appendRow(['Date', 'LotNo', 'LotSize', 'Length', 'Width', 'Thickness']);
                 }
             }
        }
        
        if (reportType.includes('중간') || reportType.includes('제품')) {
             sheet.appendRow([payload.date, payload.lotSize]);
        } else {
             sheet.appendRow([
                payload.date, payload.lotNo, payload.lotSize,
                payload.length, payload.width, payload.thickness
            ]);
        }
        SpreadsheetApp.flush();
        return output({ success: true, message: "Inspection log saved" });
    }

    if (action === 'addSupplierReport') {
        const reportType = payload.reportType;
        const date = payload.date;
        const photoData = payload.photoData; // Base64 string
        const note = payload.note || '';

        if (!reportType || !date || !photoData) {
            return output({ success: false, message: "Missing required fields (type, date, photo)" });
        }

        const ss = openSpreadsheet(SUPPLIER_SHEET_ID);
        const config = SUPPLIER_CONFIG[reportType];
        let sheet;
        
        if (config && config.gid) {
            sheet = getSheetByGid(ss, config.gid);
        }
        
        // Fallback: Try to find by name or use first sheet
        if (!sheet) {
             sheet = ss.getSheetByName(reportType) || ss.getSheets()[0];
        }

        // Save Image
        const fileName = `${reportType}_${date}_${new Date().getTime()}.jpg`;
        const imageUrl = saveImageToDrive(photoData, fileName);

        // Append to Sheet
        // Assuming columns: Date, Image URL, Note, Timestamp
        sheet.appendRow([date, imageUrl, note, new Date()]);
        
        SpreadsheetApp.flush();
        return output({ success: true, message: "Supplier report saved", imageUrl: imageUrl });
    }

    return output({ success: false, message: "Unknown POST action" });

  } catch (err) {
    return output({ success: false, message: "Post Error: " + err.message });
  }
}
