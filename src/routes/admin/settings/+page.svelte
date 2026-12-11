<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import type { JsonObject, PlatformSettingResponse } from '$lib/types';
	import { formatDateTime } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let drafts = $state<Record<string, string>>({});
	let savingKey = $state<string | null>(null);
	let feedbackSuccess = $state<string | null>(null);
	let feedbackError = $state<string | null>(null);

	$effect(() => {
		const nextDrafts: Record<string, string> = {};
		for (const item of data.settings) {
			nextDrafts[item.key] = JSON.stringify(item.value, null, 2);
		}
		drafts = nextDrafts;
	});

	async function handleSaveSetting(key: string) {
		if (savingKey) return;
		feedbackSuccess = null;
		feedbackError = null;

		let parsed: unknown;
		try {
			parsed = JSON.parse(drafts[key] ?? '{}');
		} catch {
			feedbackError = `Format JSON pada pengaturan "${key}" tidak valid.`;
			return;
		}

		if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
			feedbackError = `Nilai pengaturan "${key}" harus berupa objek JSON ({ ... }).`;
			return;
		}

		savingKey = key;
		try {
			await apiRequest<PlatformSettingResponse>(
				`/api/v1/admin/settings/${encodeURIComponent(key)}`,
				{
					method: 'PATCH',
					body: { value: parsed as JsonObject }
				}
			);
			feedbackSuccess = `Pengaturan "${key}" berhasil disimpan dan tercatat di audit_logs.`;
			await invalidateAll();
		} catch (err) {
			feedbackError =
				err instanceof ApiClientError ? err.detail : `Gagal menyimpan pengaturan "${key}".`;
		} finally {
			savingKey = null;
		}
	}
</script>

<svelte:head>
	<title>Pengaturan Platform — Panel Admin</title>
</svelte:head>

<div class="space-y-5">
	<div class="rounded-2xl border border-border bg-surface p-5 text-xs text-muted">
		<strong class="text-ink">Catatan Operasional:</strong> Perubahan tarif komisi dan biaya PG hanya
		berlaku untuk event &amp; transaksi baru setelah disimpan. Snapshot komisi pada event yang sudah
		terdaftar tidak akan berubah secara retroaktif.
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
			title="Gagal memuat pengaturan platform"
			description={data.loadError}
		/>
	{:else if data.settings.length === 0}
		<StateFeedback
			variant="empty"
			title="Belum ada pengaturan terdaftar"
			description="Pastikan migrasi seed platform_settings telah diterapkan di database."
		/>
	{:else}
		<div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
			{#each data.settings as item (item.key)}
				<section class="rounded-2xl border border-border bg-surface p-5">
					<div class="flex items-start justify-between gap-2">
						<div>
							<h2 class="font-mono text-sm font-extrabold text-ink">{item.key}</h2>
							<p class="mt-0.5 text-[11px] text-muted">
								Terakhir diperbarui {formatDateTime(item.updated_at)}
							</p>
						</div>
					</div>

					<label for="setting-{item.key}" class="sr-only">JSON konfigurasi {item.key}</label>
					<textarea
						id="setting-{item.key}"
						rows={8}
						value={drafts[item.key] ?? ''}
						oninput={(e) =>
							(drafts = {
								...drafts,
								[item.key]: (e.currentTarget as HTMLTextAreaElement).value
							})}
						class="mt-3 w-full rounded-xl border border-border bg-canvas p-3 font-mono text-xs text-ink focus:border-brand focus:bg-surface focus:outline-none"
					></textarea>

					<div class="mt-3 flex justify-end">
						<button
							type="button"
							disabled={savingKey !== null}
							onclick={() => handleSaveSetting(item.key)}
							class="cursor-pointer rounded-xl bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60"
						>
							{savingKey === item.key ? 'Menyimpan...' : 'Simpan Pengaturan'}
						</button>
					</div>
				</section>
			{/each}
		</div>
	{/if}
</div>
