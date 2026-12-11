import { N as redirect } from '../chunks/utils.js-CMmVKxCC.js';
import { g as getApiBaseUrl, a as getPublicAppOrigin, e as extractSetCookies, m as mergeCookieHeader } from '../chunks/api.js-BqU_Phbh.js';
import '../chunks/utils2.js-ejsMtG81.js';
import '../chunks/shared-server.js-D1aJpbsf.js';

async function fetchCurrentUser(cookieHeader) {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/v1/auth/me`, {
      method: "GET",
      headers: {
        cookie: cookieHeader,
        accept: "application/json"
      }
    });
    if (!res.ok) {
      return { user: null, status: res.status };
    }
    const payload = await res.json();
    return { user: payload.data, status: 200 };
  } catch {
    return { user: null, status: 503 };
  }
}
const handle = async ({ event, resolve }) => {
  const { pathname, search } = event.url;
  if (pathname.startsWith("/api/")) {
    return resolve(event);
  }
  event.locals.user = null;
  const incomingCookie = event.request.headers.get("cookie");
  let rotatedSetCookies = [];
  const hasSessionCookie = Boolean(incomingCookie) && (incomingCookie.includes("access_token=") || incomingCookie.includes("refresh_token="));
  if (hasSessionCookie && incomingCookie) {
    const firstAttempt = await fetchCurrentUser(incomingCookie);
    if (firstAttempt.user) {
      event.locals.user = firstAttempt.user;
    } else if (firstAttempt.status === 401 && incomingCookie.includes("refresh_token=")) {
      try {
        const refreshRes = await fetch(`${getApiBaseUrl()}/api/v1/auth/refresh`, {
          method: "POST",
          headers: {
            cookie: incomingCookie,
            origin: getPublicAppOrigin(),
            accept: "application/json"
          }
        });
        if (refreshRes.ok) {
          rotatedSetCookies = extractSetCookies(refreshRes.headers);
          const updatedCookieHeader = mergeCookieHeader(incomingCookie, rotatedSetCookies);
          const retryAttempt = await fetchCurrentUser(updatedCookieHeader);
          event.locals.user = retryAttempt.user;
        }
      } catch {
        event.locals.user = null;
      }
    }
  }
  const user = event.locals.user;
  const redirectTarget = encodeURIComponent(`${pathname}${search}`);
  if (pathname.startsWith("/admin")) {
    if (!user) {
      throw redirect(303, `/login?next=${redirectTarget}`);
    }
    if (user.role !== "admin") {
      throw redirect(303, "/");
    }
  } else if (pathname.startsWith("/eo") || pathname.startsWith("/my-tickets") || pathname.startsWith("/orders") || pathname.startsWith("/mock-pay")) {
    if (!user) {
      throw redirect(303, `/login?next=${redirectTarget}`);
    }
  }
  const response = await resolve(event);
  for (const setCookie of rotatedSetCookies) {
    response.headers.append("set-cookie", setCookie);
  }
  return response;
};

export { handle };
//# sourceMappingURL=hooks.server.js-DKDd9PWf.js.map
