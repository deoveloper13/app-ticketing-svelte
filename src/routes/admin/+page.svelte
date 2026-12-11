<script lang="ts">
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import { formatDateTime } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const queues = $derived([
		{
			title: 'Antrean Verifikasi KYC EO',
			count: data.pendingKycCount,
			href: '/admin/organizers',
			hint: 'Cocokkan nama rekening & identitas penyelenggara'
		},
		{
			title: 'Event Menunggu Moderasi',
			count: data.pendingEventCount,
			href: '/admin/events',
			hint: 'Setujui tayang atau minta revisi draf event'
		},
		{
			title: 'Anomali Late Payment',
			count: data.pendingLatePaymentCount,
			href: '/admin/late-payments',
			hint: 'Konversi ke tiket atau proses refund manual'
		},
		{
			title: 'Pengajuan Payout EO',
			count: data.pendingPayoutCount,
			href: '/admin/payouts',
			hint: 'Verifikasi termin H+1/H+5 & catat referensi transfer'
		}
	]);
</script>

<svelte:head>
	<title>Panel Admin — LokaTiket</title>
</svelte:head>

<div class="space-y-8">
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each queues as q (q.href)}
			<a
				href={q.href}
				class="group rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-border-strong hover:shadow-sm"
			>
				<p class="text-xs font-bold text-muted">{q.title}</p>
				<p
					class="mt-2 font-mono text-3xl font-extrabold tabular-nums {q.count > 0
						? 'text-brand'
						: 'text-ink'}"
				>
					{q.count}
				</p>
				<p class="mt-2 text-xs text-muted">{q.hint}</p>
				<p class="mt-3 text-xs font-bold text-brand group-hover:underline">Buka Antrean →</p>
			</a>
		{/each}
	</div>

	<section class="rounded-2xl border border-border bg-surface p-6">
		<div class="flex items-center justify-between gap-3">
			<div>
				<h2 class="text-base font-bold text-ink">Aktivitas Audit Terbaru</h2>
				<p class="text-xs text-muted">Catatan permanen aksi sensitif di seluruh platform.</p>
			</div>
			<a href="/admin/audit-logs" class="text-xs font-bold text-brand hover:underline">
				Lihat Semua Log →
			</a>
		</div>

		{#if data.recentAudits.length === 0}
			<div class="mt-4">
				<StateFeedback
					variant="empty"
					title="Belum ada entri audit"
					description="Setiap aksi KYC, moderasi, payout, dan perubahan tarif akan tercatat otomatis di sini."
				/>
			</div>
		{:else}
			<div class="mt-4 overflow-x-auto">
				<table class="w-full text-left text-xs">
					<thead class="border-b border-border text-muted">
						<tr>
							<th class="py-2 pr-4 font-semibold">Waktu</th>
							<th class="py-2 pr-4 font-semibold">Peran</th>
							<th class="py-2 pr-4 font-semibold">Aksi</th>
							<th class="py-2 pr-4 font-semibold">Entitas</th>
							<th class="py-2 font-semibold">IP</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-border">
						{#each data.recentAudits as log (log.id)}
							<tr>
								<td class="py-2.5 pr-4 whitespace-nowrap text-muted">
									{formatDateTime(log.created_at)}
								</td>
								<td class="py-2.5 pr-4 font-mono font-semibold uppercase text-ink">
									{log.actor_role}
								</td>
								<td class="py-2.5 pr-4 font-mono font-bold text-brand">{log.action}</td>
								<td class="py-2.5 pr-4 font-mono text-muted">
									{log.entity_type}
									{#if log.entity_id}
										<span class="text-[10px]">({log.entity_id.slice(0, 8)}…)</span>
									{/if}
								</td>
								<td class="py-2.5 font-mono text-[11px] text-muted">{log.ip_address ?? '-'}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</section>
</div>
