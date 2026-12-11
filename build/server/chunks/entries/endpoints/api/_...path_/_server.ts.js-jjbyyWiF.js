import { g as getApiBaseUrl, a as getPublicAppOrigin, e as extractSetCookies } from '../../../../chunks/api.js-BqU_Phbh.js';
import '../../../../chunks/shared-server.js-D1aJpbsf.js';

const FORWARDED_REQUEST_HEADERS = [
  "accept",
  "content-type",
  "cookie",
  "idempotency-key",
  "origin",
  "referer",
  "x-pg-signature"
];
const FORWARDED_RESPONSE_HEADERS = [
  "content-type",
  "content-disposition",
  "cache-control",
  "x-request-id"
];
const proxyToBackend = async ({ params, request, url }) => {
  const pathSegment = params.path ?? "";
  const targetUrl = `${getApiBaseUrl()}/api/${pathSegment}${url.search}`;
  const upstreamHeaders = new Headers();
  for (const headerName of FORWARDED_REQUEST_HEADERS) {
    const value = request.headers.get(headerName);
    if (value !== null) {
      upstreamHeaders.set(headerName, value);
    }
  }
  if (!upstreamHeaders.has("origin") && request.method !== "GET" && request.method !== "HEAD") {
    upstreamHeaders.set("origin", getPublicAppOrigin());
  }
  const hasBody = request.method !== "GET" && request.method !== "HEAD";
  const bodyBuffer = hasBody ? await request.arrayBuffer() : void 0;
  let upstreamResponse;
  try {
    upstreamResponse = await fetch(targetUrl, {
      method: request.method,
      headers: upstreamHeaders,
      body: bodyBuffer && bodyBuffer.byteLength > 0 ? bodyBuffer : void 0
    });
  } catch {
    return new Response(
      JSON.stringify({
        detail: "Layanan backend API tidak dapat dijangkau.",
        code: "BAD_GATEWAY",
        errors: []
      }),
      {
        status: 502,
        headers: { "content-type": "application/json" }
      }
    );
  }
  const responseHeaders = new Headers();
  for (const headerName of FORWARDED_RESPONSE_HEADERS) {
    const value = upstreamResponse.headers.get(headerName);
    if (value !== null) {
      responseHeaders.set(headerName, value);
    }
  }
  if (!responseHeaders.has("cache-control")) {
    responseHeaders.set("cache-control", "no-store");
  }
  for (const setCookie of extractSetCookies(upstreamResponse.headers)) {
    responseHeaders.append("set-cookie", setCookie);
  }
  const responseBody = await upstreamResponse.arrayBuffer();
  return new Response(responseBody, {
    status: upstreamResponse.status,
    statusText: upstreamResponse.statusText,
    headers: responseHeaders
  });
};
const GET = proxyToBackend;
const POST = proxyToBackend;
const PUT = proxyToBackend;
const PATCH = proxyToBackend;
const DELETE = proxyToBackend;

export { DELETE, GET, PATCH, POST, PUT };
//# sourceMappingURL=_server.ts.js-jjbyyWiF.js.map
