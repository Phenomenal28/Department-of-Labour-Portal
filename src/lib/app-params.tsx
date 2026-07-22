export const appParams = {
  appId: process.env.NEXT_PUBLIC_APP_ID || "",
  token: typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("access_token") || ""
    : "",
  fromUrl: typeof window !== "undefined" ? window.location.href : "",
  functionsVersion: process.env.NEXT_PUBLIC_FUNCTIONS_VERSION || "",
  appBaseUrl: process.env.NEXT_PUBLIC_APP_BASE_URL || "",
};
