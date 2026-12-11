<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import QrCode from '$lib/components/QrCode.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { OrderResponse } from '$lib/types';
	import {
		formatCountdown,
		formatDateTime,
		formatRupiah,
		getPaymentMethodLabel
	} from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const order = $derived(data.order);

	let nowMs = $state(Date.now());
	let confirmCancel = $state(false);
	let cancelling = $state(false);
	let actionError = $state<string | null>(null);
	let copiedToken = $state<string | null>(null);

	const remainingSeconds = $derived.by(() => {
		const expiresMs = new Date(order.expires_at).getTime();
		if (Number.isNaN(expiresMs)) return 0;
		return Math.max(0, Math.floor((expiresMs - nowMs) / 1000));
	});

	const isTimerExpired = $derived(order.payment_status === 'pending' && remainingSeconds <= 0);

	// Jalankan interval 1 detik hanya saat status masih pending
	$effect(() => {
		if (order.payment_status !== 'pending') return;
		nowMs = Date.now();
		const id = window.setInterval(() => {
			nowMs = Date.now();
		}, 1000);
		return () => window.clearInterval(id);
	});

	const resolvedPaymentHref = $derived.by(() => {
		if (!order.payment_url) {
			return `/mock-pay/${encodeURIComponent(order.order_code)}`;
		}
		try {
			const parsed = new URL(order.payment_url);
			if (parsed.pathname.startsWith('/mock-pay/')) {
				return parsed.pathname;
			}
			return order.payment_url;
		} catch {
			return order.payment_url;
		}
	});

	async function handleCancelOrder() {
		if (cancelling) return;
		cancelling = true;
		actionError = null;

		try {
			await apiRequest<OrderResponse>(
				`/api/v1/orders/${encodeURIComponent(order.order_code)}/cancel`,
				{ method: 'POST' }
			);
			confirmCancel = false;
			await invalidateAll();
		} catch (err) {
			actionError =
				err instanceof ApiClientError ? err.detail : 'Gagal membatalkan pesanan. Coba lagi.';
		} finally {
			cancelling = false;
		}
	}

	async function copyToken(token: string) {
		try {
			await navigator.clipboard.writeText(token);
			copiedToken = token;
			window.setTimeout(() => {
				if (copiedToken === token) copiedToken = null;
			}, 2000);
		} catch {
			// Abaikan jika browser menolak akses clipboard
		}
	}
</script>

<svelte:head>
	<title>Invoice {order.order_code} — LokaTiket</title>
</svelte:head>

<div class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
	<nav class="mb-6 flex items-center gap-2 text-xs font-semibold text-muted" aria-label="Breadcrumb">
		<a href="/" class="hover:text-ink">Jelajah Event</a>
		<span aria-hidden="true">/</span>
		<a href="/my-tickets" class="hover:text-ink">Tiket &amp; Pesanan Saya</a>
		<span aria-hidden="true">/</span>
		<span class="font-mono text-ink">{order.order_code}</span>
	</nav>

	<!-- Banner Countdown untuk Pesanan Pending -->
	{#if order.payment_status === 'pending'}
		<div
			class="mb-6 rounded-2xl border p-5 {isTimerExpired
				? 'border-danger/30 bg-danger-soft'
				: remainingSeconds <= 120
					? 'border-danger/30 bg-danger-soft/70'
					: 'border-warning/30 bg-warning-soft'}"
		>
			<div class="flex flex-wrap items-center justify-between gap-4">
				<div>
					<p class="text-xs font-bold uppercase tracking-wide text-ink">
						{isTimerExpired
							? 'Batas Waktu Pembayaran Berakhir'
							: 'Kuota Tiket Terkunci — Selesaikan Pembayaran'}
					</p>
					<p class="mt-1 text-sm text-muted">
						{#if isTimerExpired}
							Waktu kunci 15 menit telah habis. Muat ulang halaman untuk memperbarui status pesanan.
						{:else}
							Selesaikan pembayaran sebelum <strong>{formatDateTime(order.expires_at)}</strong> agar
							kuota tidak dilepas otomatis oleh sistem.
						{/if}
					</p>
				</div>

				<div class="text-right">
					<p class="text-[11px] font-semibold uppercase tracking-wide text-muted">Sisa Waktu</p>
					<p
						class="font-mono text-3xl font-extrabold tabular-nums {remainingSeconds <= 120
							? 'text-danger'
							: 'text-ink'}"
					>
						{formatCountdown(remainingSeconds)}
					</p>
				</div>
			</div>

			{#if actionError}
				<div
					class="mt-4 rounded-xl border border-danger/25 bg-surface px-3.5 py-2.5 text-xs font-semibold text-danger"
					role="alert"
				>
					{actionError}
				</div>
			{/if}

			<div class="mt-5 flex flex-wrap items-center gap-3">
				{#if !isTimerExpired}
					<a
						href={resolvedPaymentHref}
						class="inline-flex items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover"
					>
						Bayar Sekarang ({formatRupiah(order.total_amount)}) →
					</a>
				{:else}
					<button
						type="button"
						onclick={() => invalidateAll()}
						class="cursor-pointer rounded-xl bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink/90"
					>
						Muat Ulang Status
					</button>
				{/if}

				{#if !confirmCancel}
					<button
						type="button"
						onclick={() => (confirmCancel = true)}
						class="cursor-pointer rounded-xl border border-border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-danger hover:text-danger"
					>
						Batalkan / Ganti Metode Bayar
					</button>
				{:else}
					<div class="flex flex-wrap items-center gap-2 rounded-xl border border-danger/30 bg-surface px-3 py-2">
						<span class="text-xs font-semibold text-danger">
							Yakin batalkan pesanan &amp; lepas kuota?
						</span>
						<button
							type="button"
							disabled={cancelling}
							onclick={handleCancelOrder}
							class="cursor-pointer rounded-lg bg-danger px-3 py-1.5 text-xs font-bold text-white hover:bg-danger/90 disabled:opacity-60"
						>
							{cancelling ? 'Membatalkan...' : 'Ya, Batalkan'}
						</button>
						<button
							type="button"
							disabled={cancelling}
							onclick={() => (confirmCancel = false)}
							class="cursor-pointer rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
						>
							Tidak
						</button>
					</div>
				{/if}
			</div>
		</div>
	{:else if order.payment_status === 'paid'}
		<div class="mb-6 rounded-2xl border border-success/30 bg-success-soft p-5">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p class="text-sm font-bold text-success">Pembayaran Lunas — E-Ticket Anda Siap!</p>
					<p class="mt-0.5 text-xs text-muted">
						Dibayar pada {order.paid_at ? formatDateTime(order.paid_at) : '-'}. Tunjukkan QR Code di
						bawah ini saat check-in di pintu masuk.
					</p>
				</div>
				<a
					href="/my-tickets"
					class="rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-white hover:bg-ink/90"
				>
					Buka Semua Tiket Saya
				</a>
			</div>
		</div>
	{:else if order.payment_status === 'cancelled' || order.payment_status === 'expired'}
		<div class="mb-6 rounded-2xl border border-border bg-surface p-5">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<p class="text-sm font-bold text-ink">
						{order.payment_status === 'cancelled'
							? 'Pesanan telah dibatalkan'
							: 'Pesanan telah kedaluwarsa'}
					</p>
					<p class="mt-0.5 text-xs text-muted">
						Kuota tiket telah dikembalikan. Anda dapat membuat pesanan baru dengan metode pembayaran
						pilihan Anda.
					</p>
				</div>
				<a
					href="/"
					class="rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand-hover"
				>
					Kembali ke Katalog
				</a>
			</div>
		</div>
	{/if}

	<!-- Kartu Detail Invoice -->
	<section class="rounded-2xl border border-border bg-surface p-6">
		<div class="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
			<div>
				<p class="font-mono text-xs font-semibold text-muted">KODE INVOICE</p>
				<h1 class="mt-1 font-mono text-xl font-extrabold text-ink sm:text-2xl">
					{order.order_code}
				</h1>
				<p class="mt-1 text-sm font-semibold text-ink">{order.event_title}</p>
			</div>
			<StatusBadge status={order.payment_status} />
		</div>

		<div class="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
			<div>
				<p class="text-xs font-semibold text-muted">Metode Pembayaran</p>
				<p class="mt-0.5 font-semibold text-ink">{getPaymentMethodLabel(order.payment_method)}</p>
			</div>
			<div>
				<p class="text-xs font-semibold text-muted">Waktu Pemesanan</p>
				<p class="mt-0.5 font-semibold text-ink">{formatDateTime(order.created_at)}</p>
			</div>
			<div>
				<p class="text-xs font-semibold text-muted">Referensi Gateway</p>
				<p class="mt-0.5 font-mono text-xs font-semibold text-ink">
					{order.payment_gateway_ref ?? '-'}
				</p>
			</div>
		</div>

		<!-- Item Pesanan -->
		<div class="mt-6 border-t border-border pt-5">
			<h2 class="text-sm font-bold uppercase tracking-wide text-muted">Rincian Kategori Tiket</h2>
			<div class="mt-3 space-y-3">
				{#each order.items as item (item.id)}
					<div class="rounded-xl border border-border bg-canvas p-4">
						<div class="flex flex-wrap items-center justify-between gap-2">
							<p class="font-bold text-ink">
								{item.tier_name} <span class="text-muted">× {item.quantity}</span>
							</p>
							<p class="font-mono text-sm font-bold tabular-nums text-ink">
								{formatRupiah(item.unit_price * item.quantity, { freeLabel: true })}
							</p>
						</div>
						<div class="mt-2 flex flex-wrap gap-2">
							{#each item.attendees_snapshot as att, i (`${item.id}-${i}`)}
								<span
									class="rounded-lg border border-border bg-surface px-2.5 py-1 text-xs text-muted"
								>
									<strong class="text-ink">{att.name}</strong> ({att.email})
								</span>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Rincian Finansial -->
		<div class="ticket-divider mt-6 space-y-2 pt-5 text-sm">
			<div class="flex items-center justify-between text-muted">
				<span>Subtotal Tiket</span>
				<span class="font-mono tabular-nums text-ink">{formatRupiah(order.subtotal_amount)}</span>
			</div>
			<div class="flex items-center justify-between text-muted">
				<span>
					Biaya Layanan Platform
					{#if order.fee_model === 'eo_absorbs' && order.subtotal_amount > 0}
						<span class="text-xs">(Ditanggung Penyelenggara)</span>
					{/if}
				</span>
				<span class="font-mono tabular-nums text-ink">
					{order.fee_model === 'eo_absorbs' ? 'Rp 0' : formatRupiah(order.platform_fee)}
				</span>
			</div>
			<div class="flex items-center justify-between text-muted">
				<span>Biaya Pembayaran (PG)</span>
				<span class="font-mono tabular-nums text-ink">{formatRupiah(order.pg_fee)}</span>
			</div>
			<div class="flex items-center justify-between border-t border-border pt-3 text-base font-extrabold text-ink">
				<span>Total Tagihan</span>
				<span class="font-mono text-lg tabular-nums text-brand">
					{formatRupiah(order.total_amount, { freeLabel: true })}
				</span>
			</div>
		</div>
	</section>

	<!-- E-Tickets Terbit (muncul ketika order sudah paid) -->
	{#if order.tickets.length > 0}
		<section class="mt-8">
			<h2 class="text-xl font-extrabold text-ink">E-Ticket Terbit ({order.tickets.length})</h2>
			<p class="mt-1 text-sm text-muted">
				Simpan QR Code di bawah ini atau akses kapan saja di menu <strong>Tiket Saya</strong>.
			</p>

			<div class="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
				{#each order.tickets as ticket (ticket.id)}
					<article class="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5">
						<div>
							<div class="flex items-start justify-between gap-2">
								<div>
									<span class="text-xs font-bold uppercase tracking-wide text-brand">
										{ticket.tier_name}
									</span>
									<h3 class="mt-0.5 text-base font-bold text-ink">{ticket.attendee_name}</h3>
									<p class="text-xs text-muted">{ticket.attendee_email}</p>
								</div>
								<StatusBadge status={ticket.status} />
							</div>

							<div class="ticket-divider mt-4 flex flex-col items-center pt-5">
								<QrCode value={ticket.qr_token} size={170} alt="QR Tiket {ticket.attendee_name}" />
								<p class="mt-3 font-mono text-[11px] break-all text-muted">{ticket.qr_token}</p>
								<button
									type="button"
									onclick={() => copyToken(ticket.qr_token)}
									class="mt-2 cursor-pointer rounded-lg border border-border px-3 py-1 text-xs font-semibold text-ink hover:bg-surface-subtle"
								>
									{copiedToken === ticket.qr_token ? 'Kode Disalin ✓' : 'Salin Kode Manual'}
								</button>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}
</div>
