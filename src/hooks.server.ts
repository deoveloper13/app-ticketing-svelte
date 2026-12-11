/**
 * SvelteKit Server Hooks:
 * 1. Meneruskan HttpOnly Cookie ke GET /api/v1/auth/me untuk mengisi event.locals.user.
 * 2. Merotasi refresh_token secara transparan di sisi server jika access_token kedaluwarsa.
 * 3. Menjaga proteksi rute berbasis peran (RBAC) untuk /my-tickets, /orders/*, /eo/*, dan /admin/*.
 */

import { redirect, type Handle } from '@sveltejs/kit';
import {
	extractSetCookies,
	getApiBaseUrl,
	getPublicAppOrigin,
	mergeCookieHeader
} from '$lib/server/api';
import type { ApiSuccessResponse, UserProfileResponse } from '$lib/types';

async function fetchCurrentUser(
	cookieHeader: string
): Promise<{ user: UserProfileResponse | null; status: number }> {
	try {
		const res = await fetch(`${getApiBaseUrl()}/api/v1/auth/me`, {
			method: 'GET',
			headers: {
				cookie: cookieHeader,
				accept: 'application/json'
			}
		});

		if (!res.ok) {
			return { user: null, status: res.status };
		}

		const payload = (await res.json()) as ApiSuccessResponse<UserProfileResponse>;
		return { user: payload.data, status: 200 };
	} catch {
		return { user: null, status: 503 };
	}
}

export const handle: Handle = async ({ event, resolve }) => {
	const { pathname, search } = event.url;

	// Lewati inspeksi sesi untuk BFF proxy /api/* agar tidak menggandakan request
	if (pathname.startsWith('/api/')) {
		return resolve(event);
	}

	event.locals.user = null;
	const incomingCookie = event.request.headers.get('cookie');
	let rotatedSetCookies: string[] = [];

	const hasSessionCookie =
		Boolean(incomingCookie) &&
		(incomingCookie!.includes('access_token=') || incomingCookie!.includes('refresh_token='));

	if (hasSessionCookie && incomingCookie) {
		const firstAttempt = await fetchCurrentUser(incomingCookie);

		if (firstAttempt.user) {
			event.locals.user = firstAttempt.user;
		} else if (firstAttempt.status === 401 && incomingCookie.includes('refresh_token=')) {
			// Coba rotasi refresh_token secara transparan di server
			try {
				const refreshRes = await fetch(`${getApiBaseUrl()}/api/v1/auth/refresh`, {
					method: 'POST',
					headers: {
						cookie: incomingCookie,
						origin: getPublicAppOrigin(),
						accept: 'application/json'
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

	// Proteksi rute terautentikasi & RBAC
	const user = event.locals.user;
	const redirectTarget = encodeURIComponent(`${pathname}${search}`);

	if (pathname.startsWith('/admin')) {
		if (!user) {
			throw redirect(303, `/login?next=${redirectTarget}`);
		}
		if (user.role !== 'admin') {
			throw redirect(303, '/');
		}
	} else if (
		pathname.startsWith('/eo') ||
		pathname.startsWith('/my-tickets') ||
		pathname.startsWith('/orders') ||
		pathname.startsWith('/mock-pay')
	) {
		if (!user) {
			throw redirect(303, `/login?next=${redirectTarget}`);
		}
	}

	const response = await resolve(event);

	// Meneruskan cookie hasil rotasi token ke browser jika ada
	for (const setCookie of rotatedSetCookies) {
		response.headers.append('set-cookie', setCookie);
	}

	return response;
};
