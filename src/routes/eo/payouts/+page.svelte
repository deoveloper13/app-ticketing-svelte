<script lang="ts">
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import { formatDateTime, formatRupiah, getPayoutTermLabel } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const filters = [
		{ value: '', label: 'Semua' },
		{ value: 'requested', label: 'Diajukan' },
		{ value: 'approved', label: 'Disetujui' },
		{ value: 'transferred', label: 'Ditransfer' },
		{ value: 'rejected', label: 'Ditolak' }
	] as const;
</script>

<svelte:head>
	<title>Riwayat Payout EO — LokaTiket</title>
</svelte:head>

<div class="space-y-5">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-center gap-2">
			{#each filters as f (f.value)}
				<a
					href={f.value ? `/eo/payouts?status=${f.value}` : '/eo/payouts'}
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.statusFilter ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>
		<p class="text-xs text-muted">Total {data.meta.total_items} pengajuan payout</p>
	</div>

	{#if data.loadError}
		<StateFeedback
			variant="error"
			title="Gagal memuat riwayat payout"
			description={data.loadError}
		/>
	{:else if data.payouts.length === 0}
		<StateFeedback
			variant="empty"
			title="Belum ada pengajuan pencairan dana"
			description="Setelah acara selesai (H+1), buka menu Event Saya -> Pencairan Dana untuk mengajukan payout."
		>
			{#snippet action()}
				<a
					href="/eo"
					class="inline-flex rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white hover:bg-ink/90"
				>
					Lihat Event Saya
				</a>
			{/snippet}
		</StateFeedback>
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
							</div>
							<h2 class="mt-2 text-base font-extrabold text-ink">{payout.event_title}</h2>
							<p class="mt-0.5 text-xs text-muted">
								Diajukan {formatDateTime(payout.created_at)} • Rekening:
								<strong>{payout.bank_snapshot.bank_name ?? '-'}</strong>
								<span class="font-mono">{payout.bank_snapshot.bank_account_number ?? ''}</span>
								({payout.bank_snapshot.bank_account_holder ?? '-'})
							</p>
						</div>

						<div class="text-right">
							<p class="text-xs text-muted">Nominal Ditransfer (Net)</p>
							<p class="font-mono text-xl font-extrabold tabular-nums text-success">
								{formatRupiah(payout.net_amount)}
							</p>
							<p class="font-mono text-[11px] text-muted">
								Gross {formatRupiah(payout.gross_amount)} − Fee {formatRupiah(
									payout.platform_fee_total
								)}
							</p>
						</div>
					</div>

					{#if payout.transfer_reference}
						<div class="mt-3 rounded-xl border border-success/30 bg-success-soft px-3.5 py-2 text-xs text-success">
							<strong>Referensi Transfer:</strong>
							<span class="font-mono">{payout.transfer_reference}</span>
							{#if payout.transferred_at}
								• Ditransfer pada {formatDateTime(payout.transferred_at)}
							{/if}
						</div>
					{/if}

					{#if payout.rejection_reason}
						<div class="mt-3 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-2 text-xs text-danger">
							<strong>Alasan Penolakan:</strong> {payout.rejection_reason}
						</div>
					{/if}

					<div class="mt-3 flex justify-end">
						<a
							href="/eo/events/{payout.event_id}?tab=payout"
							class="text-xs font-semibold text-brand hover:underline"
						>
							Lihat Kelayakan Payout Event →
						</a>
					</div>
				</article>
			{/each}
		</div>
	{/if}
</div>
