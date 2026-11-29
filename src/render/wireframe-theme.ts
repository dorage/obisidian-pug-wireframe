// Built-in low-fidelity wireframe theme (Tailwind v4, CSS-first).
//
// Always injected into every preview so semantic pug renders as a classic
// wireframe out of the box: thin ink borders, blue underlined links, dotted
// content regions, crossed-box image placeholders, and plain form controls.
// Users can override the tokens or add utilities via the "Custom tailwind CSS"
// setting, which is appended after this block.
export const WIREFRAME_THEME_CSS = `
@theme {
	--color-ink: #1f2937;
	--color-line: #9ca3af;
	--color-faint: #d1d5db;
	--color-link: #2563eb;
	--color-muted: #6b7280;
	--color-paper: #ffffff;
	--color-star: #f5b50a;
	--radius-wire: 3px;
	--font-sans: "Segoe UI", Tahoma, Geneva, Verdana, system-ui, sans-serif;
}

@layer base {
	html {
		font-family: var(--font-sans);
		color: var(--color-ink);
		font-size: 14px;
	}
	body {
		background: var(--color-paper);
		padding: 12px;
		line-height: 1.4;
	}
	h1 { font-size: 1.4rem; font-weight: 700; }
	h2 { font-size: 1.2rem; font-weight: 700; }
	h3 { font-size: 1.05rem; font-weight: 700; }
	a {
		color: var(--color-link);
		text-decoration: underline;
		cursor: pointer;
	}
	hr {
		border: 0;
		border-top: 1px dotted var(--color-line);
		margin: 0.75rem 0;
	}
	input[type="text"],
	input[type="email"],
	input[type="search"],
	input[type="password"],
	input[type="number"],
	textarea,
	select {
		width: 100%;
		border: 1px solid var(--color-line);
		border-radius: var(--radius-wire);
		padding: 0.3rem 0.5rem;
		background: var(--color-paper);
		color: var(--color-ink);
		font: inherit;
	}
	::placeholder { color: var(--color-muted); }
	button {
		border: 1px solid var(--color-ink);
		border-radius: var(--radius-wire);
		padding: 0.3rem 0.8rem;
		background: var(--color-paper);
		color: var(--color-link);
		cursor: pointer;
		font: inherit;
	}
}

/* Solid 1px ink box — generic containers, cards, nav items. */
@utility wire-box {
	border: 1px solid var(--color-ink);
	border-radius: var(--radius-wire);
	background: var(--color-paper);
}

/* Dotted region — promo areas, placeholder/content blocks. */
@utility wire-dotted {
	border: 1px dotted var(--color-line);
	border-radius: var(--radius-wire);
	background: var(--color-paper);
}

/* Dashed region — secondary placeholder areas. */
@utility wire-dashed {
	border: 1px dashed var(--color-line);
	border-radius: var(--radius-wire);
	background: var(--color-paper);
}

/* Blue underlined link styling for non-anchor elements. */
@utility wire-link {
	color: var(--color-link);
	text-decoration: underline;
	cursor: pointer;
}

/* Crossed-box image placeholder (corner-to-corner X). */
@utility wire-img {
	border: 1px solid var(--color-line);
	background-color: var(--color-paper);
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none' viewBox='0 0 100 100'%3E%3Cpath d='M0 0L100 100M100 0L0 100' stroke='%239ca3af' stroke-width='1' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E");
	background-size: 100% 100%;
	background-repeat: no-repeat;
}

/* Select-style box with a dropdown caret. */
@utility wire-select {
	border: 1px solid var(--color-line);
	border-radius: var(--radius-wire);
	padding: 0.3rem 1.75rem 0.3rem 0.5rem;
	background-color: var(--color-paper);
	background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' fill='none' stroke='%231f2937' stroke-width='1.5'/%3E%3C/svg%3E");
	background-repeat: no-repeat;
	background-position: right 0.5rem center;
	background-size: 0.8rem;
}

/* Button-styled box for non-button elements. */
@utility wire-btn {
	display: inline-block;
	border: 1px solid var(--color-ink);
	border-radius: var(--radius-wire);
	padding: 0.3rem 0.8rem;
	background: var(--color-paper);
	color: var(--color-link);
	text-align: center;
	cursor: pointer;
}

/* Tab header — pair with wire-tab-active for the selected tab. */
@utility wire-tab {
	padding: 0.4rem 1rem;
	border: 1px solid transparent;
	border-bottom: 1px solid var(--color-ink);
	cursor: pointer;
}
@utility wire-tab-active {
	border: 1px solid var(--color-ink);
	border-bottom-color: var(--color-paper);
	font-weight: 700;
}

/* Gold rating stars. */
@utility wire-stars {
	color: var(--color-star);
	letter-spacing: 0.1em;
}
`;
