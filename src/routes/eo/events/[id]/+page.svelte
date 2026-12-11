<script lang="ts">
	import { goto, invalidateAll } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import type {
		EoEventResponse,
		EoTicketTierResponse,
		EventCategory,
		FeeModel,
		PayoutResponse,
		PayoutTerm
	} from '$lib/types';
	import {
		EVENT_CATEGORIES,
		formatDateShort,
		formatDateTime,
		formatRupiah,
		fromDateTimeLocalToIso,
		getPayoutTermLabel,
		toDateTimeLocalValue
	} from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const ev = $derived(data.event);
	const isPublished = $derived(ev.status === 'published');

	// Global action feedback
	let bannerSuccess = $state<string | null>(null);
	let bannerError = $state<string | null>(null);
	let submittingModeration = $state(false);

	// Edit Event Form State
	let editTitle = $state('');
	let editCategory = $state<EventCategory>('other');
	let editCity = $state('');
	let editVenue = $state('');
	let editBannerUrl = $state('');
	let editStartTime = $state('');
	let editEndTime = $state('');
	let editFeeModel = $state<FeeModel>('buyer_pays');
	let editDescription = $state('');
	let savingEvent = $state(false);

	$effect(() => {
		editTitle = ev.title;
		editCategory = (ev.category as EventCategory) || 'other';
		editCity = ev.city;
		editVenue = ev.venue_name;
		editBannerUrl = ev.banner_url ?? '';
		editStartTime = toDateTimeLocalValue(ev.start_time);
		editEndTime = toDateTimeLocalValue(ev.end_time);
		editFeeModel = ev.fee_model;
		editDescription = ev.description;
	});

	// Tambah Tier Form State
	const defaultSalesStart = toDateTimeLocalValue(new Date().toISOString());
	const defaultSalesEnd = toDateTimeLocalValue(new Date(Date.now() + 6 * 86400_000).toISOString());

	let newTierName = $state('');
	let newTierPrice = $state(100_000);
	let newTierQuota = $state(100);
	let newTierSalesStart = $state(defaultSalesStart);
	let newTierSalesEnd = $state(defaultSalesEnd);
	let creatingTier = $state(false);

	// Edit Tier Inline State
	let editingTierId = $state<string | null>(null);
	let editTierName = $state('');
	let editTierPrice = $state(0);
	let editTierQuota = $state(1);
	let editTierSalesStart = $state('');
	let editTierSalesEnd = $state('');
	let savingTier = $state(false);

	// Filter Peserta
	let searchQ = $state('');
	let filterTierId = $state('');
	let filterStatus = $state('');

	$effect(() => {
		searchQ = data.attendeeFilters.q;
		filterTierId = data.attendeeFilters.tier_id;
		filterStatus = data.attendeeFilters.status;
	});

	// Payout request state
	let requestingTerm = $state<PayoutTerm | null>(null);

	function tabUrl(tab: 'manage' | 'monitoring' | 'payout'): string {
		return tab === 'manage' ? `/eo/events/${ev.id}` : `/eo/events/${ev.id}?tab=${tab}`;
	}

	const csvDownloadUrl = $derived.by(() => {
		const params = new URLSearchParams({ format: 'csv' });
		if (data.attendeeFilters.q) params.set('q', data.attendeeFilters.q);
		if (data.attendeeFilters.tier_id) params.set('tier_id', data.attendeeFilters.tier_id);
		if (data.attendeeFilters.status) params.set('status', data.attendeeFilters.status);
		return `/api/v1/eo/events/${ev.id}/attendees?${params.toString()}`;
	});

	function startEditTier(tier: EoTicketTierResponse) {
		editingTierId = tier.id;
		editTierName = tier.name;
		editTierPrice = tier.price;
		editTierQuota = tier.quota_total;
		editTierSalesStart = toDateTimeLocalValue(tier.sales_start);
		editTierSalesEnd = toDateTimeLocalValue(tier.sales_end);
		bannerError = null;
	}

	async function handleSaveEvent(event: SubmitEvent) {
		event.preventDefault();
		if (savingEvent) return;
		savingEvent = true;
		bannerSuccess = null;
		bannerError = null;

		try {
			await apiRequest<EoEventResponse>(`/api/v1/eo/events/${ev.id}`, {
				method: 'PATCH',
				body: {
					title: editTitle.trim(),
					description: editDescription.trim(),
					category: editCategory,
					city: editCity.trim(),
					venue_name: editVenue.trim(),
					banner_url: editBannerUrl.trim() || null,
					start_time: fromDateTimeLocalToIso(editStartTime),
					end_time: fromDateTimeLocalToIso(editEndTime),
					fee_model: isPublished ? undefined : editFeeModel
				}
			});
			bannerSuccess = 'Informasi event berhasil diperbarui.';
			await invalidateAll();
		} catch (err) {
			bannerError = err instanceof ApiClientError ? err.detail : 'Gagal memperbarui event.';
		} finally {
			savingEvent = false;
		}
	}

	async function handleSubmitForReview() {
		if (submittingModeration) return;
		submittingModeration = true;
		bannerSuccess = null;
		bannerError = null;

		try {
			await apiRequest<EoEventResponse>(`/api/v1/eo/events/${ev.id}/submit`, {
				method: 'POST'
			});
			bannerSuccess = 'Event berhasil diajukan untuk moderasi Admin.';
			await invalidateAll();
		} catch (err) {
			bannerError =
				err instanceof ApiClientError ? err.detail : 'Gagal mengajukan moderasi event.';
		} finally {
			submittingModeration = false;
		}
	}

	async function handleCreateTier(event: SubmitEvent) {
		event.preventDefault();
		if (creatingTier) return;
		creatingTier = true;
		bannerSuccess = null;
		bannerError = null;

		try {
			await apiRequest<EoTicketTierResponse>(`/api/v1/eo/events/${ev.id}/tiers`, {
				method: 'POST',
				body: {
					name: newTierName.trim(),
					price: Number(newTierPrice),
					quota_total: Number(newTierQuota),
					sales_start: fromDateTimeLocalToIso(newTierSalesStart),
					sales_end: fromDateTimeLocalToIso(newTierSalesEnd)
				}
			});
			newTierName = '';
			bannerSuccess = 'Kategori tiket baru berhasil ditambahkan.';
			await invalidateAll();
		} catch (err) {
			bannerError =
				err instanceof ApiClientError ? err.detail : 'Gagal menambahkan kategori tiket.';
		} finally {
			creatingTier = false;
		}
	}

	async function handleSaveTier(tier: EoTicketTierResponse) {
		if (savingTier) return;
		savingTier = true;
		bannerSuccess = null;
		bannerError = null;

		const hasTransactions = tier.quota_sold + tier.quota_locked > 0;
		try {
			await apiRequest<EoTicketTierResponse>(`/api/v1/eo/events/${ev.id}/tiers/${tier.id}`, {
				method: 'PATCH',
				body: {
					name: editTierName.trim(),
					price: hasTransactions ? undefined : Number(editTierPrice),
					quota_total: Number(editTierQuota),
					sales_start: fromDateTimeLocalToIso(editTierSalesStart),
					sales_end: fromDateTimeLocalToIso(editTierSalesEnd)
				}
			});
			editingTierId = null;
			bannerSuccess = 'Kategori tiket berhasil diperbarui.';
			await invalidateAll();
		} catch (err) {
			bannerError =
				err instanceof ApiClientError ? err.detail : 'Gagal memperbarui kategori tiket.';
		} finally {
			savingTier = false;
		}
	}

	async function handleFilterAttendees(event: SubmitEvent) {
		event.preventDefault();
		const params = new URLSearchParams({ tab: 'monitoring' });
		if (searchQ.trim()) params.set('q', searchQ.trim());
		if (filterTierId) params.set('tier_id', filterTierId);
		if (filterStatus) params.set('status', filterStatus);
		await goto(`/eo/events/${ev.id}?${params.toString()}`);
	}

	async function handleRequestPayout(term: PayoutTerm) {
		if (requestingTerm) return;
		requestingTerm = term;
		bannerSuccess = null;
		bannerError = null;

		try {
			await apiRequest<PayoutResponse>('/api/v1/eo/payouts', {
				method: 'POST',
				body: {
					event_id: ev.id,
					payout_term: term
				}
			});
			bannerSuccess = `Pengajuan pencairan dana (${getPayoutTermLabel(term)}) berhasil dikirim ke Admin.`;
			await invalidateAll();
		} catch (err) {
			bannerError =
				err instanceof ApiClientError ? err.detail : 'Gagal mengajukan pencairan dana.';
		} finally {
			requestingTerm = null;
		}
	}
</script>

<svelte:head>
	<title>{ev.title} — Kelola Event EO</title>
</svelte:head>

<div class="space-y-6">
	<div>
		<a href="/eo" class="text-xs font-semibold text-muted hover:text-ink">← Kembali ke Event Saya</a>
	</div>

	<!-- Header Event -->
	<div class="rounded-2xl border border-border bg-surface p-6">
		<div class="flex flex-wrap items-start justify-between gap-4">
			<div>
				<div class="flex flex-wrap items-center gap-2">
					<StatusBadge status={ev.status} />
					<span class="font-mono text-xs text-muted">/{ev.slug}</span>
				</div>
				<h2 class="mt-2 text-2xl font-extrabold text-ink">{ev.title}</h2>
				<p class="mt-1 text-xs text-muted">
					{formatDateTime(ev.start_time)} — {ev.venue_name}, {ev.city}
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				{#if ev.status === 'draft'}
					<button
						type="button"
						disabled={submittingModeration || ev.ticket_tiers.length === 0}
						onclick={handleSubmitForReview}
						class="cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
						title={ev.ticket_tiers.length === 0 ? 'Tambahkan minimal 1 kategori tiket dulu' : ''}
					>
						{submittingModeration ? 'Mengajukan...' : 'Ajukan Moderasi Admin →'}
					</button>
				{/if}

				{#if ev.status === 'published'}
					<a
						href="/eo/events/{ev.id}/scanner"
						class="rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover"
					>
						Buka Mobile QR Scanner
					</a>
					<a
						href="/events/{ev.slug}"
						class="rounded-xl border border-border px-3.5 py-2.5 text-xs font-semibold text-ink hover:bg-surface-subtle"
					>
						Halaman Publik ↗
					</a>
				{/if}
			</div>
		</div>

		{#if ev.moderation_note}
			<div class="mt-4 rounded-xl border border-warning/30 bg-warning-soft px-4 py-3 text-xs text-ink">
				<strong class="text-warning">Catatan Moderasi Admin:</strong> {ev.moderation_note}
			</div>
		{/if}

		<!-- Sub-Tab Hub Event -->
		<div class="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
			<a
				href={tabUrl('manage')}
				class="rounded-lg px-3.5 py-2 text-xs font-bold transition {data.tab === 'manage'
					? 'bg-ink text-white'
					: 'bg-canvas text-muted hover:text-ink'}"
			>
				Event &amp; Kategori Tiket ({ev.ticket_tiers.length})
			</a>
			<a
				href={tabUrl('monitoring')}
				class="rounded-lg px-3.5 py-2 text-xs font-bold transition {data.tab === 'monitoring'
					? 'bg-ink text-white'
					: 'bg-canvas text-muted hover:text-ink'}"
			>
				Monitoring &amp; Peserta ({data.summary?.total_sold ?? 0})
			</a>
			<a
				href={tabUrl('payout')}
				class="rounded-lg px-3.5 py-2 text-xs font-bold transition {data.tab === 'payout'
					? 'bg-ink text-white'
					: 'bg-canvas text-muted hover:text-ink'}"
			>
				Pencairan Dana (Payout)
			</a>
		</div>
	</div>

	{#if bannerSuccess}
		<div
			class="rounded-xl border border-success/30 bg-success-soft px-4 py-3 text-sm font-semibold text-success"
		>
			{bannerSuccess}
		</div>
	{/if}

	{#if bannerError}
		<div
			class="rounded-xl border border-danger/25 bg-danger-soft px-4 py-3 text-sm font-semibold text-danger"
			role="alert"
		>
			{bannerError}
		</div>
	{/if}

	<!-- TAB 1: KELOLA EVENT & TIER TIKET -->
	{#if data.tab === 'manage'}
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
			<!-- Daftar & Tambah Kategori Tiket -->
			<div class="space-y-6 lg:col-span-7">
				<section class="rounded-2xl border border-border bg-surface p-6">
					<h3 class="text-base font-bold text-ink">Kategori Tiket ({ev.ticket_tiers.length})</h3>
					<p class="mt-0.5 text-xs text-muted">
						Harga tier tidak bisa diubah jika sudah ada tiket terkunci/terjual. Kuota total minimal
						sebesar jumlah terkunci + terjual.
					</p>

					{#if ev.ticket_tiers.length === 0}
						<div class="mt-4">
							<StateFeedback
								variant="empty"
								title="Belum ada kategori tiket"
								description="Tambahkan minimal 1 kategori tiket di bawah ini sebelum mengajukan moderasi ke Admin."
							/>
						</div>
					{:else}
						<div class="mt-4 space-y-3">
							{#each ev.ticket_tiers as tier (tier.id)}
								{@const lockedOrSold = tier.quota_sold + tier.quota_locked}
								<div class="rounded-xl border border-border bg-canvas p-4">
									{#if editingTierId === tier.id}
										<div class="space-y-3">
											<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
												<div>
													<label for="et-name-{tier.id}" class="block text-xs font-semibold text-ink">
														Nama Tier
													</label>
													<input
														id="et-name-{tier.id}"
														type="text"
														bind:value={editTierName}
														class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-1.5 text-sm"
													/>
												</div>
												<div>
													<label for="et-price-{tier.id}" class="block text-xs font-semibold text-ink">
														Harga (Rp) {lockedOrSold > 0 ? '(Terkunci)' : ''}
													</label>
													<input
														id="et-price-{tier.id}"
														type="number"
														min={0}
														disabled={lockedOrSold > 0}
														bind:value={editTierPrice}
														class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-sm disabled:opacity-50"
													/>
												</div>
											</div>

											<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
												<div>
													<label for="et-quota-{tier.id}" class="block text-xs font-semibold text-ink">
														Kuota Total (min {lockedOrSold})
													</label>
													<input
														id="et-quota-{tier.id}"
														type="number"
														min={Math.max(1, lockedOrSold)}
														bind:value={editTierQuota}
														class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-sm"
													/>
												</div>
												<div>
													<label for="et-start-{tier.id}" class="block text-xs font-semibold text-ink">
														Mulai Jual
													</label>
													<input
														id="et-start-{tier.id}"
														type="datetime-local"
														bind:value={editTierSalesStart}
														class="mt-1 w-full rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs"
													/>
												</div>
												<div>
													<label for="et-end-{tier.id}" class="block text-xs font-semibold text-ink">
														Akhir Jual
													</label>
													<input
														id="et-end-{tier.id}"
														type="datetime-local"
														bind:value={editTierSalesEnd}
														class="mt-1 w-full rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs"
													/>
												</div>
											</div>

											<div class="flex items-center gap-2 pt-1">
												<button
													type="button"
													disabled={savingTier}
													onclick={() => handleSaveTier(tier)}
													class="cursor-pointer rounded-lg bg-brand px-3.5 py-1.5 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60"
												>
													{savingTier ? 'Menyimpan...' : 'Simpan Tier'}
												</button>
												<button
													type="button"
													onclick={() => (editingTierId = null)}
													class="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted"
												>
													Batal
												</button>
											</div>
										</div>
									{:else}
										<div class="flex flex-wrap items-start justify-between gap-3">
											<div>
												<p class="font-bold text-ink">{tier.name}</p>
												<p class="font-mono text-sm font-bold text-brand">
													{formatRupiah(tier.price, { freeLabel: true })}
												</p>
												<p class="mt-1 text-xs text-muted">
													Penjualan: {formatDateShort(tier.sales_start)} – {formatDateShort(
														tier.sales_end
													)}
												</p>
												<div class="mt-2 flex flex-wrap gap-2 font-mono text-[11px]">
													<span class="rounded bg-surface px-2 py-0.5 text-ink">
														Total: {tier.quota_total}
													</span>
													<span class="rounded bg-success-soft px-2 py-0.5 text-success">
														Terjual: {tier.quota_sold}
													</span>
													<span class="rounded bg-warning-soft px-2 py-0.5 text-warning">
														Terkunci: {tier.quota_locked}
													</span>
													<span class="rounded bg-surface px-2 py-0.5 text-muted">
														Sisa: {tier.quota_available}
													</span>
												</div>
											</div>

											<button
												type="button"
												onclick={() => startEditTier(tier)}
												class="cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-surface-subtle"
											>
												Edit
											</button>
										</div>
									{/if}
								</div>
							{/each}
						</div>
					{/if}
				</section>

				<!-- Form Tambah Kategori Tiket Baru -->
				<form
					onsubmit={handleCreateTier}
					class="space-y-4 rounded-2xl border border-border bg-surface p-6"
				>
					<h3 class="text-base font-bold text-ink">+ Tambah Kategori Tiket</h3>

					<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
						<div class="sm:col-span-1">
							<label for="nt-name" class="block text-xs font-semibold text-ink">Nama Tier</label>
							<input
								id="nt-name"
								type="text"
								required
								minlength={2}
								maxlength={100}
								bind:value={newTierName}
								placeholder="Early Bird / VIP"
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"
							/>
						</div>
						<div>
							<label for="nt-price" class="block text-xs font-semibold text-ink">
								Harga (Rp, 0 = Gratis)
							</label>
							<input
								id="nt-price"
								type="number"
								required
								min={0}
								bind:value={newTierPrice}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 font-mono text-sm focus:border-brand focus:bg-surface focus:outline-none"
							/>
						</div>
						<div>
							<label for="nt-quota" class="block text-xs font-semibold text-ink">Kuota Total</label>
							<input
								id="nt-quota"
								type="number"
								required
								min={1}
								bind:value={newTierQuota}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 font-mono text-sm focus:border-brand focus:bg-surface focus:outline-none"
							/>
						</div>
					</div>

					<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<div>
							<label for="nt-start" class="block text-xs font-semibold text-ink">
								Mulai Penjualan
							</label>
							<input
								id="nt-start"
								type="datetime-local"
								required
								bind:value={newTierSalesStart}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"
							/>
						</div>
						<div>
							<label for="nt-end" class="block text-xs font-semibold text-ink">
								Akhir Penjualan
							</label>
							<input
								id="nt-end"
								type="datetime-local"
								required
								bind:value={newTierSalesEnd}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"
							/>
						</div>
					</div>

					<button
						type="submit"
						disabled={creatingTier}
						class="cursor-pointer rounded-xl bg-ink px-4 py-2.5 text-xs font-bold text-white hover:bg-ink/90 disabled:opacity-60"
					>
						{creatingTier ? 'Menambahkan...' : 'Tambahkan Kategori Tiket'}
					</button>
				</form>
			</div>

			<!-- Form Edit Detail Event -->
			<div class="lg:col-span-5">
				<form
					onsubmit={handleSaveEvent}
					class="space-y-4 rounded-2xl border border-border bg-surface p-6"
				>
					<h3 class="text-base font-bold text-ink">Edit Informasi Event</h3>

					<div>
						<label for="ed-title" class="block text-xs font-semibold text-ink">Judul Acara</label>
						<input
							id="ed-title"
							type="text"
							required
							minlength={3}
							bind:value={editTitle}
							class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm focus:border-brand focus:bg-surface focus:outline-none"
						/>
					</div>

					<div class="grid grid-cols-2 gap-3">
						<div>
							<label for="ed-cat" class="block text-xs font-semibold text-ink">Kategori</label>
							<select
								id="ed-cat"
								bind:value={editCategory}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
							>
								{#each EVENT_CATEGORIES as cat (cat.value)}
									<option value={cat.value}>{cat.label}</option>
								{/each}
							</select>
						</div>
						<div>
							<label for="ed-city" class="block text-xs font-semibold text-ink">Kota</label>
							<input
								id="ed-city"
								type="text"
								required
								bind:value={editCity}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
							/>
						</div>
					</div>

					<div>
						<label for="ed-venue" class="block text-xs font-semibold text-ink">Nama Venue</label>
						<input
							id="ed-venue"
							type="text"
							required
							bind:value={editVenue}
							class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
						/>
					</div>

					<div>
						<label for="ed-banner" class="block text-xs font-semibold text-ink">URL Banner</label>
						<input
							id="ed-banner"
							type="url"
							bind:value={editBannerUrl}
							class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
						/>
					</div>

					<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<div>
							<label for="ed-start" class="block text-xs font-semibold text-ink">Mulai</label>
							<input
								id="ed-start"
								type="datetime-local"
								required
								bind:value={editStartTime}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-2.5 py-2 text-xs"
							/>
						</div>
						<div>
							<label for="ed-end" class="block text-xs font-semibold text-ink">Selesai</label>
							<input
								id="ed-end"
								type="datetime-local"
								required
								bind:value={editEndTime}
								class="mt-1 w-full rounded-xl border border-border bg-canvas px-2.5 py-2 text-xs"
							/>
						</div>
					</div>

					<div>
						<label for="ed-fee" class="block text-xs font-semibold text-ink">
							Model Komisi {isPublished ? '(Terkunci setelah Tayang)' : ''}
						</label>
						<select
							id="ed-fee"
							disabled={isPublished}
							bind:value={editFeeModel}
							class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm disabled:opacity-50"
						>
							<option value="buyer_pays">Ditanggung Pembeli (buyer_pays)</option>
							<option value="eo_absorbs">Ditanggung EO (eo_absorbs)</option>
						</select>
					</div>

					<div>
						<label for="ed-desc" class="block text-xs font-semibold text-ink">Deskripsi</label>
						<textarea
							id="ed-desc"
							rows={4}
							required
							minlength={10}
							bind:value={editDescription}
							class="mt-1 w-full rounded-xl border border-border bg-canvas px-3 py-2 text-sm"
						></textarea>
					</div>

					<button
						type="submit"
						disabled={savingEvent}
						class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60"
					>
						{savingEvent ? 'Menyimpan...' : 'Simpan Perubahan Event'}
					</button>
				</form>
			</div>
		</div>
	{:else if data.tab === 'monitoring'}
		<!-- TAB 2: MONITORING PENJUALAN & DAFTAR PESERTA -->
		{#if data.summary}
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
				<div class="rounded-2xl border border-border bg-surface p-4">
					<p class="text-xs font-semibold text-muted">Penjualan Kotor (Gross)</p>
					<p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-ink">
						{formatRupiah(data.summary.gross_sales)}
					</p>
				</div>
				<div class="rounded-2xl border border-border bg-surface p-4">
					<p class="text-xs font-semibold text-muted">Estimasi Dana Bersih EO</p>
					<p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-success">
						{formatRupiah(data.summary.estimated_net_revenue)}
					</p>
					<p class="mt-0.5 text-[11px] text-muted">
						Potongan komisi EO: {formatRupiah(data.summary.platform_fee_eo_portion)}
					</p>
				</div>
				<div class="rounded-2xl border border-border bg-surface p-4">
					<p class="text-xs font-semibold text-muted">Tiket Terjual / Kuota</p>
					<p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-ink">
						{data.summary.total_sold} / {data.summary.total_quota}
					</p>
					<p class="mt-0.5 text-[11px] text-warning">
						Terkunci (pending): {data.summary.total_locked}
					</p>
				</div>
				<div class="rounded-2xl border border-border bg-surface p-4">
					<p class="text-xs font-semibold text-muted">Rasio Check-In</p>
					<p class="mt-1 font-mono text-xl font-extrabold tabular-nums text-brand">
						{data.summary.total_checked_in} ({data.summary.check_in_rate_percent.toFixed(1)}%)
					</p>
					<div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
						<div
							class="h-full rounded-full bg-brand"
							style="width: {Math.min(100, data.summary.check_in_rate_percent)}%"
						></div>
					</div>
				</div>
			</div>

			{#if data.summary.tiers.length > 0}
				<section class="rounded-2xl border border-border bg-surface p-5">
					<h3 class="text-sm font-bold text-ink">Performa per Kategori Tiket</h3>
					<div class="mt-3 overflow-x-auto">
						<table class="w-full text-left text-xs">
							<thead class="border-b border-border text-muted">
								<tr>
									<th class="py-2 pr-4 font-semibold">Kategori</th>
									<th class="py-2 pr-4 font-semibold">Kuota</th>
									<th class="py-2 pr-4 font-semibold">Terkunci</th>
									<th class="py-2 pr-4 font-semibold">Terjual</th>
									<th class="py-2 font-semibold">Check-In</th>
								</tr>
							</thead>
							<tbody class="divide-y divide-border font-mono">
								{#each data.summary.tiers as t (t.tier_id)}
									<tr>
										<td class="py-2.5 pr-4 font-sans font-semibold text-ink">{t.name}</td>
										<td class="py-2.5 pr-4">{t.quota_total}</td>
										<td class="py-2.5 pr-4 text-warning">{t.quota_locked}</td>
										<td class="py-2.5 pr-4 text-success">{t.quota_sold}</td>
										<td class="py-2.5 text-brand">{t.checked_in}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</section>
			{/if}
		{/if}

		<!-- Daftar Peserta + Ekspor CSV -->
		<section class="rounded-2xl border border-border bg-surface p-6">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h3 class="text-base font-bold text-ink">
						Daftar Peserta ({data.attendeesMeta.total_items})
					</h3>
					<p class="text-xs text-muted">Cari nama, email, atau kode invoice peserta.</p>
				</div>
				<a
					href={csvDownloadUrl}
					download
					class="rounded-xl border border-border-strong bg-canvas px-3.5 py-2 text-xs font-bold text-ink hover:bg-surface-subtle"
				>
					Unduh CSV Peserta ↓
				</a>
			</div>

			<form
				onsubmit={handleFilterAttendees}
				class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-12"
			>
				<input
					id="attendee-search-q"
					name="q"
					type="search"
					aria-label="Cari peserta"
					bind:value={searchQ}
					placeholder="Cari nama, email, atau INV-..."
					class="rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs sm:col-span-5"
				/>
				<select
					id="attendee-filter-tier"
					name="tier_id"
					aria-label="Filter kategori tiket"
					bind:value={filterTierId}
					class="rounded-xl border border-border bg-canvas px-3 py-2 text-xs sm:col-span-3"
				>
					<option value="">Semua Kategori</option>
					{#each ev.ticket_tiers as t (t.id)}
						<option value={t.id}>{t.name}</option>
					{/each}
				</select>
				<select
					id="attendee-filter-status"
					name="status"
					aria-label="Filter status tiket"
					bind:value={filterStatus}
					class="rounded-xl border border-border bg-canvas px-3 py-2 text-xs sm:col-span-2"
				>
					<option value="">Semua Status</option>
					<option value="valid">Valid</option>
					<option value="checked_in">Checked-In</option>
					<option value="cancelled">Dibatalkan</option>
				</select>
				<button
					type="submit"
					class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white sm:col-span-2"
				>
					Filter
				</button>
			</form>

			{#if data.attendees.length === 0}
				<div class="mt-5">
					<StateFeedback
						variant="empty"
						title="Belum ada data peserta"
						description="Peserta yang telah melunasi pesanan tiket akan tampil otomatis di sini."
					/>
				</div>
			{:else}
				<div class="mt-5 overflow-x-auto">
					<table class="w-full text-left text-xs">
						<thead class="border-b border-border text-muted">
							<tr>
								<th class="py-2.5 pr-4 font-semibold">Peserta</th>
								<th class="py-2.5 pr-4 font-semibold">Invoice</th>
								<th class="py-2.5 pr-4 font-semibold">Kategori</th>
								<th class="py-2.5 pr-4 font-semibold">Status</th>
								<th class="py-2.5 font-semibold">Waktu Check-In</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-border">
							{#each data.attendees as att (att.ticket_id)}
								<tr>
									<td class="py-3 pr-4">
										<p class="font-semibold text-ink">{att.attendee_name}</p>
										<p class="text-[11px] text-muted">{att.attendee_email}</p>
									</td>
									<td class="py-3 pr-4 font-mono text-[11px] text-ink">{att.order_code}</td>
									<td class="py-3 pr-4 font-medium text-ink">{att.tier_name}</td>
									<td class="py-3 pr-4"><StatusBadge status={att.status} /></td>
									<td class="py-3 text-[11px] text-muted">
										{att.checked_in_at ? formatDateTime(att.checked_in_at) : '-'}
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
		</section>
	{:else}
		<!-- TAB 3: KELAYAKAN & PENGAJUAN PAYOUT -->
		{#if !data.payoutEligibility}
			<StateFeedback
				variant="empty"
				title="Informasi payout belum tersedia"
				description="Pastikan event sudah berstatus Tayang dan memiliki penjualan lunas."
			/>
		{:else}
			{@const elig = data.payoutEligibility}
			<section class="rounded-2xl border border-border bg-surface p-6">
				<div class="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
					<div>
						<h3 class="text-base font-bold text-ink">Kelayakan Pencairan Dana (Escrow)</h3>
						<p class="mt-0.5 text-xs text-muted">
							Acara selesai pada <strong>{formatDateTime(elig.event_end_time)}</strong> • Skema:
							<strong>
								{elig.is_new_organizer
									? 'EO Baru (80% H+1 & 20% H+5)'
									: 'EO Berpengalaman (100% H+1)'}
							</strong>
						</p>
					</div>
					<div class="text-right">
						<p class="text-xs text-muted">Total Dana Bersih Event</p>
						<p class="font-mono text-xl font-extrabold text-success">
							{formatRupiah(elig.event_net_revenue)}
						</p>
					</div>
				</div>

				<div class="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
					{#each elig.terms as term (term.payout_term)}
						<div class="rounded-2xl border border-border bg-canvas p-5">
							<div class="flex items-start justify-between gap-2">
								<div>
									<p class="text-sm font-extrabold text-ink">
										{getPayoutTermLabel(term.payout_term)}
									</p>
									<p class="mt-0.5 text-xs text-muted">
										Layak mulai: {formatDateTime(term.eligible_at)}
									</p>
								</div>
								{#if term.existing_status}
									<StatusBadge status={term.existing_status} />
								{:else if term.is_eligible_now}
									<StatusBadge status="verified" label="Layak Diajukan" tone="success" />
								{:else}
									<StatusBadge status="pending" label="Belum Jatuh Tempo" tone="neutral" />
								{/if}
							</div>

							<div class="mt-4 space-y-1.5 text-xs">
								<div class="flex justify-between text-muted">
									<span>Nominal Kotor</span>
									<span class="font-mono text-ink">{formatRupiah(term.gross_amount)}</span>
								</div>
								<div class="flex justify-between text-muted">
									<span>Potongan Komisi Platform</span>
									<span class="font-mono text-ink">{formatRupiah(term.platform_fee_total)}</span>
								</div>
								<div class="flex justify-between border-t border-border pt-2 text-sm font-bold text-ink">
									<span>Dana Ditransfer</span>
									<span class="font-mono text-success">{formatRupiah(term.net_amount)}</span>
								</div>
							</div>

							<div class="mt-4">
								{#if term.existing_status}
									<a
										href="/eo/payouts"
										class="block w-full rounded-xl border border-border bg-surface px-4 py-2 text-center text-xs font-semibold text-ink hover:bg-surface-subtle"
									>
										Pantau di Riwayat Payout →
									</a>
								{:else}
									<button
										type="button"
										disabled={!term.is_eligible_now ||
											term.net_amount <= 0 ||
											requestingTerm !== null}
										onclick={() => handleRequestPayout(term.payout_term)}
										class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
									>
										{#if requestingTerm === term.payout_term}
											Mengajukan Pencairan...
										{:else if term.net_amount <= 0}
											Belum Ada Dana untuk Dicairkan
										{:else if !term.is_eligible_now}
											Menunggu Jadwal Cair
										{:else}
											Ajukan Pencairan {formatRupiah(term.net_amount)}
										{/if}
									</button>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			</section>
		{/if}
	{/if}
</div>
