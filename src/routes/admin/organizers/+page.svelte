<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { OrganizerProfileResponse } from '$lib/types';
	import { formatDateTime } from '$lib/utils/format';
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
		{ value: 'pending', label: 'Menunggu Review' },
		{ value: 'verified', label: 'Terverifikasi' },
		{ value: 'rejected', label: 'Ditolak' },
		{ value: 'all', label: 'Semua' }
	] as const;

	async function reviewOrganizer(organizerId: string, action: 'approve' | 'reject') {
		if (processingId) return;
		const note = (notes[organizerId] ?? '').trim();

		if (action === 'reject' && !note) {
			feedbackError = 'Isi catatan alasan penolakan (kyc_note) terlebih dahulu.';
			feedbackSuccess = null;
			return;
		}

		processingId = organizerId;
		feedbackError = null;
		feedbackSuccess = null;

		try {
			const res = await apiRequest<OrganizerProfileResponse>(
				`/api/v1/admin/organizers/${organizerId}/review`,
				{
					method: 'POST',
					body: {
						action,
						kyc_note: note || null
					}
				}
			);
			feedbackSuccess = res.message;
			await invalidateAll();
		} catch (err) {
			feedbackError =
				err instanceof ApiClientError ? err.detail : 'Gagal memproses review KYC EO.';
		} finally {
			processingId = null;
		}
	}
</script>

<svelte:head>
	<title>Verifikasi KYC EO — Panel Admin</title>
</svelte:head>

<div class="space-y-5">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div class="flex flex-wrap items-center gap-2">
			{#each filters as f (f.value)}
				<a
					href="/admin/organizers?kyc_status={f.value}"
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.activeFilter ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>
		<p class="text-xs text-muted">Total {data.meta.total_items} EO</p>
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
			title="Gagal memuat daftar EO"
			description={data.loadError}
		/>
	{:else if data.organizers.length === 0}
		<StateFeedback
			variant="empty"
			title="Tidak ada pengajuan KYC EO"
			description="Tidak ada data penyelenggara pada filter status yang dipilih."
		/>
	{:else}
		<div class="space-y-4">
			{#each data.organizers as org (org.id)}
				<article class="rounded-2xl border border-border bg-surface p-5">
					<div class="flex flex-wrap items-start justify-between gap-4">
						<div>
							<div class="flex flex-wrap items-center gap-2">
								<StatusBadge status={org.kyc_status} />
								<span class="text-xs text-muted">Diajukan {formatDateTime(org.created_at)}</span>
							</div>
							<h2 class="mt-2 text-lg font-extrabold text-ink">{org.organization_name}</h2>
							<p class="text-xs text-muted">
								Pemilik Akun: <strong class="text-ink">{org.user_name}</strong> ({org.user_email})
							</p>
						</div>

						<div class="rounded-xl border border-border bg-canvas px-4 py-3 text-xs">
							<p class="font-bold text-ink">Rekening Tujuan Pencairan</p>
							<p class="mt-1">
								<span class="font-semibold">{org.bank_name}</span> —
								<span class="font-mono font-bold text-ink">{org.bank_account_number}</span>
							</p>
							<p class="text-muted">a.n. <strong class="text-ink">{org.bank_account_holder}</strong></p>
						</div>
					</div>

					{#if org.kyc_note}
						<p class="mt-3 rounded-xl bg-canvas px-3.5 py-2 text-xs text-muted">
							<strong class="text-ink">Catatan sebelumnya:</strong> {org.kyc_note}
						</p>
					{/if}

					<div class="mt-4 flex flex-col gap-2.5 border-t border-border pt-4 sm:flex-row sm:items-center">
						<input
							id="kyc-note-{org.id}"
							name="kyc_note"
							type="text"
							aria-label="Catatan verifikasi KYC untuk {org.organization_name}"
							value={notes[org.id] ?? ''}
							oninput={(e) =>
								(notes = { ...notes, [org.id]: (e.currentTarget as HTMLInputElement).value })}
							placeholder="Catatan verifikasi (wajib diisi jika menolak)..."
							class="flex-1 rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"
						/>
						<div class="flex items-center gap-2">
							<button
								type="button"
								disabled={processingId !== null}
								onclick={() => reviewOrganizer(org.id, 'approve')}
								class="cursor-pointer rounded-xl bg-success px-4 py-2 text-xs font-bold text-white hover:bg-success/90 disabled:opacity-60"
							>
								{processingId === org.id ? 'Memproses...' : 'Setujui KYC'}
							</button>
							<button
								type="button"
								disabled={processingId !== null}
								onclick={() => reviewOrganizer(org.id, 'reject')}
								class="cursor-pointer rounded-xl border border-danger/30 bg-danger-soft px-4 py-2 text-xs font-bold text-danger hover:bg-danger/15 disabled:opacity-60"
							>
								Tolak KYC
							</button>
						</div>
					</div>
				</article>
			{/each}
		</div>
	{/if}
</div>
