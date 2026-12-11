<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { AdminLatePaymentItemResponse } from '$lib/types';
	import { formatDateTime, formatRupiah } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let notes = $state<Record<string, string>>({});
	let processingId = $state<string | null>(null);
	let feedbackSuccess = $state<string | null>(null);
	let feedbackError = $state<string | null>(null);

	const filters = [
		{ value: 'pending_review', label: 'Menunggu Review' },
		{ value: 'refund_in_progress', label: 'Proses Refund' },
		{ value: 'converted_to_ticket', label: 'Dikonversi ke Tiket' },
		{ value: 'refunded', label: 'Refund Selesai' },
		{ value: 'all', label: 'Semua' }
	] as const;

	async function resolveLatePayment(
		id: string,
		action: 'convert_to_ticket' | 'mark_refund_in_progress' | 'mark_refunded'
	) {
		if (processingId) return;
		const note = (notes[id] ?? '').trim();

		if (action === 'mark_refunded' && !note) {
			feedbackError = 'Catatan bukti transfer refund (resolution_note) wajib diisi.';
			feedbackSuccess = null;
			return;
		}

		processingId = id;
		feedbackError = null;
		feedbackSuccess = null;

		try {
			const res = await apiRequest<AdminLatePaymentItemResponse>(
				`/api/v1/admin/late-payments/${id}/resolve`,
				{
					method: 'POST',
					body: {
						action,
						resolution_note: note || null
					}
				}
			);
			feedbackSuccess = res.message;
			await invalidateAll();
		} catch (err) {
			feedbackError =
				err instanceof ApiClientError ? err.detail : 'Gagal memproses resolusi late payment.';
		} finally {
			processingId = null;
		}
	}
</script>

<svelte:head>
	<title>Antrean Late Payments — Panel Admin</title>
</svelte:head>

<div class="space-y-5">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-center gap-2">
			{#each filters as f (f.value)}
				<a
					href="/admin/late-payments?status={f.value}"
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.activeFilter ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>
		<p class="text-xs text-muted">Total {data.meta.total_items} anomali</p>
	</div>

	{#if feedbackSuccess}
		<div
			class="rounded-xl border border-success/30 bg-success-soft px-4 py-3 text-sm font-semibold text-success"
		>
			{feedbackSuccess}
		</div>
	{/if}

	{#if feedbackError}
		<div
			class="rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-semibold text-danger"
			role="alert"
		>
			{feedbackError}
		</div>
	{/if}

	{#if data.loadError}
		<StateFeedback
			variant="error"
			title="Gagal memuat antrean late payment"
			description={data.loadError}
		/>
	{:else if data.items.length === 0}
		<StateFeedback
			variant="empty"
			title="Tidak ada anomali pembayaran terlambat"
			description="Pembayaran yang masuk setelah invoice expired/cancelled akan tercatat aman di antrean ini."
		/>
	{:else}
		<div class="space-y-4">
			{#each data.items as item (item.id)}
				{@const estimatedRefund =
					item.refund_amount ?? Math.max(0, item.paid_amount - item.pg_fee_deducted)}
				<article class="rounded-2xl border border-border bg-surface p-5">
					<div class="flex flex-wrap items-start justify-between gap-4">
						<div>
							<div class="flex flex-wrap items-center gap-2">
								<StatusBadge status={item.status} />
								<span class="font-mono text-xs font-bold text-ink">{item.order_code}</span>
								<span class="text-xs text-muted">Tercatat {formatDateTime(item.created_at)}</span>
							</div>
							<h2 class="mt-2 text-base font-extrabold text-ink">{item.event_title}</h2>
							<p class="text-xs text-muted">
								Pembeli: <strong class="text-ink">{item.buyer_email}</strong> • Ref PG:
								<span class="font-mono">{item.payment_gateway_ref}</span>
							</p>
						</div>

						<div class="rounded-xl border border-border bg-canvas px-4 py-3 text-right text-xs">
							<p class="text-muted">
								Dana Masuk: <strong class="font-mono text-ink">{formatRupiah(item.paid_amount)}</strong>
							</p>
							<p class="mt-0.5 text-muted">
								Potongan PG: <span class="font-mono">{formatRupiah(item.pg_fee_deducted)}</span>
							</p>
							<p class="mt-1 border-t border-border pt-1 font-bold text-ink">
								Estimasi Refund:
								<span class="font-mono text-brand">{formatRupiah(estimatedRefund)}</span>
							</p>
						</div>
					</div>

					{#if item.resolution_note}
						<p class="mt-3 rounded-xl bg-canvas px-3.5 py-2 text-xs text-muted">
							<strong class="text-ink">Catatan Resolusi:</strong> {item.resolution_note}
							{#if item.resolved_at}
								• {formatDateTime(item.resolved_at)}
							{/if}
						</p>
					{/if}

					{#if item.status === 'pending_review' || item.status === 'refund_in_progress'}
						<div class="mt-4 space-y-2.5 border-t border-border pt-4">
							<input
								id="late-payment-note-{item.id}"
								name="resolution_note"
								type="text"
								aria-label="Catatan resolusi untuk {item.order_code}"
								value={notes[item.id] ?? ''}
								oninput={(e) =>
									(notes = { ...notes, [item.id]: (e.currentTarget as HTMLInputElement).value })}
								placeholder="Catatan resolusi / nomor bukti transfer refund (wajib saat Tandai Refund Selesai)..."
								class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"
							/>

							<div class="flex flex-wrap items-center gap-2">
								{#if item.status === 'pending_review'}
									<button
										type="button"
										disabled={processingId !== null}
										onclick={() => resolveLatePayment(item.id, 'convert_to_ticket')}
										class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60"
									>
										{processingId === item.id ? 'Memproses...' : 'Konversi Manual ke Tiket'}
									</button>
									<button
										type="button"
										disabled={processingId !== null}
										onclick={() => resolveLatePayment(item.id, 'mark_refund_in_progress')}
										class="cursor-pointer rounded-xl border border-warning/40 bg-warning-soft px-4 py-2 text-xs font-bold text-warning hover:bg-warning-soft/70 disabled:opacity-60"
									>
										Tandai Proses Refund
									</button>
								{/if}

								<button
									type="button"
									disabled={processingId !== null}
									onclick={() => resolveLatePayment(item.id, 'mark_refunded')}
									class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-ink/90 disabled:opacity-60"
								>
									Tandai Refund Selesai
								</button>
							</div>
						</div>
					{/if}
				</article>
			{/each}
		</div>
	{/if}
</div>
