<script lang="ts">
	import { goto } from '$app/navigation';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import StateFeedback from '$lib/components/StateFeedback.svelte';
	import type {
		ApiErrorItem,
		AttendeeInput,
		OrderPreviewResponse,
		OrderResponse,
		PaymentMethod
	} from '$lib/types';
	import {
		formatDateShort,
		formatDateTime,
		formatRupiah,
		getCategoryLabel
	} from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	const event = $derived(data.event);
	const user = $derived(data.user);

	// Jumlah tiket terpilih per ticket_tier_id
	let quantities = $state<Record<string, number>>({});
	// Data pemegang tiket per ticket_tier_id (panjang selalu sinkron dengan quantity)
	let attendeesByTier = $state<Record<string, AttendeeInput[]>>({});
	let selectedMethod = $state<PaymentMethod | null>(null);

	// Server-side preview state
	let preview = $state<OrderPreviewResponse | null>(null);
	let previewLoading = $state(false);
	let previewError = $state<string | null>(null);

	// Checkout submission state
	let submitting = $state(false);
	let submitError = $state<string | null>(null);
	let submitFieldErrors = $state<ApiErrorItem[]>([]);
	let idempotencyKey = $state<string>('');

	const selectedItems = $derived(
		event.ticket_tiers
			.map((tier) => ({
				tier,
				quantity: quantities[tier.id] ?? 0
			}))
			.filter((entry) => entry.quantity > 0)
	);

	const totalTicketsSelected = $derived(
		selectedItems.reduce((sum, entry) => sum + entry.quantity, 0)
	);

	const estimatedSubtotal = $derived(
		selectedItems.reduce((sum, entry) => sum + entry.tier.price * entry.quantity, 0)
	);

	function generateIdempotencyKey(): string {
		if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
			return crypto.randomUUID();
		}
		return `idem-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
	}

	function setTierQuantity(tierId: string, nextQty: number, maxAvailable: number) {
		const clamped = Math.max(0, Math.min(nextQty, Math.min(20, maxAvailable)));
		quantities = { ...quantities, [tierId]: clamped };

		const existing = attendeesByTier[tierId] ?? [];
		const nextAttendees: AttendeeInput[] = [];
		for (let i = 0; i < clamped; i++) {
			if (existing[i]) {
				nextAttendees.push(existing[i]);
			} else if (i === 0 && totalTicketsSelected === 0 && user) {
				nextAttendees.push({ name: user.name, email: user.email });
			} else {
				nextAttendees.push({ name: '', email: '' });
			}
		}
		attendeesByTier = { ...attendeesByTier, [tierId]: nextAttendees };
		submitError = null;
		submitFieldErrors = [];
		idempotencyKey = generateIdempotencyKey();
	}

	function updateAttendee(tierId: string, index: number, field: 'name' | 'email', value: string) {
		const list = [...(attendeesByTier[tierId] ?? [])];
		if (!list[index]) return;
		list[index] = { ...list[index], [field]: value };
		attendeesByTier = { ...attendeesByTier, [tierId]: list };
	}

	function fillAttendeeWithAccount(tierId: string, index: number) {
		if (!user) return;
		const list = [...(attendeesByTier[tierId] ?? [])];
		if (!list[index]) return;
		list[index] = { name: user.name, email: user.email };
		attendeesByTier = { ...attendeesByTier, [tierId]: list };
	}

	function selectPaymentMethod(code: PaymentMethod) {
		selectedMethod = code;
		submitError = null;
		idempotencyKey = generateIdempotencyKey();
	}

	// Sinkronisasi pratinjau biaya dari backend (POST /api/v1/orders/preview)
	$effect(() => {
		const currentItems = selectedItems.map((entry) => ({
			ticket_tier_id: entry.tier.id,
			quantity: entry.quantity
		}));
		const method = selectedMethod;
		const currentEventId = event.id;
		const isLoggedIn = Boolean(user);

		if (!isLoggedIn || currentItems.length === 0) {
			preview = null;
			previewError = null;
			previewLoading = false;
			return;
		}

		const controller = new AbortController();
		previewLoading = true;
		previewError = null;

		apiRequest<OrderPreviewResponse>('/api/v1/orders/preview', {
			method: 'POST',
			body: {
				event_id: currentEventId,
				payment_method: method,
				items: currentItems
			},
			signal: controller.signal
		})
			.then((res) => {
				preview = res.data;
				const availableCodes = res.data.available_payment_methods.map((m) => m.code);
				if (availableCodes.length > 0 && (!method || !availableCodes.includes(method))) {
					selectedMethod = availableCodes[0];
				}
			})
			.catch((err) => {
				if (controller.signal.aborted) return;
				if (err instanceof ApiClientError) {
					// Jika metode yang dipilih tidak valid lagi (mis. VA < 25rb), fallback ke null agar backend pilihkan
					if (err.code === 'VA_MIN_AMOUNT_NOT_MET' || err.code === 'INVALID_PAYMENT_METHOD') {
						selectedMethod = null;
						return;
					}
					previewError = err.detail;
				} else {
					previewError = 'Gagal menghitung pratinjau biaya.';
				}
			})
			.finally(() => {
				if (!controller.signal.aborted) {
					previewLoading = false;
				}
			});

		return () => {
			controller.abort();
		};
	});

	async function handleCheckout(submitEvent: SubmitEvent) {
		submitEvent.preventDefault();
		if (submitting || !user || selectedItems.length === 0) return;

		const paymentMethod = selectedMethod ?? preview?.available_payment_methods[0]?.code;
		if (!paymentMethod) {
			submitError = 'Pilih metode pembayaran terlebih dahulu.';
			return;
		}

		// Validasi lokal peserta sebelum kirim ke server
		const payloadItems = selectedItems.map((entry) => {
			const attendees = (attendeesByTier[entry.tier.id] ?? []).map((a) => ({
				name: a.name.trim(),
				email: a.email.trim()
			}));
			return {
				ticket_tier_id: entry.tier.id,
				quantity: entry.quantity,
				attendees
			};
		});

		for (const item of payloadItems) {
			if (item.attendees.length !== item.quantity) {
				submitError = 'Lengkapi data seluruh pemegang tiket terlebih dahulu.';
				return;
			}
			for (const attendee of item.attendees) {
				if (attendee.name.length < 2 || !attendee.email.includes('@')) {
					submitError = 'Pastikan nama (min. 2 huruf) dan email setiap pemegang tiket valid.';
					return;
				}
			}
		}

		if (!idempotencyKey) {
			idempotencyKey = generateIdempotencyKey();
		}

		submitting = true;
		submitError = null;
		submitFieldErrors = [];

		try {
			const res = await apiRequest<OrderResponse>('/api/v1/orders', {
				method: 'POST',
				headers: { 'Idempotency-Key': idempotencyKey },
				body: {
					event_id: event.id,
					payment_method: paymentMethod,
					items: payloadItems
				}
			});

			await goto(`/orders/${encodeURIComponent(res.data.order_code)}`);
		} catch (err) {
			if (err instanceof ApiClientError) {
				submitError = err.detail;
				submitFieldErrors = err.errors;
			} else {
				submitError = 'Gagal membuat pesanan. Silakan coba lagi.';
			}
		} finally {
			submitting = false;
		}
	}
</script>

<svelte:head>
	<title>{event.title} — LokaTiket</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
	<nav class="mb-6 flex items-center gap-2 text-xs font-semibold text-muted" aria-label="Breadcrumb">
		<a href="/" class="hover:text-ink">Jelajah Event</a>
		<span aria-hidden="true">/</span>
		<span class="truncate text-ink">{event.title}</span>
	</nav>

	<form onsubmit={handleCheckout} class="grid grid-cols-1 gap-8 lg:grid-cols-12">
		<!-- Kolom Kiri: Detail Event, Pilih Tier, & Data Peserta -->
		<div class="space-y-6 lg:col-span-7">
			<article class="overflow-hidden rounded-2xl border border-border bg-surface">
				<div class="relative aspect-[16/8] w-full overflow-hidden bg-surface-subtle">
					{#if event.banner_url}
						<img src={event.banner_url} alt={event.title} class="h-full w-full object-cover" />
					{:else}
						<div
							class="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink via-[#222733] to-[#3c2420] p-6 text-white sm:p-8"
						>
							<span
								class="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide uppercase"
							>
								{getCategoryLabel(event.category)}
							</span>
							<h1 class="text-2xl font-extrabold tracking-tight sm:text-3xl">{event.title}</h1>
						</div>
					{/if}
				</div>

				<div class="p-6">
					<div class="flex flex-wrap items-center gap-2">
						<span
							class="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand"
						>
							{getCategoryLabel(event.category)}
						</span>
						<span class="rounded-full bg-surface-subtle px-3 py-1 text-xs font-semibold text-muted">
							Penyelenggara: {event.organizer.organization_name}
						</span>
					</div>

					<h1 class="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">{event.title}</h1>

					<div class="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border bg-canvas p-4 sm:grid-cols-2">
						<div>
							<p class="text-xs font-semibold uppercase tracking-wide text-muted">Jadwal Acara</p>
							<p class="mt-1 text-sm font-semibold text-ink">{formatDateTime(event.start_time)}</p>
							<p class="text-xs text-muted">s/d {formatDateTime(event.end_time)}</p>
						</div>
						<div>
							<p class="text-xs font-semibold uppercase tracking-wide text-muted">Lokasi</p>
							<p class="mt-1 text-sm font-semibold text-ink">{event.venue_name}</p>
							<p class="text-xs text-muted">{event.city}</p>
						</div>
					</div>

					<div class="mt-6">
						<h2 class="text-base font-bold text-ink">Tentang Acara</h2>
						<p class="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">
							{event.description}
						</p>
					</div>
				</div>
			</article>

			<!-- Pemilihan Kategori Tiket -->
			<section class="rounded-2xl border border-border bg-surface p-6">
				<div class="flex flex-wrap items-center justify-between gap-2">
					<div>
						<h2 class="text-lg font-bold text-ink">Pilih Kategori Tiket</h2>
						<p class="text-xs text-muted">
							{event.fee_model === 'buyer_pays'
								? 'Biaya layanan platform ditanggung pembeli dan ditampilkan transparan sebelum bayar.'
								: 'Biaya layanan platform sudah ditanggung penyelenggara (EO).'}
						</p>
					</div>
				</div>

				{#if event.ticket_tiers.length === 0}
					<div class="mt-4">
						<StateFeedback
							variant="empty"
							title="Belum ada kategori tiket tersedia"
							description="Penyelenggara belum membuka kategori tiket untuk acara ini."
						/>
					</div>
				{:else}
					<div class="mt-4 space-y-3">
						{#each event.ticket_tiers as tier (tier.id)}
							{@const qty = quantities[tier.id] ?? 0}
							{@const maxSelectable = Math.min(20, tier.quota_available)}
							{@const disabled = !tier.is_on_sale || tier.quota_available <= 0}
							<div
								class="rounded-xl border p-4 transition {qty > 0
									? 'border-brand bg-brand-soft/25'
									: 'border-border bg-canvas/60'}"
							>
								<div class="flex flex-wrap items-start justify-between gap-4">
									<div class="min-w-0 flex-1">
										<div class="flex flex-wrap items-center gap-2">
											<h3 class="text-base font-bold text-ink">{tier.name}</h3>
											{#if !tier.is_on_sale}
												<span
													class="rounded-full bg-surface-subtle px-2 py-0.5 text-[11px] font-semibold text-muted"
												>
													Penjualan Belum/Sudah Ditutup
												</span>
											{:else if tier.quota_available <= 0}
												<span
													class="rounded-full bg-danger-soft px-2 py-0.5 text-[11px] font-semibold text-danger"
												>
													Habis Terjual
												</span>
											{:else if tier.quota_available <= 10}
												<span
													class="rounded-full bg-warning-soft px-2 py-0.5 text-[11px] font-semibold text-warning"
												>
													Tersisa {tier.quota_available} tiket
												</span>
											{/if}
										</div>

										<p class="mt-1 font-mono text-base font-bold tabular-nums text-ink">
											{formatRupiah(tier.price, { freeLabel: true })}
										</p>
										<p class="mt-1 text-xs text-muted">
											Penjualan: {formatDateShort(tier.sales_start)} – {formatDateShort(
												tier.sales_end
											)} • Sisa kuota {tier.quota_available} / {tier.quota_total}
										</p>
									</div>

									<div class="flex items-center gap-2">
										<button
											type="button"
											disabled={disabled || qty <= 0}
											onclick={() => setTierQuantity(tier.id, qty - 1, tier.quota_available)}
											class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-base font-bold text-ink transition hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40"
											aria-label="Kurangi jumlah {tier.name}"
										>
											−
										</button>
										<span class="w-8 text-center font-mono text-sm font-bold tabular-nums text-ink">
											{qty}
										</span>
										<button
											type="button"
											disabled={disabled || qty >= maxSelectable}
											onclick={() => setTierQuantity(tier.id, qty + 1, tier.quota_available)}
											class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-base font-bold text-ink transition hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40"
											aria-label="Tambah jumlah {tier.name}"
										>
											+
										</button>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</section>

			<!-- Form Data Pemegang Tiket -->
			{#if user && selectedItems.length > 0}
				<section class="rounded-2xl border border-border bg-surface p-6">
					<h2 class="text-lg font-bold text-ink">Data Pemegang E-Ticket</h2>
					<p class="mt-0.5 text-xs text-muted">
						Nama &amp; email peserta akan tercantum pada e-ticket QR dan divalidasi saat check-in.
					</p>

					<div class="mt-5 space-y-6">
						{#each selectedItems as entry (entry.tier.id)}
							<div class="space-y-3">
								<h3 class="text-sm font-bold text-ink">
									{entry.tier.name} ({entry.quantity} tiket)
								</h3>
								{#each attendeesByTier[entry.tier.id] ?? [] as attendee, idx (`${entry.tier.id}-${idx}`)}
									<div class="rounded-xl border border-border bg-canvas p-4">
										<div class="mb-3 flex items-center justify-between">
											<span class="text-xs font-bold uppercase tracking-wide text-muted">
												Pemegang Tiket #{idx + 1}
											</span>
											<button
												type="button"
												onclick={() => fillAttendeeWithAccount(entry.tier.id, idx)}
												class="cursor-pointer text-xs font-semibold text-brand hover:underline"
											>
												Isi pakai data akun saya
											</button>
										</div>

										<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
											<div>
												<label
													for="att-name-{entry.tier.id}-{idx}"
													class="block text-xs font-semibold text-ink"
												>
													Nama Lengkap
												</label>
												<input
													id="att-name-{entry.tier.id}-{idx}"
													type="text"
													required
													minlength={2}
													maxlength={150}
													value={attendee.name}
													oninput={(e) =>
														updateAttendee(
															entry.tier.id,
															idx,
															'name',
															(e.currentTarget as HTMLInputElement).value
														)}
													placeholder="Budi Santoso"
													class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
												/>
											</div>
											<div>
												<label
													for="att-email-{entry.tier.id}-{idx}"
													class="block text-xs font-semibold text-ink"
												>
													Email Peserta
												</label>
												<input
													id="att-email-{entry.tier.id}-{idx}"
													type="email"
													required
													value={attendee.email}
													oninput={(e) =>
														updateAttendee(
															entry.tier.id,
															idx,
															'email',
															(e.currentTarget as HTMLInputElement).value
														)}
													placeholder="peserta@email.com"
													class="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none"
												/>
											</div>
										</div>
									</div>
								{/each}
							</div>
						{/each}
					</div>
				</section>
			{/if}
		</div>

		<!-- Kolom Kanan: Ringkasan Pesanan & Metode Bayar -->
		<aside class="lg:col-span-5">
			<div class="sticky top-22 rounded-2xl border border-border bg-surface p-6 shadow-xs">
				<h2 class="text-lg font-bold text-ink">Ringkasan Pesanan</h2>

				{#if selectedItems.length === 0}
					<p class="mt-3 text-sm text-muted">
						Pilih minimal 1 tiket di sebelah kiri untuk melihat rincian biaya dan metode pembayaran.
					</p>
				{:else}
					<ul class="mt-4 space-y-2.5 text-sm">
						{#each selectedItems as entry (entry.tier.id)}
							<li class="flex items-center justify-between gap-3">
								<span class="text-muted">
									{entry.tier.name} × <strong class="text-ink">{entry.quantity}</strong>
								</span>
								<span class="font-mono font-semibold tabular-nums text-ink">
									{formatRupiah(entry.tier.price * entry.quantity, { freeLabel: true })}
								</span>
							</li>
						{/each}
					</ul>

					{#if !user}
						<div class="ticket-divider mt-5 pt-5">
							<div class="flex items-center justify-between text-base font-bold text-ink">
								<span>Estimasi Subtotal</span>
								<span class="font-mono tabular-nums">
									{formatRupiah(estimatedSubtotal, { freeLabel: true })}
								</span>
							</div>
							<p class="mt-2 text-xs text-muted">
								Masuk terlebih dahulu untuk melihat simulasi biaya layanan, memilih kanal pembayaran,
								dan mengunci kuota selama 15 menit.
							</p>
							<a
								href="/login?next={encodeURIComponent(`/events/${event.slug}`)}"
								class="mt-4 block w-full rounded-xl bg-brand px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-hover"
							>
								Masuk untuk Melanjutkan Checkout
							</a>
						</div>
					{:else}
						<!-- Metode Pembayaran dari Server -->
						{#if previewError}
							<div
								class="mt-4 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-2.5 text-xs font-medium text-danger"
								role="alert"
							>
								{previewError}
							</div>
						{/if}

						{#if preview}
							<div class="mt-5 border-t border-border pt-4">
								<p class="text-xs font-bold uppercase tracking-wide text-muted">
									Metode Pembayaran
								</p>
								<div class="mt-2.5 space-y-2">
									{#each preview.available_payment_methods as option (option.code)}
										{@const active = selectedMethod === option.code}
										<label
											class="flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition {active
												? 'border-brand bg-brand-soft/40 text-ink'
												: 'border-border bg-canvas text-ink hover:border-border-strong'}"
										>
											<span class="flex items-center gap-2.5">
												<input
													type="radio"
													name="payment_method"
													value={option.code}
													checked={active}
													onchange={() => selectPaymentMethod(option.code)}
													class="accent-brand"
												/>
												<span class="font-semibold">{option.label}</span>
											</span>
											<span class="font-mono text-xs tabular-nums text-muted">
												{option.estimated_pg_fee === 0
													? 'Rp 0'
													: `+${formatRupiah(option.estimated_pg_fee)}`}
											</span>
										</label>
									{/each}
								</div>
								{#if preview.subtotal_amount > 0 && !preview.available_payment_methods.some((m) => m.code.startsWith('va_'))}
									<p class="mt-2 text-[11px] text-muted">
										Virtual Account otomatis tersedia untuk nilai transaksi minimal Rp 25.000.
									</p>
								{/if}
							</div>

							<!-- Rincian Biaya Deterministik Server -->
							<div class="ticket-divider mt-5 space-y-2 pt-5 text-sm">
								<div class="flex items-center justify-between text-muted">
									<span>Subtotal Tiket ({totalTicketsSelected})</span>
									<span class="font-mono tabular-nums text-ink">
										{formatRupiah(preview.subtotal_amount)}
									</span>
								</div>
								<div class="flex items-center justify-between text-muted">
									<span>
										Biaya Layanan
										{#if preview.fee_model === 'eo_absorbs' && preview.subtotal_amount > 0}
											<span class="text-[11px]">(Ditanggung EO)</span>
										{/if}
									</span>
									<span class="font-mono tabular-nums text-ink">
										{preview.fee_model === 'eo_absorbs'
											? 'Rp 0'
											: formatRupiah(preview.platform_fee)}
									</span>
								</div>
								<div class="flex items-center justify-between text-muted">
									<span>Biaya Pembayaran (PG)</span>
									<span class="font-mono tabular-nums text-ink">
										{formatRupiah(preview.pg_fee)}
									</span>
								</div>

								<div class="flex items-center justify-between border-t border-border pt-3 text-base font-extrabold text-ink">
									<span>Total Bayar</span>
									<span class="font-mono text-lg tabular-nums text-brand">
										{formatRupiah(preview.total_amount, { freeLabel: true })}
									</span>
								</div>
							</div>
						{:else if previewLoading}
							<div class="mt-5 flex items-center gap-2 text-xs text-muted">
								<span
									class="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-brand"
								></span>
								Menghitung rincian biaya dari server...
							</div>
						{/if}

						{#if submitError}
							<div
								class="mt-4 rounded-xl border border-danger/25 bg-danger-soft px-3.5 py-2.5 text-xs text-danger"
								role="alert"
							>
								<p class="font-semibold">{submitError}</p>
								{#if submitFieldErrors.length > 0}
									<ul class="mt-1 list-disc pl-4">
										{#each submitFieldErrors as item (`${item.field}-${item.message}`)}
											<li><strong>{item.field}</strong>: {item.message}</li>
										{/each}
									</ul>
								{/if}
							</div>
						{/if}

						<button
							type="submit"
							disabled={submitting || previewLoading || !preview}
							class="mt-5 w-full cursor-pointer rounded-xl bg-brand px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
						>
							{#if submitting}
								Mengunci Kuota &amp; Membuat Invoice...
							{:else if preview && preview.total_amount === 0}
								Klaim E-Ticket Gratis
							{:else}
								Kunci Tiket &amp; Lanjut Bayar (15 Menit)
							{/if}
						</button>
						<p class="mt-2.5 text-center text-[11px] text-muted">
							Kuota tiket akan dikunci khusus untuk Anda selama 15 menit setelah invoice terbit.
						</p>
					{/if}
				{/if}
			</div>
		</aside>
	</form>
</div>
