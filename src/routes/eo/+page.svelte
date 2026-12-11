<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type { ApiErrorItem, OrganizerProfileResponse } from '$lib/types';
	import { formatDateShort, getCategoryLabel } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const user = $derived(data.user);
	const isVerified = $derived(user?.organizer_profile?.kyc_status === 'verified');

	// Form Onboarding EO (untuk buyer)
	let organizationName = $state('');
	let bankName = $state('BCA');
	let bankAccountNumber = $state('');
	let bankAccountHolder = $state('');
	let submitting = $state(false);
	let formError = $state<string | null>(null);
	let fieldErrors = $state<ApiErrorItem[]>([]);

	const statusFilters = [
		{ value: '', label: 'Semua' },
		{ value: 'draft', label: 'Draf' },
		{ value: 'pending_review', label: 'Menunggu Review' },
		{ value: 'published', label: 'Tayang' },
		{ value: 'cancelled', label: 'Dibatalkan' }
	] as const;

	async function handleApplyOrganizer(event: SubmitEvent) {
		event.preventDefault();
		if (submitting) return;
		submitting = true;
		formError = null;
		fieldErrors = [];

		try {
			await apiRequest<OrganizerProfileResponse>('/api/v1/eo/profile', {
				method: 'POST',
				body: {
					organization_name: organizationName.trim(),
					bank_name: bankName.trim(),
					bank_account_number: bankAccountNumber.trim(),
					bank_account_holder: bankAccountHolder.trim()
				}
			});
			// Cookie access_token diperbarui otomatis ke role 'eo' oleh backend
			await invalidateAll();
		} catch (err) {
			if (err instanceof ApiClientError) {
				formError = err.detail;
				fieldErrors = err.errors;
			} else {
				formError = 'Gagal mengirim pengajuan profil EO.';
			}
		} finally {
			submitting = false;
		}
	}
</script>

<svelte:head>
	<title>Dashboard EO — LokaTiket</title>
</svelte:head>

{#if user?.role === 'buyer'}
	<!-- Onboarding EO untuk Akun Pembeli -->
	<div class="mx-auto max-w-xl">
		<div class="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8">
			<span
				class="inline-flex rounded-full bg-brand-soft px-3 py-1 text-xs font-bold text-brand"
			>
				Onboarding Event Organizer
			</span>
			<h1 class="mt-3 text-2xl font-extrabold text-ink">Daftar Sebagai Penyelenggara Event</h1>
			<p class="mt-1.5 text-sm text-muted">
				Lengkapi nama organisasi dan rekening pencairan dana untuk verifikasi KYC ringan oleh Admin.
				Nama pemilik rekening harus sesuai dengan identitas organisasi/penyelenggara.
			</p>

			{#if formError}
				<div
					class="mt-5 rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm text-danger"
					role="alert"
				>
					<p class="font-semibold">{formError}</p>
					{#if fieldErrors.length > 0}
						<ul class="mt-1 list-disc pl-5 text-xs">
							{#each fieldErrors as item (`${item.field}-${item.message}`)}
								<li><strong>{item.field}</strong>: {item.message}</li>
							{/each}
						</ul>
					{/if}
				</div>
			{/if}

			<form onsubmit={handleApplyOrganizer} class="mt-6 space-y-4">
				<div>
					<label for="org-name" class="block text-sm font-semibold text-ink">
						Nama Organisasi / Event Organizer
					</label>
					<input
						id="org-name"
						type="text"
						required
						minlength={2}
						maxlength={150}
						bind:value={organizationName}
						placeholder="Contoh: Nusantara Live Production"
						class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
					/>
				</div>

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div>
						<label for="bank-name" class="block text-sm font-semibold text-ink">Nama Bank</label>
						<input
							id="bank-name"
							type="text"
							required
							minlength={2}
							maxlength={50}
							bind:value={bankName}
							placeholder="BCA / BNI / BRI / Mandiri"
							class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
						/>
					</div>
					<div>
						<label for="bank-acc" class="block text-sm font-semibold text-ink">
							Nomor Rekening
						</label>
						<input
							id="bank-acc"
							type="text"
							required
							minlength={5}
							maxlength={50}
							bind:value={bankAccountNumber}
							placeholder="1234567890"
							class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 font-mono text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
						/>
					</div>
				</div>

				<div>
					<label for="bank-holder" class="block text-sm font-semibold text-ink">
						Nama Pemilik Rekening
					</label>
					<input
						id="bank-holder"
						type="text"
						required
						minlength={2}
						maxlength={150}
						bind:value={bankAccountHolder}
						placeholder="PT Nusantara Live Indonesia"
						class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
					/>
				</div>

				<button
					type="submit"
					disabled={submitting}
					class="mt-2 w-full cursor-pointer rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:opacity-60"
				>
					{submitting ? 'Mengirim Pengajuan KYC...' : 'Ajukan Profil EO & Verifikasi KYC'}
				</button>
			</form>
		</div>
	</div>
{:else if user?.role === 'admin'}
	<StateFeedback
		variant="empty"
		title="Anda sedang masuk sebagai Admin Platform"
		description="Gunakan Panel Admin untuk meninjau KYC EO, memoderasi event, dan memproses payout."
	>
		{#snippet action()}
			<a
				href="/admin"
				class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
			>
				Buka Panel Admin →
			</a>
		{/snippet}
	</StateFeedback>
{:else if user?.role === 'eo'}
	<!-- Ringkasan Profil EO -->
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
		<div class="rounded-2xl border border-border bg-surface p-4">
			<p class="text-xs font-semibold text-muted">Status Verifikasi KYC</p>
			<div class="mt-2">
				{#if user.organizer_profile}
					<StatusBadge status={user.organizer_profile.kyc_status} />
				{/if}
			</div>
		</div>
		<div class="rounded-2xl border border-border bg-surface p-4">
			<p class="text-xs font-semibold text-muted">Total Event Dibuat</p>
			<p class="mt-1 font-mono text-2xl font-extrabold tabular-nums text-ink">
				{data.meta.total_items}
			</p>
		</div>
		<div class="rounded-2xl border border-border bg-surface p-4">
			<p class="text-xs font-semibold text-muted">Skema Pencairan Dana</p>
			<p class="mt-1 text-sm font-bold text-ink">
				{#if (user.organizer_profile?.completed_events_count ?? 0) === 0}
					EO Baru — Bertahap 80% (H+1) &amp; 20% (H+5)
				{:else}
					EO Berpengalaman — Penuh 100% (H+1)
				{/if}
			</p>
		</div>
	</div>

	<!-- Toolbar Event Saya -->
	<div class="mt-8 flex flex-wrap items-center justify-between gap-4">
		<div class="flex flex-wrap items-center gap-2">
			{#each statusFilters as f (f.value)}
				<a
					href={f.value ? `/eo?status=${f.value}` : '/eo'}
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.statusFilter ===
					f.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{f.label}
				</a>
			{/each}
		</div>

		{#if isVerified}
			<a
				href="/eo/events/new"
				class="rounded-xl bg-brand px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover"
			>
				+ Buat Event Baru
			</a>
		{:else}
			<span
				class="cursor-not-allowed rounded-xl border border-border bg-surface-subtle px-4 py-2.5 text-xs font-semibold text-muted"
				title="Tunggu KYC disetujui Admin untuk membuat event"
			>
				+ Buat Event (Menunggu KYC Verified)
			</span>
		{/if}
	</div>

	<div class="mt-6">
		{#if data.loadError}
			<StateFeedback
				variant="error"
				title="Gagal memuat daftar event EO"
				description={data.loadError}
			/>
		{:else if data.events.length === 0}
			<StateFeedback
				variant="empty"
				title="Belum ada event"
				description={isVerified
					? 'Mulai buat draf event pertama Anda, tambahkan kategori tiket, lalu ajukan moderasi.'
					: 'Setelah KYC Anda disetujui Admin, Anda dapat membuat dan memublikasikan event di sini.'}
			>
				{#snippet action()}
					{#if isVerified}
						<a
							href="/eo/events/new"
							class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
						>
							Buat Event Pertama
						</a>
					{/if}
				{/snippet}
			</StateFeedback>
		{:else}
			<div class="space-y-4">
				{#each data.events as ev (ev.id)}
					<article class="rounded-2xl border border-border bg-surface p-5">
						<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
							<div class="min-w-0 flex-1">
								<div class="flex flex-wrap items-center gap-2">
									<StatusBadge status={ev.status} />
									<span class="rounded-full bg-surface-subtle px-2.5 py-0.5 text-[11px] font-semibold text-muted">
										{getCategoryLabel(ev.category)}
									</span>
									<span class="text-xs text-muted">
										{formatDateShort(ev.start_time)} • {ev.city}
									</span>
								</div>

								<h2 class="mt-2 text-lg font-extrabold text-ink">{ev.title}</h2>
								<p class="mt-0.5 text-xs text-muted">
									{ev.venue_name} • {ev.ticket_tiers.length} kategori tiket • Model komisi:
									<strong>{ev.fee_model === 'buyer_pays' ? 'Ditanggung Pembeli' : 'Ditanggung EO'}</strong>
								</p>

								{#if ev.moderation_note}
									<div
										class="mt-3 rounded-xl border border-warning/30 bg-warning-soft px-3.5 py-2 text-xs text-ink"
									>
										<strong class="text-warning">Catatan Moderasi Admin:</strong>
										{ev.moderation_note}
									</div>
								{/if}
							</div>

							<div class="flex flex-wrap items-center gap-2">
								<a
									href="/eo/events/{ev.id}"
									class="rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-white hover:bg-ink/90"
								>
									Kelola &amp; Monitoring
								</a>
								{#if ev.status === 'published'}
									<a
										href="/eo/events/{ev.id}/scanner"
										class="rounded-xl bg-brand px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-hover"
									>
										QR Scanner
									</a>
									<a
										href="/events/{ev.slug}"
										class="rounded-xl border border-border px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle"
									>
										Halaman Publik ↗
									</a>
								{/if}
							</div>
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</div>
{/if}
