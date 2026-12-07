const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
// Browser requests use a same-origin Next.js proxy to avoid CORS.
// Server components can call the backend URL directly.
const API_BASE_URL =
  typeof window === "undefined" ? BACKEND_URL : "/api/backend";

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function createApiClient({ getAuthHeaders } = {}) {
  return {
    async request(path, options = {}) {
      if (!API_BASE_URL) {
        throw new Error(
          "NEXT_PUBLIC_API_BASE_URL is not configured. Add it when the backend is available.",
        );
      }

      const authHeaders = getAuthHeaders ? await getAuthHeaders() : {};
      const { body, ...requestOptions } = options;
      const response = await fetch(`${API_BASE_URL}${path}`, {
        ...requestOptions,
        ...(body !== undefined
          ? { body: typeof body === "string" ? body : JSON.stringify(body) }
          : {}),
        headers: {
          Accept: "application/json",
          ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
          ...authHeaders,
          ...options.headers,
        },
      });

      if (!response.ok) {
        const responseText = await response.text();
        let errorBody = null;
        if (responseText) {
          try {
            errorBody = JSON.parse(responseText);
          } catch {
            errorBody = { message: responseText };
          }
        }
        const messages = {
          401: "Your session has expired or you are not authorized. Please sign in again.",
          403: "You do not have permission to access this information.",
          404: "The requested information could not be found.",
          422: "Please review the highlighted information and try again.",
        };
        throw new ApiError(
          errorBody?.message ||
            messages[response.status] ||
            "The request could not be completed.",
          response.status,
          errorBody,
        );
      }

      if (response.status === 204) return null;
      return response.json();
    },
  };
}

export const api = createApiClient();

