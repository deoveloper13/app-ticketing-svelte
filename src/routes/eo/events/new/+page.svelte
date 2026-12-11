<script lang="ts">
	import { goto } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import type { ApiErrorItem, EoEventResponse, EventCategory, FeeModel } from '$lib/types';
	import {
		EVENT_CATEGORIES,
		fromDateTimeLocalToIso,
		toDateTimeLocalValue
	} from '$lib/utils/format';

	const defaultStart = toDateTimeLocalValue(new Date(Date.now() + 7 * 86400_000).toISOString());
	const defaultEnd = toDateTimeLocalValue(
		new Date(Date.now() + 7 * 86400_000 + 4 * 3600_000).toISOString()
	);

	let title = $state('');
	let category = $state<EventCategory>('music');
	let city = $state('');
	let venueName = $state('');
	let bannerUrl = $state('');
	let startTime = $state(defaultStart);
	let endTime = $state(defaultEnd);
	let feeModel = $state<FeeModel>('buyer_pays');
	let description = $state('');

	let submitting = $state(false);
	let errorMessage = $state<string | null>(null);
	let fieldErrors = $state<ApiErrorItem[]>([]);

	async function handleCreateEvent(event: SubmitEvent) {
		event.preventDefault();
		if (submitting) return;

		submitting = true;
		errorMessage = null;
		fieldErrors = [];

		try {
			const res = await apiRequest<EoEventResponse>('/api/v1/eo/events', {
				method: 'POST',
				body: {
					title: title.trim(),
					description: description.trim(),
					category,
					city: city.trim(),
					venue_name: venueName.trim(),
					banner_url: bannerUrl.trim() || null,
					start_time: fromDateTimeLocalToIso(startTime),
					end_time: fromDateTimeLocalToIso(endTime),
					fee_model: feeModel
				}
			});

			await goto(`/eo/events/${res.data.id}`);
		} catch (err) {
			if (err instanceof ApiClientError) {
				errorMessage = err.detail;
				fieldErrors = err.errors;
			} else {
				errorMessage = 'Gagal membuat draf event baru.';
			}
		} finally {
			submitting = false;
		}
	}
</script>

<svelte:head>
	<title>Buat Event Baru — Dashboard EO</title>
</svelte:head>

<div class="mx-auto max-w-3xl">
	<div class="mb-4">
		<a href="/eo" class="text-xs font-semibold text-muted hover:text-ink">← Kembali ke Event Saya</a>
	</div>

	<form
		onsubmit={handleCreateEvent}
		class="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8"
	>
		<div>
			<h2 class="text-xl font-extrabold text-ink">Buat Draf Event Baru</h2>
			<p class="mt-1 text-xs text-muted">
				Setelah draf tersimpan, Anda dapat menambahkan kategori tiket lalu mengajukan moderasi ke
				Admin.
			</p>
		</div>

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
			<label for="ev-title" class="block text-sm font-semibold text-ink">Judul Acara</label>
			<input
				id="ev-title"
				type="text"
				required
				minlength={3}
				maxlength={200}
				bind:value={title}
				placeholder="Konser Senja Jakarta 2026"
				class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
			/>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<div>
				<label for="ev-cat" class="block text-sm font-semibold text-ink">Kategori</label>
				<select
					id="ev-cat"
					bind:value={category}
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
				>
					{#each EVENT_CATEGORIES as cat (cat.value)}
						<option value={cat.value}>{cat.label}</option>
					{/each}
				</select>
			</div>

			<div>
				<label for="ev-city" class="block text-sm font-semibold text-ink">Kota</label>
				<input
					id="ev-city"
					type="text"
					required
					minlength={2}
					maxlength={100}
					bind:value={city}
					placeholder="Jakarta"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<div>
				<label for="ev-venue" class="block text-sm font-semibold text-ink">Nama Venue</label>
				<input
					id="ev-venue"
					type="text"
					required
					minlength={2}
					maxlength={200}
					bind:value={venueName}
					placeholder="GBK Madya Stadium"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>

			<div>
				<label for="ev-banner" class="block text-sm font-semibold text-ink">
					URL Banner <span class="font-normal text-muted">(opsional)</span>
				</label>
				<input
					id="ev-banner"
					type="url"
					bind:value={bannerUrl}
					placeholder="https://cdn.example.com/banner.jpg"
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<div>
				<label for="ev-start" class="block text-sm font-semibold text-ink">Waktu Mulai</label>
				<input
					id="ev-start"
					type="datetime-local"
					required
					bind:value={startTime}
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>
			<div>
				<label for="ev-end" class="block text-sm font-semibold text-ink">Waktu Selesai</label>
				<input
					id="ev-end"
					type="datetime-local"
					required
					bind:value={endTime}
					class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
				/>
			</div>
		</div>

		<div>
			<span class="block text-sm font-semibold text-ink">Model Pembebanan Komisi Platform</span>
			<div class="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
				<label
					class="cursor-pointer rounded-xl border p-3.5 transition {feeModel === 'buyer_pays'
						? 'border-brand bg-brand-soft/35'
						: 'border-border bg-canvas'}"
				>
					<div class="flex items-center gap-2">
						<input
							type="radio"
							name="fee_model"
							value="buyer_pays"
							checked={feeModel === 'buyer_pays'}
							onchange={() => (feeModel = 'buyer_pays')}
							class="accent-brand"
						/>
						<span class="text-sm font-bold text-ink">Ditanggung Pembeli</span>
					</div>
					<p class="mt-1 text-xs text-muted">
						Harga tiket masuk penuh 100% ke EO; biaya platform (5%, min Rp 3.000/tiket) ditambahkan
						ke tagihan pembeli.
					</p>
				</label>

				<label
					class="cursor-pointer rounded-xl border p-3.5 transition {feeModel === 'eo_absorbs'
						? 'border-brand bg-brand-soft/35'
						: 'border-border bg-canvas'}"
				>
					<div class="flex items-center gap-2">
						<input
							type="radio"
							name="fee_model"
							value="eo_absorbs"
							checked={feeModel === 'eo_absorbs'}
							onchange={() => (feeModel = 'eo_absorbs')}
							class="accent-brand"
						/>
						<span class="text-sm font-bold text-ink">Ditanggung EO</span>
					</div>
					<p class="mt-1 text-xs text-muted">
						Pembeli hanya melihat harga tiket (+ biaya PG); biaya layanan platform dipotong dari
						dana pencairan EO.
					</p>
				</label>
			</div>
		</div>

		<div>
			<label for="ev-desc" class="block text-sm font-semibold text-ink">Deskripsi Lengkap</label>
			<textarea
				id="ev-desc"
				rows={5}
				required
				minlength={10}
				maxlength={10000}
				bind:value={description}
				placeholder="Jelaskan lineup, jadwal penukaran tiket, peraturan acara, dan informasi penting lainnya..."
				class="mt-1.5 w-full rounded-xl border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:bg-surface focus:outline-none"
			></textarea>
		</div>

		<button
			type="submit"
			disabled={submitting}
			class="w-full cursor-pointer rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:opacity-60"
		>
			{submitting ? 'Menyimpan Draf Event...' : 'Simpan Draf & Lanjut Tambah Tiket →'}
		</button>
	</form>
</div>
