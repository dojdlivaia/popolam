/// <reference types="vite/client" />

/** Тип импорта CSS-файлов для проверки исходников приложения TypeScript. */
declare module '*.css' {
  const css: string;
  export default css;
}

interface ImportMetaEnv {
  readonly VITE_FB_API_KEY: string;
  readonly VITE_FB_AUTH_DOMAIN: string;
  readonly VITE_FB_PROJECT_ID: string;
  readonly VITE_FB_APP_ID: string;
}