
/**
 * Local database service for Supplier Reports using IndexedDB.
 * This allows storing images and history locally on the device.
 */

const DB_NAME = 'KS_SupplierReportsDB';
const STORE_NAME = 'reports';
const DB_VERSION = 1;

export interface SupplierReport {
    id?: number;
    reportType: string;
    date: string;
    photoData: string; // Base64
    note: string;
    timestamp: number;
}

const openDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                const store = db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
                store.createIndex('reportType', 'reportType', { unique: false });
                store.createIndex('date', 'date', { unique: false });
            }
        };

        request.onsuccess = (event) => {
            resolve((event.target as IDBOpenDBRequest).result);
        };

        request.onerror = (event) => {
            reject('Database error: ' + (event.target as IDBOpenDBRequest).error);
        };
    });
};

export const saveLocalSupplierReport = async (report: SupplierReport): Promise<number> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.add(report);

        request.onsuccess = (event) => {
            resolve((event.target as IDBRequest).result as number);
        };

        request.onerror = (event) => {
            reject('Save error: ' + (event.target as IDBRequest).error);
        };
    });
};

export const getLocalSupplierReports = async (reportType: string): Promise<SupplierReport[]> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const index = store.index('reportType');
        const request = index.getAll(reportType);

        request.onsuccess = (event) => {
            const results = (event.target as IDBRequest).result as SupplierReport[];
            // Sort by timestamp descending (newest first)
            resolve(results.sort((a, b) => b.timestamp - a.timestamp));
        };

        request.onerror = (event) => {
            reject('Fetch error: ' + (event.target as IDBRequest).error);
        };
    });
};

export const deleteLocalSupplierReport = async (id: number): Promise<void> => {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.delete(id);

        request.onsuccess = () => {
            resolve();
        };

        request.onerror = (event) => {
            reject('Delete error: ' + (event.target as IDBRequest).error);
        };
    });
};
