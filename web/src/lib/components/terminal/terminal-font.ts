import cascadiaMonoNfUrl from '$lib/assets/fonts/cascadia-mono-nf/CascadiaMonoNF.woff2?url';

const TERMINAL_FONT_NAME = 'Cascadia Mono NF';
const TERMINAL_FONT_LOAD_TIMEOUT_MS = 4_000;

export const TERMINAL_FALLBACK_FONT_FAMILY =
	'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';
export const TERMINAL_FONT_FAMILY = `"${TERMINAL_FONT_NAME}", ${TERMINAL_FALLBACK_FONT_FAMILY}`;

export type TerminalFontFamily = typeof TERMINAL_FONT_FAMILY | typeof TERMINAL_FALLBACK_FONT_FAMILY;

type FontFaceFactory = () => FontFace;
type FontFaceRegistrar = (fontFace: FontFace) => void;

export interface TerminalFontResolver {
	load(): Promise<TerminalFontFamily>;
}

export class TerminalFontLoader implements TerminalFontResolver {
	readonly #createFontFace: FontFaceFactory;
	readonly #registerFontFace: FontFaceRegistrar;
	readonly #timeoutMs: number;
	#loadPromise: Promise<TerminalFontFamily> | null = null;

	constructor(
		createFontFace: FontFaceFactory = () =>
			new FontFace(
				TERMINAL_FONT_NAME,
				`url(${JSON.stringify(cascadiaMonoNfUrl)}) format("woff2")`,
				{ style: 'normal', weight: '200 700' },
			),
		registerFontFace: FontFaceRegistrar = (fontFace) => document.fonts.add(fontFace),
		timeoutMs = TERMINAL_FONT_LOAD_TIMEOUT_MS,
	) {
		this.#createFontFace = createFontFace;
		this.#registerFontFace = registerFontFace;
		this.#timeoutMs = timeoutMs;
	}

	load(): Promise<TerminalFontFamily> {
		// Shares one browser font request across every terminal runtime.
		this.#loadPromise ??= this.#loadOnce();
		return this.#loadPromise;
	}

	async #loadOnce(): Promise<TerminalFontFamily> {
		let timeout: ReturnType<typeof setTimeout> | undefined;
		try {
			const fontFace = this.#createFontFace();
			const loadedFontFace = await Promise.race([
				fontFace.load(),
				new Promise<never>((_resolve, reject) => {
					timeout = setTimeout(
						() => reject(new Error('Terminal font load timed out')),
						this.#timeoutMs,
					);
				}),
			]);
			this.#registerFontFace(loadedFontFace);
			return TERMINAL_FONT_FAMILY;
		} catch {
			return TERMINAL_FALLBACK_FONT_FAMILY;
		} finally {
			if (timeout) clearTimeout(timeout);
		}
	}
}

export const terminalFontLoader = new TerminalFontLoader();
