import { tailwindBrowserSource } from './tailwind-engine';
import { WIREFRAME_THEME_CSS } from './wireframe-theme';

export interface PreviewOptions {
	/** Rendered HTML from pug, placed inside the iframe body. */
	html: string;
	/** Apply Tailwind's `dark` variant and a dark color-scheme. */
	dark: boolean;
	/** Extra markup injected into <head> (fonts, meta, etc.). */
	headHtml: string;
	/** User CSS placed in a `text/tailwindcss` block (e.g. `@theme {}`). */
	customCss: string;
}

let frameCounter = 0;

// Guard against the engine source prematurely closing our inline <script>.
function safeForInlineScript(js: string): string {
	return js.replace(/<\/script>/gi, '<\\/script>');
}

function buildSrcdoc(token: string, opts: PreviewOptions): string {
	const rootClass = opts.dark ? 'dark' : '';
	const scheme = opts.dark ? 'dark' : 'light';
	// Built-in wireframe theme first, then user overrides. Kept in one
	// text/tailwindcss block so the engine compiles them together.
	const themeCss = `<style type="text/tailwindcss">${WIREFRAME_THEME_CSS}\n${opts.customCss}</style>`;
	const resizeScript = `
(function () {
	var id = ${JSON.stringify(token)};
	function send() {
		var h = Math.ceil(document.documentElement.scrollHeight);
		parent.postMessage({ __pugWireframe: id, height: h }, '*');
	}
	new ResizeObserver(send).observe(document.documentElement);
	window.addEventListener('load', send);
	// Tailwind injects styles asynchronously; re-measure a few times.
	[50, 250, 600, 1200].forEach(function (t) { setTimeout(send, t); });
})();`;

	return `<!doctype html>
<html class="${rootClass}">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="${scheme}">
<style>html,body{margin:0;padding:0;}</style>
${themeCss}
${opts.headHtml}
<script>${safeForInlineScript(tailwindBrowserSource)}</script>
</head>
<body>
${opts.html}
<script>${resizeScript}</script>
</body>
</html>`;
}

/**
 * Create a sandboxed iframe that renders `html` with the Tailwind engine
 * injected. Returns the iframe and a `dispose` to detach the resize listener.
 *
 * `sandbox="allow-scripts"` (no `allow-same-origin`) gives the frame an opaque
 * origin: scripts run and `postMessage` works, but it cannot reach the vault.
 */
export function createPreviewIframe(opts: PreviewOptions): {
	iframe: HTMLIFrameElement;
	dispose: () => void;
} {
	const token = `pug-wireframe-${Date.now()}-${frameCounter++}`;
	const iframe = activeDocument.createElement('iframe');
	iframe.addClass('pug-wireframe-frame');
	iframe.setAttribute('sandbox', 'allow-scripts');
	iframe.setAttribute('scrolling', 'no');
	iframe.srcdoc = buildSrcdoc(token, opts);

	const onMessage = (ev: MessageEvent) => {
		const data = ev.data as { __pugWireframe?: string; height?: number };
		if (!data || data.__pugWireframe !== token) return;
		if (typeof data.height === 'number') {
			iframe.style.height = `${data.height}px`;
		}
	};
	// The iframe posts to its containing window, which differs from the main
	// window when the note lives in a popout.
	const win = iframe.ownerDocument.defaultView ?? activeWindow;
	win.addEventListener('message', onMessage);

	return {
		iframe,
		dispose: () => win.removeEventListener('message', onMessage),
	};
}
