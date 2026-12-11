<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { ApiErrorItem, OrganizerProfileResponse } from '$lib/types';
	import { formatDateTime } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let organizationName = $state('');
	let bankName = $state('');
	let bankAccountNumber = $state('');
	let bankAccountHolder = $state('');

	let saving = $state(false);
	let successMessage = $state<string | null>(null);
	let errorMessage = $state<string | null>(null);
	let fieldErrors = $state<ApiErrorItem[]>([]);

	$effect(() => {
		if (data.profile) {
			organizationName = data.profile.organization_name;
			bankName = data.profile.bank_name;
			bankAccountNumber = data.profile.bank_account_number;
			bankAccountHolder = data.profile.bank_account_holder;
		}
	});

	async function handleSave(event: SubmitEvent) {
		event.preventDefault();
		if (saving || !data.profile) return;

		saving = true;
		successMessage = null;
		errorMessage = null;
		fieldErrors = [];

		try {
			await apiRequest<OrganizerProfileResponse>('/api/v1/eo/profile', {
				method: 'PATCH',
				body: {
					organization_name: organizationName.trim(),
					bank_name: bankName.trim(),
					bank_account_number: bankAccountNumber.trim(),
					bank_account_holder: bankAccountHolder.trim()
				}
			});
			successMessage = 'Profil & data rekening EO berhasil diperbarui.';
			await invalidateAll();
		} catch (err) {
			if (err instanceof ApiClientError) {
				errorMessage = err.detail;
				fieldErrors = err.errors;
			} else {
				errorMessage = 'Gagal menyimpan perubahan profil EO.';
			}
		} finally {
			saving = false;
		}
	}
</script>

<svelte:head>
	<title>Profil &amp; Rekening KYC EO — LokaTiket</title>
</svelte:head>

{#if data.loadError || !data.profile}
	<StateFeedback
		variant="error"
		title="Gagal memuat profil EO"
		description={data.loadError ?? 'Data profil EO tidak ditemukan.'}
	/>
{:else}
	<div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
		<div class="lg:col-span-7">
			<form
				onsubmit={handleSave}
				class="rounded-2xl border border-border bg-surface p-6 space-y-4"
			>
				<div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
					<div>
						<h2 class="text-lg font-bold text-ink">Profil &amp; Rekening Pencairan</h2>
						<p class="text-xs text-muted">
							Terakhir diperbarui {formatDateTime(data.profile.updated_at)}
						</p>
					</div>
					<StatusBadge status={data.profile.kyc_status} />
				</div>

				{#if data.profile.kyc_note}
					<div class="rounded-xl border border-border bg-canvas px-4 py-3 text-xs text-ink">
						<span class="font-bold text-muted">Catatan Review Admin:</span>
						{data.profile.kyc_note}
					</div>
				{/if}

				{#if successMessage}
					<div
						class="rounded-xl border border-success/30 bg-success-soft px-4 py-3 text-sm font-semibold text-success"
					>
						{successMessage}
					</div>
				{/if}

				{#if errorMessage}
					<div
						class="rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm text-danger"
						role="alert"
					>
						<p class="font-semibold">{errorMessage}</p>
						{#if fieldErrors.length > 0}
							<ul class="mt-1 list-disc pl-5 text-xs">
								{#each fieldErrors as item (`${item.field}-${item.message}`)}
									<li><strong>{item.field}</strong>: {item.message}</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/if}

				<div>
					<label for="prof-org" class="block text-sm font-semibold text-ink">
						Nama Organisasi
					</label>
					<input
						id="prof-org"
						type="text"
						required
						minlength={2}
						maxlength={150}
						bind:value={organizationName}
						class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
					/>
				</div>

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div>
						<label for="prof-bank" class="block text-sm font-semibold text-ink">Nama Bank</label>
						<input
							id="prof-bank"
							type="text"
							required
							minlength={2}
							maxlength={50}
							bind:value={bankName}
							class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
						/>
					</div>
					<div>
						<label for="prof-acc" class="block text-sm font-semibold text-ink">
							Nomor Rekening
						</label>
						<input
							id="prof-acc"
							type="text"
							required
							minlength={5}
							maxlength={50}
							bind:value={bankAccountNumber}
							class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
						/>
					</div>
				</div>

				<div>
					<label for="prof-holder" class="block text-sm font-semibold text-ink">
						Nama Pemilik Rekening
					</label>
					<input
						id="prof-holder"
						type="text"
						required
						minlength={2}
						maxlength={150}
						bind:value={bankAccountHolder}
						class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
					/>
				</div>

				<button
					type="submit"
					disabled={saving}
					class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover disabled:opacity-60"
				>
					{saving ? 'Menyimpan Perubahan...' : 'Simpan Perubahan Profil'}
				</button>
			</form>
		</div>

		<aside class="lg:col-span-5">
			<div class="rounded-2xl border border-border bg-surface p-6 text-sm">
				<h3 class="font-bold text-ink">Aturan Keamanan Rekening (Guardrail KYC)</h3>
				<ul class="mt-3 list-disc space-y-2 pl-5 text-xs leading-relaxed text-muted">
					<li>
						Jika Anda memiliki pengajuan pencairan dana berstatus <strong>Diajukan</strong> atau
						<strong>Disetujui</strong>, perubahan data rekening dikunci sementara hingga transfer
						selesai diproses.
					</li>
					<li>
						Mengubah data rekening bank saat status KYC sudah <strong>Terverifikasi</strong> akan
						otomatis mengembalikan status KYC menjadi <strong>Menunggu</strong> agar Admin dapat
						memverifikasi ulang kepemilikan rekening baru.
					</li>
					<li>
						Event yang sudah selesai dengan seluruh termin payout berstatus
						<strong>Ditransfer</strong>: <strong class="font-mono text-ink">{data.profile.completed_events_count}</strong>
						event.
					</li>
				</ul>
			</div>
		</aside>
	</div>
{/if}
