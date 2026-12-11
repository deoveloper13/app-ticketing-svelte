<script lang="ts">
	import type { PublicEventListItem } from '$lib/types';
	import { formatDateShort, formatRupiah, getCategoryLabel } from '$lib/utils/format';

	interface Props {
		event: PublicEventListItem;
	}

	let { event }: Props = $props();

	const priceLabel = $derived(
		event.min_price === null
			? 'Cek tiket'
			: event.min_price === 0
				? 'Gratis'
				: `Mulai ${formatRupiah(event.min_price)}`
	);
</script>

<a
	href="/events/{event.slug}"
	class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md"
>
	<div class="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
		{#if event.banner_url}
			<img
				src={event.banner_url}
				alt={event.title}
				class="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
				loading="lazy"
			/>
		{:else}
			<div
				class="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink via-[#222733] to-[#342322] p-5 text-white"
			>
				<span
					class="w-fit rounded-full bg-white/12 px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-xs"
				>
					{getCategoryLabel(event.category)}
				</span>
				<p class="line-clamp-2 text-lg font-extrabold tracking-tight text-white/95">
					{event.title}
				</p>
			</div>
		{/if}

		{#if event.banner_url}
			<span
				class="absolute top-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs"
			>
				{getCategoryLabel(event.category)}
			</span>
		{/if}
	</div>

	<div class="flex flex-1 flex-col p-4">
		<div class="flex items-center gap-2 text-xs font-medium text-muted">
			<span>{formatDateShort(event.start_time)}</span>
			<span aria-hidden="true">•</span>
			<span class="truncate">{event.city}</span>
		</div>

		<h3
			class="mt-1.5 line-clamp-2 text-base font-bold text-ink transition group-hover:text-brand"
		>
			{event.title}
		</h3>

		<p class="mt-1 truncate text-xs text-muted">{event.venue_name}</p>
		<p class="mt-2 text-xs font-medium text-muted">Oleh {event.organizer_name}</p>

		<div class="ticket-divider mt-auto pt-3.5 mt-4 flex items-center justify-between">
			<span class="font-mono text-sm font-semibold tabular-nums text-ink">{priceLabel}</span>
			<span class="text-xs font-semibold text-brand group-hover:underline">Lihat Tiket →</span>
		</div>
	</div>
</a>
