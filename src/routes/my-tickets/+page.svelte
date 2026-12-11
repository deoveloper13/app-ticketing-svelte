<script lang="ts">
	import QrCode from '$lib/components/QrCode.svelte';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { TicketResponse } from '$lib/types';
	import { formatDateTime, formatRupiah, getPaymentMethodLabel } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let activeQrTicket = $state<TicketResponse | null>(null);
	let copiedToken = $state<string | null>(null);

	const ticketFilters = [
		{ value: '', label: 'Semua' },
		{ value: 'valid', label: 'Valid' },
		{ value: 'checked_in', label: 'Sudah Check-In' },
		{ value: 'cancelled', label: 'Dibatalkan' }
	] as const;

	const orderFilters = [
		{ value: '', label: 'Semua' },
		{ value: 'pending', label: 'Menunggu Bayar' },
		{ value: 'paid', label: 'Lunas' },
		{ value: 'expired', label: 'Kedaluwarsa' },
		{ value: 'cancelled', label: 'Dibatalkan' },
		{ value: 'refunded', label: 'Refund' }
	] as const;

	function buildUrl(overrides: { tab?: string; ticket_status?: string; order_status?: string }) {
		const params = new URLSearchParams();
		const tab = overrides.tab ?? data.tab;
		const tStatus = overrides.ticket_status ?? data.ticketStatus;
		const oStatus = overrides.order_status ?? data.orderStatus;

		if (tab !== 'tickets') params.set('tab', tab);
		if (tStatus) params.set('ticket_status', tStatus);
		if (oStatus) params.set('order_status', oStatus);

		const qs = params.toString();
		return qs ? `/my-tickets?${qs}` : '/my-tickets';
	}

	async function copyToken(token: string) {
		try {
			await navigator.clipboard.writeText(token);
			copiedToken = token;
			window.setTimeout(() => {
				if (copiedToken === token) copiedToken = null;
			}, 2000);
		} catch {
			// Abaikan bila clipboard tidak tersedia
		}
	}
</script>

<svelte:head>
	<title>Tiket &amp; Pesanan Saya — LokaTiket</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<h1 class="text-2xl font-extrabold text-ink sm:text-3xl">Tiket &amp; Pesanan Saya</h1>
			<p class="mt-1 text-sm text-muted">
				Akses QR Code e-ticket untuk check-in di lokasi serta pantau status seluruh invoice Anda.
			</p>
		</div>
		<a
			href="/"
			class="rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle"
		>
			+ Jelajah Event Lainnya
		</a>
	</div>

	<!-- Tab Switcher -->
	<div class="mt-6 flex items-center gap-2 border-b border-border">
		<a
			href={buildUrl({ tab: 'tickets' })}
			class="border-b-2 px-4 py-2.5 text-sm font-bold transition {data.tab === 'tickets'
				? 'border-brand text-brand'
				: 'border-transparent text-muted hover:text-ink'}"
		>
			E-Ticket Saya ({data.ticketsMeta.total_items})
		</a>
		<a
			href={buildUrl({ tab: 'orders' })}
			class="border-b-2 px-4 py-2.5 text-sm font-bold transition {data.tab === 'orders'
				? 'border-brand text-brand'
				: 'border-transparent text-muted hover:text-ink'}"
		>
			Riwayat Pesanan ({data.ordersMeta.total_items})
		</a>
	</div>

	{#if data.loadError}
		<div class="mt-6">
			<StateFeedback
				variant="error"
				title="Gagal memuat data akun Anda"
				description={data.loadError}
			/>
		</div>
	{:else if data.tab === 'tickets'}
		<!-- Filter Status E-Ticket -->
		<div class="mt-5 flex flex-wrap items-center gap-2">
			{#each ticketFilters as f (f.value)}
				<a
					href={buildUrl({ tab: 'tickets', ticket_status: f.value })}
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.ticketStatus ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>

		<div class="mt-6">
			{#if data.tickets.length === 0}
				<StateFeedback
					variant="empty"
					title="Belum ada e-ticket"
					description={data.ticketStatus
						? 'Tidak ada e-ticket dengan status yang dipilih.'
						: 'Tiket yang sudah lunas akan langsung muncul di sini lengkap dengan QR Code.'}
				>
					{#snippet action()}
						<a
							href="/"
							class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
						>
							Cari Event Sekarang
						</a>
					{/snippet}
				</StateFeedback>
			{:else}
				<div class="grid grid-cols-1 gap-5 md:grid-cols-2">
					{#each data.tickets as ticket (ticket.id)}
						<article class="flex flex-col rounded-2xl border border-border bg-surface p-5">
							<div class="flex items-start justify-between gap-3">
								<div class="min-w-0">
									<span class="text-xs font-bold uppercase tracking-wide text-brand">
										{ticket.tier_name}
									</span>
									<h2 class="mt-0.5 text-lg font-extrabold text-ink">{ticket.event_title}</h2>
									<p class="mt-0.5 text-xs text-muted">
										{formatDateTime(ticket.start_time)} • {ticket.venue_name}
									</p>
								</div>
								<StatusBadge status={ticket.status} />
							</div>

							<div class="mt-4 rounded-xl bg-canvas p-3 text-xs">
								<p class="font-semibold text-ink">{ticket.attendee_name}</p>
								<p class="text-muted">{ticket.attendee_email}</p>
								<p class="mt-1 font-mono text-[11px] text-muted">
									Invoice:
									<a
										href="/orders/{encodeURIComponent(ticket.order_code)}"
										class="font-semibold text-ink hover:underline"
									>
										{ticket.order_code}
									</a>
								</p>
								{#if ticket.checked_in_at}
									<p class="mt-1 font-semibold text-brand">
										Check-in pada {formatDateTime(ticket.checked_in_at)}
									</p>
								{/if}
							</div>

							<div class="ticket-divider mt-5 flex flex-col items-center pt-5">
								<QrCode value={ticket.qr_token} size={156} alt="QR E-Ticket {ticket.event_title}" />
								<p class="mt-2.5 max-w-full truncate font-mono text-[11px] text-muted">
									{ticket.qr_token}
								</p>

								<div class="mt-3 flex flex-wrap items-center justify-center gap-2">
									<button
										type="button"
										onclick={() => (activeQrTicket = ticket)}
										class="cursor-pointer rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-ink/90"
									>
										Perbesar QR untuk Scan
									</button>
									<button
										type="button"
										onclick={() => copyToken(ticket.qr_token)}
										class="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle"
									>
										{copiedToken === ticket.qr_token ? 'Disalin ✓' : 'Salin Kode'}
									</button>
								</div>
							</div>
						</article>
					{/each}
				</div>
			{/if}
		</div>
	{:else}
		<!-- Filter Status Pesanan -->
		<div class="mt-5 flex flex-wrap items-center gap-2">
			{#each orderFilters as f (f.value)}
				<a
					href={buildUrl({ tab: 'orders', order_status: f.value })}
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.orderStatus ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>

		<div class="mt-6">
			{#if data.orders.length === 0}
				<StateFeedback
					variant="empty"
					title="Belum ada riwayat pesanan"
					description="Pesanan yang Anda buat akan tercatat di sini beserta status pembayarannya."
				/>
			{:else}
				<div class="space-y-3">
					{#each data.orders as ord (ord.id)}
						<article
							class="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
						>
							<div class="min-w-0">
								<div class="flex flex-wrap items-center gap-2">
									<span class="font-mono text-xs font-bold text-ink">{ord.order_code}</span>
									<StatusBadge status={ord.payment_status} />
								</div>
								<h2 class="mt-1 text-base font-bold text-ink">{ord.event_title}</h2>
								<p class="mt-0.5 text-xs text-muted">
									{getPaymentMethodLabel(ord.payment_method)} • Dibuat {formatDateTime(
										ord.created_at
									)}
								</p>
							</div>

							<div class="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
								<p class="font-mono text-base font-extrabold tabular-nums text-ink">
									{formatRupiah(ord.total_amount, { freeLabel: true })}
								</p>
								<div class="flex items-center gap-2">
									{#if ord.payment_status === 'pending'}
										<a
											href="/mock-pay/{encodeURIComponent(ord.order_code)}"
											class="rounded-lg bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-hover"
										>
											Bayar
										</a>
									{/if}
									<a
										href="/orders/{encodeURIComponent(ord.order_code)}"
										class="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle"
									>
										Detail Invoice
									</a>
								</div>
							</div>
						</article>
					{/each}
				</div>
			{/if}
		</div>
	{/if}
</div>

<!-- Modal Perbesar QR Code untuk Pemindaian Cepat di Pintu Masuk -->
{#if activeQrTicket}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs"
		role="dialog"
		aria-modal="true"
		aria-labelledby="qr-modal-title"
	>
		<div class="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-xl">
			<div class="flex items-start justify-between gap-2 text-left">
				<div>
					<p class="text-xs font-bold uppercase tracking-wide text-brand">
						{activeQrTicket.tier_name}
					</p>
					<h3 id="qr-modal-title" class="text-base font-extrabold text-ink">
						{activeQrTicket.event_title}
					</h3>
				</div>
				<button
					type="button"
					onclick={() => (activeQrTicket = null)}
					class="cursor-pointer rounded-lg border border-border px-2.5 py-1 text-xs font-bold text-muted hover:text-ink"
					aria-label="Tutup modal QR"
				>
					✕
				</button>
			</div>

			<div class="mt-5 flex justify-center">
				<QrCode value={activeQrTicket.qr_token} size={250} alt="QR Code Besar E-Ticket" />
			</div>

			<p class="mt-4 text-sm font-bold text-ink">{activeQrTicket.attendee_name}</p>
			<p class="text-xs text-muted">{activeQrTicket.attendee_email}</p>
			<p class="mt-2 rounded-lg bg-canvas px-3 py-1.5 font-mono text-[11px] break-all text-muted">
				{activeQrTicket.qr_token}
			</p>

			<button
				type="button"
				onclick={() => (activeQrTicket = null)}
				class="mt-5 w-full cursor-pointer rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/90"
			>
				Tutup
			</button>
		</div>
	</div>
{/if}
