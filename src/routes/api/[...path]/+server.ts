/**
 * BFF Proxy Route (/api/* -> FastAPI API_BASE_URL/api/*).
 * Memastikan seluruh panggilan browser ke /api/v1/* berjalan first-party (same-origin)
 * sehingga HttpOnly Cookie (access_token & refresh_token), Set-Cookie, dan ekspor CSV bekerja mulus.
 */

import type { RequestHandler } from '@sveltejs/kit';
import { extractSetCookies, getApiBaseUrl, getPublicAppOrigin } from '$lib/server/api';

const FORWARDED_REQUEST_HEADERS = [
	'accept',
	'content-type',
	'cookie',
	'idempotency-key',
	'origin',
	'referer',
	'x-pg-signature'
] as const;

const FORWARDED_RESPONSE_HEADERS = [
	'content-type',
	'content-disposition',
	'cache-control',
	'x-request-id'
] as const;

const proxyToBackend: RequestHandler = async ({ params, request, url }) => {
	const pathSegment = params.path ?? '';
	const targetUrl = `${getApiBaseUrl()}/api/${pathSegment}${url.search}`;

	const upstreamHeaders = new Headers();
	for (const headerName of FORWARDED_REQUEST_HEADERS) {
		const value = request.headers.get(headerName);
		if (value !== null) {
			upstreamHeaders.set(headerName, value);
		}
	}

	// Pastikan header Origin ada untuk mutasi agar lolos CSRF guard FastAPI
	if (!upstreamHeaders.has('origin') && request.method !== 'GET' && request.method !== 'HEAD') {
		upstreamHeaders.set('origin', getPublicAppOrigin());
	}

	const hasBody = request.method !== 'GET' && request.method !== 'HEAD';
	const bodyBuffer = hasBody ? await request.arrayBuffer() : undefined;

	let upstreamResponse: Response;
	try {
		upstreamResponse = await fetch(targetUrl, {
			method: request.method,
			headers: upstreamHeaders,
			body: bodyBuffer && bodyBuffer.byteLength > 0 ? bodyBuffer : undefined
		});
	} catch {
		return new Response(
			JSON.stringify({
				detail: 'Layanan backend API tidak dapat dijangkau.',
				code: 'BAD_GATEWAY',
				errors: []
			}),
			{
				status: 502,
				headers: { 'content-type': 'application/json' }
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

	if (!responseHeaders.has('cache-control')) {
		responseHeaders.set('cache-control', 'no-store');
	}

	for (const setCookie of extractSetCookies(upstreamResponse.headers)) {
		responseHeaders.append('set-cookie', setCookie);
	}

	const responseBody = await upstreamResponse.arrayBuffer();
	return new Response(responseBody, {
		status: upstreamResponse.status,
		statusText: upstreamResponse.statusText,
		headers: responseHeaders
	});
};

export const GET: RequestHandler = proxyToBackend;
export const POST: RequestHandler = proxyToBackend;
export const PUT: RequestHandler = proxyToBackend;
export const PATCH: RequestHandler = proxyToBackend;
export const DELETE: RequestHandler = proxyToBackend;
