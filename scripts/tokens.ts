#!/usr/bin/env bun
/**
 * Builds design-system/tokens.css from design-system/tokens.json and checks contrast.
 *
 *   bun scripts/tokens.ts build   write tokens.css
 *   bun scripts/tokens.ts check   fail if tokens.css is stale or a contrast pair misses its minimum
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

type ColorToken = { name: string; value: string | Record<string, string>; usage?: string };
type Token = { name: string; value: string | number | Record<string, string>; usage?: string };
type Style = { name: string; fontSize: string; lineHeight: string | number; fontWeight: number | string; letterSpacing?: string };
type Tokens = {
	name: string;
	color: { themes: { id: string; name: string }[]; tokens: ColorToken[] };
	type: { families: Record<string, string>; groups: { name: string; family: string; styles: Style[] }[] };
	[family: string]: unknown;
};

const root = join(import.meta.dir, '..', 'design-system');
const tokens: Tokens = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'));
const themes = tokens.color.themes.map((t) => t.id);
const first = themes[0];

const valueIn = (t: { value: Token['value'] }, theme: string): string => {
	if (typeof t.value !== 'object') return String(t.value);
	return t.value[theme] ?? t.value[first];
};
const resolve = (v: string): string => {
	const alias = /^\{(.+)\}$/.exec(v);
	return alias ? `var(--${alias[1]})` : v;
};

function buildCss(): string {
	const lines = [`/* ${tokens.name} — generated from tokens.json */`];
	const shadows = (tokens.shadow as { tokens: Token[] } | undefined)?.tokens ?? [];
	themes.forEach((theme, i) => {
		lines.push(i === 0 ? `:root, [data-theme="${theme}"] {` : `[data-theme="${theme}"] {`);
		for (const t of tokens.color.tokens) lines.push(`  --${t.name}: ${resolve(valueIn(t, theme))};`);
		for (const t of shadows) lines.push(`  --${t.name}: ${valueIn(t, theme)};`);
		lines.push('}');
	});
	lines.push(':root {');
	for (const family of ['spacing', 'radius', 'size']) {
		for (const t of (tokens[family] as { tokens: Token[] } | undefined)?.tokens ?? []) {
			lines.push(`  --${t.name}: ${typeof t.value === 'number' ? `${t.value}px` : t.value};`);
		}
	}
	for (const [key, stack] of Object.entries(tokens.type.families)) lines.push(`  --font-${key}: ${stack};`);
	lines.push('}');
	for (const group of tokens.type.groups) {
		for (const s of group.styles) {
			const ls = s.letterSpacing ? ` letter-spacing: ${s.letterSpacing};` : '';
			lines.push(
				`.${s.name} { font-family: var(--font-${group.family}); font-size: ${s.fontSize}; line-height: ${s.lineHeight}; font-weight: ${s.fontWeight};${ls} }`
			);
		}
	}
	return lines.join('\n') + '\n';
}

// WCAG 2 contrast between two hex colours.
function luminance(hex: string): number {
	const h = hex.replace('#', '');
	const [r, g, b] = [0, 2, 4].map((i) => {
		const c = parseInt(h.slice(i, i + 2), 16) / 255;
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a: string, b: string) => {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
};

// [foreground, background, minimum]. Text 4.5:1; control borders, focus ring and marks 3:1.
const PAIRS: [string, string, number][] = [
	...['text', 'text-muted'].flatMap((f) =>
		['surface', 'surface-raised', 'surface-sunken'].map((g) => [f, g, 4.5] as [string, string, number])
	),
	['text-subtle', 'surface', 4.5],
	['text-subtle', 'surface-raised', 4.5],
	['accent', 'surface', 4.5],
	['accent', 'surface-raised', 4.5],
	['accent', 'accent-surface', 4.5],
	['text', 'accent-surface', 4.5],
	['on-accent', 'accent', 4.5],
	['on-accent', 'accent-hover', 4.5],
	['on-signal', 'signal', 4.5],
	['border-strong', 'surface', 3],
	['border-strong', 'surface-raised', 3],
	['signal', 'surface', 3],
	// Text on solid status fills (used by the @tosic/uikit adapter).
	['surface', 'tone-danger', 4.5],
	['surface', 'tone-success', 4.5],
	...['info', 'success', 'warning', 'danger'].flatMap((tone) => [
		[`tone-${tone}`, `tone-${tone}-surface`, 4.5] as [string, string, number],
		[`tone-${tone}`, 'surface', 4.5] as [string, string, number],
		['text', `tone-${tone}-surface`, 4.5] as [string, string, number]
	]),
	...[1, 2, 3, 4, 5].map((i) => [`avatar-${i}`, `avatar-${i}-surface`, 4.5] as [string, string, number])
];

function checkContrast(): string[] {
	const byName = new Map(tokens.color.tokens.map((t) => [t.name, t]));
	const failures: string[] = [];
	for (const theme of themes) {
		for (const [fg, bg, min] of PAIRS) {
			const f = byName.get(fg);
			const b = byName.get(bg);
			if (!f || !b) {
				failures.push(`${theme}: missing token ${!f ? fg : bg}`);
				continue;
			}
			const r = ratio(valueIn(f, theme), valueIn(b, theme));
			if (r < min) failures.push(`${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1 (needs ${min}:1)`);
		}
	}
	return failures;
}

const mode = process.argv[2] ?? 'build';
const css = buildCss();
const cssPath = join(root, 'tokens.css');

if (mode === 'build') {
	writeFileSync(cssPath, css);
	console.log(`wrote ${cssPath}`);
}
const failures = checkContrast();
if (mode === 'check' && readFileSync(cssPath, 'utf8') !== css) failures.unshift('tokens.css is stale: run `bun run build`');
if (failures.length) {
	console.error(failures.join('\n'));
	process.exit(1);
}
console.log(`contrast ok: ${PAIRS.length} pairs x ${themes.length} themes`);
