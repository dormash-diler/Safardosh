/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PRICE_SOURCE?: 'mock' | 'api';
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
