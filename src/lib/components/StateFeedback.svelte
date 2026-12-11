<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant: 'loading' | 'empty' | 'error';
		title: string;
		description?: string;
		action?: Snippet;
	}

	let { variant, title, description, action }: Props = $props();
</script>

<div
	class="flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-6 py-12 text-center"
	role={variant === 'error' ? 'alert' : 'status'}
>
	{#if variant === 'loading'}
		<div
			class="mb-4 h-9 w-9 animate-spin rounded-full border-3 border-border border-t-brand"
			aria-hidden="true"
		></div>
	{:else if variant === 'error'}
		<div
			class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-danger-soft text-danger"
			aria-hidden="true"
		>
			<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
				<circle cx="12" cy="12" r="9" />
				<path d="M12 8v5" stroke-linecap="round" />
				<circle cx="12" cy="16.5" r="0.8" fill="currentColor" stroke="none" />
			</svg>
		</div>
	{:else}
		<div
			class="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-subtle text-muted"
			aria-hidden="true"
		>
			<svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
				<path
					d="M4 9.5A2.5 2.5 0 0 1 6.5 7h11A2.5 2.5 0 0 1 20 9.5v1.2a1.8 1.8 0 0 0 0 3.6v1.2A2.5 2.5 0 0 1 17.5 18h-11A2.5 2.5 0 0 1 4 15.5v-1.2a1.8 1.8 0 0 0 0-3.6V9.5Z"
				/>
				<path d="M15 7.5v10" stroke-dasharray="2 2" />
			</svg>
		</div>
	{/if}

	<h3 class="text-base font-bold text-ink">{title}</h3>
	{#if description}
		<p class="mt-1.5 max-w-md text-sm text-muted">{description}</p>
	{/if}

	{#if action}
		<div class="mt-5">
			{@render action()}
		</div>
	{/if}
</div>
