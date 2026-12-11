<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} — LokaTiket</title>
</svelte:head>

<section class="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
	<span class="font-mono text-sm font-semibold text-brand">ERROR {page.status}</span>
	<h1 class="mt-2 text-3xl font-extrabold text-ink">
		{page.status === 404 ? 'Halaman tidak ditemukan' : 'Terjadi kendala pada halaman ini'}
	</h1>
	<p class="mt-2 text-sm text-muted">
		{page.error?.message ?? 'Silakan kembali ke halaman utama atau coba muat ulang.'}
	</p>
	<a
		href="/"
		class="mt-6 inline-flex rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink/90"
	>
		Kembali ke Katalog Event
	</a>
</section>
