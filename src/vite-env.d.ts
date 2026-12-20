/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Адрес настоящего API. Если не задан, данные берутся из public/data. */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
