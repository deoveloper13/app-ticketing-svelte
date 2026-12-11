<script lang="ts">
	import { getStatusMeta, type BadgeTone } from '$lib/utils/format';

	interface Props {
		status: string;
		label?: string;
		tone?: BadgeTone;
	}

	let { status, label, tone }: Props = $props();

	const meta = $derived(getStatusMeta(status));
	const resolvedLabel = $derived(label ?? meta.label);
	const resolvedTone = $derived(tone ?? meta.tone);

	const toneClasses: Record<BadgeTone, string> = {
		neutral: 'bg-surface-subtle text-muted border-border',
		brand: 'bg-brand-soft text-brand border-brand/20',
		success: 'bg-success-soft text-success border-success/20',
		warning: 'bg-warning-soft text-warning border-warning/20',
		danger: 'bg-danger-soft text-danger border-danger/20'
	};
</script>

<span
	class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight {toneClasses[
		resolvedTone
	]}"
>
	{resolvedLabel}
</span>
