/**
 * Persistencia local (IndexedDB + fallback localStorage) compatible con el esquema SQLite/D1.
 */
const DB_NAME = 'quindi_pollen_trail_db';
const STORE_NAME = 'progress';
const FALLBACK_KEY = 'quindi_pollen_trail_save_v1';

function openDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB no disponible'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveProgress(data) {
  const payload = {
    id: 'default_slot',
    amberCount: data.amberCount ?? 0,
    chaquiraCount: data.chaquiraCount ?? 0,
    totumoCompleted: Boolean(data.totumoCompleted),
    isRainSeason: Boolean(data.isRainSeason),
    updatedAt: new Date().toISOString()
  };

  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(payload);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Fallback a localStorage
  }

  try {
    localStorage.setItem(FALLBACK_KEY, JSON.stringify(payload));
  } catch {
    // Ignorar errores de cuota
  }
  return payload;
}

export async function loadProgress() {
  try {
    const db = await openDB();
    const record = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get('default_slot');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    if (record) return record;
  } catch {
    // Fallback a localStorage
  }

  try {
    const raw = localStorage.getItem(FALLBACK_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
