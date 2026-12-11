<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { AdminPayoutItemResponse } from '$lib/types';
	import { formatDateTime, formatRupiah, getPayoutTermLabel } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let transferRefs = $state<Record<string, string>>({});
	let rejectReasons = $state<Record<string, string>>({});
	let processingId = $state<string | null>(null);
	let feedbackSuccess = $state<string | null>(null);
	let feedbackError = $state<string | null>(null);

	const filters = [
		{ value: 'requested', label: 'Diajukan' },
		{ value: 'approved', label: 'Disetujui' },
		{ value: 'transferred', label: 'Ditransfer' },
		{ value: 'rejected', label: 'Ditolak' },
		{ value: 'all', label: 'Semua' }
	] as const;

	async function processPayout(payoutId: string, action: 'approve' | 'transfer' | 'reject') {
		if (processingId) return;
		const transferReference = (transferRefs[payoutId] ?? '').trim();
		const rejectionReason = (rejectReasons[payoutId] ?? '').trim();

		if (action === 'transfer' && !transferReference) {
			feedbackError = 'Nomor referensi transfer bank wajib diisi saat menandai Ditransfer.';
			feedbackSuccess = null;
			return;
		}
		if (action === 'reject' && !rejectionReason) {
			feedbackError = 'Alasan penolakan wajib diisi saat menolak pengajuan payout.';
			feedbackSuccess = null;
			return;
		}

		processingId = payoutId;
		feedbackError = null;
		feedbackSuccess = null;

		try {
			const res = await apiRequest<AdminPayoutItemResponse>(
				`/api/v1/admin/payouts/${payoutId}/process`,
				{
					method: 'POST',
					body: {
						action,
						transfer_reference: action === 'transfer' ? transferReference : null,
						rejection_reason: action === 'reject' ? rejectionReason : null
					}
				}
			);
			feedbackSuccess = res.message;
			await invalidateAll();
		} catch (err) {
			feedbackError =
				err instanceof ApiClientError ? err.detail : 'Gagal memproses pengajuan payout.';
		} finally {
			processingId = null;
		}
	}
</script>

<svelte:head>
	<title>Manajemen Payout EO — Panel Admin</title>
</svelte:head>

<div class="space-y-5">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-center gap-2">
			{#each filters as f (f.value)}
				<a
					href="/admin/payouts?status={f.value}"
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.activeFilter ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>
		<p class="text-xs text-muted">Total {data.meta.total_items} payout</p>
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
			title="Gagal memuat daftar payout"
			description={data.loadError}
		/>
	{:else if data.payouts.length === 0}
		<StateFeedback
			variant="empty"
			title="Tidak ada pengajuan payout"
			description="Antrean pencairan dana EO pada filter status ini sedang kosong."
		/>
	{:else}
		<div class="space-y-4">
			{#each data.payouts as payout (payout.id)}
				<article class="rounded-2xl border border-border bg-surface p-5">
					<div class="flex flex-wrap items-start justify-between gap-4">
						<div>
							<div class="flex flex-wrap items-center gap-2">
								<StatusBadge status={payout.status} />
								<span class="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-ink">
									{getPayoutTermLabel(payout.payout_term)}
								</span>
								<span class="text-xs font-bold text-brand">{payout.organization_name}</span>
							</div>
							<h2 class="mt-2 text-base font-extrabold text-ink">{payout.event_title}</h2>
							<p class="mt-1 text-xs text-muted">
								Rekening tujuan (snapshot):
								<strong class="text-ink">{payout.bank_snapshot.bank_name ?? '-'}</strong>
								<span class="font-mono font-bold text-ink">
									{payout.bank_snapshot.bank_account_number ?? '-'}
								</span>
								a.n. <strong class="text-ink">{payout.bank_snapshot.bank_account_holder ?? '-'}</strong>
							</p>
							<p class="mt-0.5 text-[11px] text-muted">
								Diajukan {formatDateTime(payout.created_at)} • Layak sejak
								{formatDateTime(payout.eligible_at)}
							</p>
						</div>

						<div class="rounded-xl border border-border bg-canvas px-4 py-3 text-right text-xs">
							<p class="text-muted">Gross: <span class="font-mono">{formatRupiah(payout.gross_amount)}</span></p>
							<p class="text-muted">Fee EO: <span class="font-mono">{formatRupiah(payout.platform_fee_total)}</span></p>
							<p class="mt-1 border-t border-border pt-1 font-mono text-base font-extrabold text-success">
								{formatRupiah(payout.net_amount)}
							</p>
						</div>
					</div>

					{#if payout.transfer_reference}
						<p class="mt-3 rounded-xl border border-success/30 bg-success-soft px-3.5 py-2 text-xs text-success">
							<strong>Referensi Transfer:</strong>
							<span class="font-mono">{payout.transfer_reference}</span>
							{#if payout.transferred_at}
								• {formatDateTime(payout.transferred_at)}
							{/if}
						</p>
					{/if}

					{#if payout.rejection_reason}
						<p class="mt-3 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-2 text-xs text-danger">
							<strong>Alasan Penolakan:</strong> {payout.rejection_reason}
						</p>
					{/if}

					{#if payout.status === 'requested' || payout.status === 'approved'}
						<div class="mt-4 grid grid-cols-1 gap-3 border-t border-border pt-4 lg:grid-cols-2">
							<div class="space-y-2">
								<input
									id="payout-transfer-ref-{payout.id}"
									name="transfer_reference"
									type="text"
									aria-label="Nomor referensi transfer untuk {payout.event_title}"
									value={transferRefs[payout.id] ?? ''}
									oninput={(e) =>
										(transferRefs = {
											...transferRefs,
											[payout.id]: (e.currentTarget as HTMLInputElement).value
										})}
									placeholder="Nomor referensi transfer (mis. TRF-BCA-20261221-001)"
									class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 font-mono text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"
								/>
								<div class="flex flex-wrap gap-2">
									{#if payout.status === 'requested'}
										<button
											type="button"
											disabled={processingId !== null}
											onclick={() => processPayout(payout.id, 'approve')}
											class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-ink/90 disabled:opacity-60"
										>
											Setujui (Approve)
										</button>
									{/if}
									<button
										type="button"
										disabled={processingId !== null}
										onclick={() => processPayout(payout.id, 'transfer')}
										class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60"
									>
										{processingId === payout.id ? 'Memproses...' : 'Tandai Ditransfer'}
									</button>
								</div>
							</div>

							<div class="space-y-2">
								<input
									id="payout-reject-reason-{payout.id}"
									name="rejection_reason"
									type="text"
									aria-label="Alasan penolakan payout untuk {payout.event_title}"
									value={rejectReasons[payout.id] ?? ''}
									oninput={(e) =>
										(rejectReasons = {
											...rejectReasons,
											[payout.id]: (e.currentTarget as HTMLInputElement).value
										})}
									placeholder="Alasan penolakan (wajib jika menolak payout)..."
									class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"
								/>
								<button
									type="button"
									disabled={processingId !== null}
									onclick={() => processPayout(payout.id, 'reject')}
									class="cursor-pointer rounded-xl border border-danger/30 bg-danger-soft px-4 py-2 text-xs font-bold text-danger hover:bg-danger/15 disabled:opacity-60"
								>
									Tolak Payout
								</button>
							</div>
						</div>
					{/if}
				</article>
			{/each}
		</div>
	{/if}
</div>
