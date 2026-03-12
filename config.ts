
import { reportTypes } from './types';

// ===================================================================================
// Google Sheet Configuration
// ===================================================================================

const INCOMING_SHEET_ID = '1vTPb7PmBWH0qkB7nk2QGx0KL2hstIbQNnVWPfKZYsBg';
const INTERMEDIATE_SHEET_ID = '157eJhtH-gBY4ZOrvL5t5wmga2RU7dXQiEW9u1s1btw4';
const PRODUCT_SHEET_ID = '1oi9iEdByRX0mLdhGKATQIPw8X_S--grSC9pnENslzL8';
// 공정관리 시트 ID (사용자가 제공함)
export const PROCESS_LOG_SHEET_ID = '1tEMTNlb_zVleXmw6rdxEMfAxvnFKXL_BIkPE6KASjyM';

// 공급자/공인시험성적서 시트 ID
const SUPPLIER_SHEET_ID = '1izjm024HBu1qLm7lf7I2HJddWVrFfHhrlqoteSZQ8Wg';

// Map Transcript GIDs to Report Types (For View/Write Inspection Data)
const TRANSCRIPT_GIDS = {
  // Incoming (Glass)
  [reportTypes.FLOAT_GLASS]: '760321224',
  [reportTypes.HEAT_ABSORBING_GLASS]: '1615786631',
  [reportTypes.PATTERNED_GLASS]: '624506479',
  [reportTypes.LOW_E_GLASS]: '354026310',
  [reportTypes.SPACER]: '250667044',
  [reportTypes.DESICCANT]: '890593896',
  [reportTypes.BUTYL_SEALANT]: '1733372049',
  [reportTypes.SECONDARY_SEALANT]: '734667973',
  
  // Intermediate (Glass)
  [reportTypes.A_TYPE_U1]: '1594222167',
  [reportTypes.A_TYPE_U2]: '475713753',
  [reportTypes.B_TYPE_U3_1]: '195772027',
  [reportTypes.B_TYPE_U3_2]: '183962336',

  // Product (Glass)
  [reportTypes.PROD_A_TYPE_U1]: '443218124',
  [reportTypes.PROD_A_TYPE_U2]: '1563041245',
  [reportTypes.PROD_B_TYPE_U3_1]: '1261928726',
  [reportTypes.PROD_B_TYPE_U3_2]: '467357689',

  // --- WINDOW (Changho) Placeholders ---
  // These GIDs are placeholders. The dynamic lookup on the server will find the actual GID if "성적서" exists in the user's sheet.
  // We map them here to prevent "Invalid Report Type" errors on client-side embed generation if static fallback is used.
  [reportTypes.WIN_IN_PROFILE]: '760321224',
  [reportTypes.WIN_IN_ROLLER]: '760321224',
  [reportTypes.WIN_IN_CRESCENT]: '760321224',
  [reportTypes.WIN_IN_SCREW]: '760321224',
  [reportTypes.WIN_IN_ACCESSORY]: '760321224',
  [reportTypes.WIN_INTER_WIN_FRAME]: '1594222167',
  [reportTypes.WIN_INTER_WIN_SASH]: '1594222167',
  [reportTypes.WIN_INTER_DOOR_FRAME]: '1594222167',
  [reportTypes.WIN_INTER_DOOR_SASH]: '1594222167',
  [reportTypes.WIN_PROD_WIN_FRAME]: '443218124',
  [reportTypes.WIN_PROD_WIN_SASH]: '443218124',
  [reportTypes.WIN_PROD_DOOR_FRAME]: '443218124',
  [reportTypes.WIN_PROD_DOOR_SASH]: '443218124',
};

// Map Supplier Report GIDs (For "공급자/공인시험성적서" View)
const SUPPLIER_REPORT_GIDS = {
  // Incoming (Existing)
  [reportTypes.FLOAT_GLASS]: '156241889',
  [reportTypes.HEAT_ABSORBING_GLASS]: '188819781',
  [reportTypes.PATTERNED_GLASS]: '1676763967',
  [reportTypes.LOW_E_GLASS]: '1370209666',
  [reportTypes.SPACER]: '78631118',
  [reportTypes.DESICCANT]: '1457255073',
  [reportTypes.BUTYL_SEALANT]: '521464809',
  [reportTypes.SECONDARY_SEALANT]: '1236559515',

  // Product (Newly Added)
  [reportTypes.PROD_A_TYPE_U1]: '629580437',
  [reportTypes.PROD_A_TYPE_U2]: '629580437',
  [reportTypes.PROD_B_TYPE_U3_1]: '595777652',
  [reportTypes.PROD_B_TYPE_U3_2]: '595777652',
};

// Map Report Types to Spreadsheet IDs
const SPREADSHEET_IDS = {
    // Incoming (Glass)
    [reportTypes.FLOAT_GLASS]: INCOMING_SHEET_ID,
    [reportTypes.HEAT_ABSORBING_GLASS]: INCOMING_SHEET_ID,
    [reportTypes.PATTERNED_GLASS]: INCOMING_SHEET_ID,
    [reportTypes.LOW_E_GLASS]: INCOMING_SHEET_ID,
    [reportTypes.SPACER]: INCOMING_SHEET_ID,
    [reportTypes.DESICCANT]: INCOMING_SHEET_ID,
    [reportTypes.BUTYL_SEALANT]: INCOMING_SHEET_ID,
    [reportTypes.SECONDARY_SEALANT]: INCOMING_SHEET_ID,
    
    // Intermediate (Glass)
    [reportTypes.A_TYPE_U1]: INTERMEDIATE_SHEET_ID,
    [reportTypes.A_TYPE_U2]: INTERMEDIATE_SHEET_ID,
    [reportTypes.B_TYPE_U3_1]: INTERMEDIATE_SHEET_ID,
    [reportTypes.B_TYPE_U3_2]: INTERMEDIATE_SHEET_ID,

    // Product (Glass)
    [reportTypes.PROD_A_TYPE_U1]: PRODUCT_SHEET_ID,
    [reportTypes.PROD_A_TYPE_U2]: PRODUCT_SHEET_ID,
    [reportTypes.PROD_B_TYPE_U3_1]: PRODUCT_SHEET_ID,
    [reportTypes.PROD_B_TYPE_U3_2]: PRODUCT_SHEET_ID,

    // Window Placeholders (will be overridden by userSpreadsheetId in dynamic logic)
    [reportTypes.WIN_IN_PROFILE]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_IN_ROLLER]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_IN_CRESCENT]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_IN_SCREW]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_IN_ACCESSORY]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_INTER_WIN_FRAME]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_INTER_WIN_SASH]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_INTER_DOOR_FRAME]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_INTER_DOOR_SASH]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_PROD_WIN_FRAME]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_PROD_WIN_SASH]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_PROD_DOOR_FRAME]: PRODUCT_SHEET_ID,
    [reportTypes.WIN_PROD_DOOR_SASH]: PRODUCT_SHEET_ID,
}

const DEFAULT_GID = '760321224'; 

export const GOOGLE_SHEET_EMBED_URL = `https://docs.google.com/spreadsheets/d/${INCOMING_SHEET_ID}/htmlembed?gid=${DEFAULT_GID}&range=A1:M50&widget=false&headers=false&chrome=false&gridlines=false`;

// Helper to get the correct Embed URL based on Report Type
export const getReportEmbedUrl = (reportType: string): string => {
  const gid = TRANSCRIPT_GIDS[reportType as unknown as keyof typeof TRANSCRIPT_GIDS] || DEFAULT_GID;
  const sheetId = SPREADSHEET_IDS[reportType as unknown as keyof typeof SPREADSHEET_IDS] || INCOMING_SHEET_ID;
  
  let range = 'A1:M50'; 

  if (
    reportType === reportTypes.A_TYPE_U1 ||
    reportType === reportTypes.A_TYPE_U2 ||
    reportType === reportTypes.B_TYPE_U3_1 ||
    reportType === reportTypes.B_TYPE_U3_2 ||
    reportType.includes('중간-')
  ) {
    range = 'A1:Q50'; 
  } else if (
    reportType === reportTypes.PROD_A_TYPE_U1 ||
    reportType === reportTypes.PROD_A_TYPE_U2 ||
    reportType === reportTypes.PROD_B_TYPE_U3_1 ||
    reportType === reportTypes.PROD_B_TYPE_U3_2 ||
    reportType.includes('제품-')
  ) {
    range = 'A1:N45'; 
  }

  return `https://docs.google.com/spreadsheets/d/${sheetId}/htmlembed?gid=${gid}&range=${range}&widget=false&headers=false&chrome=false&gridlines=false`;
};

export const getReportPdfUrl = (reportType: string): string => {
  const gid = TRANSCRIPT_GIDS[reportType as unknown as keyof typeof TRANSCRIPT_GIDS] || DEFAULT_GID;
  const sheetId = SPREADSHEET_IDS[reportType as unknown as keyof typeof SPREADSHEET_IDS] || INCOMING_SHEET_ID;
  
  // Default to A4 Landscape for most reports
  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=pdf&gid=${gid}&size=A4&portrait=false&fitw=true&gridlines=false&printtitle=false&sheetnames=false&fzr=false&attachment=true`;
};

export const TRANSCRIPT_EMBED_URL = getReportEmbedUrl(reportTypes.FLOAT_GLASS);

export const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxg2bpJAQbmDvntiZLX6K8qf2xOIXuxh-FaMaro2pniYHj1-600vsLCg4EWW6ZB1iOe/exec';
