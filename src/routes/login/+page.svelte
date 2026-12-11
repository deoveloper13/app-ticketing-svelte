<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import type { UserProfileResponse } from '$lib/types';

	let email = $state('');
	let password = $state('');
	let submitting = $state(false);
	let errorMessage = $state<string | null>(null);

	function getSafeNextUrl(): string {
		const rawNext = page.url.searchParams.get('next');
		if (rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//')) {
			return rawNext;
		}
		return '/';
	}

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (submitting) return;

		submitting = true;
		errorMessage = null;

		try {
			await apiRequest<UserProfileResponse>('/api/v1/auth/login', {
				method: 'POST',
				body: { email: email.trim(), password },
				skipAuthRefresh: true
			});

			await invalidateAll();
			await goto(getSafeNextUrl());
		} catch (err) {
			if (err instanceof ApiClientError) {
				errorMessage = err.detail;
			} else {
				errorMessage = 'Gagal terhubung ke server. Coba beberapa saat lagi.';
			}
		} finally {
			submitting = false;
		}
	}
</script>

<svelte:head>
	<title>Masuk — LokaTiket</title>
</svelte:head>

<section class="mx-auto flex max-w-md flex-col px-4 py-14 sm:px-6">
	<div class="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
		<div class="mb-6">
			<h1 class="text-2xl font-extrabold text-ink">Masuk ke LokaTiket</h1>
			<p class="mt-1 text-sm text-muted">
				Kelola pesanan, akses e-ticket QR, atau kelola acara sebagai penyelenggara.
			</p>
		</div>

		{#if errorMessage}
			<div
				class="mb-5 rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
				role="alert"
			>
				{errorMessage}
			</div>
		{/if}

		<form onsubmit={handleSubmit} class="space-y-4">
			<div>
				<label for="login-email" class="block text-sm font-semibold text-ink">Email</label>
				<input
					id="login-email"
					type="email"
					required
					autocomplete="email"
					bind:value={email}
					placeholder="nama@email.com"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>

			<div>
				<label for="login-password" class="block text-sm font-semibold text-ink">Password</label>
				<input
					id="login-password"
					type="password"
					required
					autocomplete="current-password"
					bind:value={password}
					placeholder="Masukkan password"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>

			<button
				type="submit"
				disabled={submitting}
				class="mt-2 w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
			>
				{submitting ? 'Memproses...' : 'Masuk'}
			</button>
		</form>

		<p class="mt-6 text-center text-sm text-muted">
			Belum punya akun?
			<a href="/register" class="font-semibold text-brand hover:underline">Daftar sekarang</a>
		</p>
	</div>
</section>
