declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    FILES: R2Bucket;
    INITIAL_ADMIN_EMAIL?: string;
    OWNER_EMAIL?: string;
    TRUST_CHATGPT_AUTH_HEADERS?: string;
    LOCAL_PREVIEW_ADMIN?: string;
  }
}
