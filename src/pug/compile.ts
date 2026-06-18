import * as pug from 'pug';
import { resolveIncludePath } from './paths';

/**
 * Compile and render a pug `source` to an HTML string.
 *
 * `files` is the preloaded map from {@link preloadIncludes}; include/extends are
 * resolved against it synchronously via a pug plugin so no filesystem access is
 * needed (works on desktop and mobile).
 */
export function renderPug(
	source: string,
	sourcePath: string,
	files: Map<string, string>,
	locals: Record<string, unknown> = {},
): string {
	const plugin = {
		resolve(target: string, sourceFile: string): string {
			return resolveIncludePath(target, sourceFile);
		},
		read(path: string): string {
			const content = files.get(path);
			if (content === undefined) {
				throw new Error(`Cannot find included file in vault: ${path}`);
			}
			return content;
		},
	};

	// `plugins` is a valid pug option but missing from @types/pug.
	const options = {
		filename: sourcePath,
		basedir: '',
		plugins: [plugin],
	} as pug.Options;

	const template = pug.compile(source, options);

	return template(locals);
}
