<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import type { ApiErrorItem, UserProfileResponse } from '$lib/types';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let submitting = $state(false);
	let errorMessage = $state<string | null>(null);
	let fieldErrors = $state<ApiErrorItem[]>([]);

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (submitting) return;

		submitting = true;
		errorMessage = null;
		fieldErrors = [];

		try {
			await apiRequest<UserProfileResponse>('/api/v1/auth/register', {
				method: 'POST',
				body: {
					name: name.trim(),
					email: email.trim(),
					password
				},
				skipAuthRefresh: true
			});

			await invalidateAll();
			await goto('/');
		} catch (err) {
			if (err instanceof ApiClientError) {
				errorMessage = err.detail;
				fieldErrors = err.errors;
			} else {
				errorMessage = 'Gagal terhubung ke server. Coba beberapa saat lagi.';
			}
		} finally {
			submitting = false;
		}
	}
</script>

<svelte:head>
	<title>Daftar Akun — LokaTiket</title>
</svelte:head>

<section class="mx-auto flex max-w-md flex-col px-4 py-14 sm:px-6">
	<div class="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
		<div class="mb-6">
			<h1 class="text-2xl font-extrabold text-ink">Buat Akun Baru</h1>
			<p class="mt-1 text-sm text-muted">
				Daftar untuk membeli tiket acara favorit atau mendaftar sebagai Event Organizer.
			</p>
		</div>

		{#if errorMessage}
			<div
				class="mb-5 rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm text-danger"
				role="alert"
			>
				<p class="font-semibold">{errorMessage}</p>
				{#if fieldErrors.length > 0}
					<ul class="mt-1.5 list-disc pl-5 text-xs">
						{#each fieldErrors as item (`${item.field}-${item.message}`)}
							<li><strong>{item.field}</strong>: {item.message}</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/if}

		<form onsubmit={handleSubmit} class="space-y-4">
			<div>
				<label for="reg-name" class="block text-sm font-semibold text-ink">Nama Lengkap</label>
				<input
					id="reg-name"
					type="text"
					required
					minlength={2}
					maxlength={150}
					autocomplete="name"
					bind:value={name}
					placeholder="Budi Santoso"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>

			<div>
				<label for="reg-email" class="block text-sm font-semibold text-ink">Email</label>
				<input
					id="reg-email"
					type="email"
					required
					autocomplete="email"
					bind:value={email}
					placeholder="nama@email.com"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>

			<div>
				<label for="reg-password" class="block text-sm font-semibold text-ink">Password</label>
				<input
					id="reg-password"
					type="password"
					required
					minlength={8}
					maxlength={128}
					autocomplete="new-password"
					bind:value={password}
					placeholder="Minimal 8 karakter"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>

			<button
				type="submit"
				disabled={submitting}
				class="mt-2 w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
			>
				{submitting ? 'Mendaftarkan...' : 'Daftar Akun'}
			</button>
		</form>

		<p class="mt-6 text-center text-sm text-muted">
			Sudah punya akun?
			<a href="/login" class="font-semibold text-brand hover:underline">Masuk di sini</a>
		</p>
	</div>
</section>
