
import { APPS_SCRIPT_URL } from '../config';
import { InspectionLog } from '../types';

interface UpdateReportResponse {
    success: boolean;
    transcriptGid?: string;
    message?: string;
}

/**
 * Updates the date in the transcript sheet for the specified report type.
 */
export const updateReportDate = async (reportType: string, date: string): Promise<UpdateReportResponse> => {
    if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes('YOUR_NEW_APPS_SCRIPT_URL_HERE') || APPS_SCRIPT_URL.length < 60) {
        console.error("Apps Script URL is not configured in config.ts");
        throw new Error("Apps Script URL이 설정되지 않았습니다. config.ts 파일을 확인하고 새로 배포한 URL을 입력해주세요.");
    }
    
    try {
        const url = new URL(APPS_SCRIPT_URL);
        url.searchParams.append('action', 'getReport'); 
        url.searchParams.append('type', reportType);
        url.searchParams.append('date', date);
        url.searchParams.append('v', new Date().getTime().toString());

        const response = await fetch(url.toString(), {
            method: 'GET',
        });

        if (!response.ok) {
            throw new Error(`서버에서 오류가 발생했습니다 (상태 코드: ${response.status}).`);
        }
        
        const resultText = await response.text();
        const result = JSON.parse(resultText);
        
        if (!result.success) {
            if (result.message && result.message.includes("No data found")) {
                return { success: false, message: result.message };
            }
            throw new Error(result.message || 'Apps Script에서 원인 미상의 오류가 발생했습니다.');
        }

        return { success: true, transcriptGid: result.transcriptGid };

    } catch (error) {
        console.error('updateReportDate 함수에서 예외 발생:', error);
        throw error;
    }
};

/**
 * Fetches an array of date strings for the specific report type.
 */
export const getDatesWithData = async (reportType: string): Promise<string[]> => {
    if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes('YOUR_NEW_APPS_SCRIPT_URL_HERE') || APPS_SCRIPT_URL.length < 60) {
        console.error("Apps Script URL is not configured in config.ts");
        throw new Error("Apps Script URL이 설정되지 않았습니다. config.ts 파일을 확인하고 새로 배포한 URL을 입력해주세요.");
    }
    
    try {
        const url = new URL(APPS_SCRIPT_URL);
        url.searchParams.append('action', 'getDates');
        url.searchParams.append('type', reportType);
        url.searchParams.append('v', new Date().getTime().toString());

        const response = await fetch(url.toString(), {
            method: 'GET',
        });

        if (!response.ok) {
            throw new Error(`날짜 목록 조회 중 서버에서 오류가 발생했습니다 (상태 코드: ${response.status}).`);
        }
        
        const result = await response.json();
        
        if (!result.success) {
            throw new Error(result.message || 'Apps Script에서 날짜 목록 조회 중 오류가 발생했습니다.');
        }

        return result.dates as string[];

    } catch (error) {
        console.error('getDatesWithData 함수에서 예외 발생:', error);
        throw error;
    }
};

/**
 * Saves new inspection data (Write function).
 */
export const saveInspectionLog = async (log: InspectionLog): Promise<boolean> => {
    if (!APPS_SCRIPT_URL) throw new Error("Configuration Error: APPS_SCRIPT_URL missing");

    const payload = {
        action: 'addInspectionLog',
        ...log
    };

    try {
        const response = await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (!result.success) throw new Error(result.message);
        return true;
    } catch (error) {
        console.error("Save Inspection Log Error:", error);
        throw error;
    }
};
