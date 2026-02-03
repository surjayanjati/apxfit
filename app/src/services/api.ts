/**
 * API paths and methods per service.
 * Full URL = config.baseUrl + path
 * Nginx routes /api/auth/* and validates JWT before proxying protected routes.
 */

export const api = {
  auth: {
    user: {
      login: { path: "/api/auth/user/login", method: "POST" as const },
      verifyOtp: { path: "/api/auth/user/verify-otp", method: "POST" as const },
      getMe: { path: "/api/auth/user/me", method: "GET" as const },
      updateDetails: { path: "/api/auth/user/details", method: "PATCH" as const },
    },
  },
  target: {
    list: { path: "/api/auth/user/targets", method: "GET" as const },
    create: { path: "/api/auth/user/targets", method: "POST" as const },
  },
} as const;
