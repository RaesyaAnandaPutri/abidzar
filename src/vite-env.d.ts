/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL project Supabase, contoh: https://xxxxxxxx.supabase.co */
  readonly VITE_SUPABASE_URL?: string;
  /** Anon/public key project Supabase (aman dipakai di frontend selama RLS aktif). */
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
