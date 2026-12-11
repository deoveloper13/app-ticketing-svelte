<script lang="ts">
	import { goto } from '$app/navigation';
	import EventCard from '$lib/components/EventCard.svelte';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import { EVENT_CATEGORIES } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let searchQuery = $state('');
	let cityQuery = $state('');

	$effect(() => {
		searchQuery = data.filters.q;
		cityQuery = data.filters.city;
	});

	function buildFilterUrl(overrides: {
		q?: string;
		category?: string;
		city?: string;
		page?: number;
	}): string {
		const params = new URLSearchParams();
		const q = overrides.q ?? searchQuery.trim();
		const category = overrides.category ?? data.filters.category;
		const city = overrides.city ?? cityQuery.trim();
		const nextPage = overrides.page ?? 1;

		if (q) params.set('q', q);
		if (category) params.set('category', category);
		if (city) params.set('city', city);
		if (nextPage > 1) params.set('page', String(nextPage));

		const qs = params.toString();
		return qs ? `/?${qs}` : '/';
	}

	async function handleSearchSubmit(event: SubmitEvent) {
		event.preventDefault();
		await goto(buildFilterUrl({ page: 1 }));
	}

	const hasActiveFilters = $derived(
		Boolean(data.filters.q || data.filters.category || data.filters.city)
	);
</script>

<svelte:head>
	<title>Jelajah Event — LokaTiket</title>
</svelte:head>

<section class="border-b border-border bg-surface">
	<div class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
		<div class="max-w-2xl">
			<span
				class="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"
			>
				<span class="h-1.5 w-1.5 rounded-full bg-brand"></span>
				Katalog Event Terkurasi &amp; E-Ticket QR Instan
			</span>
			<h1 class="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
				Temukan konser, workshop, dan event terbaik di kotamu.
			</h1>
			<p class="mt-3 text-base text-muted sm:text-lg">
				Kuota terkunci aman 15 menit saat checkout, pembayaran transparan, dan e-ticket QR siap
				dipindai di pintu masuk.
			</p>
		</div>

		<form
			onsubmit={handleSearchSubmit}
			class="mt-7 grid grid-cols-1 gap-3 rounded-2xl border border-border bg-canvas p-3 sm:grid-cols-12"
		>
			<div class="sm:col-span-6">
				<label for="search-q" class="sr-only">Cari judul event atau venue</label>
				<input
					id="search-q"
					type="search"
					bind:value={searchQuery}
					placeholder="Cari konser, seminar, atau nama venue..."
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
				/>
			</div>
			<div class="sm:col-span-4">
				<label for="search-city" class="sr-only">Kota</label>
				<input
					id="search-city"
					type="text"
					bind:value={cityQuery}
					placeholder="Filter kota (mis. Jakarta, Bandung)"
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
				/>
			</div>
			<div class="sm:col-span-2">
				<button
					type="submit"
					class="w-full cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
				>
					Cari Event
				</button>
			</div>
		</form>

		<div class="mt-5 flex flex-wrap items-center gap-2">
			<a
				href={buildFilterUrl({ category: '', page: 1 })}
				class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.filters
					.category === ''
					? 'border-ink bg-ink text-white'
					: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
			>
				Semua Kategori
			</a>
			{#each EVENT_CATEGORIES as cat (cat.value)}
				<a
					href={buildFilterUrl({ category: cat.value, page: 1 })}
					class="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition {data.filters
						.category === cat.value
						? 'border-ink bg-ink text-white'
						: 'border-border bg-surface text-muted hover:border-border-strong hover:text-ink'}"
				>
					{cat.label}
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="mx-auto max-w-6xl px-4 py-10 sm:px-6">
	<div class="mb-6 flex flex-wrap items-center justify-between gap-3">
		<div>
			<h2 class="text-xl font-bold text-ink">Event Tayang</h2>
			<p class="mt-0.5 text-sm text-muted">
				Menampilkan {data.events.length} dari {data.meta.total_items} acara aktif
			</p>
		</div>

		{#if hasActiveFilters}
			<a
				href="/"
				class="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-border-strong hover:text-ink"
			>
				Reset Filter
			</a>
		{/if}
	</div>

	{#if data.loadError}
		<StateFeedback
			variant="error"
			title="Tidak dapat memuat katalog event"
			description={data.loadError}
		>
			{#snippet action()}
				<a
					href={buildFilterUrl({ page: data.filters.page })}
					class="inline-flex rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-ink/90"
				>
					Coba Lagi
				</a>
			{/snippet}
		</StateFeedback>
	{:else if data.events.length === 0}
		<StateFeedback
			variant="empty"
			title={hasActiveFilters ? 'Tidak ada event yang cocok' : 'Belum ada event yang tayang'}
			description={hasActiveFilters
				? 'Coba ubah kata kunci pencarian, kota, atau kategori yang dipilih.'
				: 'Event baru dari penyelenggara terverifikasi akan segera hadir di sini.'}
		>
			{#snippet action()}
				{#if hasActiveFilters}
					<a
						href="/"
						class="inline-flex rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-hover"
					>
						Lihat Semua Event
					</a>
				{/if}
			{/snippet}
		</StateFeedback>
	{:else}
		<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each data.events as eventItem (eventItem.id)}
				<EventCard event={eventItem} />
			{/each}
		</div>

		{#if data.meta.total_pages > 1}
			<nav
				class="mt-10 flex items-center justify-center gap-2"
				aria-label="Pagination katalog event"
			>
				{#if data.meta.page > 1}
					<a
						href={buildFilterUrl({ page: data.meta.page - 1 })}
						class="rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-surface-subtle"
					>
						← Sebelumnya
					</a>
				{/if}

				<span class="px-3 font-mono text-xs font-medium text-muted">
					Halaman {data.meta.page} / {data.meta.total_pages}
				</span>

				{#if data.meta.page < data.meta.total_pages}
					<a
						href={buildFilterUrl({ page: data.meta.page + 1 })}
						class="rounded-lg border border-border bg-surface px-3.5 py-2 text-sm font-semibold text-ink hover:bg-surface-subtle"
					>
						Berikutnya →
					</a>
				{/if}
			</nav>
		{/if}
	{/if}
</section>
