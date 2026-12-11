<script lang="ts">
	interface Props {
		value: string;
		size?: number;
		alt?: string;
	}

	let { value, size = 180, alt = 'QR Code E-Ticket' }: Props = $props();

	let dataUrl = $state<string | null>(null);
	let renderError = $state(false);

	$effect(() => {
		const token = value;
		const px = size;
		let cancelled = false;

		renderError = false;
		import('qrcode')
			.then(({ default: QRCode }) =>
				QRCode.toDataURL(token, {
					width: px * 2,
					margin: 2,
					errorCorrectionLevel: 'M',
					color: {
						dark: '#111318',
						light: '#FFFFFF'
					}
				})
			)
			.then((url) => {
				if (!cancelled) {
					dataUrl = url;
				}
			})
			.catch(() => {
				if (!cancelled) {
					renderError = true;
				}
			});

		return () => {
			cancelled = true;
		};
	});
</script>

<div
	class="inline-flex items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-2"
	style="width: {size + 16}px; height: {size + 16}px;"
>
	{#if renderError}
		<p class="px-2 text-center text-xs font-medium text-danger">Gagal merender QR</p>
	{:else if dataUrl}
		<img src={dataUrl} {alt} width={size} height={size} class="block h-full w-full object-contain" />
	{:else}
		<div class="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-brand"></div>
	{/if}
</div>
