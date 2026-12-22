// Every word darksite shows or speaks on its own: labels, announcements, time words. English by
// default. A product in another language overrides them once, before mounting its app, usually in
// the root layout:
//
//   import { setStrings } from 'darksite';
//   setStrings({ close: 'Fermer', dismiss: 'Ignorer', days: (n) => `${n} j` });
//
// A prop that names the same thing (a `label`, `emptyText`) still wins for that one instance.

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const DEFAULTS = {
	// Common actions and names
	actions: 'Actions',
	cancel: 'Cancel',
	clearAll: 'Clear all',
	close: 'Close',
	confirm: 'Confirm',
	dismiss: 'Dismiss',
	done: 'Done',
	loading: 'Loading',
	moreInformation: 'More information',
	remove: 'Remove',
	/** A removable chip's button: "Remove Status: Open". */
	removeValue: (group: string, value: string) => `Remove ${group}: ${value}`,
	showAll: 'Show all',
	seeAll: 'See all',
	noValue: 'No value',
	/** What a screen reader hears for a dot badge. */
	newBadge: 'new',
	on: 'On',
	off: 'Off',
	copy: 'Copy',
	copied: 'Copied',
	copyFailed: 'Copy failed',
	copyCode: 'Copy code',
	code: 'Code',
	total: 'Total',
	/** A value against its whole: "12 of 40". */
	valueOfMax: (value: string, max: string) => `${value} of ${max}`,

	// Shell
	primaryNavigation: 'Primary',
	more: 'More',
	search: 'Search',
	skipToContent: 'Skip to content',
	expandNavigation: 'Expand navigation',
	collapseNavigation: 'Collapse navigation',
	toolbar: 'Toolbar',
	menu: 'Menu',
	opensInNewTab: '(opens in a new tab)',
	home: 'Home',
	step: (n: number) => `Step ${n}`,
	notifications: 'Notifications',
	keyboardShortcuts: 'Keyboard shortcuts',

	// Filters
	filters: 'Filters',
	activeFilters: 'Active filters',
	any: 'Any',
	showFilters: (title: string, active: number) =>
		active ? `Show ${title.toLowerCase()} (${active} on)` : `Show ${title.toLowerCase()}`,
	collapseFilters: (title: string) => `Collapse ${title.toLowerCase()}`,

	// Combobox
	showOptions: 'Show options',
	hideOptions: 'Hide options',
	noMatches: 'No matches',
	searching: 'Searching…',
	optionCount: (n: number) => plural(n, 'option', 'options'),
	create: (text: string) => `Create "${text}"`,

	// Long lists
	loadMore: 'Load more',
	showing: (shown: number, total: number) =>
		`Showing ${shown.toLocaleString()} of ${total.toLocaleString()}`,
	chooseOption: 'Choose…',
	pagination: 'Pagination',
	newer: 'Newer',
	older: 'Older',
	/** A Pager's range: "1–50 of 295", "51–100" when the total is unknown, "0 of 0" when empty. */
	pageRange: (from: number, to: number, total?: number | null) =>
		(to === 0 ? '0' : `${from.toLocaleString()}–${to.toLocaleString()}`) +
		(total === null || total === undefined ? '' : ` of ${total.toLocaleString()}`),
	/** What a screen reader hears for the range: "1 to 50 of 295". */
	pageRangeSpoken: (from: number, to: number, total?: number | null) =>
		(to === 0 ? '0' : `${from.toLocaleString()} to ${to.toLocaleString()}`) +
		(total === null || total === undefined ? '' : ` of ${total.toLocaleString()}`),

	// Tracker
	/** Tracker's summary, its list's name: "Step 3 of 6: Downloading". */
	trackerStep: (n: number, total: number, label: string) => `Step ${n} of ${total}: ${label}`,
	/** Tracker's summary once every step is complete: "All 6 steps complete". */
	trackerDone: (total: number) => `All ${total} steps complete`,
	/** Said after a step's name: a step passed. */
	trackerComplete: 'complete',
	/** Said after the current step's name when the process has stopped there. */
	trackerStopped: 'stopped',

	// Table
	selectRow: 'Select row',
	selectAllRows: 'Select all rows',
	/** A column's HelpTip: "About Median delay". */
	aboutColumn: (label: string) => `About ${label}`,
	nothingToShow: 'Nothing to show',

	// Forms
	/** A Field's tip button: "About Retention". */
	aboutField: (label: string) => `About ${label}`,
	chooseFile: 'Choose file',
	chooseFiles: 'Choose files',
	noFileChosen: 'No file chosen',
	fileCount: (n: number) => plural(n, 'file', 'files'),
	clearFile: 'Clear file',
	clearFiles: 'Clear files',
	increase: 'Increase',
	decrease: 'Decrease',
	notRated: 'Not rated',
	stars: (n: number, max: number) => `${n} of ${max} stars`,
	severity: 'Severity',

	// Media
	favorite: 'Favorite',
	images: 'images',
	rated: (n: number, max: number) => `rated ${n} of ${max}`,
	imageViewer: 'Image viewer',
	imageGrid: 'Images',
	zoomIn: 'Zoom in',
	zoomOut: 'Zoom out',
	previousImage: 'Previous image',
	nextImage: 'Next image',
	imageUnavailable: 'Image unavailable',
	loadingImage: 'Loading image',
	noImage: 'No image',
	imageFit: 'Image size',
	fitContain: 'Fit',
	fitWidth: 'Width',
	fitActual: '100%',
	loadingMore: 'Loading more',

	// Timeline and menus
	history: 'History',
	showCount: (n: number) => `Show ${n.toLocaleString()}`,
	hideCount: (n: number) => `Hide ${n.toLocaleString()}`,
	system: (source: string) => `System: ${source}`,
	asksForNote: 'Asks for a note',

	// Modes
	theme: 'Theme',
	modeSystem: 'System',
	modeDark: 'Dark',
	modeLight: 'Light',
	modePaper: 'Paper',
	modeNight: 'Night',
	modeContrast: 'High contrast',
	/** ThemeToggle's label, naming the mode a press switches to: "Switch to light mode". */
	switchToMode: (mode: string) => `Switch to ${mode.toLowerCase()} mode`,

	// Search palette
	searchPlaceholder: 'Search',
	searchResults: 'Results',
	searchScope: 'Search in',
	allResults: 'All',
	/** A group's link to its own scope: "All 23". */
	allCount: (n: number) => `All ${n.toLocaleString()}`,
	resultCount: (n: number) => plural(n, 'result', 'results'),
	noResults: (query: string) => `No results for "${query}"`,
	searchFailed: 'Search failed. Try again.',
	moveHint: 'move',
	openHint: 'open',
	closeHint: 'close',

	// Connection status
	connection: 'Connection',
	offline: 'Offline',
	reconnecting: 'Reconnecting',
	syncing: 'Syncing',
	/** Changes saved on this device, waiting to be sent: "3 waiting". */
	waiting: (n: number) => `${n.toLocaleString()} waiting`,
	/** Changes the server refused: "2 not saved". */
	notSavedCount: (n: number) => `${n.toLocaleString()} not saved`,
	notSaved: 'Not saved',
	retry: 'Retry',
	/** What a screen reader hears: "Offline, 3 changes waiting to sync". */
	changesWaiting: (n: number) => `${plural(n, 'change', 'changes')} waiting to sync`,

	// Error page
	goHome: 'Go home',
	tryAgain: 'Try again',

	// Time
	justNow: 'just now',
	today: 'today',
	underAMinute: '<1 min',
	minutes: (n: number) => `${n} min`,
	hours: (n: number) => `${n} h`,
	days: (n: number) => plural(n, 'day', 'days'),
	ago: (age: string) => `${age} ago`,
	inTime: (time: string) => `in ${time}`,
	dueToday: 'due today',
	overdue: (time: string) => `${time} overdue`,
	due: 'due'
};

export type Strings = typeof DEFAULTS;

/** The words in use. Read them; change them with `setStrings`. */
export const strings: Strings = $state({ ...DEFAULTS });

/** Override any of the words, app-wide. Call once, before the app mounts. */
export function setStrings(overrides: Partial<Strings>): void {
	Object.assign(strings, overrides);
}

/** Back to the English defaults (for tests). */
export function resetStrings(): void {
	Object.assign(strings, DEFAULTS);
}
