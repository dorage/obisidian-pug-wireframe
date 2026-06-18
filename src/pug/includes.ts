import { App } from 'obsidian';
import { resolveIncludePath } from './paths';

// Matches `extends <path>` and `include[:filter] <path>` lines.
const INCLUDE_RE = /^[ \t]*(?:extends|include(?::[^\s]+)?)[ \t]+(.+?)[ \t]*$/gm;

/** Extract the resolved targets referenced by `include`/`extends` in `source`. */
function referencedPaths(source: string, sourceFile: string): string[] {
	const targets: string[] = [];
	for (const match of source.matchAll(INCLUDE_RE)) {
		const target = match[1];
		if (target) targets.push(resolveIncludePath(target, sourceFile));
	}
	return targets;
}

/**
 * Recursively read every vault file referenced by the pug `source` (and its
 * transitive includes) into an in-memory map keyed by vault-relative path.
 *
 * pug compiles synchronously, but vault reads are async, so we preload here and
 * hand the map to the synchronous compiler. Files that cannot be read are left
 * out so pug surfaces a precise "at <file> line <n>" error during compilation.
 */
export async function preloadIncludes(
	app: App,
	source: string,
	sourcePath: string,
): Promise<Map<string, string>> {
	const files = new Map<string, string>();
	const visited = new Set<string>();
	const queue: { text: string; file: string }[] = [
		{ text: source, file: sourcePath },
	];

	while (queue.length > 0) {
		const current = queue.shift();
		if (!current) break;
		for (const path of referencedPaths(current.text, current.file)) {
			if (visited.has(path)) continue;
			visited.add(path);
			try {
				const content = await app.vault.adapter.read(path);
				files.set(path, content);
				queue.push({ text: content, file: path });
			} catch {
				// Missing/unreadable file: skip so pug reports it with context.
			}
		}
	}

	return files;
}
