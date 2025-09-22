/// <reference types="vite/client" />
/// <reference types="vite/types/importMeta.d.ts" />

declare module "*.csv" {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  export default <{ [key: string]: any }>[];
}
