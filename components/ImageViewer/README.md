# ImageViewer

One large image **inside the page**, beside the controls that act on it: a scan to check, a page to
read, a contact sheet to judge. It shows one image at a time and the page owns which one. For a full
screen viewer with its own stepping, opened from thumbnails, use a `Lightbox`.

```svelte
<ImageViewer src={sheet.url} alt="Sheet for {record.name}" bind:fit preload={nextUrls}>
	{#snippet info()}{sheet.name}{/snippet}
</ImageViewer>
```

## Layout

- **Stage** (`ds-bg-0`): the image. It fills the container's height, so the container needs one: a
  grid or flex cell with `min-height: 0`, or a fixed height.
- **Bar** (`ds-bg-1`): the `info` snippet, then the fit picker. `controls={false}` with no `info`
  leaves only the stage.

## Fit

| Fit | Label | Shows |
|---|---|---|
| `contain` | Fit | The whole image, never upscaled past its natural size |
| `width` | Width | The full width of the stage; scrolls down |
| `actual` | 100% | The natural size; scrolls both ways |

- **The fit stays when `src` changes.** A run of images is read at one zoom. The scroll position
  goes back to the top left.
- **A click** on the image moves to the next fit, and the point clicked stays under the pointer.
- `fit` is bindable, so the page can remember it.

## States

- **Loading:** a spinner over the stage until the image is in.
- **Broken:** "Image unavailable" with an icon.
- **No `src`:** the `empty` text, "No image" by default. When there is something to do about it,
  render an `EmptyState` in the viewer's place instead.

## Keys and accessibility

- **No hotkeys of its own.** A page with a key table sets `fit` from it: `fit = nextFit(fit)`.
- The stage is a named region. While the image is larger than the stage it takes focus, and the
  arrow keys, Page Up and Page Down scroll it.
- The fit picker is a `SegmentedControl`: the keyboard's way to what a click does.

## What the consumer provides

`src`, `alt`, `width` and `height` (the image's own size, to reserve its box), `fit` (bindable),
`label` (the region's name, default "Image viewer"), `controls`, `preload` (image URLs to fetch
ahead of time), `empty`, `info` snippet, `onfit(fit)`, `onload()`, `onerror()`, `class`.

## Don't

- Don't step through images inside it. The page's previous and next controls change `src`.
- Don't use it for a thumbnail, or for an image that is decoration.
- Don't reset the fit on every image. The viewer chose it.
