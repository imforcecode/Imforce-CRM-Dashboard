/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Developer-only: which mock role to sign in as (e.g. "manager"). Defaults to recruitment. */
  readonly VITE_DEMO_ROLE?: string
}
