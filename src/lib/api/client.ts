/**
 * Wrapper HTTP client terpusat untuk komunikasi Frontend -> Backend API (/api/v1/*).
 * - Menggunakan HttpOnly Cookie (credentials: 'include') tanpa localStorage.
 * - Menangani error envelope standar { detail, code, errors } dengan ApiClientError.
 * - Otomatis merotasi sesi via POST /api/v1/auth/refresh saat menerima 401 TOKEN_EXPIRED.
 */

import type {
	ApiErrorItem,
	ApiErrorResponse,
	ApiPaginatedResponse,
	ApiSuccessResponse
} from '$lib/types';

export class ApiClientError extends Error {
	readonly status: number;
	readonly code: string;
	readonly detail: string;
	readonly errors: ApiErrorItem[];

	constructor(status: number, code: string, detail: string, errors: ApiErrorItem[] = []) {
		super(detail);
		this.name = 'ApiClientError';
		this.status = status;
		this.code = code;
		this.detail = detail;
		this.errors = errors;
	}
}

export interface ApiRequestOptions {
	method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
	body?: unknown;
	headers?: Record<string, string>;
	query?: Record<string, string | number | boolean | null | undefined>;
	fetcher?: typeof fetch;
	baseUrl?: string;
	skipAuthRefresh?: boolean;
	signal?: AbortSignal;
}

let activeRefreshPromise: Promise<boolean> | null = null;

function buildUrl(
	path: string,
	query?: Record<string, string | number | boolean | null | undefined>,
	baseUrl = ''
): string {
	const normalizedPath = path.startsWith('/') ? path : `/${path}`;
	const fullBase = baseUrl ? baseUrl.replace(/\/+$/, '') : '';
	const params = new URLSearchParams();

	if (query) {
		for (const [key, value] of Object.entries(query)) {
			if (value !== undefined && value !== null && value !== '') {
				params.set(key, String(value));
			}
		}
	}

	const queryString = params.toString();
	return `${fullBase}${normalizedPath}${queryString ? `?${queryString}` : ''}`;
}

export async function parseApiError(response: Response): Promise<ApiClientError> {
	try {
		const payload = (await response.json()) as Partial<ApiErrorResponse>;
		return new ApiClientError(
			response.status,
			typeof payload.code === 'string' ? payload.code : 'UNKNOWN_ERROR',
			typeof payload.detail === 'string'
				? payload.detail
				: `Permintaan gagal dengan status ${response.status}`,
			Array.isArray(payload.errors) ? payload.errors : []
		);
	} catch {
		return new ApiClientError(
			response.status,
			'UNKNOWN_ERROR',
			`Permintaan gagal dengan status ${response.status}`,
			[]
		);
	}
}

async function tryRefreshSession(fetcher: typeof fetch, baseUrl: string): Promise<boolean> {
	if (!activeRefreshPromise) {
		activeRefreshPromise = (async () => {
			try {
				const res = await fetcher(buildUrl('/api/v1/auth/refresh', undefined, baseUrl), {
					method: 'POST',
					credentials: 'include'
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

async function rawRequest<TResponse>(
	path: string,
	options: ApiRequestOptions = {}
): Promise<TResponse> {
	const {
		method = 'GET',
		body,
		headers = {},
		query,
		fetcher = fetch,
		baseUrl = '',
		skipAuthRefresh = false,
		signal
	} = options;

	const requestHeaders = new Headers(headers);
	if (body !== undefined && !requestHeaders.has('Content-Type')) {
		requestHeaders.set('Content-Type', 'application/json');
	}
	if (!requestHeaders.has('Accept')) {
		requestHeaders.set('Accept', 'application/json');
	}

	const url = buildUrl(path, query, baseUrl);
	const execute = () =>
		fetcher(url, {
			method,
			headers: requestHeaders,
			body: body !== undefined ? JSON.stringify(body) : undefined,
			credentials: 'include',
			signal
		});

	let response = await execute();

	// Rotasi otomatis HttpOnly Cookie jika access_token kedaluwarsa di sisi klien
	if (response.status === 401 && !skipAuthRefresh && !path.includes('/auth/refresh')) {
		const error = await parseApiError(response);
		if (error.code === 'TOKEN_EXPIRED' || error.code === 'UNAUTHORIZED') {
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

	return (await response.json()) as TResponse;
}

/** Memanggil endpoint API dengan envelope tunggal SuccessResponse<T>. */
export async function apiRequest<T>(
	path: string,
	options: ApiRequestOptions = {}
): Promise<ApiSuccessResponse<T>> {
	return rawRequest<ApiSuccessResponse<T>>(path, options);
}

/** Memanggil endpoint API daftar berhalaman PaginatedResponse<T>. */
export async function apiPaginatedRequest<T>(
	path: string,
	options: ApiRequestOptions = {}
): Promise<ApiPaginatedResponse<T>> {
	return rawRequest<ApiPaginatedResponse<T>>(path, options);
}
