import { App, PluginSettingTab, Setting } from 'obsidian';
import PugWireframePlugin from './main';

export interface PugWireframeSettings {
	/** Mirror Obsidian's dark/light theme into the preview iframe. */
	syncTheme: boolean;
	/** CSS injected into a `text/tailwindcss` block (e.g. `@theme {}`). */
	customCss: string;
	/** Raw markup injected into the iframe <head> (fonts, meta, links). */
	customHeadHtml: string;
}

export const DEFAULT_SETTINGS: PugWireframeSettings = {
	syncTheme: true,
	customCss: '',
	customHeadHtml: '',
};

export class PugWireframeSettingTab extends PluginSettingTab {
	plugin: PugWireframePlugin;

	constructor(app: App, plugin: PugWireframePlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName('Sync with Obsidian theme')
			.setDesc(
				'Apply the tailwind "dark" variant when Obsidian uses a dark theme.',
			)
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.syncTheme)
					.onChange(async (value) => {
						this.plugin.settings.syncTheme = value;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName('Custom tailwind CSS')
			.setDesc(
				'Appended after the built-in wireframe theme. Override tokens like --color-ink or add @utility rules.',
			)
			.addTextArea((text) => {
				text.setPlaceholder('@theme {\n  --color-brand: #4f46e5;\n}')
					.setValue(this.plugin.settings.customCss)
					.onChange(async (value) => {
						this.plugin.settings.customCss = value;
						await this.plugin.saveSettings();
					});
				text.inputEl.rows = 6;
				text.inputEl.addClass('pug-wireframe-settings-textarea');
			});

		new Setting(containerEl)
			.setName('Custom head HTML')
			.setDesc(
				'Raw markup added to each preview’s <head>, e.g. <link> font tags.',
			)
			.addTextArea((text) => {
				text.setPlaceholder('<link rel="stylesheet" href="...">')
					.setValue(this.plugin.settings.customHeadHtml)
					.onChange(async (value) => {
						this.plugin.settings.customHeadHtml = value;
						await this.plugin.saveSettings();
					});
				text.inputEl.rows = 4;
				text.inputEl.addClass('pug-wireframe-settings-textarea');
			});
	}
}
