/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_APP_DESCRIPTION: string;
  readonly VITE_ENABLE_ANALYTICS: boolean;
  readonly VITE_ENABLE_LIVE_CHAT: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
