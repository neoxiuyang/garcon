import { afterEach, describe, expect, it, vi } from 'vitest';
import {
	TERMINAL_FALLBACK_FONT_FAMILY,
	TERMINAL_FONT_FAMILY,
	TerminalFontLoader,
} from '../terminal-font.js';

afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
});

describe('TerminalFontLoader', () => {
	it('loads and registers the variable font once', async () => {
		const loadedFontFace = {} as FontFace;
		const load = vi.fn().mockResolvedValue(loadedFontFace);
		const FontFaceMock = vi.fn(
			class {
				load = load;
			},
		);
		const register = vi.fn();
		vi.stubGlobal('FontFace', FontFaceMock);
		const loader = new TerminalFontLoader(undefined, register, 100);

		const first = loader.load();
		const second = loader.load();

		expect(first).toBe(second);
		await expect(first).resolves.toBe(TERMINAL_FONT_FAMILY);
		expect(FontFaceMock).toHaveBeenCalledOnce();
		expect(FontFaceMock).toHaveBeenCalledWith(
			'Cascadia Mono NF',
			expect.stringContaining('format("woff2")'),
			{ style: 'normal', weight: '200 700' },
		);
		expect(load).toHaveBeenCalledOnce();
		expect(register).toHaveBeenCalledWith(loadedFontFace);
	});

	it('returns the fallback family when the font cannot load', async () => {
		const fontFace = {
			load: vi.fn().mockRejectedValue(new Error('font unavailable')),
		} as unknown as FontFace;
		const register = vi.fn();
		const loader = new TerminalFontLoader(() => fontFace, register, 100);

		await expect(loader.load()).resolves.toBe(TERMINAL_FALLBACK_FONT_FAMILY);
		expect(register).not.toHaveBeenCalled();
	});

	it('falls back before renderer activation times out', async () => {
		vi.useFakeTimers();
		const fontFace = {
			load: vi.fn(() => new Promise<FontFace>(() => undefined)),
		} as unknown as FontFace;
		const loader = new TerminalFontLoader(() => fontFace, vi.fn(), 100);
		const loading = loader.load();

		await vi.advanceTimersByTimeAsync(100);

		await expect(loading).resolves.toBe(TERMINAL_FALLBACK_FONT_FAMILY);
	});
});
