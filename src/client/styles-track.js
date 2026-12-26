/**
 * Live track workspace styles — a compact, JetBrains-inspired editor for
 * streamed file writes, diffs, terminal runs and reasoning drafts.
 *
 * All selectors are scoped to `trk-*` class names and inherit the host's
 * --ops-* theme variables, so the page follows DSH light / dark themes.
 */
export const TRACK_STYLES = `
/* ── Live Track: shell & variables ─────────────────────────────────────── */

.trk-root {
  --trk-editor-bg: var(--ops-bg);
  --trk-panel-bg: var(--ops-surface);
  --trk-elevated: color-mix(in srgb, var(--ops-surface) 86%, var(--ops-text) 5%);
  --trk-border: var(--ops-border);
  --trk-border-soft: var(--ops-border-soft);
  --trk-green: #5a9e6f;
  --trk-green-soft: color-mix(in srgb, var(--trk-green) 14%, transparent);
  --trk-red: var(--ops-error);
  --trk-red-soft: color-mix(in srgb, var(--trk-red) 14%, transparent);
  --trk-amber: #d29a4a;
  --trk-accent-soft: color-mix(in srgb, var(--ops-accent) 13%, transparent);
  --trk-accent-line: color-mix(in srgb, var(--ops-accent) 42%, transparent);
  --trk-syntax-keyword: color-mix(in srgb, #cf8e6d 78%, var(--ops-text) 22%);
  --trk-syntax-string: color-mix(in srgb, #6aab73 80%, var(--ops-text) 20%);
  --trk-syntax-number: color-mix(in srgb, #2aacb8 78%, var(--ops-text) 22%);
  --trk-syntax-comment: color-mix(in srgb, #7a7e85 72%, var(--ops-text) 28%);
  --trk-syntax-fn: color-mix(in srgb, #56a8f5 80%, var(--ops-text) 20%);
  --trk-syntax-tag: color-mix(in srgb, #d5b778 78%, var(--ops-text) 22%);
  flex-direction: column;
  background: var(--trk-editor-bg);
}

.trk-root .trk-workspace {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--trk-editor-bg);
}

.trk-root .trk-empty-wrap {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  overflow: auto;
  background: var(--trk-editor-bg);
}

/* Compact segmented view switch, also used in the timeline top bar. */
.trk-mode {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 1px;
  height: 26px;
  padding: 2px;
  border: 0.5px solid var(--ops-border);
  border-radius: 6px;
  background: var(--ops-input-bg);
}

.trk-mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 6px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.14s ease, background 0.14s ease;
}

.trk-mode-btn:hover {
  color: var(--ops-text);
  background: var(--ops-hover);
}

.trk-mode-btn.is-active {
  color: #fff;
  background: var(--ops-accent);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22), inset 0 0 0 0.5px rgba(255, 255, 255, 0.16);
}

.trk-mode-btn.is-active:hover {
  color: #fff;
  background: var(--ops-accent);
}

/* ── Live Track: stages, tabs, breadcrumbs ─────────────────────────────── */

.trk-stage {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--trk-editor-bg);
  animation: trkStageIn 0.2s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.trk-tabs {
  flex: none;
  display: flex;
  align-items: stretch;
  height: 36px;
  min-height: 36px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  background: color-mix(in srgb, var(--trk-panel-bg) 58%, var(--trk-editor-bg));
  border-bottom: 0.5px solid var(--trk-border-soft);
}

.trk-tabs::-webkit-scrollbar {
  display: none;
}

.trk-tab {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 210px;
  min-width: 0;
  padding: 0 11px;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: 0;
  background: transparent;
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 11.5px;
  line-height: 1;
  white-space: nowrap;
  text-align: left;
}

.trk-root button.trk-tab {
  cursor: pointer;
  transition: color 0.14s ease, background 0.14s ease;
}

.trk-root button.trk-tab:hover {
  color: var(--ops-text-2);
  background: var(--ops-hover);
}

.trk-tab.is-active {
  color: var(--ops-text);
  background: var(--trk-editor-bg);
  border-bottom-color: var(--ops-accent);
}

.trk-tab.is-active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 8px;
  right: 8px;
  height: 1px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--ops-accent) 46%, transparent), transparent);
  pointer-events: none;
}

.trk-tab-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-tab-live {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--trk-green);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--trk-green) 14%, transparent);
  animation: trkPulseDot 1.45s ease-in-out infinite;
}

.trk-tab-count {
  flex: none;
  align-self: center;
  margin-left: auto;
  margin-right: 8px;
  padding-left: 10px;
  color: var(--ops-text-4);
  font-size: 9.5px;
  line-height: 1;
  white-space: nowrap;
}

/* Language glyphs — small, lettered squares like an IDE file icon. */
.trk-fglyph {
  --trk-fglyph-bg: #6b7280;
  --trk-fglyph-fg: #fff;
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 3.5px;
  overflow: hidden;
  background: var(--trk-fglyph-bg);
  color: var(--trk-fglyph-fg);
  font-family: var(--ops-mono);
  font-size: 7.5px;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1;
  text-indent: -0.02em;
  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.16);
}

.trk-fglyph--js, .trk-fglyph--jsx { --trk-fglyph-bg: #e5c05b; --trk-fglyph-fg: #2c2b25; }
.trk-fglyph--ts, .trk-fglyph--tsx { --trk-fglyph-bg: #3f82cf; }
.trk-fglyph--json, .trk-fglyph--yaml { --trk-fglyph-bg: #a98b4f; --trk-fglyph-fg: #1d1b16; }
.trk-fglyph--css { --trk-fglyph-bg: #9279df; }
.trk-fglyph--html { --trk-fglyph-bg: #dd6f4e; }
.trk-fglyph--md { --trk-fglyph-bg: #5593c8; }
.trk-fglyph--py { --trk-fglyph-bg: #4d8bd8; }
.trk-fglyph--rs { --trk-fglyph-bg: #be704a; }
.trk-fglyph--go { --trk-fglyph-bg: #2f9ebd; }
.trk-fglyph--sh, .trk-fglyph--ps { --trk-fglyph-bg: #5a9f68; }
.trk-fglyph--sql { --trk-fglyph-bg: #c18a4f; --trk-fglyph-fg: #211d16; }
.trk-fglyph--java, .trk-fglyph--c { --trk-fglyph-bg: #b96d5d; }
.trk-fglyph--text { --trk-fglyph-bg: color-mix(in srgb, var(--ops-text) 14%, transparent); --trk-fglyph-fg: var(--ops-text-2); }
.trk-fglyph--terminal { --trk-fglyph-bg: color-mix(in srgb, var(--trk-amber) 18%, transparent); --trk-fglyph-fg: var(--trk-amber); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--trk-amber) 30%, transparent); }
.trk-fglyph--generic { --trk-fglyph-bg: var(--trk-accent-soft); --trk-fglyph-fg: var(--ops-accent); box-shadow: inset 0 0 0 0.5px var(--trk-accent-line); }

.trk-meta {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 29px;
  padding: 0 10px 0 12px;
  overflow: hidden;
  background: var(--trk-editor-bg);
  border-bottom: 0.5px solid var(--trk-border-soft);
  color: var(--ops-text-3);
  font-size: 10.5px;
  line-height: 1;
}

.trk-breadcrumbs {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 5px;
  overflow: hidden;
  white-space: nowrap;
}

.trk-crumb {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 190px;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--ops-text-4);
  transition: color 0.14s ease;
}

.trk-crumb.is-file {
  flex: 0 1 auto;
  color: var(--ops-text-2);
  font-weight: 550;
}

.trk-crumb-sep {
  flex: none;
  color: var(--ops-text-4);
  opacity: 0.6;
  font-size: 11px;
}

.trk-meta-spacer {
  flex: 0 0 auto;
}

.trk-sync {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 9.5px;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.trk-sync-dot {
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.7;
}

.trk-sync.is-live {
  color: var(--trk-green);
}

.trk-sync.is-live .trk-sync-dot {
  opacity: 1;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--trk-green) 14%, transparent);
  animation: trkPulseDot 1.45s ease-in-out infinite;
}

.trk-sync.is-error {
  color: var(--trk-red);
}

.trk-lang-badge {
  flex: none;
  padding: 2px 5px;
  border: 0.5px solid var(--trk-border);
  border-radius: 3px;
  background: color-mix(in srgb, var(--ops-text) 4%, transparent);
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  letter-spacing: 0.02em;
  line-height: 1.2;
  white-space: nowrap;
}

/* ── Live Track: editor ────────────────────────────────────────────────── */

.trk-editor-stage {
  background: var(--trk-editor-bg);
}

.trk-code-wrap {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--trk-editor-bg);
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--ops-text) 1.6%, transparent), transparent 110px);
}

.trk-code-wrap > .trk-scroll {
  flex: 1 1 auto;
}

.trk-scroll {
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  outline: none;
  scrollbar-gutter: stable;
}

.trk-root .trk-scroll:focus-visible,
.trk-root .trk-prose-wrap:focus-visible {
  box-shadow: inset 0 0 0 1px var(--trk-accent-line);
}

.trk-editor-stage .trk-scroll {
  padding: 7px 0 18px;
}

.trk-lines {
  width: max-content;
  min-width: 100%;
  padding-bottom: 2px;
  font-family: var(--ops-mono);
  font-size: 12.5px;
  line-height: 1.68;
  tab-size: 2;
  -moz-tab-size: 2;
}

.trk-line {
  position: relative;
  display: flex;
  align-items: stretch;
  min-height: 21px;
  white-space: pre;
  border-left: 2px solid transparent;
}

.trk-line.is-front {
  border-left-color: var(--ops-accent);
}

.trk-line.is-front:not(.trk-line--add):not(.trk-line--del):not(.trk-line--hunk) {
  background: color-mix(in srgb, var(--ops-accent) 5.5%, transparent);
  animation: trkLineIn 0.4s ease-out both;
}

.trk-ln {
  flex: none;
  width: 44px;
  padding: 0 10px 0 0;
  overflow: hidden;
  color: var(--ops-text-4);
  opacity: 0.62;
  font-family: inherit;
  font-size: 10px;
  line-height: inherit;
  text-align: right;
  white-space: nowrap;
  user-select: none;
  -webkit-user-select: none;
  font-variant-numeric: tabular-nums;
  font-feature-settings: 'zero' 0;
}

.trk-ln--old {
  width: 38px;
  padding-right: 7px;
  opacity: 0.5;
}

.trk-sign {
  flex: none;
  width: 15px;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 11px;
  font-weight: 700;
  line-height: inherit;
  text-align: center;
  user-select: none;
  -webkit-user-select: none;
}

.trk-sign--add { color: var(--trk-green); }
.trk-sign--del { color: var(--trk-red); }

.trk-src {
  display: block;
  padding-right: 26px;
  white-space: pre;
  color: var(--ops-text);
}

.trk-line--add {
  border-left-color: var(--trk-green);
  background: color-mix(in srgb, var(--trk-green) 17%, transparent);
}

.trk-line--del {
  border-left-color: var(--trk-red);
  background: color-mix(in srgb, var(--trk-red) 15%, transparent);
}

.trk-line--add .trk-ln--new {
  color: var(--trk-green);
  opacity: 0.95;
  background: color-mix(in srgb, var(--trk-green) 17%, transparent);
  box-shadow: inset 2px 0 0 color-mix(in srgb, var(--trk-green) 55%, transparent);
}

.trk-line--del .trk-ln--old {
  color: var(--trk-red);
  opacity: 0.95;
  background: color-mix(in srgb, var(--trk-red) 17%, transparent);
  box-shadow: inset 2px 0 0 color-mix(in srgb, var(--trk-red) 55%, transparent);
}

.trk-line--del .trk-src {
  color: color-mix(in srgb, var(--ops-text) 84%, var(--trk-red) 16%);
}

.trk-line--add .trk-src {
  color: color-mix(in srgb, var(--ops-text) 90%, var(--trk-green) 10%);
}

/* Every freshly typed green line lands with a soft sweep; every old line
   that just turned into a deletion flashes red as the rewrite starts. */
.trk-line--add.is-live {
  animation: trkAddIn 0.46s cubic-bezier(0.2, 0.75, 0.3, 1) both;
}

.trk-line--del.is-live {
  animation: trkDelIn 0.5s ease-out both;
}

.trk-line--add.is-typing .trk-src,
.trk-line--del.is-typing .trk-src {
  text-shadow: 0 0 10px color-mix(in srgb, currentColor 26%, transparent);
}

.trk-line--hunk {
  display: flex;
  align-items: center;
  min-height: 24px;
  margin: 5px 0;
  padding: 2px 12px 2px 14px;
  border-left: 2px solid var(--trk-accent-line);
  background: color-mix(in srgb, var(--ops-accent) 9%, transparent);
  color: color-mix(in srgb, var(--ops-accent) 74%, var(--ops-text) 26%);
  font-size: 10px;
  line-height: 1.4;
  white-space: pre;
}

.trk-hunk-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trk-line--skip {
  display: flex;
  align-items: center;
  min-height: 24px;
  margin: 4px 0;
  padding: 1px 12px;
  border-left: 0;
  border-top: 0.5px solid var(--trk-border-soft);
  border-bottom: 0.5px solid var(--trk-border-soft);
  background: color-mix(in srgb, var(--ops-text) 2.6%, transparent);
  color: var(--ops-text-4);
  font-size: 10px;
  line-height: 1.5;
  white-space: nowrap;
}

.trk-skip-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.trk-skip-dots {
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  letter-spacing: 0.08em;
}

.trk-line.is-trailing {
  min-height: 22px;
}

.trk-line.is-trailing .trk-caret {
  margin-left: 0;
}

/* Small dependency-free syntax palette. */
.trk-tk--keyword { color: var(--trk-syntax-keyword); font-weight: 550; }
.trk-tk--string { color: var(--trk-syntax-string); }
.trk-tk--number { color: var(--trk-syntax-number); }
.trk-tk--comment { color: var(--trk-syntax-comment); font-style: italic; }
.trk-tk--fn { color: var(--trk-syntax-fn); }
.trk-tk--tag { color: var(--trk-syntax-tag); }

.trk-line--md-heading .trk-src {
  color: var(--ops-text);
  font-weight: 700;
}

.trk-line--md-heading .trk-ln {
  opacity: 0.4;
}

.trk-line--md-quote .trk-src {
  color: var(--ops-text-3);
  font-style: italic;
}

.trk-line--md-list .trk-src {
  color: var(--ops-text-2);
}

.trk-line--md-fence .trk-src {
  color: var(--ops-text-4);
}

/* Blinking insertion caret — always inline, like the editor's insert mode. */
.trk-caret {
  display: inline-block;
  width: 2px;
  height: 1.14em;
  margin-left: 1px;
  padding: 0;
  border-radius: 1px;
  background: var(--ops-accent);
  vertical-align: text-bottom;
  box-shadow: 0 0 6px color-mix(in srgb, var(--ops-accent) 62%, transparent);
  will-change: opacity;
  animation: trkCaret 1.12s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

.trk-caret--after {
  margin-left: 3px;
}

.trk-caret--standalone {
  height: 14px;
  margin: 0;
  vertical-align: middle;
}

.trk-omitted {
  padding: 5px 14px 5px 16px;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 9.5px;
  line-height: 1.5;
  text-align: center;
  background: color-mix(in srgb, var(--ops-text) 2.5%, transparent);
  border-bottom: 0.5px solid var(--trk-border-soft);
}

.trk-omitted + .trk-lines {
  border-top: 0.5px solid var(--trk-border-soft);
}

/* Thin indeterminate progress strip beneath the tabs while streaming. */
.trk-progress {
  position: relative;
  flex: none;
  height: 2px;
  overflow: hidden;
  background: color-mix(in srgb, var(--ops-accent) 11%, transparent);
}

.trk-progress > span {
  display: block;
  width: 36%;
  height: 100%;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--ops-accent) 85%, #fff 10%), transparent);
  animation: trkProgress 1.35s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}

/* A two-pixel overview ruler: green and red runs mirror the diff below. */
.trk-diffmap {
  flex: none;
  display: flex;
  gap: 1px;
  height: 3px;
  padding: 0 1px;
  overflow: hidden;
  background: color-mix(in srgb, var(--ops-text) 3.5%, transparent);
}

.trk-diffmap i {
  display: block;
  flex-basis: 0;
  min-width: 2px;
  height: 100%;
  border-radius: 2px;
}

.trk-diffmap i.is-add { background: color-mix(in srgb, var(--trk-green) 78%, transparent); }
.trk-diffmap i.is-del { background: color-mix(in srgb, var(--trk-red) 78%, transparent); }

/* Live “someone is typing here” ribbon above the code. */
.trk-writing {
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 7px 10px 7px 9px;
  border-bottom: 0.5px solid var(--trk-border-soft);
  background:
    linear-gradient(90deg,
      color-mix(in srgb, var(--trk-green) 10%, transparent),
      color-mix(in srgb, var(--ops-accent) 4%, transparent) 58%,
      transparent);
  animation: trkWritingIn 0.3s ease-out both;
}

.trk-writing--rewrite {
  background:
    linear-gradient(90deg,
      color-mix(in srgb, var(--trk-red) 9%, transparent),
      color-mix(in srgb, var(--trk-green) 10%, transparent) 62%,
      transparent);
}

.trk-writing--read {
  background: color-mix(in srgb, var(--ops-accent) 5%, transparent);
}

.trk-writing-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 25px;
  height: 25px;
  border: 0.5px solid color-mix(in srgb, var(--trk-green) 36%, transparent);
  border-radius: 7px;
  background: color-mix(in srgb, var(--trk-green) 13%, var(--trk-panel-bg));
  color: var(--trk-green);
  box-shadow: 0 3px 9px color-mix(in srgb, var(--trk-green) 16%, transparent);
  animation: trkQuill 1.65s ease-in-out infinite;
}

.trk-writing--rewrite .trk-writing-icon {
  border-color: color-mix(in srgb, var(--ops-accent) 36%, transparent);
  background: color-mix(in srgb, var(--ops-accent) 13%, var(--trk-panel-bg));
  color: var(--ops-accent);
  box-shadow: 0 3px 9px color-mix(in srgb, var(--ops-accent) 16%, transparent);
}

.trk-writing--read .trk-writing-icon {
  color: var(--ops-text-3);
  border-color: var(--trk-border-soft);
  background: color-mix(in srgb, var(--ops-text) 5%, transparent);
  box-shadow: none;
  animation: none;
}

.trk-writing-copy {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.trk-writing-title {
  display: flex;
  align-items: baseline;
  gap: 6px;
  overflow: hidden;
  color: var(--ops-text-2);
  font-family: var(--ops-sans);
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-writing-title b {
  color: var(--ops-accent);
  font-family: var(--ops-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.trk-writing--rewrite .trk-writing-title b { color: var(--trk-red); }

.trk-writing-sub {
  overflow: hidden;
  color: var(--ops-text-4);
  font-size: 9px;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-writing-meter {
  flex: none;
  display: flex;
  align-items: center;
  gap: 2px;
  width: 17px;
  height: 16px;
}

.trk-writing-meter i {
  display: block;
  width: 2px;
  height: 4px;
  border-radius: 2px;
  background: var(--trk-green);
  animation: trkMeter 0.85s ease-in-out infinite;
}

.trk-writing-meter i:nth-child(2) { animation-delay: 0.11s; }
.trk-writing-meter i:nth-child(3) { animation-delay: 0.22s; }
.trk-writing-meter i:nth-child(4) { animation-delay: 0.33s; }
.trk-writing--rewrite .trk-writing-meter i:nth-child(odd) { background: var(--trk-red); }
.trk-writing--read .trk-writing-meter i { background: var(--ops-text-4); animation-duration: 1.5s; }

.trk-editor-foot {
  flex: none;
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  height: 30px;
  padding: 0 10px;
  overflow: hidden;
  background: var(--trk-panel-bg);
  border-top: 0.5px solid var(--trk-border-soft);
  color: var(--ops-text-3);
  font-size: 10.5px;
  line-height: 1;
  white-space: nowrap;
}

.trk-tool-label {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--ops-text-2);
}

.trk-tool-label svg {
  color: var(--ops-accent);
}

.trk-tool-chip {
  flex: none;
  padding: 2px 5px;
  border: 0.5px solid var(--trk-border-soft);
  border-radius: 3px;
  background: color-mix(in srgb, var(--ops-text) 4%, transparent);
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 9px;
  line-height: 1.2;
}

.trk-foot-spacer {
  flex: 1 1 auto;
}

.trk-stat {
  flex: none;
  font-family: var(--ops-mono);
  font-size: 9.5px;
  font-variant-numeric: tabular-nums;
}

.trk-stat--add { color: var(--trk-green); }
.trk-stat--del { color: var(--trk-red); }
.trk-stat--add,
.trk-stat--del {
  padding: 2px 5px;
  border-radius: 3px;
  font-weight: 650;
  line-height: 1.2;
}
.trk-stat--add { background: color-mix(in srgb, var(--trk-green) 12%, transparent); }
.trk-stat--del { background: color-mix(in srgb, var(--trk-red) 11%, transparent); }
.trk-stat--blocks { color: var(--ops-text-3); }
.trk-stat--lines { color: var(--ops-text-4); }

/* Floating “jump to live” actions sit over the scroll surface. */
.trk-root .trk-jump {
  position: absolute;
  right: 14px;
  bottom: 14px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 10px;
  border: 1px solid var(--trk-accent-line);
  border-radius: 999px;
  background: color-mix(in srgb, var(--trk-panel-bg) 92%, var(--ops-accent) 8%);
  color: var(--ops-text);
  font-family: var(--ops-sans);
  font-size: 10.5px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22), 0 0 0 0.5px rgba(255, 255, 255, 0.04) inset;
  animation: trkJumpIn 0.18s ease-out;
  transition: background 0.14s ease, border-color 0.14s ease;
}

.trk-root .trk-jump:hover {
  background: var(--trk-elevated);
  border-color: var(--ops-accent);
}

.trk-root .trk-jump svg {
  color: var(--ops-accent);
}

/* ── Live Track: empty / waiting states ────────────────────────────────── */

.trk-wait {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  min-height: 170px;
  padding: 24px 16px;
  color: var(--ops-text-3);
  font-size: 11.5px;
  line-height: 1.5;
  text-align: center;
}

.trk-wait--full {
  flex: 1 1 auto;
  min-height: 100%;
}

.trk-wait > .spinner {
  width: 14px;
  height: 14px;
  border-color: color-mix(in srgb, var(--ops-accent) 25%, transparent);
  border-top-color: var(--ops-accent);
}

.trk-wait-lines {
  display: flex;
  flex-direction: column;
  gap: 7px;
  align-items: center;
  width: 190px;
  margin-bottom: 3px;
}

.trk-wait-lines i {
  display: block;
  height: 6px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--ops-text) 10%, transparent);
  animation: opsPulse 1.5s ease-in-out infinite;
}

.trk-wait-lines i:nth-child(1) { width: 78%; animation-delay: 0s; }
.trk-wait-lines i:nth-child(2) { width: 100%; animation-delay: 0.18s; }
.trk-wait-lines i:nth-child(3) { width: 56%; animation-delay: 0.36s; }

/* ── Live Track: tool-call draft (arguments still streaming) ───────────── */

.trk-tool-stage {
  background:
    radial-gradient(ellipse 58% 46% at 50% 24%, color-mix(in srgb, var(--ops-accent) 12%, transparent), transparent 72%),
    var(--trk-editor-bg);
}

.trk-tool-body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 22px 30px;
  overflow: auto;
  text-align: center;
}

.trk-tool-orb {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  margin-bottom: 19px;
  border: 0.5px solid var(--trk-border);
  border-radius: 18px;
  background: linear-gradient(150deg, color-mix(in srgb, var(--ops-surface) 94%, var(--ops-text) 6%), var(--ops-bg));
  color: var(--ops-accent);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.2), inset 0 0.5px 0 rgba(255, 255, 255, 0.07);
}

.trk-orb-ring {
  position: absolute;
  inset: -7px;
  border: 1.5px solid transparent;
  border-top-color: color-mix(in srgb, var(--ops-accent) 88%, #fff 6%);
  border-right-color: color-mix(in srgb, var(--ops-accent) 36%, transparent);
  border-radius: 23px;
  animation: trkOrbSpin 2.2s linear infinite;
  pointer-events: none;
}

.trk-kicker {
  color: color-mix(in srgb, var(--ops-accent) 76%, var(--ops-text) 24%);
  font-family: var(--ops-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.16em;
  line-height: 1.4;
  text-transform: uppercase;
}

.trk-tool-title {
  margin: 7px 0 0;
  color: var(--ops-text);
  font-family: var(--ops-sans);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
  text-wrap: balance;
}

.trk-tool-name-pill {
  margin-top: 9px;
  padding: 3px 8px;
  border: 0.5px solid var(--trk-border);
  border-radius: 4px;
  background: color-mix(in srgb, var(--ops-text) 4%, transparent);
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 10px;
  line-height: 1.2;
}

.trk-draft-terminal,
.trk-draft-args {
  width: 100%;
  max-width: 540px;
  max-height: 200px;
  margin-top: 18px;
  padding: 11px 13px;
  overflow: auto;
  border: 0.5px solid var(--trk-border);
  border-radius: 8px;
  background: var(--ops-code-bg);
  color: var(--ops-text);
  font-family: var(--ops-mono);
  font-size: 11.5px;
  line-height: 1.6;
  text-align: left;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.14), inset 0 0.5px 0 rgba(255, 255, 255, 0.04);
}

.trk-draft-terminal {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}

.trk-draft-terminal code {
  min-width: 0;
  color: var(--ops-text);
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-draft-args code {
  color: var(--ops-text-2);
  font: inherit;
}

.trk-draft-placeholder {
  color: var(--ops-text-4);
  font-style: italic;
}

.trk-prompt {
  flex: none;
  color: var(--trk-syntax-string);
  font-weight: 700;
  line-height: inherit;
  user-select: none;
  -webkit-user-select: none;
}

.trk-tool-hint {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 15px;
  color: var(--ops-text-3);
  font-size: 10.5px;
  line-height: 1.5;
}

.trk-tool-hint .spinner {
  width: 9px;
  height: 9px;
  border-color: color-mix(in srgb, var(--ops-accent) 24%, transparent);
  border-top-color: var(--ops-accent);
}

/* ── Live Track: terminal run ──────────────────────────────────────────── */

.trk-console-stage {
  background: var(--trk-editor-bg);
}

.trk-console-scroll {
  flex: 1 1 auto;
  padding: 12px 12px 20px;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--ops-text) 1.4%, transparent), transparent 80px),
    var(--trk-editor-bg);
}

.trk-console-card {
  min-height: calc(100% - 2px);
  padding: 13px 14px 16px;
  border: 0.5px solid var(--trk-border);
  border-radius: 8px;
  background: var(--ops-code-bg);
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 11.5px;
  line-height: 1.68;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.12), inset 0 0.5px 0 rgba(255, 255, 255, 0.04);
}

.trk-console-stage--error .trk-console-card {
  border-color: color-mix(in srgb, var(--trk-red) 42%, var(--trk-border));
}

.trk-console-stage--error .trk-fglyph--terminal {
  --trk-fglyph-bg: color-mix(in srgb, var(--trk-red) 16%, transparent);
  --trk-fglyph-fg: var(--trk-red);
  box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--trk-red) 32%, transparent);
}

.trk-console-prompt {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  min-width: 0;
  color: var(--ops-text);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-cwd {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 55%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ops-text-4);
  font-size: 10.5px;
  line-height: inherit;
}

.trk-cmd-text {
  flex: 1 1 auto;
  min-width: 0;
  color: var(--ops-text);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-console-output {
  margin: 9px 0 0;
  padding: 9px 0 0;
  border-top: 0.5px solid color-mix(in srgb, var(--ops-text) 7%, transparent);
  background: transparent;
  color: var(--ops-text-2);
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-console-output .trk-caret {
  margin-left: 2px;
}

.trk-console-wait {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  padding-top: 9px;
  border-top: 0.5px solid color-mix(in srgb, var(--ops-text) 7%, transparent);
  color: var(--ops-text-3);
  font-size: 10.5px;
}

.trk-console-wait .spinner {
  width: 9px;
  height: 9px;
  border-color: color-mix(in srgb, var(--ops-accent) 24%, transparent);
  border-top-color: var(--ops-accent);
}

.trk-dots {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  margin-left: 2px;
}

.trk-dots i {
  display: block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--ops-text-3);
  animation: opsBounce 1.2s ease-in-out infinite;
}

.trk-dots i:nth-child(2) { animation-delay: 0.15s; }
.trk-dots i:nth-child(3) { animation-delay: 0.3s; }

.trk-console-empty {
  margin-top: 10px;
  padding-top: 9px;
  border-top: 0.5px solid color-mix(in srgb, var(--ops-text) 7%, transparent);
  color: var(--ops-text-4);
  font-size: 10.5px;
  font-style: italic;
}

.trk-console-stage > .trk-scroll {
  position: relative;
}

/* ── Live Track: generic operation stage ───────────────────────────────── */

.trk-generic-stage {
  background: var(--trk-editor-bg);
}

.trk-generic-body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 22px 34px;
  overflow: auto;
  text-align: center;
  background: radial-gradient(ellipse 56% 44% at 50% 26%, color-mix(in srgb, var(--ops-accent) 8%, transparent), transparent 74%);
}

.trk-generic-icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-bottom: 16px;
  border: 0.5px solid var(--trk-border);
  border-radius: 16px;
  background: linear-gradient(150deg, var(--trk-elevated), var(--trk-editor-bg));
  color: var(--ops-accent);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.18);
}

.trk-generic-target {
  max-width: min(100%, 560px);
  margin-top: 13px;
  padding: 5px 9px;
  border: 0.5px solid var(--trk-border-soft);
  border-radius: 5px;
  background: var(--ops-code-bg);
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 10.5px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.trk-generic-desc {
  max-width: 540px;
  margin: 11px 0 0;
  color: var(--ops-text-3);
  font-size: 11.5px;
  line-height: 1.65;
  text-wrap: pretty;
}

.trk-generic-output {
  width: 100%;
  max-width: 680px;
  margin-top: 18px;
  overflow: hidden;
  border: 0.5px solid var(--trk-border);
  border-radius: 8px;
  background: var(--ops-code-bg);
  text-align: left;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.12);
}

.trk-generic-output-head {
  padding: 6px 10px;
  border-bottom: 0.5px solid var(--trk-border-soft);
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.trk-generic-output pre {
  max-height: 290px;
  margin: 0;
  padding: 10px 12px;
  overflow: auto;
  background: transparent;
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 11px;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-generic-body .trk-tool-hint {
  margin-top: 16px;
}

.trk-generic-body .trk-console-empty {
  margin-top: 14px;
  border-top: 0;
}

/* ── Live Track: prose and reasoning drafts ────────────────────────────── */

.trk-prose-stage {
  background: var(--trk-editor-bg);
}

.trk-prose-wrap {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  outline: none;
  padding: 20px 18px 30px;
  background:
    radial-gradient(ellipse 70% 50% at 50% 0%, color-mix(in srgb, var(--ops-accent) 5%, transparent), transparent 70%),
    var(--trk-editor-bg);
}

.trk-prose-paper {
  max-width: 760px;
  margin: 0 auto;
  padding: 20px 22px 26px;
  border: 0.5px solid var(--trk-border-soft);
  border-radius: 9px;
  background: color-mix(in srgb, var(--trk-panel-bg) 62%, transparent);
  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.035), 0 8px 30px rgba(0, 0, 0, 0.08);
}

.trk-prose-text {
  margin-top: 12px;
  color: var(--ops-text);
  font-family: var(--ops-sans);
  font-size: 12.5px;
  line-height: 1.78;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  user-select: text;
  -webkit-user-select: text;
}

.trk-prose-stage.is-thinking .trk-prose-text {
  color: var(--ops-text-2);
  font-size: 12px;
  line-height: 1.8;
}

.trk-prose-stage.is-thinking .trk-prose-paper {
  background: color-mix(in srgb, var(--trk-panel-bg) 38%, transparent);
}

/* ── Live Track: model is preparing the next step ──────────────────────── */

.trk-thinking-stage {
  background: var(--trk-editor-bg);
}

.trk-thinking-body {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 24px 36px;
  overflow: auto;
  text-align: center;
  background: radial-gradient(ellipse 56% 46% at 50% 30%, color-mix(in srgb, var(--ops-accent) 11%, transparent), transparent 76%);
}

.trk-thinking-pulse {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  margin-bottom: 9px;
}

.trk-thinking-pulse span {
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ops-accent);
  opacity: 0.45;
  animation: opsBounce 1.35s ease-in-out infinite;
  box-shadow: 0 0 10px color-mix(in srgb, var(--ops-accent) 38%, transparent);
}

.trk-thinking-pulse span:nth-child(2) { animation-delay: 0.16s; }
.trk-thinking-pulse span:nth-child(3) { animation-delay: 0.32s; }

.trk-thinking-body p {
  max-width: 360px;
  margin: 8px 0 0;
  color: var(--ops-text-3);
  font-size: 11px;
  line-height: 1.65;
}

.trk-skeleton {
  display: flex;
  flex-direction: column;
  gap: 9px;
  width: min(100%, 360px);
  margin-top: 22px;
}

.trk-skeleton i {
  display: block;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(90deg,
    color-mix(in srgb, var(--ops-text) 6%, transparent) 0%,
    color-mix(in srgb, var(--ops-text) 14%, transparent) 45%,
    color-mix(in srgb, var(--ops-text) 6%, transparent) 100%);
  background-size: 200% 100%;
  animation: opsLoading 1.9s linear infinite;
}

/* ── Live Track: operations dock ───────────────────────────────────────── */

.trk-dock {
  position: relative;
  z-index: 8;
  flex: none;
  background: var(--trk-panel-bg);
  border-top: 0.5px solid var(--trk-border);
}

.trk-dock-head {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 31px;
  padding: 0 9px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 10.5px;
  line-height: 1;
  text-align: left;
  cursor: pointer;
  transition: background 0.13s ease;
}

.trk-root .trk-dock-head:hover {
  background: var(--ops-hover);
}

.trk-dock-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 4px;
  background: var(--trk-accent-soft);
  color: var(--ops-accent);
}

.trk-dock-title {
  flex: none;
  color: var(--ops-text-2);
  font-weight: 600;
  letter-spacing: 0.01em;
}

.trk-dock-count {
  flex: none;
  min-width: 16px;
  padding: 2px 4px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--ops-text) 7%, transparent);
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 9px;
  line-height: 1.1;
  text-align: center;
}

.trk-dock-latest {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  margin-left: 3px;
  color: var(--ops-text-3);
  font-size: 10px;
  line-height: 1;
}

.trk-dock-latest > span {
  min-width: 0;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-dock-latest--error { color: color-mix(in srgb, var(--trk-red) 78%, var(--ops-text) 22%); }
.trk-dock-latest--running { color: var(--trk-green); }

.trk-dot {
  flex: none;
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--ops-text-4);
}

.trk-dot--success { background: var(--trk-green); }
.trk-dot--error { background: var(--trk-red); }
.trk-dot--running { background: var(--trk-green); animation: trkPulseDot 1.45s ease-in-out infinite; }

.trk-dock-spacer {
  flex: 1 1 auto;
}

.trk-dock-tip {
  flex: none;
  color: var(--ops-text-4);
  font-size: 9.5px;
  letter-spacing: 0.02em;
}

.trk-dock-chevron {
  flex: none;
  display: grid;
  place-items: center;
  color: var(--ops-text-4);
  transition: transform 0.18s ease;
}

.trk-dock.is-open .trk-dock-chevron {
  transform: rotate(180deg);
}

.trk-dock-list {
  max-height: min(248px, 38vh);
  padding: 4px 4px 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--trk-editor-bg);
  border-top: 0.5px solid var(--trk-border-soft);
  animation: trkDockIn 0.17s ease-out;
}

.trk-dock-empty {
  padding: 16px 10px;
  color: var(--ops-text-4);
  font-size: 10.5px;
  text-align: center;
}

.trk-root button.trk-dock-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 34px;
  padding: 5px 7px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ops-text);
  font-family: var(--ops-sans);
  text-align: left;
  cursor: pointer;
  transition: background 0.12s ease;
}

.trk-root button.trk-dock-row:hover {
  background: var(--ops-hover);
}

.trk-dock-row-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--ops-text) 7%, transparent);
  color: var(--ops-text-3);
}

.trk-dock-row-icon--file { color: var(--ops-file); background: color-mix(in srgb, var(--ops-file) 14%, transparent); }
.trk-dock-row-icon--terminal { color: var(--trk-amber); background: color-mix(in srgb, var(--trk-amber) 14%, transparent); }
.trk-dock-row-icon--search { color: var(--ops-search); background: color-mix(in srgb, var(--ops-search) 14%, transparent); }
.trk-dock-row-icon--web { color: var(--ops-web); background: color-mix(in srgb, var(--ops-web) 14%, transparent); }
.trk-dock-row-icon--agent { color: var(--ops-agent); background: color-mix(in srgb, var(--ops-agent) 14%, transparent); }

.trk-dock-row-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.trk-dock-row-title {
  overflow: hidden;
  color: var(--ops-text);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-dock-row-target {
  overflow: hidden;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 9px;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-dock-row-meta {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--ops-text-3);
  font-size: 9px;
  line-height: 1;
  white-space: nowrap;
}

.trk-dock-row-time {
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
}

.trk-root button.trk-dock-all {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 100%;
  margin-top: 4px;
  padding: 8px 8px 9px;
  border: 0;
  border-top: 0.5px solid var(--trk-border-soft);
  border-radius: 0;
  background: transparent;
  color: var(--ops-accent);
  font-family: var(--ops-sans);
  font-size: 10.5px;
  line-height: 1.2;
  cursor: pointer;
  transition: color 0.13s ease, background 0.13s ease;
}

.trk-root button.trk-dock-all:hover {
  background: var(--trk-accent-soft);
}

/* ── Live Track: status bar ────────────────────────────────────────────── */

.trk-statusbar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  min-height: 24px;
  padding: 0 9px;
  overflow: hidden;
  background: var(--trk-panel-bg);
  border-top: 0.5px solid var(--trk-border-soft);
  color: var(--ops-text-4);
  font-size: 9.5px;
  line-height: 1;
  white-space: nowrap;
}

.trk-statusbar .status-dot {
  width: 5px;
  height: 5px;
}

.trk-statusbar .status-sep {
  opacity: 0.55;
}

.trk-status-lang {
  color: var(--ops-text-3);
}

.trk-statusbar .statusbar-spacer {
  flex: 1 1 auto;
}

.trk-statusbar .statusbar-mono {
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  letter-spacing: 0.03em;
}

/* ── Live Track animations ─────────────────────────────────────────────── */

@keyframes trkCaret {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.16; }
}

@keyframes trkPulseDot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.8); }
}

@keyframes trkStageIn {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes trkLineIn {
  from { background-color: color-mix(in srgb, var(--ops-accent) 19%, transparent); }
  to { background-color: transparent; }
}

@keyframes trkAddIn {
  0% {
    opacity: 0;
    transform: translateX(-8px);
    background-color: color-mix(in srgb, var(--trk-green) 42%, transparent);
  }
  58% {
    opacity: 1;
    transform: translateX(0);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
    background-color: color-mix(in srgb, var(--trk-green) 17%, transparent);
  }
}

@keyframes trkDelIn {
  0% {
    background-color: color-mix(in srgb, var(--trk-red) 34%, transparent);
    box-shadow: inset 3px 0 0 color-mix(in srgb, var(--trk-red) 85%, transparent);
  }
  100% {
    background-color: color-mix(in srgb, var(--trk-red) 15%, transparent);
    box-shadow: inset 0 0 0 transparent;
  }
}

@keyframes trkWritingIn {
  from { opacity: 0; transform: translateY(-3px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes trkQuill {
  0%, 100% { transform: translate(0, 0) rotate(-5deg); }
  50% { transform: translate(1px, -1px) rotate(4deg); }
}

@keyframes trkMeter {
  0%, 100% { height: 4px; opacity: 0.4; }
  50% { height: 15px; opacity: 1; }
}

@keyframes trkProgress {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(315%); }
}

@keyframes trkOrbSpin {
  to { transform: rotate(360deg); }
}

@keyframes trkJumpIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes trkDockIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ── Live Track: responsive container queries ──────────────────────────── */

@container (max-width: 540px) {
  .trk-lang-badge {
    display: none;
  }

  .trk-dock-tip {
    display: none;
  }

  .trk-editor-foot .trk-tool-chip {
    display: none;
  }

  .trk-lines {
    font-size: 12.25px;
  }

  .trk-prose-wrap {
    padding: 15px 12px 24px;
  }

  .trk-prose-paper {
    padding: 17px 17px 22px;
  }
}

@container (max-width: 430px) {
  .trk-mode-btn {
    width: 25px;
    padding: 0;
    justify-content: center;
  }

  .trk-mode-btn > span {
    display: none;
  }

  .trk-tab {
    max-width: 150px;
    padding: 0 8px;
    gap: 5px;
    font-size: 11px;
  }

  .trk-tab-count {
    display: none;
  }

  .trk-meta {
    gap: 6px;
    padding: 0 8px 0 9px;
    font-size: 10px;
  }

  .trk-breadcrumbs {
    gap: 4px;
  }

  .trk-crumb {
    max-width: 112px;
  }

  .trk-ln {
    width: 35px;
    padding-right: 7px;
    font-size: 9.5px;
  }

  .trk-ln--old {
    width: 30px;
    padding-right: 5px;
  }

  .trk-src {
    padding-right: 18px;
  }

  .trk-lines {
    font-size: 11.75px;
  }

  .trk-dock-latest {
    display: none;
  }

  .trk-dock-head {
    padding: 0 7px;
  }

  .trk-editor-foot {
    gap: 5px;
    padding: 0 8px;
    font-size: 10px;
  }

  .trk-editor-foot .trk-stat--lines {
    display: none;
  }

  .trk-tool-body,
  .trk-generic-body,
  .trk-thinking-body {
    padding-left: 14px;
    padding-right: 14px;
  }

  .trk-tool-title {
    font-size: 15.5px;
  }

  .trk-draft-terminal,
  .trk-draft-args {
    padding: 9px 10px;
    font-size: 10.75px;
  }

  .trk-console-scroll {
    padding: 8px 8px 16px;
  }

  .trk-console-card {
    padding: 10px 10px 13px;
    font-size: 10.75px;
  }

  .trk-prose-wrap {
    padding: 10px 8px 20px;
  }

  .trk-prose-paper {
    padding: 14px 13px 18px;
    border-radius: 7px;
  }

  .trk-prose-text {
    font-size: 12px;
  }

  .trk-jump {
    right: 9px;
    bottom: 10px;
  }

  .trk-statusbar {
    padding: 0 7px;
    gap: 4px;
    font-size: 9px;
  }
}

@container (max-width: 320px) {
  .trk-breadcrumbs {
    display: none;
  }

  .trk-meta {
    justify-content: flex-end;
  }

  .trk-sync {
    margin-right: auto;
  }

  .trk-tab {
    max-width: 126px;
    padding: 0 7px;
  }

  .trk-tool-chip {
    display: none;
  }

  .trk-dock-count {
    display: none;
  }

  .trk-statusbar .statusbar-mono {
    display: none;
  }

  .trk-editor-foot .trk-stat--lines {
    display: none;
  }
}
`
