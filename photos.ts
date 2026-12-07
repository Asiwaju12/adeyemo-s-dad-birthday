import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Photographs added by the family are kept in IndexedDB — the original file
 * is stored untouched, so no quality is lost and nothing is sent to a server.
 */

const DB_NAME = "aso-birthday-tribute";
const DB_VERSION = 1;
const GALLERY_STORE = "gallery";
const JOURNEY_STORE = "journey";

type GalleryRecord = {
  id: string;
  name: string;
  caption: string;
  blob: Blob;
  createdAt: number;
};

type JourneyRecord = {
  id: string;
  blob: Blob;
  updatedAt: number;
};

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("This browser does not support local photo storage."));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(GALLERY_STORE)) {
        db.createObjectStore(GALLERY_STORE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(JOURNEY_STORE)) {
        db.createObjectStore(JOURNEY_STORE, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Unable to open the photograph archive."));
  });
}

async function readAll<T>(store: string): Promise<T[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readonly");
    const request = tx.objectStore(store).getAll();
    request.onsuccess = () => resolve(request.result as T[]);
    request.onerror = () => reject(request.error);
    tx.oncomplete = () => db.close();
  });
}

async function writeRecord(store: string, record: unknown): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    tx.objectStore(store).put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

async function deleteRecord(store: string, id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    tx.objectStore(store).delete(id);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

function cleanName(fileName: string) {
  return fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export type UploadedPhoto = {
  id: string;
  src: string;
  caption: string;
  name: string;
  isUpload: true;
  blob: Blob;
  createdAt: number;
};

export function useGalleryUploads() {
  const [uploads, setUploads] = useState<UploadedPhoto[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const urls = useRef<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const records = await readAll<GalleryRecord>(GALLERY_STORE);
        if (cancelled) return;
        const sorted = records.sort((a, b) => a.createdAt - b.createdAt);
        const items = sorted.map((record) => {
          const src = URL.createObjectURL(record.blob);
          urls.current.push(src);
          return { ...record, src, isUpload: true as const };
        });
        setUploads(items);
      } catch {
        /* Defaults remain fully usable without local storage. */
      }
    })();
    return () => {
      cancelled = true;
      urls.current.forEach((url) => URL.revokeObjectURL(url));
      urls.current = [];
    };
  }, []);

  const addFiles = useCallback(async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((file) =>
      file.type.startsWith("image/")
    );
    if (files.length === 0) return;

    setBusy(true);
    setError(null);
    for (const file of files) {
      try {
        const record: GalleryRecord = {
          id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          caption: cleanName(file.name) || "A moment worth keeping",
          blob: file,
          createdAt: Date.now() + Math.random(),
        };
        await writeRecord(GALLERY_STORE, record);
        const src = URL.createObjectURL(file);
        urls.current.push(src);
        setUploads((current) => [
          ...current,
          { ...record, src, isUpload: true },
        ]);
      } catch {
        setError(
          "That photograph could not be saved. Try a smaller file or a different browser."
        );
      }
    }
    setBusy(false);
  }, []);

  const updateCaption = useCallback(
    async (id: string, caption: string) => {
      const target = uploads.find((photo) => photo.id === id);
      if (!target) return;
      setUploads((current) =>
        current.map((photo) => (photo.id === id ? { ...photo, caption } : photo))
      );
      try {
        await writeRecord(GALLERY_STORE, {
          id: target.id,
          name: target.name,
          caption,
          blob: target.blob,
          createdAt: target.createdAt,
        } satisfies GalleryRecord);
      } catch {
        setError("Your caption could not be saved on this device.");
      }
    },
    [uploads]
  );

  const remove = useCallback(async (id: string) => {
    const target = urls.current;
    setUploads((current) => {
      const found = current.find((photo) => photo.id === id);
      if (found) {
        URL.revokeObjectURL(found.src);
        const idx = target.indexOf(found.src);
        if (idx >= 0) target.splice(idx, 1);
      }
      return current.filter((photo) => photo.id !== id);
    });
    try {
      await deleteRecord(GALLERY_STORE, id);
    } catch {
      setError("The photograph could not be removed from this device.");
    }
  }, []);

  return { uploads, addFiles, updateCaption, remove, error, busy };
}

export type JourneyPhotos = Record<string, string>;

export function useJourneyPhotos() {
  const [photos, setPhotos] = useState<JourneyPhotos>({});
  const [error, setError] = useState<string | null>(null);
  const urls = useRef<Record<string, string>>({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const records = await readAll<JourneyRecord>(JOURNEY_STORE);
        if (cancelled) return;
        const next: JourneyPhotos = {};
        records.forEach((record) => {
          const src = URL.createObjectURL(record.blob);
          urls.current[record.id] = src;
          next[record.id] = src;
        });
        setPhotos(next);
      } catch {
        /* defaults are used */
      }
    })();
    return () => {
      cancelled = true;
      Object.values(urls.current).forEach((url) => URL.revokeObjectURL(url));
      urls.current = {};
    };
  }, []);

  const replace = useCallback(async (id: string, file: File) => {
    if (!file.type.startsWith("image/")) return;
    setError(null);
    const src = URL.createObjectURL(file);
    try {
      await writeRecord(JOURNEY_STORE, {
        id,
        blob: file,
        updatedAt: Date.now(),
      } satisfies JourneyRecord);
      const previous = urls.current[id];
      if (previous) URL.revokeObjectURL(previous);
      urls.current[id] = src;
      setPhotos((current) => ({ ...current, [id]: src }));
    } catch {
      URL.revokeObjectURL(src);
      setError("That photograph could not be saved on this device.");
    }
  }, []);

  const reset = useCallback(async (id: string) => {
    try {
      await deleteRecord(JOURNEY_STORE, id);
      const previous = urls.current[id];
      if (previous) URL.revokeObjectURL(previous);
      delete urls.current[id];
      setPhotos((current) => {
        const next = { ...current };
        delete next[id];
        return next;
      });
    } catch {
      setError("That photograph could not be reset.");
    }
  }, []);

  return { photos, replace, reset, error };
}
