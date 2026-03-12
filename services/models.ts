
// This interface defines the structure for the final, calculated data
// that will be displayed in the FloatGlassReport component.
export interface CalculatedSheetData {
    productName: string;
    spec: string;
    inspectionDate: string;
    lotSize: string;
    lotNo: string;
    inspector: string;
    geom_result: string;
    shape_result: string;
    dim_thick_result: string;
    dim_len_wd_result: string;
    productName_result: string;
    bubble_result: string;
    foreignMatter_result: string;
    density_result: string;
    linear_defect_result: string;
    scar_result: string;
    waviness_result: string;
    main_judgement: string;
    overall_judgement: string;
    notes: string;
}
