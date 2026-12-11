<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { WebhookOutcomeResponse } from '$lib/types';
	import { formatDateTime, formatRupiah, getPaymentMethodLabel } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const order = $derived(data.order);

	let runningScenario = $state<'paid' | 'duplicate_paid' | 'late_payment' | null>(null);
	let lastResult = $state<{ message: string; outcome: WebhookOutcomeResponse['outcome'] } | null>(
		null
	);
	let errorMessage = $state<string | null>(null);

	async function triggerScenario(scenario: 'paid' | 'duplicate_paid' | 'late_payment') {
		if (runningScenario) return;
		runningScenario = scenario;
		errorMessage = null;
		lastResult = null;

		try {
			const res = await apiRequest<WebhookOutcomeResponse>('/api/v1/mock-pg/simulate', {
				method: 'POST',
				body: {
					order_code: order.order_code,
					scenario
				}
			});

			lastResult = {
				message: res.message,
				outcome: res.data.outcome
			};
			await invalidateAll();

			if (scenario === 'paid' && res.data.outcome === 'paid') {
				await goto(`/orders/${encodeURIComponent(order.order_code)}`);
			}
		} catch (err) {
			if (err instanceof ApiClientError) {
				errorMessage =
					err.status === 404
						? 'Endpoint Mock PG tidak aktif (hanya tersedia di APP_ENV=development).'
						: err.detail;
			} else {
				errorMessage = 'Gagal menjalankan simulasi pembayaran.';
			}
		} finally {
			runningScenario = null;
		}
	}
</script>

<svelte:head>
	<title>Simulator Mock PG — {order.order_code}</title>
</svelte:head>

<div class="mx-auto max-w-2xl px-4 py-10 sm:px-6">
	<div class="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
		<div class="flex flex-wrap items-center justify-between gap-2">
			<span
				class="inline-flex items-center gap-2 rounded-full border border-warning/30 bg-warning-soft px-3 py-1 font-mono text-[11px] font-bold uppercase text-warning"
			>
				DEV ONLY • MOCK PAYMENT GATEWAY
			</span>
			<StatusBadge status={order.payment_status} />
		</div>

		<h1 class="mt-4 text-2xl font-extrabold text-ink">Simulasi Pembayaran Lokal</h1>
		<p class="mt-1 text-sm text-muted">
			Halaman ini menandatangani webhook HMAC-SHA256 asli menuju
			<code class="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-xs"
				>POST /api/v1/webhooks/payment</code
			>
			untuk menguji alur pelunasan, idempotensi, dan anomali pembayaran terlambat.
		</p>

		<div class="mt-6 rounded-xl border border-border bg-canvas p-4 text-sm">
			<div class="flex items-center justify-between">
				<span class="text-muted">Kode Invoice</span>
				<span class="font-mono font-bold text-ink">{order.order_code}</span>
			</div>
			<div class="mt-2 flex items-center justify-between">
				<span class="text-muted">Acara</span>
				<span class="font-semibold text-ink">{order.event_title}</span>
			</div>
			<div class="mt-2 flex items-center justify-between">
				<span class="text-muted">Kanal Pembayaran</span>
				<span class="font-semibold text-ink">{getPaymentMethodLabel(order.payment_method)}</span>
			</div>
			<div class="mt-2 flex items-center justify-between">
				<span class="text-muted">Batas Bayar</span>
				<span class="font-medium text-ink">{formatDateTime(order.expires_at)}</span>
			</div>
			<div class="ticket-divider mt-4 flex items-center justify-between pt-4">
				<span class="font-bold text-ink">Total yang Harus Dibayar</span>
				<span class="font-mono text-xl font-extrabold tabular-nums text-brand">
					{formatRupiah(order.total_amount)}
				</span>
			</div>
		</div>

		{#if errorMessage}
			<div
				class="mt-5 rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-medium text-danger"
				role="alert"
			>
				{errorMessage}
			</div>
		{/if}

		{#if lastResult}
			<div class="mt-5 rounded-xl border border-success/30 bg-success-soft px-4 py-3 text-sm">
				<p class="font-bold text-success">{lastResult.message}</p>
				<p class="mt-1 font-mono text-xs text-ink">
					webhook outcome: <strong>{lastResult.outcome}</strong>
				</p>
			</div>
		{/if}

		<div class="mt-6 space-y-3">
			<button
				type="button"
				disabled={runningScenario !== null}
				onclick={() => triggerScenario('paid')}
				class="w-full cursor-pointer rounded-xl bg-success px-4 py-3 text-sm font-bold text-white transition hover:bg-success/90 disabled:cursor-not-allowed disabled:opacity-60"
			>
				{runningScenario === 'paid'
					? 'Mengirim Webhook Pelunasan...'
					: '1. Simulasikan Bayar Sukses (Terbitkan E-Ticket)'}
			</button>

			<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
				<button
					type="button"
					disabled={runningScenario !== null}
					onclick={() => triggerScenario('duplicate_paid')}
					class="cursor-pointer rounded-xl border border-border bg-canvas px-4 py-2.5 text-xs font-bold text-ink transition hover:border-border-strong hover:bg-surface-subtle disabled:opacity-60"
				>
					{runningScenario === 'duplicate_paid'
						? 'Menguji...'
						: '2. Uji Duplicate Webhook (Idempoten)'}
				</button>

				<button
					type="button"
					disabled={runningScenario !== null}
					onclick={() => triggerScenario('late_payment')}
					class="cursor-pointer rounded-xl border border-warning/40 bg-warning-soft px-4 py-2.5 text-xs font-bold text-warning transition hover:bg-warning-soft/70 disabled:opacity-60"
				>
					{runningScenario === 'late_payment'
						? 'Menguji...'
						: '3. Uji Late Payment (Antrean Admin)'}
				</button>
			</div>
		</div>

		<div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs font-semibold">
			<a href="/orders/{encodeURIComponent(order.order_code)}" class="text-muted hover:text-ink">
				← Kembali ke Detail Invoice
			</a>
			<a href="/my-tickets" class="text-brand hover:underline">Lihat E-Ticket Saya →</a>
		</div>
	</div>
</div>
