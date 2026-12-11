import { b as private_env, p as public_env } from './shared-server.js-D1aJpbsf.js';

class ApiClientError extends Error {
  status;
  code;
  detail;
  errors;
  constructor(status, code, detail, errors = []) {
    super(detail);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
    this.detail = detail;
    this.errors = errors;
  }
}
let activeRefreshPromise = null;
function buildUrl(path, query, baseUrl = "") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fullBase = baseUrl ? baseUrl.replace(/\/+$/, "") : "";
  const params = new URLSearchParams();
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== void 0 && value !== null && value !== "") {
        params.set(key, String(value));
      }
    }
  }
  const queryString = params.toString();
  return `${fullBase}${normalizedPath}${queryString ? `?${queryString}` : ""}`;
}
async function parseApiError(response) {
  try {
    const payload = await response.json();
    return new ApiClientError(
      response.status,
      typeof payload.code === "string" ? payload.code : "UNKNOWN_ERROR",
      typeof payload.detail === "string" ? payload.detail : `Permintaan gagal dengan status ${response.status}`,
      Array.isArray(payload.errors) ? payload.errors : []
    );
  } catch {
    return new ApiClientError(
      response.status,
      "UNKNOWN_ERROR",
      `Permintaan gagal dengan status ${response.status}`,
      []
    );
  }
}
async function tryRefreshSession(fetcher, baseUrl) {
  if (!activeRefreshPromise) {
    activeRefreshPromise = (async () => {
      try {
        const res = await fetcher(buildUrl("/api/v1/auth/refresh", void 0, baseUrl), {
          method: "POST",
          credentials: "include"
        });
        return res.ok;
      } catch {
        return false;
      } finally {
        activeRefreshPromise = null;
      }
    })();
  }
  return activeRefreshPromise;
}
async function rawRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    headers = {},
    query,
    fetcher = fetch,
    baseUrl = "",
    skipAuthRefresh = false,
    signal
  } = options;
  const requestHeaders = new Headers(headers);
  if (body !== void 0 && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }
  if (!requestHeaders.has("Accept")) {
    requestHeaders.set("Accept", "application/json");
  }
  const url = buildUrl(path, query, baseUrl);
  const execute = () => fetcher(url, {
    method,
    headers: requestHeaders,
    body: body !== void 0 ? JSON.stringify(body) : void 0,
    credentials: "include",
    signal
  });
  let response = await execute();
  if (response.status === 401 && !skipAuthRefresh && !path.includes("/auth/refresh")) {
    const error = await parseApiError(response);
    if (error.code === "TOKEN_EXPIRED" || error.code === "UNAUTHORIZED") {
      const refreshed = await tryRefreshSession(fetcher, baseUrl);
      if (refreshed) {
        response = await execute();
      } else {
        throw error;
      }
    } else {
      throw error;
    }
  }
  if (!response.ok) {
    throw await parseApiError(response);
  }
  return await response.json();
}
async function apiRequest(path, options = {}) {
  return rawRequest(path, options);
}
async function apiPaginatedRequest(path, options = {}) {
  return rawRequest(path, options);
}
function getApiBaseUrl() {
  return (private_env.API_BASE_URL || "http://localhost:8000").replace(/\/+$/, "");
}
function getPublicAppOrigin() {
  return (public_env.PUBLIC_APP_ORIGIN || "http://localhost:5173").replace(/\/+$/, "");
}
function extractSetCookies(headers) {
  if (typeof headers.getSetCookie === "function") {
    return headers.getSetCookie();
  }
  const single = headers.get("set-cookie");
  return single ? [single] : [];
}
function mergeCookieHeader(existingCookieHeader, setCookies) {
  const cookieMap = /* @__PURE__ */ new Map();
  if (existingCookieHeader) {
    for (const part of existingCookieHeader.split(";")) {
      const trimmed = part.trim();
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx > 0) {
        cookieMap.set(trimmed.slice(0, eqIdx), trimmed.slice(eqIdx + 1));
      }
    }
  }
  for (const setCookie of setCookies) {
    const firstSegment = setCookie.split(";")[0]?.trim();
    if (!firstSegment) continue;
    const eqIdx = firstSegment.indexOf("=");
    if (eqIdx > 0) {
      cookieMap.set(firstSegment.slice(0, eqIdx), firstSegment.slice(eqIdx + 1));
    }
  }
  return Array.from(cookieMap.entries()).map(([k, v]) => `${k}=${v}`).join("; ");
}
async function serverApiRequest(path, cookieHeader, options = {}) {
  const headers = {
    ...options.headers ?? {}
  };
  if (cookieHeader) {
    headers["cookie"] = cookieHeader;
  }
  if (options.method && options.method !== "GET") {
    headers["origin"] = getPublicAppOrigin();
  }
  return apiRequest(path, {
    ...options,
    headers,
    baseUrl: getApiBaseUrl(),
    skipAuthRefresh: true
  });
}
async function serverApiPaginatedRequest(path, cookieHeader, options = {}) {
  const headers = {
    ...options.headers ?? {}
  };
  if (cookieHeader) {
    headers["cookie"] = cookieHeader;
  }
  return apiPaginatedRequest(path, {
    ...options,
    headers,
    baseUrl: getApiBaseUrl(),
    skipAuthRefresh: true
  });
}

export { ApiClientError as A, getPublicAppOrigin as a, serverApiRequest as b, extractSetCookies as e, getApiBaseUrl as g, mergeCookieHeader as m, serverApiPaginatedRequest as s };
//# sourceMappingURL=api.js-BqU_Phbh.js.map
