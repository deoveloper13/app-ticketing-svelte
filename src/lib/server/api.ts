/** Helper server-only SvelteKit BFF untuk berkomunikasi ke FastAPI backend. */

import { env as privateEnv } from '$env/dynamic/private';
import { env as publicEnv } from '$env/dynamic/public';
import { apiPaginatedRequest, apiRequest, type ApiRequestOptions } from '$lib/api/client';
import type { ApiPaginatedResponse, ApiSuccessResponse } from '$lib/types';

export function getApiBaseUrl(): string {
	return (privateEnv.API_BASE_URL || 'http://localhost:8000').replace(/\/+$/, '');
}

export function getPublicAppOrigin(): string {
	return (publicEnv.PUBLIC_APP_ORIGIN || 'http://localhost:5173').replace(/\/+$/, '');
}

/** Mengambil seluruh header Set-Cookie dari respons upstream tanpa memecah tanggal Expires. */
export function extractSetCookies(headers: Headers): string[] {
	if (typeof headers.getSetCookie === 'function') {
		return headers.getSetCookie();
	}
	const single = headers.get('set-cookie');
	return single ? [single] : [];
}

/** Menggabungkan pasangan nama=nilai cookie baru dari Set-Cookie ke header Cookie yang sudah ada. */
export function mergeCookieHeader(existingCookieHeader: string | null, setCookies: string[]): string {
	const cookieMap = new Map<string, string>();

	if (existingCookieHeader) {
		for (const part of existingCookieHeader.split(';')) {
			const trimmed = part.trim();
			const eqIdx = trimmed.indexOf('=');
			if (eqIdx > 0) {
				cookieMap.set(trimmed.slice(0, eqIdx), trimmed.slice(eqIdx + 1));
			}
		}
	}

	for (const setCookie of setCookies) {
		const firstSegment = setCookie.split(';')[0]?.trim();
		if (!firstSegment) continue;
		const eqIdx = firstSegment.indexOf('=');
		if (eqIdx > 0) {
			cookieMap.set(firstSegment.slice(0, eqIdx), firstSegment.slice(eqIdx + 1));
		}
	}

	return Array.from(cookieMap.entries())
		.map(([k, v]) => `${k}=${v}`)
		.join('; ');
}

/** Server-side typed GET/POST single-object call ke FastAPI sambil meneruskan cookie sesi. */
export async function serverApiRequest<T>(
	path: string,
	cookieHeader: string | null,
	options: Omit<ApiRequestOptions, 'baseUrl' | 'skipAuthRefresh'> = {}
): Promise<ApiSuccessResponse<T>> {
	const headers: Record<string, string> = {
		...(options.headers ?? {})
	};
	if (cookieHeader) {
		headers['cookie'] = cookieHeader;
	}
	if (options.method && options.method !== 'GET') {
		headers['origin'] = getPublicAppOrigin();
	}

	return apiRequest<T>(path, {
		...options,
		headers,
		baseUrl: getApiBaseUrl(),
		skipAuthRefresh: true
	});
}

/** Server-side typed paginated call ke FastAPI sambil meneruskan cookie sesi. */
export async function serverApiPaginatedRequest<T>(
	path: string,
	cookieHeader: string | null,
	options: Omit<ApiRequestOptions, 'baseUrl' | 'skipAuthRefresh'> = {}
): Promise<ApiPaginatedResponse<T>> {
	const headers: Record<string, string> = {
		...(options.headers ?? {})
	};
	if (cookieHeader) {
		headers['cookie'] = cookieHeader;
	}

	return apiPaginatedRequest<T>(path, {
		...options,
		headers,
		baseUrl: getApiBaseUrl(),
		skipAuthRefresh: true
	});
}
