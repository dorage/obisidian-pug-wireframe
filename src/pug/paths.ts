// Vault-relative POSIX path helpers for resolving pug include/extends targets.
// We intentionally avoid Node's `path` so the logic stays identical on mobile.

function normalizeSegments(parts: string[]): string {
	const out: string[] = [];
	for (const part of parts) {
		if (part === '' || part === '.') continue;
		if (part === '..') {
			out.pop();
			continue;
		}
		out.push(part);
	}
	return out.join('/');
}

/** Directory portion of a vault-relative path ("a/b/c.md" -> "a/b"). */
export function dirnamePosix(p: string): string {
	const idx = p.lastIndexOf('/');
	return idx === -1 ? '' : p.slice(0, idx);
}

/** True when the final path segment contains a "." extension. */
function hasExtension(p: string): boolean {
	const base = p.slice(p.lastIndexOf('/') + 1);
	return base.includes('.');
}

/**
 * Resolve an include/extends target against the file that referenced it,
 * mirroring pug's behaviour: leading "/" is vault-absolute, otherwise the
 * target is relative to the referencing file's directory. A missing extension
 * defaults to ".pug" (pug does this at lex time).
 */
export function resolveIncludePath(target: string, sourceFile: string): string {
	const trimmed = target.trim();
	const withExt = hasExtension(trimmed) ? trimmed : trimmed + '.pug';
	if (withExt.startsWith('/')) {
		return normalizeSegments(withExt.split('/'));
	}
	const base = dirnamePosix(sourceFile);
	return normalizeSegments((base + '/' + withExt).split('/'));
}
