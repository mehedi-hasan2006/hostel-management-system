const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "");
const API_BASE_URL =
  typeof window === "undefined" ? BACKEND_URL : "/api/backend";

export const API_UNAUTHORIZED_EVENT = "hostel:session-expired";
export const API_FORBIDDEN_EVENT = "hostel:unauthorized";

export class ApiError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

let accessToken = null;

export function setApiAccessToken(token) {
  accessToken = typeof token === "string" && token ? token : null;
}

export function clearApiAccessToken() {
  accessToken = null;
}

export function hasApiAccessToken() {
  return Boolean(accessToken);
}

function getErrorMessage(body, status) {
  const detail = body?.detail;
  if (Array.isArray(detail)) {
    const messages = detail.map((item) => item?.msg).filter(Boolean);
    if (messages.length) return messages.join(" ");
  }
  if (typeof detail === "string" && detail) return detail;
  if (body?.message) return body.message;

  const messages = {
    401: "আপনার সেশনের মেয়াদ শেষ হয়েছে। আবার লগইন করুন।",
    403: "এই তথ্য দেখার বা পরিবর্তনের অনুমতি আপনার নেই।",
    404: "অনুরোধ করা তথ্য পাওয়া যায়নি।",
    422: "জমা দেওয়া তথ্য যাচাই করে আবার চেষ্টা করুন।",
    500: "সার্ভারে সমস্যা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করুন।",
  };
  return messages[status] || "অনুরোধটি সম্পন্ন করা যায়নি।";
}

export function createApiClient({ getAuthHeaders } = {}) {
  return {
    async request(path, options = {}) {
      if (!BACKEND_URL) {
        throw new Error(
          "NEXT_PUBLIC_API_BASE_URL is not configured. Add it when the backend is available.",
        );
      }

      const authHeaders = getAuthHeaders ? await getAuthHeaders() : {};
      const { body, ...requestOptions } = options;
      const isFormData =
        typeof FormData !== "undefined" && body instanceof FormData;
      const isUrlEncoded =
        typeof URLSearchParams !== "undefined" &&
        body instanceof URLSearchParams;
      const isJson =
        body !== undefined &&
        !isFormData &&
        !isUrlEncoded &&
        typeof body !== "string";
      const requestBody =
        body === undefined || isFormData || typeof body === "string"
          ? body
          : isUrlEncoded
            ? body.toString()
            : JSON.stringify(body);

      const response = await fetch(`${API_BASE_URL}${path}`, {
        ...requestOptions,
        ...(requestBody !== undefined ? { body: requestBody } : {}),
        headers: {
          Accept: "application/json",
          ...(isJson ? { "Content-Type": "application/json" } : {}),
          ...authHeaders,
          ...options.headers,
        },
      });

      if (!response.ok) {
        const responseText = await response.text();
        let errorBody = responseText ? { message: responseText } : null;
        if (responseText) {
          try {
            errorBody = JSON.parse(responseText);
          } catch (parseError) {
            if (!(parseError instanceof SyntaxError)) throw parseError;
          }
        }
        if (
          typeof window !== "undefined" &&
          authHeaders.Authorization &&
          response.status === 401
        ) {
          clearApiAccessToken();
          window.dispatchEvent(new Event(API_UNAUTHORIZED_EVENT));
        }
        if (
          typeof window !== "undefined" &&
          authHeaders.Authorization &&
          response.status === 403
        ) {
          window.dispatchEvent(new Event(API_FORBIDDEN_EVENT));
        }
        throw new ApiError(
          getErrorMessage(errorBody, response.status),
          response.status,
          errorBody,
        );
      }

      if (response.status === 204) return null;
      const responseText = await response.text();
      if (!responseText) return null;
      try {
        return JSON.parse(responseText);
      } catch {
        return responseText;
      }
    },
  };
}

export const api = createApiClient({
  getAuthHeaders: async () =>
    accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
});

