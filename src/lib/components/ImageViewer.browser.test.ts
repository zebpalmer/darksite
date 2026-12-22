// The image viewer in a real browser (Chromium): sizes, scrolling and focus.
import '../tokens.css';
import '../base.css';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render, screen } from '@testing-library/svelte';
import ImageViewer from './ImageViewer.svelte';

const settle = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
const svg = (w: number, h: number, id = 0) =>
	`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" data-id="${id}"><rect width="100%" height="100%" fill="gray"/></svg>`)}`;

async function show(props: Record<string, unknown>) {
	const target = document.createElement('div');
	target.style.cssText = 'width: 600px; height: 400px';
	document.body.append(target);
	const loaded = new Promise<void>((resolve) => {
		render(ImageViewer, { target, props: { alt: 'Scan', onload: resolve, ...props } as never });
	});
	await loaded;
	await settle();
	return { stage: screen.getByRole('region'), img: screen.getByRole('img') };
}

describe('ImageViewer in a browser', () => {
	it('contains a large image whole, with nothing to scroll or focus', async () => {
		const { stage, img } = await show({ src: svg(2000, 3000) });
		const box = img.getBoundingClientRect();
		expect(box.height).toBeLessThanOrEqual(stage.clientHeight + 0.5);
		expect(box.width / box.height).toBeCloseTo(2 / 3, 1);
		expect(stage.hasAttribute('tabindex')).toBe(false);
	});

	it('never upscales a small image', async () => {
		const { img } = await show({ src: svg(120, 80) });
		expect(img.getBoundingClientRect().width).toBeCloseTo(120, 0);
	});

	it('fills the width, takes focus and scrolls with the keyboard', async () => {
		const { stage, img } = await show({ src: svg(1200, 3600), fit: 'width' });
		expect(img.getBoundingClientRect().width).toBeCloseTo(stage.clientWidth, 0);
		expect(stage.tabIndex).toBe(0);
		stage.focus();
		await userEvent.keyboard('{PageDown}');
		await expect.poll(() => stage.scrollTop).toBeGreaterThan(0);
	});

	it('zooms toward the point clicked', async () => {
		const { stage, img } = await show({ src: svg(1200, 3600), fit: 'width' });
		const before = img.getBoundingClientRect();
		const box = stage.getBoundingClientRect();
		const [x, y] = [box.left + 300, box.top + 200];
		const point = [(x - before.left) / before.width, (y - before.top) / before.height];
		img.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x, clientY: y }));
		await settle();
		const after = img.getBoundingClientRect();
		expect(after.width).toBeCloseTo(1200, 0);
		expect((x - after.left) / after.width).toBeCloseTo(point[0], 2);
		expect((y - after.top) / after.height).toBeCloseTo(point[1], 2);
	});
});
