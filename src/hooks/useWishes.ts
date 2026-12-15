import { useCallback, useEffect, useState } from "react";

export interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string | null;
}

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? "").replace(/\/+$/, "");
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

/**
 * Doa tersimpan online (Supabase) bila kredensial tersedia. Tanpa kredensial,
 * doa hanya disimpan di perangkat pengirim seperti sebelumnya.
 */
export const isWishesOnline = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const STORAGE_KEY = "khitanan-abi-wishes";
const MAX_WISHES = 100;
const REFRESH_INTERVAL_MS = 20000;

interface WishRow {
  id: number | string;
  name: string;
  message: string;
  created_at: string | null;
}

const toWish = (row: WishRow): Wish => ({
  id: String(row.id),
  name: row.name,
  message: row.message,
  createdAt: row.created_at,
});

const onlineHeaders = {
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  "Content-Type": "application/json",
};

/** Membaca pesan/kode error dari body PostgREST bila ada. */
const readErrorDetail = async (res: Response): Promise<string | undefined> => {
  try {
    const body = (await res.json()) as { message?: string; code?: string };
    return body?.message ?? body?.code;
  } catch {
    return undefined;
  }
};

/** Menyusun error dengan detail saat mode pengembangan, pesan ramah saat rilis. */
const buildError = (
  fallback: string,
  status: number | null,
  detail?: string
): Error => {
  const label = status === null ? fallback : `${fallback} (${status}${detail ? `: ${detail}` : ""})`;
  console.error(label);
  return new Error(import.meta.env.DEV ? label : fallback);
};

const fetchOnlineWishes = async (): Promise<Wish[]> => {
  let res: Response;

  try {
    res = await fetch(
      `${SUPABASE_URL}/rest/v1/wishes?select=id,name,message,created_at&order=created_at.desc&limit=${MAX_WISHES}`,
      { headers: onlineHeaders }
    );
  } catch {
    throw buildError("Tidak bisa menghubungi layanan doa", null);
  }

  if (!res.ok) {
    throw buildError("Gagal memuat doa", res.status, await readErrorDetail(res));
  }

  const rows = (await res.json()) as WishRow[];
  return rows.map(toWish);
};

const postOnlineWish = async (name: string, message: string): Promise<Wish> => {
  let res: Response;

  try {
    res = await fetch(`${SUPABASE_URL}/rest/v1/wishes`, {
      method: "POST",
      headers: { ...onlineHeaders, Prefer: "return=representation" },
      body: JSON.stringify({ name, message }),
    });
  } catch {
    throw buildError("Tidak bisa menghubungi layanan doa", null);
  }

  if (!res.ok) {
    throw buildError("Gagal mengirim doa", res.status, await readErrorDetail(res));
  }

  const rows = (await res.json()) as WishRow[];
  return toWish(rows[0]);
};

const loadLocalWishes = (): Wish[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveLocalWishes = (wishes: Wish[]) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
  } catch {
    // Abaikan bila penyimpanan browser tidak tersedia.
  }
};

/**
 * Menyediakan daftar doa terbaru dan pengiriman doa baru. Saat online, doa
 * dimuat dari Supabase, disegarkan berkala, dan setiap doa baru langsung
 * tampil untuk semua tamu.
 */
export function useWishes() {
  const [wishes, setWishes] = useState<Wish[]>(() =>
    isWishesOnline ? [] : loadLocalWishes()
  );
  const [isLoading, setIsLoading] = useState(isWishesOnline);
  const [loadError, setLoadError] = useState("");

  const refresh = useCallback(async () => {
    if (!isWishesOnline) return;

    try {
      setWishes(await fetchOnlineWishes());
      setLoadError("");
    } catch (error) {
      setLoadError(
        import.meta.env.DEV && error instanceof Error
          ? error.message
          : "Gagal memuat doa terbaru. Periksa koneksi Anda."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isWishesOnline) return;
    saveLocalWishes(wishes);
  }, [wishes]);

  useEffect(() => {
    if (!isWishesOnline) return;

    void refresh();

    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refresh();
    };

    const intervalId = window.setInterval(refreshWhenVisible, REFRESH_INTERVAL_MS);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [refresh]);

  const sendWish = useCallback(async (name: string, message: string) => {
    if (!isWishesOnline) {
      const localWish: Wish = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name,
        message,
        createdAt: null,
      };
      setWishes((prev) => [localWish, ...prev]);
      return;
    }

    const created = await postOnlineWish(name, message);
    setWishes((prev) =>
      [created, ...prev.filter((wish) => wish.id !== created.id)].slice(0, MAX_WISHES)
    );
  }, []);

  return { wishes, isLoading, loadError, sendWish };
}
