declare namespace Cloudflare {
  interface Env {
    DB: D1Database;
    FILES: R2Bucket;
    INITIAL_ADMIN_EMAIL?: string;
    OWNER_EMAIL?: string;
    TRUST_CHATGPT_AUTH_HEADERS?: string;
    LOCAL_PREVIEW_ADMIN?: string;
    INITIAL_ADMIN_SETUP_TOKEN?: string;
    APP_BASE_URL?: string;
    RESEND_API_KEY?: string;
    EMAIL_FROM?: string;
    AUTH_EXPOSE_RESET_LINK_IN_DEV?: string;
  }
}
