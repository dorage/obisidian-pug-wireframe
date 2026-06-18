// Raw text imports handled by the esbuild `text-import` plugin.
declare module '*?text' {
	const content: string;
	export default content;
}
