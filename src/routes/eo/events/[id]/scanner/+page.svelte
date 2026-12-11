<script lang="ts">
	import { onDestroy } from 'svelte';
	import { ApiClientError, apiRequest } from '$lib/api/client';
	import type { CheckInResponse } from '$lib/types';
	import { formatDateTime } from '$lib/utils/format';
	import type { PageData } from './$types';

	interface Props {
		data: PageData;
	}

	let { data }: Props = $props();

	interface ScanOutcome {
		id: string;
		kind: 'success' | 'duplicate' | 'error';
		headline: string;
		detail: string;
		attendeeName?: string;
		attendeeEmail?: string;
		tierName?: string;
		checkedInAt?: string;
		token: string;
		scannedAt: string;
	}

	const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

	let checkedInCount = $state(0);
	let totalSold = $state(0);
	let manualToken = $state('');
	let validating = $state(false);
	let soundEnabled = $state(true);

	let cameraActive = $state(false);
	let cameraStarting = $state(false);
	let cameraError = $state<string | null>(null);

	let lastOutcome = $state<ScanOutcome | null>(null);
	let recentLogs = $state<ScanOutcome[]>([]);

	let html5QrInstance: {
		stop: () => Promise<void>;
		clear: () => void;
	} | null = null;

	let lastScannedToken = '';
	let lastScannedAtMs = 0;

	$effect(() => {
		checkedInCount = data.summary.total_checked_in;
		totalSold = data.summary.total_sold;
	});

	function playTone(kind: 'success' | 'duplicate' | 'error') {
		if (!soundEnabled || typeof window === 'undefined') return;
		try {
			const AudioCtx =
				window.AudioContext ||
				(window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
			if (!AudioCtx) return;
			const ctx = new AudioCtx();
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.connect(gain);
			gain.connect(ctx.destination);

			osc.type = kind === 'success' ? 'sine' : 'triangle';
			osc.frequency.value = kind === 'success' ? 880 : kind === 'duplicate' ? 420 : 240;
			gain.gain.value = 0.14;

			osc.start();
			osc.stop(ctx.currentTime + (kind === 'success' ? 0.16 : 0.28));
		} catch {
			// Abaikan jika browser memblokir Web Audio
		}
	}

	async function validateToken(rawValue: string) {
		const token = rawValue.trim();
		if (!token || validating) return;

		const nowMs = Date.now();
		if (token === lastScannedToken && nowMs - lastScannedAtMs < 2500) {
			return;
		}
		lastScannedToken = token;
		lastScannedAtMs = nowMs;

		if (!UUID_REGEX.test(token)) {
			const outcome: ScanOutcome = {
				id: `${nowMs}`,
				kind: 'error',
				headline: 'Format QR Tidak Valid',
				detail: 'Token QR bukan format UUIDv4 e-ticket yang sah.',
				token,
				scannedAt: new Date().toISOString()
			};
			lastOutcome = outcome;
			recentLogs = [outcome, ...recentLogs].slice(0, 10);
			playTone('error');
			return;
		}

		validating = true;
		try {
			const res = await apiRequest<CheckInResponse>('/api/v1/check-in', {
				method: 'POST',
				body: {
					event_id: data.eventId,
					qr_token: token
				}
			});

			checkedInCount += 1;
			const outcome: ScanOutcome = {
				id: `${nowMs}`,
				kind: 'success',
				headline: 'CHECK-IN BERHASIL',
				detail: res.message,
				attendeeName: res.data.attendee_name,
				attendeeEmail: res.data.attendee_email,
				tierName: res.data.tier_name,
				checkedInAt: res.data.checked_in_at,
				token,
				scannedAt: new Date().toISOString()
			};
			lastOutcome = outcome;
			recentLogs = [outcome, ...recentLogs].slice(0, 10);
			manualToken = '';
			playTone('success');
		} catch (err) {
			const isDuplicate = err instanceof ApiClientError && err.code === 'ALREADY_CHECKED_IN';
			const kind: 'duplicate' | 'error' = isDuplicate ? 'duplicate' : 'error';
			const outcome: ScanOutcome = {
				id: `${nowMs}`,
				kind,
				headline: isDuplicate ? 'TIKET SUDAH DIPAKAI' : 'TIKET TIDAK VALID',
				detail:
					err instanceof ApiClientError
						? err.detail
						: 'Gagal menghubungi server check-in. Periksa koneksi internet.',
				token,
				scannedAt: new Date().toISOString()
			};
			lastOutcome = outcome;
			recentLogs = [outcome, ...recentLogs].slice(0, 10);
			playTone(kind);
		} finally {
			validating = false;
		}
	}

	async function startCamera() {
		if (cameraActive || cameraStarting) return;
		cameraStarting = true;
		cameraError = null;

		try {
			const { Html5Qrcode } = await import('html5-qrcode');
			const scanner = new Html5Qrcode('qr-reader-region');
			await scanner.start(
				{ facingMode: 'environment' },
				{ fps: 10, qrbox: { width: 240, height: 240 } },
				(decodedText: string) => {
					void validateToken(decodedText);
				},
				() => {
					// Abaikan frame kosong tanpa QR
				}
			);
			html5QrInstance = scanner;
			cameraActive = true;
		} catch {
			cameraError =
				'Tidak dapat membuka kamera. Pastikan izin kamera diberikan (atau gunakan input kode manual di bawah).';
		} finally {
			cameraStarting = false;
		}
	}

	async function stopCamera() {
		if (!html5QrInstance) {
			cameraActive = false;
			return;
		}
		try {
			await html5QrInstance.stop();
			html5QrInstance.clear();
		} catch {
			// Abaikan jika kamera sudah berhenti
		} finally {
			html5QrInstance = null;
			cameraActive = false;
		}
	}

	async function handleManualSubmit(event: SubmitEvent) {
		event.preventDefault();
		await validateToken(manualToken);
	}

	onDestroy(() => {
		void stopCamera();
	});
</script>

<svelte:head>
	<title>QR Scanner — {data.eventTitle}</title>
</svelte:head>

<div class="min-h-[calc(100vh-4rem)] bg-ink text-white">
	<div class="mx-auto max-w-xl px-4 py-6">
		<!-- Header Gate Mode -->
		<div class="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
			<div class="min-w-0">
				<a
					href={data.user?.role === 'admin' ? '/admin' : `/eo/events/${data.eventId}`}
					class="text-xs font-semibold text-white/70 hover:text-white"
				>
					← Kembali ke Event
				</a>
				<h1 class="mt-1 truncate text-lg font-extrabold">{data.eventTitle}</h1>
			</div>

			<div class="flex items-center gap-3">
				<div class="rounded-xl bg-white/10 px-3 py-1.5 text-right">
					<p class="text-[10px] font-semibold uppercase tracking-wide text-white/70">Check-In</p>
					<p class="font-mono text-sm font-extrabold tabular-nums">
						{checkedInCount} / {totalSold}
					</p>
				</div>
				<button
					type="button"
					onclick={() => (soundEnabled = !soundEnabled)}
					class="cursor-pointer rounded-xl border border-white/20 px-2.5 py-2 text-xs font-semibold text-white/85 hover:bg-white/10"
					title="Toggle suara notifikasi"
				>
					{soundEnabled ? '🔊' : '🔇'}
				</button>
			</div>
		</div>

		<!-- Hasil Validasi Terakhir (Kontras Tinggi untuk Petugas Pintu) -->
		{#if lastOutcome}
			<div
				class="mt-5 rounded-2xl p-5 shadow-lg {lastOutcome.kind === 'success'
					? 'bg-success text-white'
					: lastOutcome.kind === 'duplicate'
						? 'bg-warning text-white'
						: 'bg-danger text-white'}"
				role="status"
			>
				<div class="flex items-start justify-between gap-2">
					<p class="text-lg font-extrabold tracking-tight">{lastOutcome.headline}</p>
					<button
						type="button"
						onclick={() => (lastOutcome = null)}
						class="cursor-pointer rounded-lg bg-black/20 px-2 py-0.5 text-xs font-bold"
					>
						Tutup
					</button>
				</div>

				{#if lastOutcome.attendeeName}
					<p class="mt-2 text-xl font-black">{lastOutcome.attendeeName}</p>
					<p class="text-sm text-white/90">
						{lastOutcome.tierName} • {lastOutcome.attendeeEmail}
					</p>
					{#if lastOutcome.checkedInAt}
						<p class="mt-1 font-mono text-xs text-white/80">
							Check-in: {formatDateTime(lastOutcome.checkedInAt)}
						</p>
					{/if}
				{:else}
					<p class="mt-1.5 text-sm font-medium text-white/95">{lastOutcome.detail}</p>
				{/if}
			</div>
		{/if}

		<!-- Area Kamera QR -->
		<section class="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4">
			<div class="mb-3 flex items-center justify-between">
				<h2 class="text-sm font-bold">Pemindai Kamera QR</h2>
				{#if cameraActive}
					<button
						type="button"
						onclick={stopCamera}
						class="cursor-pointer rounded-lg bg-danger px-3 py-1.5 text-xs font-bold text-white"
					>
						Hentikan Kamera
					</button>
				{:else}
					<button
						type="button"
						disabled={cameraStarting}
						onclick={startCamera}
						class="cursor-pointer rounded-lg bg-brand px-3.5 py-1.5 text-xs font-bold text-white hover:bg-brand-hover disabled:opacity-60"
					>
						{cameraStarting ? 'Membuka Kamera...' : 'Aktifkan Kamera'}
					</button>
				{/if}
			</div>

			{#if cameraError}
				<p class="mb-3 rounded-xl bg-danger/20 px-3.5 py-2.5 text-xs text-red-200">
					{cameraError}
				</p>
			{/if}

			<div
				id="qr-reader-region"
				class="min-h-[220px] w-full overflow-hidden rounded-xl bg-black/50"
			></div>

			{#if !cameraActive && !cameraStarting}
				<p class="mt-2.5 text-center text-xs text-white/60">
					Tekan <strong>Aktifkan Kamera</strong> untuk memindai QR Code e-ticket peserta secara
					otomatis.
				</p>
			{/if}
		</section>

		<!-- Fallback Input Kode Manual -->
		<form
			onsubmit={handleManualSubmit}
			class="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4"
		>
			<label for="manual-qr-input" class="block text-xs font-bold uppercase tracking-wide text-white/80">
				Fallback Input Kode Manual (UUIDv4)
			</label>
			<div class="mt-2 flex gap-2">
				<input
					id="manual-qr-input"
					type="text"
					required
					bind:value={manualToken}
					placeholder="550e8400-e29b-41d4-a716-446655440000"
					class="min-w-0 flex-1 rounded-xl border border-white/20 bg-black/40 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-white/40 focus:border-brand focus:outline-none"
				/>
				<button
					type="submit"
					disabled={validating}
					class="cursor-pointer rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-ink hover:bg-white/90 disabled:opacity-60"
				>
					{validating ? 'Cek...' : 'Validasi'}
				</button>
			</div>
		</form>

		<!-- Riwayat Pemindaian Sesi Ini -->
		{#if recentLogs.length > 0}
			<section class="mt-6">
				<h3 class="text-xs font-bold uppercase tracking-wide text-white/60">
					Riwayat Pemindaian Terakhir ({recentLogs.length})
				</h3>
				<div class="mt-2.5 space-y-2">
					{#each recentLogs as log (log.id)}
						<div
							class="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs"
						>
							<div class="min-w-0">
								<p class="truncate font-bold">
									{log.attendeeName ?? log.headline}
								</p>
								<p class="truncate text-[11px] text-white/65">
									{log.tierName ? `${log.tierName} • ` : ''}{log.detail}
								</p>
							</div>
							<span
								class="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase {log.kind ===
								'success'
									? 'bg-success/25 text-emerald-300'
									: log.kind === 'duplicate'
										? 'bg-warning/25 text-amber-300'
										: 'bg-danger/25 text-red-300'}"
							>
								{log.kind === 'success' ? 'OK' : log.kind === 'duplicate' ? 'DUPLIKAT' : 'GAGAL'}
							</span>
						</div>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</div>
