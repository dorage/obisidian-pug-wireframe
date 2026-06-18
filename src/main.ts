import {
	MarkdownPostProcessorContext,
	MarkdownRenderChild,
	Plugin,
} from 'obsidian';
import {
	DEFAULT_SETTINGS,
	PugWireframeSettings,
	PugWireframeSettingTab,
} from './settings';
import { CODE_BLOCK_LANG } from './constants';
import { preloadIncludes } from './pug/includes';
import { renderPug } from './pug/compile';
import { createPreviewIframe } from './render/iframe';

export default class PugWireframePlugin extends Plugin {
	settings!: PugWireframeSettings;

	async onload() {
		await this.loadSettings();
		this.addSettingTab(new PugWireframeSettingTab(this.app, this));

		this.registerMarkdownCodeBlockProcessor(
			CODE_BLOCK_LANG,
			(source, el, ctx) => this.renderBlock(source, el, ctx),
		);
	}

	onunload() {}

	private async renderBlock(
		source: string,
		el: HTMLElement,
		ctx: MarkdownPostProcessorContext,
	): Promise<void> {
		el.empty();
		el.addClass('pug-wireframe-container');
		try {
			const files = await preloadIncludes(
				this.app,
				source,
				ctx.sourcePath,
			);
			const html = renderPug(source, ctx.sourcePath, files);
			const dark =
				this.settings.syncTheme &&
				activeDocument.body.classList.contains('theme-dark');

			const { iframe, dispose } = createPreviewIframe({
				html,
				dark,
				headHtml: this.settings.customHeadHtml,
				customCss: this.settings.customCss,
			});
			el.appendChild(iframe);
			ctx.addChild(new PreviewChild(el, dispose));
		} catch (error) {
			this.renderError(el, error);
		}
	}

	private renderError(el: HTMLElement, error: unknown): void {
		const message =
			error instanceof Error ? error.message : String(error);
		const box = el.createDiv({ cls: 'pug-wireframe-error' });
		box.createEl('strong', { text: 'Pug render error' });
		box.createEl('pre', { text: message });
	}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<PugWireframeSettings>,
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

/** Removes the iframe's resize listener when the rendered block is torn down. */
class PreviewChild extends MarkdownRenderChild {
	constructor(
		containerEl: HTMLElement,
		private readonly dispose: () => void,
	) {
		super(containerEl);
	}

	onunload(): void {
		this.dispose();
	}
}
