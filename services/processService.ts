
import { APPS_SCRIPT_URL } from '../config';
import { ProcessLog } from '../types';

/**
 * Fetches all process logs from the Google Sheet.
 */
export const fetchProcessLogs = async (): Promise<ProcessLog[]> => {
  if (!APPS_SCRIPT_URL) throw new Error("Configuration Error: APPS_SCRIPT_URL missing");

  const url = new URL(APPS_SCRIPT_URL);
  url.searchParams.append('action', 'getProcessLogs');
  url.searchParams.append('v', Date.now().toString());

  try {
    const response = await fetch(url.toString());
    const result = await response.json();
    if (!result.success) throw new Error(result.message);
    return result.logs || [];
  } catch (error) {
    console.error("Fetch Process Logs Error:", error);
    throw error;
  }
};

/**
 * Saves a new process log to the Google Sheet.
 */
export const saveProcessLog = async (log: ProcessLog): Promise<boolean> => {
    if (!APPS_SCRIPT_URL) throw new Error("Configuration Error: APPS_SCRIPT_URL missing");

    const payload = {
        action: 'addProcessLog',
        ...log
    };

    try {
        const response = await fetch(APPS_SCRIPT_URL, {
            method: 'POST',
            // Important: Use text/plain to avoid OPTIONS preflight
            headers: {
                'Content-Type': 'text/plain;charset=utf-8', 
            },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (!result.success) throw new Error(result.message);
        return true;
    } catch (error) {
        console.error("Save Process Log Error:", error);
        throw error;
    }
};
