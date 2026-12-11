<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { LayoutData } from './$types';

	interface Props {
		data: LayoutData;
		children: Snippet;
	}

	let { data, children }: Props = $props();

	const user = $derived(data.user);
	const currentPath = $derived(page.url.pathname);
	const isScannerPage = $derived(currentPath.endsWith('/scanner'));

	function isTabActive(href: string): boolean {
		if (href === '/eo') {
			return currentPath === '/eo' || currentPath.startsWith('/eo/events');
		}
		return currentPath.startsWith(href);
	}
</script>

{#if isScannerPage}
	<!-- Mode fokus penuh untuk Mobile Web QR Scanner -->
	{@render children()}
{:else}
	<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
		{#if user && user.role === 'eo'}
			<div class="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
				<div>
					<div class="flex flex-wrap items-center gap-2.5">
						<h1 class="text-2xl font-extrabold text-ink">
							{user.organizer_profile?.organization_name ?? 'Dashboard EO'}
						</h1>
						{#if user.organizer_profile}
							<StatusBadge status={user.organizer_profile.kyc_status} />
						{/if}
					</div>
					<p class="mt-0.5 text-xs text-muted">
						Kelola event, kategori tiket, peserta, check-in pintu masuk, dan pencairan dana.
					</p>
				</div>

				<nav class="flex flex-wrap items-center gap-1.5" aria-label="Navigasi EO">
					<a
						href="/eo"
						class="rounded-xl px-3.5 py-2 text-xs font-bold transition {isTabActive('/eo')
							? 'bg-ink text-white'
							: 'border border-border bg-surface text-muted hover:text-ink'}"
					>
						Event Saya
					</a>
					<a
						href="/eo/profile"
						class="rounded-xl px-3.5 py-2 text-xs font-bold transition {isTabActive('/eo/profile')
							? 'bg-ink text-white'
							: 'border border-border bg-surface text-muted hover:text-ink'}"
					>
						Profil &amp; Rekening KYC
					</a>
					<a
						href="/eo/payouts"
						class="rounded-xl px-3.5 py-2 text-xs font-bold transition {isTabActive('/eo/payouts')
							? 'bg-ink text-white'
							: 'border border-border bg-surface text-muted hover:text-ink'}"
					>
						Riwayat Payout
					</a>
				</nav>
			</div>

			{#if user.organizer_profile?.kyc_status === 'pending'}
				<div
					class="mb-6 rounded-2xl border border-warning/30 bg-warning-soft px-4 py-3.5 text-sm text-ink"
				>
					<strong class="text-warning">Verifikasi KYC Sedang Ditinjau:</strong>
					Profil dan data rekening Anda menunggu persetujuan Admin. Anda dapat mulai membuat event
					segera setelah status berubah menjadi <strong>Terverifikasi</strong>.
				</div>
			{:else if user.organizer_profile?.kyc_status === 'rejected'}
				<div
					class="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-danger/30 bg-danger-soft px-4 py-3.5 text-sm text-danger"
				>
					<div>
						<strong>Pengajuan KYC Ditolak.</strong> Perbaiki data profil atau rekening Anda agar Admin
						dapat meninjau ulang.
					</div>
					<a
						href="/eo/profile"
						class="rounded-lg bg-danger px-3 py-1.5 text-xs font-bold text-white hover:bg-danger/90"
					>
						Perbaiki Profil KYC
					</a>
				</div>
			{/if}
		{/if}

		{@render children()}
	</div>
{/if}
