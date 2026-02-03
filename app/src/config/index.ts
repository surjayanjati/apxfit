/**
 * Base URL for the backend API.
 * Attach service paths from api.ts to build full endpoints.
 *
 * Dev (Docker): nginx exposes port 80; auth-service is only reachable via nginx.
 * Use your machine's LAN IP. Paths /api/user, /api/admin are proxied by nginx.
 */
const DEV_BASE = "http://192.168.1.44"; // nginx on port 80

export const config = {
  baseUrl: __DEV__ ? DEV_BASE : "https://your-production-api.com",
} as const;
