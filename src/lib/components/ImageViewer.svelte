<!--
@component
ImageViewer — one large image inside the page, beside the controls that act on it: a scan to
check, a page to read, a contact sheet to judge. It fills its container's height and shows one
image at a time; the page owns which one. Full screen, with its own stepping, is a `Lightbox`.

Three fits: `contain` (all of it, never upscaled), `width` (the full width, scrolls down) and
`actual` (100%, scrolls both ways). The fit is the viewer's choice and **stays when `src`
changes**, so a run of images is read at one zoom; only the scroll position goes back to the top.
A click moves to the next fit, toward the point clicked.

- `src` (none shows the `empty` text), `alt`, `width?`, `height?` (the image's own size, reserves
  the box), `fit` (bindable, default `contain`), `label` (the region's name, default "Image
  viewer"), `controls` (default true: the fit picker under the image), `preload` (image URLs to
  fetch ahead of time), `empty` (text for no image, default "No image"), `info` snippet (beside
  the fit picker), `onfit(fit)`, `onload()`, `onerror()`, `class`.
- It has no hotkeys of its own: bind `fit` and set it from the page's key table. While the image
  is larger than the stage the stage is focusable, and the arrow keys scroll it.
-->
<script lang="ts" module>
	export type ImageFit = 'contain' | 'width' | 'actual';

	export const IMAGE_FITS: readonly ImageFit[] = ['contain', 'width', 'actual'];

	/** The fit a click moves to: contain, width, actual, and around again. */
	export function nextFit(fit: ImageFit): ImageFit {
		return IMAGE_FITS[(IMAGE_FITS.indexOf(fit) + 1) % IMAGE_FITS.length];
	}
</script>

<script lang="ts">
	import { tick, untrack, type Snippet } from 'svelte';
	import ImageOff from '@lucide/svelte/icons/image-off';

	import { strings } from '../strings.svelte.js';
	import SegmentedControl from './SegmentedControl.svelte';
	import Spinner from './Spinner.svelte';

	interface Props {
		src?: string | null;
		alt: string;
		width?: number;
		height?: number;
		fit?: ImageFit;
		label?: string;
		controls?: boolean;
		preload?: readonly string[];
		empty?: string;
		info?: Snippet;
		onfit?: (fit: ImageFit) => void;
		onload?: () => void;
		onerror?: () => void;
		class?: string;
	}

	let {
		src,
		alt,
		width,
		height,
		fit = $bindable('contain'),
		label = strings.imageViewer,
		controls = true,
		preload = [],
		empty = strings.noImage,
		info,
		onfit,
		onload,
		onerror,
		class: className = ''
	}: Props = $props();

	let stage: HTMLDivElement | undefined = $state();
	let img: HTMLImageElement | undefined = $state();
	let loaded = $state(false);
	let failed = $state(false);
	let overflows = $state(false);

	const options = $derived([
		{ value: 'contain' as const, label: strings.fitContain },
		{ value: 'width' as const, label: strings.fitWidth },
		{ value: 'actual' as const, label: strings.fitActual }
	]);

	// A new image starts at its top left, at the fit already chosen.
	$effect.pre(() => {
		void src;
		untrack(() => {
			loaded = false;
			failed = false;
			if (stage) {
				stage.scrollTop = 0;
				stage.scrollLeft = 0;
			}
		});
	});

	function measure() {
		if (!stage) return;
		overflows =
			fit !== 'contain' &&
			(stage.scrollHeight > stage.clientHeight || stage.scrollWidth > stage.clientWidth);
	}

	$effect(() => {
		void fit;
		void loaded;
		void failed;
		measure();
	});

	function watchSize(node: HTMLElement) {
		if (typeof ResizeObserver === 'undefined') return;
		const observer = new ResizeObserver(measure);
		observer.observe(node);
		return () => observer.disconnect();
	}

	/** The next fit, keeping the image's point under the pointer where it is. */
	async function onclick(event: MouseEvent) {
		if (!stage || !img) return;
		const image = img.getBoundingClientRect();
		const box = stage.getBoundingClientRect();
		const fx = image.width ? (event.clientX - image.left) / image.width : 0.5;
		const fy = image.height ? (event.clientY - image.top) / image.height : 0;
		fit = nextFit(fit);
		onfit?.(fit);
		await tick();
		if (!stage || !img) return;
		stage.scrollLeft = img.offsetLeft + fx * img.offsetWidth - (event.clientX - box.left);
		stage.scrollTop = img.offsetTop + fy * img.offsetHeight - (event.clientY - box.top);
	}

	// The last few preloaded images are held, so the browser keeps them decoded.
	const held = new Map<string, HTMLImageElement>();
	$effect(() => {
		if (typeof Image === 'undefined') return;
		for (const url of preload) {
			if (held.has(url)) continue;
			const ahead = new Image();
			ahead.decoding = 'async';
			ahead.src = url;
			held.set(url, ahead);
		}
		for (const url of held.keys()) {
			if (held.size <= preload.length + 4) break;
			if (!preload.includes(url)) held.delete(url);
		}
	});
</script>

<div class="ds-image-viewer {className}">
	<!-- The click is a pointer shortcut for the fit picker, which is the keyboard's way in. -->
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		bind:this={stage}
		class="stage"
		role="region"
		aria-label={label}
		data-fit={fit}
		tabindex={overflows ? 0 : undefined}
		{@attach watchSize}
	>
		{#if !src}
			<p class="note">{empty}</p>
		{:else if failed}
			<p class="note"><ImageOff size={24} aria-hidden="true" />{strings.imageUnavailable}</p>
		{:else}
			{#key src}
				<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
				<img
					bind:this={img}
					{src}
					{alt}
					{width}
					{height}
					draggable="false"
					{onclick}
					onload={() => {
						loaded = true;
						onload?.();
					}}
					onerror={() => {
						failed = true;
						onerror?.();
					}}
				/>
			{/key}
			{#if !loaded}
				<span class="loading"><Spinner size={24} label={strings.loadingImage} /></span>
			{/if}
		{/if}
	</div>
	{#if controls || info}
		<div class="bar">
			<div class="info">{@render info?.()}</div>
			{#if controls}
				<SegmentedControl
					{options}
					bind:value={fit}
					onchange={(value) => onfit?.(value)}
					label={strings.imageFit}
					size="dense"
				/>
			{/if}
		</div>
	{/if}
</div>

<style>
	.ds-image-viewer {
		display: grid;
		grid-template-rows: minmax(0, 1fr) auto;
		min-width: 0;
		min-height: 0;
		height: 100%;
		background: var(--ds-bg-0);
		color: var(--ds-text-1);
	}
	.stage {
		position: relative;
		min-width: 0;
		min-height: 0;
		overflow: auto;
	}
	.stage[data-fit='contain'] {
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1fr);
		place-items: center;
		overflow: hidden;
	}
	.stage:focus-visible {
		outline-offset: -2px;
	}
	img {
		display: block;
		height: auto;
		cursor: zoom-in;
		-webkit-user-drag: none;
	}
	[data-fit='contain'] img {
		width: auto;
		max-width: 100%;
		max-height: 100%;
		object-fit: contain;
	}
	[data-fit='width'] img {
		width: 100%;
	}
	[data-fit='actual'] img {
		width: auto;
		max-width: none;
		margin-inline: auto;
		cursor: zoom-out;
	}
	.loading {
		position: absolute;
		inset: 0;
		display: grid;
		place-items: center;
		pointer-events: none;
	}
	.note {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		min-height: 100%;
		margin: 0;
		padding: 16px;
		color: var(--ds-text-2);
		font-size: var(--ds-text-sm);
		text-align: center;
	}
	.bar {
		display: flex;
		align-items: center;
		gap: 12px;
		min-width: 0;
		padding: 6px 8px;
		border-top: 1px solid var(--ds-border-subtle);
		background: var(--ds-bg-1);
	}
	.info {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
		color: var(--ds-text-2);
		font-size: var(--ds-text-sm);
		line-height: var(--ds-lh-sm);
	}
</style>
