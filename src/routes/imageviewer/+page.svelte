<script lang="ts">
	import { Button, ImageViewer, PageHeader, Switch, type ImageFit } from '#lib';
	import { thumb } from '../thumbs.js';

	const shapes = [
		[2400, 1350],
		[1400, 2600],
		[600, 400]
	];
	const scans = shapes.map(([w, h], i) => ({
		src: thumb(i + 60, w, h),
		alt: `Scan ${i + 1}`,
		width: w,
		height: h
	}));

	let index = $state(0);
	let fit = $state<ImageFit>('contain');
	let missing = $state(false);
	let broken = $state(false);
	const scan = $derived(scans[index]);
	const src = $derived(missing ? null : broken ? '/missing.png' : scan.src);
</script>

<svelte:head><title>ImageViewer · darksite</title></svelte:head>
<PageHeader title="ImageViewer">
	{#snippet actions()}
		<Switch label="No image" bind:checked={missing} />
		<Switch label="Broken" bind:checked={broken} />
	{/snippet}
</PageHeader>
<div class="demo">
	<p>
		Step through the scans: the fit stays. Click the image to move to the next fit, toward the point
		clicked.
	</p>
	<div class="step">
		<Button disabled={index === 0} onclick={() => (index -= 1)}>Previous</Button>
		<Button disabled={index === scans.length - 1} onclick={() => (index += 1)}>Next</Button>
	</div>
	<div class="frame">
		<ImageViewer
			{src}
			alt={scan.alt}
			width={scan.width}
			height={scan.height}
			bind:fit
			preload={scans.map((s) => s.src)}
		>
			{#snippet info()}{scan.alt} · {scan.width} × {scan.height}{/snippet}
		</ImageViewer>
	</div>
</div>

<style>
	.demo {
		display: grid;
		gap: 16px;
	}
	.demo p {
		margin: 0;
		color: var(--ds-text-2);
	}
	.step {
		display: flex;
		gap: 8px;
	}
	.frame {
		height: 480px;
		border: 1px solid var(--ds-border-subtle);
		border-radius: var(--ds-radius-md);
		overflow: hidden;
	}
</style>
