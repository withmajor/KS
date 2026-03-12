
export type Page = 'login' | 'mainMenu' | 'incomingInspection' | 'report' | 'process' | 'intermediate' | 'product' | 'log' | 'sheetViewer' | 'intermediateInspection' | 'productInspection';

export const reportTypes = {
  // 인수검사 (Incoming Inspection) - Glass
  FLOAT_GLASS: '플로트 판유리',
  HEAT_ABSORBING_GLASS: '열선흡수 유리',
  PATTERNED_GLASS: '무늬 유리',
  LOW_E_GLASS: '저방사 유리',
  SPACER: '스페이서',
  DESICCANT: '건조제',
  BUTYL_SEALANT: '부틸 접착제',
  SECONDARY_SEALANT: '봉착제',

  // 중간검사 (Intermediate Inspection) - Glass
  A_TYPE_U1: 'A종 U1',
  A_TYPE_U2: 'A종 U2',
  B_TYPE_U3_1: 'B종 U3-1',
  B_TYPE_U3_2: 'B종 U3-2',

  // 제품검사 (Product Inspection) - Glass
  PROD_A_TYPE_U1: '제품 A종 U1',
  PROD_A_TYPE_U2: '제품 A종 U2',
  PROD_B_TYPE_U3_1: '제품 B종 U3-1',
  PROD_B_TYPE_U3_2: '제품 B종 U3-2',

  // --- NEW: Window (창호/창세트) Types ---
  // 인수검사
  WIN_IN_PROFILE: '형재',
  WIN_IN_ROLLER: '호차',
  WIN_IN_CRESCENT: '크리센트',
  WIN_IN_SCREW: '나사못',
  WIN_IN_ACCESSORY: '부속부품',
  
  // 중간검사 (창호)
  WIN_INTER_WIN_FRAME: '중간-창틀',
  WIN_INTER_WIN_SASH: '중간-창짝',
  WIN_INTER_DOOR_FRAME: '중간-문틀',
  WIN_INTER_DOOR_SASH: '중간-문짝',

  // 제품검사 (창호)
  WIN_PROD_WIN_FRAME: '제품-창틀',
  WIN_PROD_WIN_SASH: '제품-창짝',
  WIN_PROD_DOOR_FRAME: '제품-문틀',
  WIN_PROD_DOOR_SASH: '제품-문짝',
} as const;

export type ReportType = typeof reportTypes[keyof typeof reportTypes];

export interface ReportSection {
  title: string;
  items: {
    id: string;
    checkItem: string;
    standard: string;
    measuredValue: string;
    result: string;
  }[];
}

export interface InspectionLog {
  reportType: ReportType;
  date: string;
  // Incoming
  lotNo?: string;
  lotSize?: string;
  length?: string;
  width?: string;
  thickness?: string;
  // Intermediate
  productionQuantity?: string;
  n1_length?: string; n1_width?: string; n1_thickness?: string; n1_assemblyThickness?: string;
  n2_length?: string; n2_width?: string; n2_thickness?: string; n2_assemblyThickness?: string;
  n3_length?: string; n3_width?: string; n3_thickness?: string; n3_assemblyThickness?: string;
}

export interface ProcessLog {
  year: string;
  month: string;
  day: string;
  shift: string;
  washingTemp: string;
  fillingAmount: string;
  markPosition1: string;
  markPosition2: string;
  spacerMethod: string;
  spacerPosition: string;
  spacerThickness: string;
  gapDistance: string;
  sealingStatus: string;
  manager: string;
}
