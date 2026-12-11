<script lang="ts">
	import { goto } from '$app/navigation';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import { formatDateTime } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	let entityType = $state('');
	let actionQuery = $state('');
	let expandedId = $state<string | null>(null);

	$effect(() => {
		entityType = data.filters.entityType;
		actionQuery = data.filters.action;
	});

	function buildUrl(nextPage: number): string {
		const params = new URLSearchParams();
		if (entityType.trim()) params.set('entity_type', entityType.trim());
		if (actionQuery.trim()) params.set('action', actionQuery.trim());
		if (nextPage > 1) params.set('page', String(nextPage));
		const qs = params.toString();
		return qs ? `/admin/audit-logs?${qs}` : '/admin/audit-logs';
	}

	async function handleFilter(event: SubmitEvent) {
		event.preventDefault();
		await goto(buildUrl(1));
	}
</script>

<svelte:head>
	<title>Audit Logs — Panel Admin</title>
</svelte:head>

<div class="space-y-5">
	<form
		onsubmit={handleFilter}
		class="grid grid-cols-1 gap-2.5 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-12"
	>
		<input
			id="audit-entity-type"
			name="entity_type"
			type="text"
			aria-label="Filter entity_type"
			bind:value={entityType}
			placeholder="Filter entity_type (mis. organizer_profile, event, payout)"
			class="rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs sm:col-span-5"
		/>
		<input
			id="audit-action"
			name="action"
			type="text"
			aria-label="Filter action"
			bind:value={actionQuery}
			placeholder="Filter action (mis. kyc_approved, event_published)"
			class="rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs sm:col-span-5"
		/>
		<button
			type="submit"
			class="cursor-pointer rounded-xl bg-ink px-4 py-2 text-xs font-bold text-white sm:col-span-2"
		>
			Terapkan Filter
		</button>
	</form>

	{#if data.loadError}
		<StateFeedback
			variant="error"
			title="Gagal memuat audit logs"
			description={data.loadError}
		/>
	{:else if data.logs.length === 0}
		<StateFeedback
			variant="empty"
			title="Tidak ada log audit yang cocok"
			description="Coba ubah kata kunci filter entity_type atau action."
		/>
	{:else}
		<div class="space-y-2.5">
			{#each data.logs as log (log.id)}
				{@const expanded = expandedId === log.id}
				<article class="rounded-2xl border border-border bg-surface p-4">
					<div class="flex flex-wrap items-center justify-between gap-2 text-xs">
						<div class="flex flex-wrap items-center gap-2">
							<span class="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">
								{log.actor_role}
							</span>
							<span class="font-mono font-bold text-brand">{log.action}</span>
							<span class="font-mono text-muted">
								{log.entity_type}
								{#if log.entity_id}
									• {log.entity_id}
								{/if}
							</span>
						</div>
						<div class="flex items-center gap-3 text-[11px] text-muted">
							<span class="font-mono">{log.ip_address ?? '-'}</span>
							<span>{formatDateTime(log.created_at)}</span>
							{#if log.before_data || log.after_data}
								<button
									type="button"
									onclick={() => (expandedId = expanded ? null : log.id)}
									class="cursor-pointer font-semibold text-ink hover:underline"
								>
									{expanded ? 'Sembunyikan Diff' : 'Lihat Payload'}
								</button>
							{/if}
						</div>
					</div>

					{#if expanded}
						<div class="mt-3 grid grid-cols-1 gap-3 border-t border-border pt-3 md:grid-cols-2">
							<div>
								<p class="text-[11px] font-bold uppercase text-muted">Before</p>
								<pre
									class="mt-1 max-h-56 overflow-auto rounded-xl bg-canvas p-3 font-mono text-[11px] text-ink"
								>{log.before_data ? JSON.stringify(log.before_data, null, 2) : 'null'}</pre>
							</div>
							<div>
								<p class="text-[11px] font-bold uppercase text-muted">After</p>
								<pre
									class="mt-1 max-h-56 overflow-auto rounded-xl bg-canvas p-3 font-mono text-[11px] text-ink"
								>{log.after_data ? JSON.stringify(log.after_data, null, 2) : 'null'}</pre>
							</div>
						</div>
					{/if}
				</article>
			{/each}
		</div>

		{#if data.meta.total_pages > 1}
			<nav class="flex items-center justify-center gap-2 pt-2" aria-label="Pagination audit logs">
				{#if data.meta.page > 1}
					<a
						href={buildUrl(data.meta.page - 1)}
						class="rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle"
					>
						← Sebelumnya
					</a>
				{/if}
				<span class="px-3 font-mono text-xs text-muted">
					Halaman {data.meta.page} / {data.meta.total_pages}
				</span>
				{#if data.meta.page < data.meta.total_pages}
					<a
						href={buildUrl(data.meta.page + 1)}
						class="rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:bg-surface-subtle"
					>
						Berikutnya →
					</a>
				{/if}
			</nav>
		{/if}
	{/if}
</div>
