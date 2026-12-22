import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/svelte';
import ImageViewer, { nextFit } from './ImageViewer.svelte';

const stage = () => screen.getByRole('region', { name: 'Image viewer' });
const image = () => screen.getByRole('img', { name: 'Sample 1' });

describe('ImageViewer', () => {
	it('shows the image in a named region, fitted, with a spinner until it loads', async () => {
		const onload = vi.fn();
		render(ImageViewer, { src: '/img/1.png', alt: 'Sample 1', onload });
		expect(stage().contains(image())).toBe(true);
		expect(stage().dataset.fit).toBe('contain');
		expect(screen.getByText('Loading image')).toBeTruthy();
		await fireEvent.load(image());
		expect(screen.queryByText('Loading image')).toBeNull();
		expect(onload).toHaveBeenCalledOnce();
	});

	it('moves to the next fit on a click, and says so', async () => {
		const onfit = vi.fn();
		render(ImageViewer, { src: '/img/1.png', alt: 'Sample 1', onfit });
		await fireEvent.click(image());
		expect(stage().dataset.fit).toBe('width');
		expect((screen.getByRole('radio', { name: 'Width' }) as HTMLElement).ariaChecked).not.toBe(
			'false'
		);
		await fireEvent.click(image());
		await fireEvent.click(image());
		expect(stage().dataset.fit).toBe('contain');
		expect(onfit.mock.calls.map(([fit]) => fit)).toEqual(['width', 'actual', 'contain']);
	});

	it('changes fit from the picker', async () => {
		render(ImageViewer, { src: '/img/1.png', alt: 'Sample 1' });
		await fireEvent.click(screen.getByRole('radio', { name: '100%' }));
		expect(stage().dataset.fit).toBe('actual');
	});

	it('keeps the fit when the image changes, and scrolls back to the top', async () => {
		const { rerender } = render(ImageViewer, { src: '/img/1.png', alt: 'Sample 1' });
		await fireEvent.click(screen.getByRole('radio', { name: 'Width' }));
		stage().scrollTop = 120;
		await rerender({ src: '/img/2.png', alt: 'Sample 2' });
		expect(screen.getByRole('img', { name: 'Sample 2' })).toBeTruthy();
		expect(stage().dataset.fit).toBe('width');
		expect(stage().scrollTop).toBe(0);
	});

	it('says when an image is broken, and tries again with the next one', async () => {
		const onerror = vi.fn();
		const { rerender } = render(ImageViewer, { src: '/img/1.png', alt: 'Sample 1', onerror });
		await fireEvent.error(image());
		expect(screen.getByText('Image unavailable')).toBeTruthy();
		expect(onerror).toHaveBeenCalledOnce();
		await rerender({ src: '/img/2.png', alt: 'Sample 2' });
		expect(screen.getByRole('img', { name: 'Sample 2' })).toBeTruthy();
	});

	it('shows the empty text without an image', () => {
		render(ImageViewer, { src: null, alt: '', empty: 'No scan yet' });
		expect(screen.getByText('No scan yet')).toBeTruthy();
		expect(screen.queryByRole('img')).toBeNull();
	});

	it('leaves out the bar without controls or info', () => {
		render(ImageViewer, { src: '/img/1.png', alt: 'Sample 1', controls: false });
		expect(screen.queryByRole('radiogroup')).toBeNull();
	});

	it('cycles contain, width, actual', () => {
		expect([nextFit('contain'), nextFit('width'), nextFit('actual')]).toEqual([
			'width',
			'actual',
			'contain'
		]);
	});
});
