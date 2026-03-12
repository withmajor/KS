
import { APPS_SCRIPT_URL } from '../config';

interface AuthResult {
  success: boolean;
  productType?: string;
  permissionGid?: string;
  message?: string;
}

// Check configuration utility
const checkConfig = () => {
    if (!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes('YOUR_NEW_APPS_SCRIPT_URL_HERE')) {
        console.error("Apps Script URL is not configured properly in config.ts");
        return false;
    }
    return true;
}

// Fetch Login Options (List of Products from Column C)
export const getLoginOptions = async (): Promise<string[]> => {
    if (!checkConfig()) return [];
    
    try {
        const url = new URL(APPS_SCRIPT_URL);
        url.searchParams.append('action', 'getLoginOptions');
        url.searchParams.append('v', Date.now().toString());

        const response = await fetch(url.toString());
        if (!response.ok) return [];
        
        const result = await response.json();
        return result.success ? result.options : [];
    } catch (e) {
        console.error("Failed to fetch login options:", e);
        return [];
    }
}

// Authentication service utilizing Google Apps Script
export const authenticate = async (id: string, pw: string, product: string): Promise<AuthResult> => {
  if (!checkConfig()) {
    alert("Apps Script URL이 설정되지 않았습니다. 로그인 기능을 사용하려면 배포가 필요합니다.");
    return { success: false };
  }

  const payload = {
    action: 'login',
    id: id,
    pw: pw,
    product: product
  };

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
        console.error("Server Error:", response.status);
        return { success: false, message: "서버 연결 오류" };
    }

    const result = await response.json();
    return { 
      success: result.success === true,
      productType: result.productType,
      permissionGid: result.permissionGid,
      message: result.message
    };
  } catch (error) {
    console.error("Login Error:", error);
    return { success: false, message: "네트워크 오류" };
  }
};
