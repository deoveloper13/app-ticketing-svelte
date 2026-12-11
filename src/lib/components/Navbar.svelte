<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import { apiRequest } from '$lib/api/client';
	import type { UserProfileResponse } from '$lib/types';

	interface Props {
		user: UserProfileResponse | null;
	}

	let { user }: Props = $props();

	let mobileOpen = $state(false);
	let loggingOut = $state(false);

	const currentPath = $derived(page.url.pathname);

	function isActive(href: string): boolean {
		if (href === '/') return currentPath === '/';
		return currentPath.startsWith(href);
	}

	async function handleLogout() {
		if (loggingOut) return;
		loggingOut = true;
		try {
			await apiRequest('/api/v1/auth/logout', { method: 'POST', skipAuthRefresh: true });
		} catch {
			// Tetap lanjutkan pembersihan state UI meskipun server sudah mencabut sesi
		} finally {
			mobileOpen = false;
			loggingOut = false;
			await invalidateAll();
			await goto('/');
		}
	}
</script>

<header class="sticky top-0 z-40 border-b border-border bg-surface/90 backdrop-blur-md">
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
		<a href="/" class="flex items-center gap-2.5 text-ink">
			<span
				class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-xs"
				aria-hidden="true"
			>
				<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path
						d="M4 9.5A2.5 2.5 0 0 1 6.5 7h11A2.5 2.5 0 0 1 20 9.5v1.2a1.8 1.8 0 0 0 0 3.6v1.2A2.5 2.5 0 0 1 17.5 18h-11A2.5 2.5 0 0 1 4 15.5v-1.2a1.8 1.8 0 0 0 0-3.6V9.5Z"
					/>
					<path d="M15 7.5v10" stroke-dasharray="2 2" />
				</svg>
			</span>
			<span class="text-lg font-extrabold tracking-tight">LokaTiket</span>
		</a>

		<nav class="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
			<a
				href="/"
				class="rounded-lg px-3 py-2 text-sm font-semibold transition {isActive('/')
					? 'bg-surface-subtle text-ink'
					: 'text-muted hover:bg-surface-subtle/70 hover:text-ink'}"
			>
				Jelajah Event
			</a>

			{#if user}
				<a
					href="/my-tickets"
					class="rounded-lg px-3 py-2 text-sm font-semibold transition {isActive('/my-tickets')
						? 'bg-surface-subtle text-ink'
						: 'text-muted hover:bg-surface-subtle/70 hover:text-ink'}"
				>
					Tiket Saya
				</a>

				{#if user.role === 'eo' || user.role === 'admin'}
					<a
						href="/eo"
						class="rounded-lg px-3 py-2 text-sm font-semibold transition {isActive('/eo')
							? 'bg-surface-subtle text-ink'
							: 'text-muted hover:bg-surface-subtle/70 hover:text-ink'}"
					>
						Dashboard EO
					</a>
				{:else}
					<a
						href="/eo"
						class="rounded-lg px-3 py-2 text-sm font-semibold text-muted transition hover:bg-surface-subtle/70 hover:text-ink"
					>
						Buat Event
					</a>
				{/if}

				{#if user.role === 'admin'}
					<a
						href="/admin"
						class="rounded-lg px-3 py-2 text-sm font-semibold transition {isActive('/admin')
							? 'bg-brand-soft text-brand'
							: 'text-brand hover:bg-brand-soft/70'}"
					>
						Panel Admin
					</a>
				{/if}
			{/if}
		</nav>

		<div class="hidden items-center gap-2.5 md:flex">
			{#if user}
				<div class="flex items-center gap-2 rounded-full border border-border bg-canvas px-3 py-1.5">
					<span
						class="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-white uppercase"
					>
						{user.name.slice(0, 1)}
					</span>
					<div class="max-w-[140px] truncate text-xs font-semibold text-ink">{user.name}</div>
					<span
						class="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-muted"
					>
						{user.role}
					</span>
				</div>
				<button
					type="button"
					onclick={handleLogout}
					disabled={loggingOut}
					class="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-sm font-semibold text-muted transition hover:border-border-strong hover:text-ink disabled:opacity-50"
				>
					{loggingOut ? 'Keluar...' : 'Keluar'}
				</button>
			{:else}
				<a
					href="/login"
					class="rounded-lg px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-surface-subtle"
				>
					Masuk
				</a>
				<a
					href="/register"
					class="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
				>
					Daftar
				</a>
			{/if}
		</div>

		<button
			type="button"
			class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink md:hidden"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label="Buka menu navigasi"
			aria-expanded={mobileOpen}
		>
			<svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				{#if mobileOpen}
					<path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
				{:else}
					<path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
				{/if}
			</svg>
		</button>
	</div>

	{#if mobileOpen}
		<div class="border-t border-border bg-surface px-4 py-4 md:hidden">
			<div class="flex flex-col gap-1">
				<a
					href="/"
					onclick={() => (mobileOpen = false)}
					class="rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-subtle"
				>
					Jelajah Event
				</a>
				{#if user}
					<a
						href="/my-tickets"
						onclick={() => (mobileOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-subtle"
					>
						Tiket Saya
					</a>
					<a
						href="/eo"
						onclick={() => (mobileOpen = false)}
						class="rounded-lg px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-subtle"
					>
						{user.role === 'buyer' ? 'Buat Event (EO)' : 'Dashboard EO'}
					</a>
					{#if user.role === 'admin'}
						<a
							href="/admin"
							onclick={() => (mobileOpen = false)}
							class="rounded-lg px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-soft"
						>
							Panel Admin
						</a>
					{/if}
					<div class="my-2 border-t border-border pt-3">
						<p class="px-3 text-xs text-muted">
							Masuk sebagai <strong class="text-ink">{user.name}</strong> ({user.role})
						</p>
						<button
							type="button"
							onclick={handleLogout}
							disabled={loggingOut}
							class="mt-2 w-full rounded-lg border border-border px-3 py-2 text-left text-sm font-semibold text-danger hover:bg-danger-soft"
						>
							{loggingOut ? 'Keluar...' : 'Keluar'}
						</button>
					</div>
				{:else}
					<div class="mt-2 flex flex-col gap-2 border-t border-border pt-3">
						<a
							href="/login"
							onclick={() => (mobileOpen = false)}
							class="rounded-lg border border-border px-3 py-2 text-center text-sm font-semibold text-ink"
						>
							Masuk
						</a>
						<a
							href="/register"
							onclick={() => (mobileOpen = false)}
							class="rounded-lg bg-brand px-3 py-2 text-center text-sm font-semibold text-white"
						>
							Daftar Akun
						</a>
					</div>
				{/if}
			</div>
		</div>
	{/if}
</header>
