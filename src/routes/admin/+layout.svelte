<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	const currentPath = $derived(page.url.pathname);

	const navItems = [
		{ href: '/admin', label: 'Ringkasan', exact: true },
		{ href: '/admin/organizers', label: 'KYC EO', exact: false },
		{ href: '/admin/events', label: 'Moderasi Event', exact: false },
		{ href: '/admin/late-payments', label: 'Late Payments', exact: false },
		{ href: '/admin/payouts', label: 'Payout EO', exact: false },
		{ href: '/admin/settings', label: 'Pengaturan', exact: false },
		{ href: '/admin/audit-logs', label: 'Audit Logs', exact: false }
	] as const;

	function isActive(href: string, exact: boolean): boolean {
		if (exact) return currentPath === href;
		return currentPath.startsWith(href);
	}
</script>

<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
	<div class="mb-6 border-b border-border pb-4">
		<div class="flex flex-wrap items-center justify-between gap-4">
			<div>
				<span
					class="inline-flex rounded-full bg-brand-soft px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-brand"
				>
					Admin Platform
				</span>
				<h1 class="mt-1.5 text-2xl font-extrabold text-ink">Pusat Kendali Operasional</h1>
				<p class="mt-0.5 text-xs text-muted">
					Seluruh keputusan sensitif Admin otomatis dicatat secara permanen ke tabel
					<code class="font-mono">audit_logs</code>.
				</p>
			</div>
		</div>

		<nav class="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Navigasi Panel Admin">
			{#each navItems as item (item.href)}
				<a
					href={item.href}
					class="rounded-xl px-3.5 py-2 text-xs font-bold transition {isActive(
						item.href,
						item.exact
					)
						? 'bg-ink text-white'
						: 'border border-border bg-surface text-muted hover:text-ink'}"
				>
					{item.label}
				</a>
			{/each}
		</nav>
	</div>

	{@render children()}
</div>
