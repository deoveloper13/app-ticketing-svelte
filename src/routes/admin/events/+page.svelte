<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { AdminEventItemResponse } from '$lib/types';
	import { formatDateTime, formatRupiah, getCategoryLabel } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let notes = $state<Record<string, string>>({});
	let confirmCancelId = $state<string | null>(null);
	let processingId = $state<string | null>(null);
	let feedbackSuccess = $state<string | null>(null);
	let feedbackError = $state<string | null>(null);

	const filters = [
		{ value: 'pending_review', label: 'Menunggu Review' },
		{ value: 'published', label: 'Tayang' },
		{ value: 'draft', label: 'Draf' },
		{ value: 'cancelled', label: 'Dibatalkan' },
		{ value: 'all', label: 'Semua' }
	] as const;

	async function moderateEvent(eventId: string, action: 'approve' | 'request_revision' | 'cancel') {
		if (processingId) return;
		const note = (notes[eventId] ?? '').trim();

		if ((action === 'request_revision' || action === 'cancel') && !note) {
			feedbackError = 'Catatan moderasi wajib diisi saat meminta revisi atau membatalkan event.';
			feedbackSuccess = null;
			return;
		}

		processingId = eventId;
		feedbackError = null;
		feedbackSuccess = null;

		try {
			const res = await apiRequest<AdminEventItemResponse>(
				`/api/v1/admin/events/${eventId}/moderate`,
				{
					method: 'POST',
					body: {
						action,
						moderation_note: note || null
					}
				}
			);
			confirmCancelId = null;
			feedbackSuccess = res.message;
			await invalidateAll();
		} catch (err) {
			feedbackError =
				err instanceof ApiClientError ? err.detail : 'Gagal memproses moderasi event.';
		} finally {
			processingId = null;
		}
	}
</script>

<svelte:head>
	<title>Moderasi Event — Panel Admin</title>
</svelte:head>

<div class="space-y-5">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-center gap-2">
			{#each filters as f (f.value)}
				<a
					href="/admin/events?status={f.value}"
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.activeFilter ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>
		<p class="text-xs text-muted">Total {data.meta.total_items} event</p>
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
			title="Gagal memuat daftar event"
			description={data.loadError}
		/>
	{:else if data.events.length === 0}
		<StateFeedback
			variant="empty"
			title="Tidak ada event pada filter ini"
			description="Antrean moderasi event saat ini kosong."
		/>
	{:else}
		<div class="space-y-4">
			{#each data.events as ev (ev.id)}
				<article class="rounded-2xl border border-border bg-surface p-5">
					<div class="flex flex-wrap items-start justify-between gap-4">
						<div class="min-w-0 flex-1">
							<div class="flex flex-wrap items-center gap-2">
								<StatusBadge status={ev.status} />
								<span class="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-muted">
									{getCategoryLabel(ev.category)}
								</span>
								<span class="text-xs font-semibold text-ink">{ev.organizer_name}</span>
							</div>
							<h2 class="mt-2 text-lg font-extrabold text-ink">{ev.title}</h2>
							<p class="mt-0.5 text-xs text-muted">
								{formatDateTime(ev.start_time)} • {ev.venue_name}, {ev.city}
							</p>
							<p class="mt-1 text-xs text-muted">
								Komisi: <strong>{ev.fee_model}</strong> ({ev.platform_fee_rate_bps / 100}%, min
								{formatRupiah(ev.platform_fee_min_per_ticket)}/tiket)
							</p>
						</div>

						{#if ev.status === 'published'}
							<div class="flex items-center gap-2">
								<a
									href="/eo/events/{ev.id}/scanner"
									class="rounded-lg border border-border bg-canvas px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle"
								>
									Bantu QR Scanner
								</a>
								<a
									href="/events/{ev.slug}"
									class="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-muted hover:text-ink"
								>
									Publik ↗
								</a>
							</div>
						{/if}
					</div>

					<!-- Ringkasan Kategori Tiket -->
					{#if ev.ticket_tiers.length > 0}
						<div class="mt-3 flex flex-wrap gap-2">
							{#each ev.ticket_tiers as tier (tier.id)}
								<span class="rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs">
									<strong class="text-ink">{tier.name}</strong>:
									<span class="font-mono text-brand"
										>{formatRupiah(tier.price, { freeLabel: true })}</span
									>
									<span class="text-muted">({tier.quota_sold}/{tier.quota_total})</span>
								</span>
							{/each}
						</div>
					{/if}

					{#if ev.moderation_note}
						<p class="mt-3 rounded-xl bg-canvas px-3.5 py-2 text-xs text-muted">
							<strong class="text-ink">Catatan sebelumnya:</strong> {ev.moderation_note}
						</p>
					{/if}

					{#if ev.status !== 'cancelled'}
						<div class="mt-4 space-y-2.5 border-t border-border pt-4">
							<input
								id="moderation-note-{ev.id}"
								name="moderation_note"
								type="text"
								aria-label="Catatan moderasi untuk {ev.title}"
								value={notes[ev.id] ?? ''}
								oninput={(e) =>
									(notes = { ...notes, [ev.id]: (e.currentTarget as HTMLInputElement).value })}
								placeholder="Catatan moderasi (wajib diisi untuk revisi atau pembatalan)..."
								class="w-full rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"
							/>

							<div class="flex flex-wrap items-center gap-2">
								{#if ev.status === 'pending_review'}
									<button
										type="button"
										disabled={processingId !== null}
										onclick={() => moderateEvent(ev.id, 'approve')}
										class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60"
									>
										{processingId === ev.id ? 'Memproses...' : 'Setujui Tayang'}
									</button>
									<button
										type="button"
										disabled={processingId !== null}
										onclick={() => moderateEvent(ev.id, 'request_revision')}
										class="cursor-pointer rounded-xl border border-warning/40 bg-warning-soft px-4 py-2 text-xs font-bold text-warning hover:bg-warning-soft/70 disabled:opacity-60"
									>
										Minta Revisi (Kembali ke Draf)
									</button>
								{/if}

								{#if confirmCancelId === ev.id}
									<div
										class="flex flex-wrap items-center gap-2 rounded-xl border border-danger/30 bg-danger-soft px-3 py-1.5"
									>
										<span class="text-xs font-bold text-danger">
											Batalkan event, bekukan payout aktif &amp; batalkan semua tiket valid?
										</span>
										<button
											type="button"
											disabled={processingId !== null}
											onclick={() => moderateEvent(ev.id, 'cancel')}
											class="cursor-pointer rounded-lg bg-danger px-3 py-1 text-xs font-bold text-white"
										>
											Ya, Batalkan Event
										</button>
										<button
											type="button"
											onclick={() => (confirmCancelId = null)}
											class="cursor-pointer rounded-lg bg-surface px-2.5 py-1 text-xs font-semibold text-muted"
										>
											Batal
										</button>
									</div>
								{:else}
									<button
										type="button"
										disabled={processingId !== null}
										onclick={() => (confirmCancelId = ev.id)}
										class="cursor-pointer rounded-xl border border-danger/30 bg-surface px-4 py-2 text-xs font-bold text-danger hover:bg-danger-soft disabled:opacity-60"
									>
										Batalkan Event (Batch Refund)
									</button>
								{/if}
							</div>
						</div>
					{/if}
				</article>
			{/each}
		</div>
	{/if}
</div>
