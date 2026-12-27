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

/* ── Trace 0.4: category palette, IDE toolbar, team workspace ──────────── */

.trk-root {
  --trk-cat-file: #4c9ff5;
  --trk-cat-terminal: #e0a24a;
  --trk-cat-search: #a78bfa;
  --trk-cat-web: #35b8a2;
  --trk-cat-agent: #e071ad;
  --trk-cat-other: #8792a2;
  --trk-cat: var(--trk-cat-other);
  --trk-cat-soft: color-mix(in srgb, var(--trk-cat) 13%, transparent);
}

.trk-root[data-cat="file"] { --trk-cat: var(--trk-cat-file); }
.trk-root[data-cat="terminal"] { --trk-cat: var(--trk-cat-terminal); }
.trk-root[data-cat="search"] { --trk-cat: var(--trk-cat-search); }
.trk-root[data-cat="web"] { --trk-cat: var(--trk-cat-web); }
.trk-root[data-cat="agent"] { --trk-cat: var(--trk-cat-agent); }
.trk-root[data-cat="other"] { --trk-cat: var(--trk-cat-other); }

.trk-root [data-cat="file"] { --cat-color: var(--trk-cat-file); }
.trk-root [data-cat="terminal"] { --cat-color: var(--trk-cat-terminal); }
.trk-root [data-cat="search"] { --cat-color: var(--trk-cat-search); }
.trk-root [data-cat="web"] { --cat-color: var(--trk-cat-web); }
.trk-root [data-cat="agent"] { --cat-color: var(--trk-cat-agent); }
.trk-root [data-cat="other"] { --cat-color: var(--trk-cat-other); }

.trk-root[data-cat] .topbar {
  box-shadow: inset 0 -1.5px 0 color-mix(in srgb, var(--trk-cat) 48%, transparent);
}

.trk-root[data-cat] .brand-mark {
  background: linear-gradient(135deg, var(--trk-cat), color-mix(in srgb, var(--trk-cat) 48%, #6a55df));
  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.3), 0 2px 10px color-mix(in srgb, var(--trk-cat) 34%, transparent);
}

.trk-root[data-cat] .trk-statusbar .status-dot:not(.is-live) {
  background: var(--trk-cat);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--trk-cat) 16%, transparent);
}

.trk-root[data-cat] .trk-statusbar .statusbar-mono {
  color: var(--trk-cat);
}

.trk-root[data-cat] .trk-jump {
  border-color: color-mix(in srgb, var(--trk-cat) 52%, transparent);
}

.trk-root[data-cat] .trk-jump svg {
  color: var(--trk-cat);
}

.trk-spinner--small,
.spinner--small {
  width: 9px;
  height: 9px;
  border-width: 1.25px;
}

.trk-spinner--tiny,
.spinner--tiny {
  width: 7px;
  height: 7px;
  border-width: 1px;
}

.trk-fglyph--file { --trk-fglyph-bg: color-mix(in srgb, var(--trk-cat-file) 18%, transparent); --trk-fglyph-fg: var(--trk-cat-file); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--trk-cat-file) 32%, transparent); }
.trk-fglyph--search { --trk-fglyph-bg: color-mix(in srgb, var(--trk-cat-search) 18%, transparent); --trk-fglyph-fg: var(--trk-cat-search); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--trk-cat-search) 32%, transparent); }
.trk-fglyph--web { --trk-fglyph-bg: color-mix(in srgb, var(--trk-cat-web) 18%, transparent); --trk-fglyph-fg: var(--trk-cat-web); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--trk-cat-web) 32%, transparent); }
.trk-fglyph--agent { --trk-fglyph-bg: color-mix(in srgb, var(--trk-cat-agent) 18%, transparent); --trk-fglyph-fg: var(--trk-cat-agent); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--trk-cat-agent) 32%, transparent); }
.trk-fglyph--other { --trk-fglyph-bg: color-mix(in srgb, var(--trk-cat-other) 18%, transparent); --trk-fglyph-fg: var(--trk-cat-other); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--trk-cat-other) 32%, transparent); }

.trk-view-toggle {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 6px;
  border: 0.5px solid var(--trk-border);
  border-radius: 4px;
  background: transparent;
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 9.5px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}

.trk-view-toggle:hover {
  background: var(--ops-hover);
  color: var(--ops-text);
  border-color: color-mix(in srgb, var(--ops-text) 20%, var(--trk-border));
}

.trk-view-toggle.is-active {
  background: var(--trk-accent-soft);
  border-color: var(--trk-accent-line);
  color: var(--ops-accent);
}

.trk-lines--wrap {
  width: 100%;
  min-width: 0;
}

.trk-lines--wrap .trk-line {
  white-space: pre-wrap;
  min-width: 0;
}

.trk-lines--wrap .trk-src {
  flex: 1 1 auto;
  min-width: 0;
  padding-right: 16px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.trk-lines--nowrap {
  width: max-content;
  min-width: 100%;
}

.trk-lines--nowrap .trk-src {
  white-space: pre;
}

/* ── Tool-call draft: an IDE instrument panel instead of a spinner ─────── */

.trk-tool-stage {
  --trk-tool-accent: var(--ops-accent);
  position: relative;
  isolation: isolate;
  background:
    radial-gradient(ellipse 70% 55% at 50% 8%, color-mix(in srgb, var(--trk-tool-accent) 15%, transparent), transparent 72%),
    var(--trk-editor-bg);
}

.trk-tool-stage--file { --trk-tool-accent: var(--trk-cat-file); }
.trk-tool-stage--terminal { --trk-tool-accent: var(--trk-cat-terminal); }
.trk-tool-stage--search { --trk-tool-accent: var(--trk-cat-search); }
.trk-tool-stage--web { --trk-tool-accent: var(--trk-cat-web); }
.trk-tool-stage--agent { --trk-tool-accent: var(--trk-cat-agent); }
.trk-tool-stage--other { --trk-tool-accent: var(--trk-cat-other); }

.trk-tool-stage .trk-tool-body {
  position: relative;
  align-items: stretch;
  justify-content: center;
  gap: 18px;
  padding: 26px 18px 26px;
  overflow: auto;
  text-align: left;
  isolation: isolate;
}

.trk-tool-ambient {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.trk-tool-ambient i {
  position: absolute;
  display: block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--trk-tool-accent);
  opacity: 0.28;
  box-shadow: 0 0 12px 2px color-mix(in srgb, var(--trk-tool-accent) 45%, transparent);
  animation: trkAmbientDrift 5.5s ease-in-out infinite alternate;
}

.trk-tool-ambient i:nth-child(1) { left: 10%; top: 18%; animation-delay: -0.4s; }
.trk-tool-ambient i:nth-child(2) { left: 78%; top: 14%; width: 2px; height: 2px; animation-delay: -1.7s; animation-duration: 7s; }
.trk-tool-ambient i:nth-child(3) { left: 88%; top: 56%; animation-delay: -3.1s; animation-duration: 6.2s; }
.trk-tool-ambient i:nth-child(4) { left: 24%; top: 76%; width: 2px; height: 2px; animation-delay: -2.3s; animation-duration: 8s; }
.trk-tool-ambient i:nth-child(5) { left: 56%; top: 88%; width: 2px; height: 2px; animation-delay: -4.2s; animation-duration: 6.8s; }
.trk-tool-ambient i:nth-child(6) { left: 7%; top: 52%; width: 4px; height: 4px; opacity: 0.16; animation-delay: -5.1s; animation-duration: 9s; }

.trk-tool-hero {
  display: flex;
  align-items: center;
  gap: 24px;
  width: 100%;
  max-width: 610px;
  margin: 0 auto;
}

.trk-tool-hero-copy {
  min-width: 0;
  flex: 1 1 auto;
}

.trk-tool-stage .trk-tool-orb {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: 104px;
  height: 104px;
  margin: 0;
  border: 1px solid color-mix(in srgb, var(--trk-tool-accent) 30%, var(--trk-border));
  border-radius: 30px;
  background:
    radial-gradient(circle at 34% 24%, color-mix(in srgb, var(--trk-tool-accent) 28%, transparent), transparent 56%),
    linear-gradient(155deg, color-mix(in srgb, var(--ops-surface) 90%, var(--trk-tool-accent) 10%), var(--trk-editor-bg));
  color: var(--trk-tool-accent);
  box-shadow:
    0 0 0 5px color-mix(in srgb, var(--trk-tool-accent) 5%, transparent),
    0 18px 40px color-mix(in srgb, var(--trk-tool-accent) 16%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.09);
  overflow: visible;
}

.trk-tool-stage .trk-tool-orb::before {
  content: '';
  position: absolute;
  inset: 16px;
  border: 0.5px dashed color-mix(in srgb, var(--trk-tool-accent) 28%, transparent);
  border-radius: 20px;
  pointer-events: none;
}

.trk-tool-stage .trk-orb-ring {
  position: absolute;
  pointer-events: none;
  border-radius: 38px;
}

.trk-tool-stage .trk-orb-ring--outer {
  inset: -13px;
  border: 1px dashed color-mix(in srgb, var(--trk-tool-accent) 38%, transparent);
  animation: trkOrbSpin 13s linear infinite;
}

.trk-tool-stage .trk-orb-ring--inner {
  inset: 7px;
  border: 1.5px solid transparent;
  border-top-color: color-mix(in srgb, var(--trk-tool-accent) 90%, #fff 8%);
  border-right-color: color-mix(in srgb, var(--trk-tool-accent) 30%, transparent);
  border-radius: 24px;
  animation: trkOrbSpin 2.4s linear infinite reverse;
}

.trk-tool-stage .trk-orb-sweep {
  position: absolute;
  inset: -3px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 0 62%, color-mix(in srgb, var(--trk-tool-accent) 68%, transparent) 86%, transparent);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px));
  mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 1px));
  animation: trkOrbSpin 3.8s linear infinite;
  opacity: 0.8;
  pointer-events: none;
}

.trk-tool-stage .trk-orb-core {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 1px solid color-mix(in srgb, var(--trk-tool-accent) 42%, transparent);
  border-radius: 17px;
  background: color-mix(in srgb, var(--trk-tool-accent) 16%, var(--trk-panel-bg));
  color: var(--trk-tool-accent);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 24px color-mix(in srgb, var(--trk-tool-accent) 22%, transparent);
  animation: trkCorePulse 2.6s ease-in-out infinite;
}

.trk-tool-stage .trk-orb-sat {
  position: absolute;
  z-index: 2;
  display: block;
  width: 7px;
  height: 7px;
  border: 1.5px solid var(--trk-editor-bg);
  border-radius: 50%;
  background: var(--trk-tool-accent);
  box-shadow: 0 0 10px color-mix(in srgb, var(--trk-tool-accent) 60%, transparent);
  animation: trkSatFloat 2.8s ease-in-out infinite;
}

.trk-tool-stage .trk-orb-sat--a { top: 0; right: 15px; animation-delay: -0.2s; }
.trk-tool-stage .trk-orb-sat--b { right: -5px; bottom: 23px; width: 5px; height: 5px; animation-delay: -1.3s; }
.trk-tool-stage .trk-orb-sat--c { bottom: -1px; left: 22px; width: 5px; height: 5px; animation-delay: -2.1s; }

.trk-tool-stage .trk-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--trk-tool-accent);
}

.trk-kicker-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 16%, transparent);
  animation: trkKickerPulse 1.6s ease-in-out infinite;
}

.trk-tool-stage .trk-tool-title {
  margin: 7px 0 0;
  color: var(--ops-text);
  font-size: 20px;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.trk-tool-pills {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.trk-tool-stage .trk-tool-name-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 0;
  padding: 4px 8px;
  border-color: color-mix(in srgb, var(--trk-tool-accent) 28%, var(--trk-border));
  border-radius: 5px;
  background: color-mix(in srgb, var(--trk-tool-accent) 8%, transparent);
  color: var(--ops-text-2);
  font-size: 9.5px;
}

.trk-tool-kind-pill {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 8px;
  border: 0.5px solid color-mix(in srgb, var(--trk-tool-accent) 26%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--trk-tool-accent) 13%, transparent);
  color: var(--trk-tool-accent);
  font-family: var(--ops-sans);
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
}

.trk-tool-clock {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 21px;
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 9.5px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.trk-tool-clock .spinner {
  border-color: color-mix(in srgb, var(--trk-tool-accent) 25%, transparent);
  border-top-color: var(--trk-tool-accent);
}

.trk-tool-terminal {
  width: 100%;
  max-width: 610px;
  margin: 0 auto;
  overflow: hidden;
  border: 0.5px solid color-mix(in srgb, var(--trk-tool-accent) 26%, var(--trk-border));
  border-radius: 10px;
  background: var(--ops-code-bg);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.16), inset 0 0.5px 0 rgba(255, 255, 255, 0.04);
}

.trk-tool-terminal-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 8px 11px;
  border-bottom: 0.5px solid var(--trk-border-soft);
  background: color-mix(in srgb, var(--trk-tool-accent) 6%, var(--trk-panel-bg));
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 9px;
  line-height: 1;
}

.trk-tool-terminal-dots {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

.trk-tool-terminal-dots i {
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--trk-red);
  opacity: 0.75;
}

.trk-tool-terminal-dots i:nth-child(2) { background: var(--trk-cat-terminal); }
.trk-tool-terminal-dots i:nth-child(3) { background: var(--trk-green); }

.trk-tool-terminal-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-tool-terminal-live {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--trk-tool-accent);
  font-size: 8px;
  font-weight: 650;
  letter-spacing: 0.1em;
}

.trk-tool-terminal-live i {
  display: block;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
  animation: trkPulseDot 1.4s ease-in-out infinite;
}

.trk-tool-terminal-body {
  min-height: 104px;
  max-height: 230px;
  padding: 14px 14px 13px;
  overflow: auto;
  color: var(--ops-text);
  font-family: var(--ops-mono);
  font-size: 11.5px;
  line-height: 1.65;
  text-align: left;
}

.trk-tool-terminal-body .trk-draft-terminal,
.trk-tool-terminal-body .trk-draft-args {
  width: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  overflow: visible;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  color: var(--ops-text);
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  white-space: pre-wrap;
}

.trk-tool-terminal-body .trk-draft-terminal {
  display: flex;
  align-items: flex-start;
  gap: 7px;
}

.trk-tool-terminal-body .trk-draft-terminal code,
.trk-tool-terminal-body .trk-draft-args code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-tool-terminal-body .trk-prompt {
  color: var(--trk-tool-accent);
}

.trk-tool-terminal-body .trk-draft-placeholder {
  color: var(--ops-text-4);
  font-style: italic;
}

.trk-tool-terminal-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 0;
  padding: 8px 12px;
  border-top: 0.5px solid var(--trk-border-soft);
  background: color-mix(in srgb, var(--trk-panel-bg) 70%, transparent);
}

.trk-tool-terminal-foot .trk-tool-hint {
  justify-content: flex-start;
  margin-top: 0;
  min-width: 0;
  overflow: hidden;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 9.5px;
}

.trk-tool-terminal-foot .trk-tool-hint .spinner {
  border-color: color-mix(in srgb, var(--trk-tool-accent) 25%, transparent);
  border-top-color: var(--trk-tool-accent);
}

.trk-tool-char-count {
  flex: none;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
}

.trk-tool-steps {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  color: var(--ops-text-4);
  font-family: var(--ops-sans);
  font-size: 9.5px;
  line-height: 1;
}

.trk-tool-steps span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
}

.trk-tool-steps span:not(.is-active) { opacity: 0.58; }

.trk-tool-steps i {
  display: block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.trk-tool-steps .is-active {
  color: var(--trk-tool-accent);
  font-weight: 650;
}

.trk-tool-steps .is-active i {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--trk-tool-accent) 15%, transparent);
  animation: trkPulseDot 1.4s ease-in-out infinite;
}

/* ── Terminal run: chrome, live clock, output shimmer and scanline ──────── */

.trk-console-card {
  position: relative;
  overflow: hidden;
  padding: 0;
  border-color: color-mix(in srgb, var(--trk-cat-terminal) 26%, var(--trk-border));
}

.trk-console-card.is-running {
  border-color: color-mix(in srgb, var(--trk-cat-terminal) 46%, var(--trk-border));
  box-shadow: 0 0 0 0.5px color-mix(in srgb, var(--trk-cat-terminal) 16%, transparent), 0 16px 36px rgba(0, 0, 0, 0.16);
}

.trk-console-chrome {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 9px 12px;
  border-bottom: 0.5px solid var(--trk-border-soft);
  background: color-mix(in srgb, var(--trk-cat-terminal) 6%, var(--trk-panel-bg));
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 9px;
  line-height: 1;
}

.trk-console-dots {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
}

.trk-console-dots i {
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--trk-red);
  opacity: 0.75;
}

.trk-console-dots i:nth-child(2) { background: var(--trk-cat-terminal); }
.trk-console-dots i:nth-child(3) { background: var(--trk-green); }

.trk-console-chrome-title {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-console-state {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--ops-text-3);
  font-size: 8px;
  font-weight: 650;
  letter-spacing: 0.1em;
}

.trk-console-state i {
  display: block;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
}

.trk-console-state.is-running {
  color: var(--trk-cat-terminal);
}

.trk-console-state.is-running i {
  animation: trkPulseDot 1.4s ease-in-out infinite;
}

.trk-console-state.is-error { color: var(--trk-red); }
.trk-console-state.is-done { color: var(--ops-ok); }

.trk-console-card .trk-console-prompt {
  padding: 13px 14px 0;
}

.trk-console-card .trk-console-output {
  margin: 10px 14px 0;
  padding: 10px 0 16px;
}

.trk-console-card .trk-console-wait {
  margin: 12px 14px 0;
  padding: 12px 0 16px;
}

.trk-console-card .trk-console-empty {
  margin: 12px 14px 0;
  padding: 10px 0 16px;
}

.trk-console-wait-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  width: 100%;
  color: var(--ops-text-3);
  font-size: 10px;
  line-height: 1.5;
}

.trk-console-wait-line .trk-dots { margin-left: 0; }

.trk-console-skeleton {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  margin-bottom: 11px;
}

.trk-console-skeleton i {
  display: block;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(90deg,
    color-mix(in srgb, var(--trk-cat-terminal) 8%, var(--ops-text) 4%) 0%,
    color-mix(in srgb, var(--trk-cat-terminal) 24%, var(--ops-text) 6%) 48%,
    color-mix(in srgb, var(--trk-cat-terminal) 8%, var(--ops-text) 4%) 100%);
  background-size: 200% 100%;
  animation: trkSkeleton 1.6s linear infinite;
}

.trk-console-skeleton i:nth-child(1) { width: 68%; }
.trk-console-skeleton i:nth-child(2) { width: 94%; animation-delay: 0.12s; }
.trk-console-skeleton i:nth-child(3) { width: 56%; animation-delay: 0.24s; }
.trk-console-skeleton i:nth-child(4) { width: 82%; animation-delay: 0.36s; }

.trk-console-scan {
  position: absolute;
  left: 0;
  right: 0;
  top: -40%;
  height: 42%;
  pointer-events: none;
  background: linear-gradient(180deg, transparent, color-mix(in srgb, var(--trk-cat-terminal) 10%, transparent), transparent);
  animation: trkConsoleScan 2.8s linear infinite;
}

.trk-stat--live {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--trk-cat-terminal);
}

.trk-stat--live .spinner {
  border-color: color-mix(in srgb, var(--trk-cat-terminal) 26%, transparent);
  border-top-color: var(--trk-cat-terminal);
}

.trk-root .trk-jump--console {
  bottom: 44px;
}

/* ── Team workspace: agent switcher and overview ────────────────────────── */

.trk-agentbar {
  --trk-editor-bg: var(--ops-bg);
  --trk-panel-bg: var(--ops-surface);
  --trk-border: var(--ops-border);
  --trk-border-soft: var(--ops-border-soft);
  --trk-cat-file: #4c9ff5;
  --trk-cat-terminal: #e0a24a;
  --trk-cat-search: #a78bfa;
  --trk-cat-web: #35b8a2;
  --trk-cat-agent: #e071ad;
  --trk-cat-other: #8792a2;
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 38px;
  padding: 5px 10px;
  overflow-x: auto;
  overflow-y: hidden;
  border-bottom: 0.5px solid var(--trk-border-soft);
  background: color-mix(in srgb, var(--trk-panel-bg) 76%, var(--trk-editor-bg));
  scrollbar-width: none;
}

.trk-agentbar::-webkit-scrollbar { display: none; }

.trk-agentbar-label {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8px;
  font-weight: 650;
  letter-spacing: 0.13em;
  line-height: 1;
}

.trk-agentbar-label svg { color: var(--trk-cat-agent); }

.trk-agentbar-total {
  display: inline-grid;
  place-items: center;
  min-width: 15px;
  height: 15px;
  padding: 0 4px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--trk-cat-agent) 14%, transparent);
  color: var(--trk-cat-agent);
  font-size: 8px;
  letter-spacing: 0;
}

.trk-agentbar-chips {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.trk-agent-chip {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 8px;
  border: 0.5px solid var(--trk-border);
  border-radius: 6px;
  background: color-mix(in srgb, var(--ops-text) 3%, transparent);
  color: var(--ops-text-2);
  font-family: var(--ops-sans);
  font-size: 10px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}

.trk-agent-chip:hover {
  background: var(--ops-hover);
  color: var(--ops-text);
  border-color: color-mix(in srgb, var(--ops-text) 20%, var(--trk-border));
}

.trk-agent-chip.is-active {
  color: var(--ops-text);
  border-color: color-mix(in srgb, var(--agent-color, var(--ops-accent)) 56%, transparent);
  background: color-mix(in srgb, var(--agent-color, var(--ops-accent)) 14%, var(--trk-panel-bg));
  box-shadow: inset 0 -2px 0 var(--agent-color, var(--ops-accent));
}

.trk-agent-chip-overview { --agent-color: var(--ops-accent); }

.trk-agent-dot {
  display: block;
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--agent-color, var(--ops-accent));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--agent-color, var(--ops-accent)) 18%, transparent);
}

.trk-agent-chip.is-running .trk-agent-dot {
  animation: trkPulseDot 1.45s ease-in-out infinite;
}

.trk-agent-chip-pulse {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--agent-color, var(--ops-accent));
  box-shadow: 0 0 0 2px var(--trk-panel-bg);
  animation: opsPulse 1.4s ease-in-out infinite;
}

.trk-agent-chip-name {
  max-width: 108px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trk-agent-chip-count {
  flex: none;
  margin-left: 2px;
  padding-left: 5px;
  border-left: 0.5px solid var(--trk-border);
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8px;
  font-variant-numeric: tabular-nums;
}

.trk-overview {
  background: var(--trk-editor-bg);
}

.trk-overview-scroll {
  flex: 1 1 auto;
  min-height: 0;
  padding: 18px 14px 28px;
  overflow: auto;
  scrollbar-gutter: stable;
  background:
    radial-gradient(ellipse 80% 44% at 50% 0%, color-mix(in srgb, var(--ops-accent) 7%, transparent), transparent 72%),
    var(--trk-editor-bg);
}

.trk-overview-hero {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 11px;
  padding: 18px 18px;
  overflow: hidden;
  border: 0.5px solid var(--trk-border);
  border-radius: 12px;
  background:
    linear-gradient(135deg,
      color-mix(in srgb, var(--ops-accent) 9%, var(--trk-panel-bg)),
      var(--trk-panel-bg) 62%);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1), inset 0 0.5px 0 rgba(255, 255, 255, 0.04);
}

.trk-overview-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(90deg, color-mix(in srgb, var(--ops-text) 3%, transparent) 1px, transparent 1px),
    linear-gradient(0deg, color-mix(in srgb, var(--ops-text) 3%, transparent) 1px, transparent 1px);
  background-size: 22px 22px;
  mask-image: linear-gradient(90deg, transparent 25%, #000 100%);
  opacity: 0.55;
}

.trk-overview-hero-copy {
  position: relative;
  z-index: 1;
  min-width: 0;
  flex: 1 1 auto;
}

.trk-overview-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--ops-accent);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  font-weight: 650;
  letter-spacing: 0.14em;
  line-height: 1;
}

.trk-overview-signal {
  display: block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 15%, transparent);
  animation: trkKickerPulse 1.6s ease-in-out infinite;
}

.trk-overview-hero h2 {
  margin: 9px 0 6px;
  color: var(--ops-text);
  font-family: var(--ops-sans);
  font-size: 21px;
  font-weight: 680;
  letter-spacing: -0.025em;
  line-height: 1.25;
  text-wrap: balance;
}

.trk-overview-hero p {
  max-width: 400px;
  margin: 0;
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 11.5px;
  line-height: 1.65;
}

.trk-overview-orb {
  position: relative;
  z-index: 1;
  flex: none;
  display: grid;
  place-items: center;
  width: 92px;
  height: 92px;
  margin-right: 4px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--ops-accent) 12%, transparent), transparent 68%);
  color: var(--ops-accent);
}

.trk-overview-orbit {
  position: absolute;
  display: block;
  border-radius: 50%;
  pointer-events: none;
}

.trk-overview-orbit-a {
  inset: 2px;
  border: 1px dashed color-mix(in srgb, var(--ops-accent) 38%, transparent);
  animation: trkOrbSpin 16s linear infinite;
}

.trk-overview-orbit-b {
  inset: 13px;
  border: 1px dotted color-mix(in srgb, var(--trk-cat-agent) 42%, transparent);
  animation: trkOrbSpin 9s linear infinite reverse;
}

.trk-overview-core {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid color-mix(in srgb, var(--ops-accent) 44%, transparent);
  border-radius: 15px;
  background: linear-gradient(140deg, var(--ops-accent), color-mix(in srgb, var(--ops-accent) 55%, #7859e8));
  color: #fff;
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--ops-accent) 8%, transparent), 0 10px 24px color-mix(in srgb, var(--ops-accent) 28%, transparent);
  animation: trkCorePulse 3.2s ease-in-out infinite;
}

.trk-overview-satellite {
  position: absolute;
  display: block;
  width: 6px;
  height: 6px;
  border: 1px solid var(--trk-panel-bg);
  border-radius: 50%;
  box-shadow: 0 0 8px currentColor;
  animation: trkSatFloat 3s ease-in-out infinite;
}

.trk-overview-satellite-a { top: 6px; left: 23px; background: var(--trk-cat-file); color: var(--trk-cat-file); }
.trk-overview-satellite-b { right: 9px; bottom: 16px; background: var(--trk-cat-terminal); color: var(--trk-cat-terminal); animation-delay: -1.1s; }
.trk-overview-satellite-c { top: 34px; right: 5px; width: 4px; height: 4px; background: var(--trk-cat-web); color: var(--trk-cat-web); animation-delay: -2s; }

.trk-overview-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 7px;
  margin-bottom: 16px;
}

.trk-overview-metric {
  --metric-color: var(--ops-accent);
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  padding: 10px 10px 9px;
  border: 0.5px solid var(--trk-border);
  border-top: 2px solid var(--metric-color);
  border-radius: 8px;
  background: color-mix(in srgb, var(--trk-panel-bg) 86%, transparent);
}

.trk-overview-metric[data-tone="agent"] { --metric-color: var(--trk-cat-agent); }
.trk-overview-metric[data-tone="file"] { --metric-color: var(--trk-cat-file); }
.trk-overview-metric[data-tone="terminal"] { --metric-color: var(--trk-cat-terminal); }
.trk-overview-metric[data-tone="error"] { --metric-color: var(--trk-red); }
.trk-overview-metric[data-tone="ok"] { --metric-color: var(--ops-ok); }

.trk-overview-metric-label {
  overflow: hidden;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8px;
  font-weight: 600;
  letter-spacing: 0.1em;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-overview-metric-value {
  color: var(--ops-text);
  font-family: var(--ops-mono);
  font-size: 19px;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.trk-overview-metric-sub {
  overflow: hidden;
  color: var(--ops-text-4);
  font-size: 9px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-overview-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  margin: 16px 2px 8px;
}

.trk-overview-section-head:first-of-type { margin-top: 2px; }

.trk-overview-section-head h3 {
  margin: 0;
  color: var(--ops-text-2);
  font-family: var(--ops-sans);
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.01em;
  line-height: 1.3;
}

.trk-overview-section-head > span {
  color: var(--ops-text-4);
  font-size: 9px;
  line-height: 1.3;
  text-align: right;
}

.trk-agent-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(238px, 1fr));
  gap: 8px;
}

.trk-agent-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
  padding: 12px 12px 11px 14px;
  overflow: hidden;
  border: 0.5px solid var(--trk-border);
  border-radius: 10px;
  background:
    linear-gradient(160deg, color-mix(in srgb, var(--agent-color, var(--ops-accent)) 6%, var(--trk-panel-bg)), var(--trk-panel-bg) 68%);
  color: var(--ops-text);
  font-family: var(--ops-sans);
  text-align: left;
  cursor: pointer;
  appearance: none;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.trk-agent-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--agent-color, var(--ops-accent));
  opacity: 0.8;
}

.trk-agent-card:hover {
  transform: translateY(-1px);
  border-color: color-mix(in srgb, var(--agent-color, var(--ops-accent)) 44%, var(--trk-border));
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.14);
}

.trk-agent-card.is-active {
  border-color: color-mix(in srgb, var(--agent-color, var(--ops-accent)) 58%, transparent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--agent-color, var(--ops-accent)) 22%, transparent), 0 10px 24px rgba(0, 0, 0, 0.14);
}

.trk-agent-card.is-running::after {
  content: '';
  position: absolute;
  top: -34px;
  right: -34px;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--agent-color, var(--ops-accent)) 18%, transparent), transparent 68%);
  pointer-events: none;
  animation: trkAvatarPulse 2.6s ease-in-out infinite;
}

.trk-agent-card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.trk-agent-avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 31px;
  height: 31px;
  border: 1px solid color-mix(in srgb, var(--agent-color, var(--ops-accent)) 34%, transparent);
  border-radius: 9px;
  background: color-mix(in srgb, var(--agent-color, var(--ops-accent)) 16%, var(--trk-panel-bg));
  color: var(--agent-color, var(--ops-accent));
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
}

.trk-agent-card.is-running .trk-agent-avatar {
  animation: trkAvatarPulse 2.2s ease-in-out infinite;
}

.trk-agent-card-title {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.trk-agent-card-name {
  overflow: hidden;
  color: var(--ops-text);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-agent-card-sub {
  overflow: hidden;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-agent-status {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--ops-text) 5%, transparent);
  color: var(--ops-text-3);
  font-size: 8.5px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
}

.trk-agent-status-dot {
  display: block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.trk-agent-status.is-running {
  color: var(--trk-cat-terminal);
  background: color-mix(in srgb, var(--trk-cat-terminal) 12%, transparent);
}

.trk-agent-status.is-running .trk-agent-status-dot {
  animation: trkPulseDot 1.45s ease-in-out infinite;
}

.trk-agent-status.is-error { color: var(--trk-red); background: color-mix(in srgb, var(--trk-red) 12%, transparent); }
.trk-agent-status.is-idle { color: var(--ops-ok); background: color-mix(in srgb, var(--ops-ok) 11%, transparent); }

.trk-agent-card-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
}

.trk-agent-card-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 5px 6px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--ops-text) 3.5%, transparent);
}

.trk-agent-card-stat b {
  color: var(--ops-text);
  font-family: var(--ops-mono);
  font-size: 13px;
  font-weight: 650;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

.trk-agent-card-stat i {
  color: var(--ops-text-4);
  font-family: var(--ops-sans);
  font-size: 8px;
  font-style: normal;
  line-height: 1.2;
  white-space: nowrap;
}

.trk-agent-catbar {
  display: flex;
  align-items: stretch;
  gap: 1px;
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: color-mix(in srgb, var(--ops-text) 5%, transparent);
}

.trk-agent-catbar-seg {
  display: block;
  min-width: 2px;
  height: 100%;
  border-radius: 2px;
  background: var(--cat-color, var(--ops-text-4));
}

.trk-agent-catbar-empty {
  flex: 1;
  background: color-mix(in srgb, var(--ops-text) 6%, transparent);
}

.trk-agent-card-latest {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  min-height: 34px;
  padding: 6px 7px;
  border: 0.5px solid var(--trk-border-soft);
  border-radius: 6px;
  background: color-mix(in srgb, var(--ops-text) 3%, transparent);
}

.trk-agent-latest-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 5px;
  background: color-mix(in srgb, var(--cat-color, var(--ops-text-3)) 14%, transparent);
  color: var(--cat-color, var(--ops-text-3));
}

.trk-agent-latest-copy {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.trk-agent-latest-title {
  overflow: hidden;
  color: var(--ops-text-2);
  font-size: 10px;
  font-weight: 600;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-agent-latest-target {
  overflow: hidden;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-agent-latest-time {
  flex: none;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8px;
  line-height: 1;
  white-space: nowrap;
}

.trk-agent-card-empty {
  color: var(--ops-text-4);
  font-size: 10px;
  font-style: italic;
  line-height: 1.5;
}

.trk-agent-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--ops-text-4);
  font-size: 8.5px;
  line-height: 1.3;
}

.trk-agent-focus {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: color-mix(in srgb, var(--agent-color, var(--ops-accent)) 68%, var(--ops-text) 32%);
  font-weight: 600;
  white-space: nowrap;
}

.trk-agent-focus svg {
  transform: rotate(-90deg);
}

.trk-activity-feed {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 0.5px solid var(--trk-border);
  border-radius: 9px;
  background: color-mix(in srgb, var(--trk-panel-bg) 86%, transparent);
}

.trk-feed-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  min-height: 40px;
  padding: 7px 10px 7px 9px;
  border: 0;
  border-bottom: 0.5px solid var(--trk-border-soft);
  background: transparent;
  color: var(--ops-text);
  font-family: var(--ops-sans);
  text-align: left;
  cursor: pointer;
  appearance: none;
  transition: background 0.14s ease;
}

.trk-feed-row:last-child { border-bottom: 0; }

.trk-feed-row:hover {
  background: color-mix(in srgb, var(--ops-text) 4.5%, transparent);
}

.trk-feed-row::before {
  content: '';
  flex: none;
  align-self: stretch;
  width: 2px;
  border-radius: 2px;
  background: var(--cat-color, var(--ops-text-3));
  opacity: 0.85;
}

.trk-feed-agent {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: 84px;
  min-width: 0;
}

.trk-feed-agent-dot {
  flex: none;
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--agent-color, var(--ops-accent));
}

.trk-feed-agent-name {
  overflow: hidden;
  color: color-mix(in srgb, var(--agent-color, var(--ops-accent)) 55%, var(--ops-text) 45%);
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-feed-status {
  flex: none;
  display: grid;
  place-items: center;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--ops-ok) 11%, transparent);
  color: var(--ops-ok);
}

.trk-feed-status.is-running {
  color: var(--trk-cat-terminal);
  background: color-mix(in srgb, var(--trk-cat-terminal) 13%, transparent);
}

.trk-feed-status.is-running svg { animation: trkPulseDot 1.45s ease-in-out infinite; }
.trk-feed-status.is-error { color: var(--trk-red); background: color-mix(in srgb, var(--trk-red) 12%, transparent); }

.trk-feed-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.trk-feed-title-line {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.trk-feed-title {
  flex: 1 1 auto;
  overflow: hidden;
  color: var(--ops-text-2);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-feed-cat {
  flex: none;
  padding: 1px 5px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--cat-color, var(--ops-text-3)) 13%, transparent);
  color: var(--cat-color, var(--ops-text-3));
  font-size: 8px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}

.trk-feed-target {
  overflow: hidden;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-feed-time {
  flex: none;
  min-width: 38px;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8px;
  line-height: 1;
  text-align: right;
  white-space: nowrap;
}

/* ── Trace 0.5: per-Agent live windows ─────────────────────────────────── */

.trk-mini-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 10px;
  align-items: stretch;
}

.trk-agent-window {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 0.5px solid var(--trk-border);
  border-radius: 11px;
  background:
    linear-gradient(160deg, color-mix(in srgb, var(--agent-color, var(--ops-accent)) 5%, var(--trk-panel-bg)), var(--trk-panel-bg) 42%);
  color: var(--ops-text);
  cursor: pointer;
  transition: border-color 0.16s ease, box-shadow 0.16s ease, transform 0.16s ease;
}

.trk-agent-window::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 2;
  width: 2px;
  background: var(--agent-color);
  opacity: 0.78;
  pointer-events: none;
}

.trk-agent-window::after {
  content: '';
  position: absolute;
  top: -42px;
  right: -42px;
  z-index: 0;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--agent-color) 17%, transparent), transparent 68%);
  pointer-events: none;
}

.trk-agent-window > * {
  position: relative;
  z-index: 1;
}

.trk-agent-window:hover {
  border-color: color-mix(in srgb, var(--agent-color) 34%, var(--trk-border));
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.14);
  transform: translateY(-1px);
}

.trk-agent-window.is-running {
  border-color: color-mix(in srgb, var(--agent-color) 32%, var(--trk-border));
}

.trk-agent-window.is-running::after {
  animation: trkAvatarPulse 2.8s ease-in-out infinite;
}

.trk-agent-window.is-error {
  border-color: color-mix(in srgb, var(--trk-red) 38%, var(--trk-border));
}

.trk-mini-head {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 9px 10px 8px 12px;
}

.trk-mini-head .trk-agent-avatar {
  flex: none;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  font-size: 9.5px;
}

.trk-agent-window.is-running .trk-agent-avatar {
  animation: trkAvatarPulse 2.2s ease-in-out infinite;
}

.trk-mini-head-copy {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.trk-mini-name {
  overflow: hidden;
  color: var(--ops-text);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.25;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-mini-sub {
  overflow: hidden;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-mini-trace {
  --mini-tone: var(--ops-accent);
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  margin: 0 8px;
  overflow: hidden;
  border: 0.5px solid var(--trk-border-soft);
  border-radius: 7px;
  background: color-mix(in srgb, var(--trk-editor-bg) 88%, var(--trk-panel-bg));
}

.trk-mini-trace[data-tone="file"] { --mini-tone: var(--trk-cat-file); }
.trk-mini-trace[data-tone="terminal"] { --mini-tone: var(--trk-cat-terminal); }
.trk-mini-trace[data-tone="search"] { --mini-tone: var(--trk-cat-search); }
.trk-mini-trace[data-tone="web"] { --mini-tone: var(--trk-cat-web); }
.trk-mini-trace[data-tone="agent"] { --mini-tone: var(--trk-cat-agent); }
.trk-mini-trace[data-tone="other"] { --mini-tone: var(--trk-cat-other); }

.trk-mini-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: none;
  gap: 8px;
  min-width: 0;
  height: 26px;
  padding: 0 7px;
  border-bottom: 0.5px solid var(--trk-border-soft);
  background: color-mix(in srgb, var(--ops-text) 3%, transparent);
}

.trk-mini-kind {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  color: var(--ops-text-3);
  font-size: 9.5px;
  font-weight: 550;
  line-height: 1.2;
}

.trk-mini-kind svg {
  flex: none;
  color: var(--mini-tone);
}

.trk-mini-kind > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-mini-state {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 7.5px;
  font-weight: 650;
  letter-spacing: 0.08em;
  line-height: 1;
  white-space: nowrap;
}

.trk-mini-state > i {
  display: block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0.7;
}

.trk-mini-state.is-live {
  color: var(--mini-tone);
}

.trk-mini-state.is-live > i {
  animation: trkKickerPulse 1.6s ease-in-out infinite;
}

.trk-mini-state.is-error {
  color: var(--trk-red);
}

.trk-mini-viewport {
  position: relative;
  height: 196px;
  min-height: 0;
  overflow: hidden;
  background: var(--trk-editor-bg);
}

.trk-mini-file,
.trk-mini-console,
.trk-mini-prose {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
}

.trk-mini-scroll {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
  scrollbar-color: color-mix(in srgb, var(--ops-text) 18%, transparent) transparent;
}

.trk-mini-scroll::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}

.trk-mini-scroll::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: 999px;
  background: color-mix(in srgb, var(--ops-text) 18%, transparent);
  background-clip: padding-box;
}

.trk-mini-file-head {
  display: flex;
  align-items: center;
  flex: none;
  gap: 5px;
  min-width: 0;
  height: 26px;
  padding: 0 7px;
  border-bottom: 0.5px solid var(--trk-border-soft);
  background: color-mix(in srgb, var(--ops-text) 2%, transparent);
}

.trk-mini-file-head .trk-fglyph {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 4px;
  font-size: 6.5px;
}

.trk-mini-file-name {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 9px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-mini-file-count {
  flex: none;
  color: var(--ops-text-4);
  font-size: 8px;
  white-space: nowrap;
}

.trk-mini-file-stat {
  flex: none;
  font-family: var(--ops-mono);
  font-size: 8px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.trk-mini-file-stat.is-add { color: var(--trk-green); }
.trk-mini-file-stat.is-del { color: var(--trk-red); }

.trk-mini-code {
  padding: 4px 0 10px;
}

.trk-mini-code .trk-lines {
  font-size: 10.5px;
  line-height: 1.58;
}

.trk-mini-code .trk-line {
  min-height: 16.5px;
}

.trk-mini-code .trk-ln {
  width: 30px;
  padding-right: 5px;
  font-size: 8.5px;
}

.trk-mini-code .trk-sign {
  width: 12px;
  font-size: 9px;
}

.trk-mini-code .trk-src {
  padding-right: 10px;
}

.trk-mini-code .trk-line--hunk {
  min-height: 18px;
  margin: 3px 0;
  padding: 1px 7px;
  font-size: 8px;
}

.trk-mini-code .trk-line--skip {
  min-height: 18px;
  margin: 2px 0;
  padding: 0 7px;
  font-size: 8px;
}

.trk-mini-console-body {
  padding: 7px 8px 10px;
  background: color-mix(in srgb, var(--trk-panel-bg) 72%, var(--trk-editor-bg));
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 10px;
  line-height: 1.55;
}

.trk-mini-console-cmd {
  display: flex;
  gap: 5px;
  margin-bottom: 4px;
  color: var(--ops-text);
  font-weight: 550;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-mini-console-cmd .trk-prompt {
  flex: none;
  color: var(--trk-cat-terminal);
}

.trk-mini-console-text {
  margin: 0;
  color: var(--ops-text-2);
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-mini-console.is-error .trk-mini-console-text {
  color: color-mix(in srgb, var(--trk-red) 65%, var(--ops-text));
}

.trk-mini-prose-body {
  padding: 8px 9px 10px;
}

.trk-mini-prose-body p {
  margin: 0;
  color: var(--ops-text-2);
  font-family: var(--ops-sans);
  font-size: 10.5px;
  line-height: 1.65;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-mini-prose.is-thinking .trk-mini-prose-body p {
  color: var(--ops-text-3);
  font-style: italic;
}

.trk-mini-tool {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 100%;
  padding: 12px;
  background: radial-gradient(ellipse at 12% 50%, color-mix(in srgb, var(--mini-tone) 11%, transparent), transparent 55%);
}

.trk-mini-orb {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 0.5px solid color-mix(in srgb, var(--mini-tone) 30%, var(--trk-border));
  border-radius: 16px;
  background: color-mix(in srgb, var(--mini-tone) 9%, var(--trk-panel-bg));
}

.trk-mini-orb-ring {
  position: absolute;
  inset: -6px;
  border: 1px dashed color-mix(in srgb, var(--mini-tone) 45%, transparent);
  border-radius: 50%;
  animation: trkMiniSpin 9s linear infinite;
}

.trk-mini-orb-core {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: linear-gradient(135deg, color-mix(in srgb, var(--mini-tone) 76%, #111), color-mix(in srgb, var(--mini-tone) 48%, #4b3a86));
  color: #fff;
  box-shadow: 0 0 20px color-mix(in srgb, var(--mini-tone) 28%, transparent);
  animation: trkCorePulse 2.4s ease-in-out infinite;
}

.trk-mini-orb-sat {
  position: absolute;
  top: 1px;
  right: 2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mini-tone);
  box-shadow: 0 0 8px color-mix(in srgb, var(--mini-tone) 65%, transparent);
  animation: trkSatFloat 2.2s ease-in-out infinite;
}

.trk-mini-tool-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.trk-mini-tool-name {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  overflow: hidden;
  color: var(--ops-text);
  font-family: var(--ops-mono);
  font-size: 9.5px;
  font-weight: 650;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-mini-tool-name svg {
  flex: none;
  color: var(--mini-tone);
}

.trk-mini-tool-name span {
  margin-left: 2px;
  color: var(--ops-text-4);
  font-family: var(--ops-sans);
  font-size: 8.5px;
  font-weight: 500;
}

.trk-mini-tool-draft {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  min-width: 0;
  max-height: 72px;
  overflow: hidden;
  padding: 6px 7px;
  border: 0.5px solid var(--trk-border-soft);
  border-radius: 5px;
  background: color-mix(in srgb, var(--trk-editor-bg) 80%, transparent);
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 9px;
  line-height: 1.5;
}

.trk-mini-tool-draft code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-mini-tool-draft .trk-prompt {
  flex: none;
  color: var(--mini-tone);
}

.trk-mini-tool-progress {
  position: relative;
  height: 2px;
  overflow: hidden;
  border-radius: 2px;
  background: color-mix(in srgb, var(--ops-text) 7%, transparent);
}

.trk-mini-tool-progress span {
  position: absolute;
  top: 0;
  bottom: 0;
  left: -45%;
  width: 45%;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent, var(--mini-tone), transparent);
  animation: trkMiniProgress 1.7s ease-in-out infinite;
}

.trk-mini-thinking,
.trk-mini-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 100%;
  padding: 12px;
  color: var(--ops-text-3);
  font-size: 10px;
  text-align: center;
}

.trk-mini-thinking-dots {
  display: flex;
  gap: 4px;
}

.trk-mini-thinking-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mini-tone);
  animation: trkMiniBounce 1.2s ease-in-out infinite;
}

.trk-mini-thinking-dots span:nth-child(2) { animation-delay: 0.15s; }
.trk-mini-thinking-dots span:nth-child(3) { animation-delay: 0.3s; }

.trk-mini-empty-orb {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border: 0.5px dashed var(--trk-border);
  border-radius: 11px;
  background: color-mix(in srgb, var(--ops-text) 4%, transparent);
  color: var(--ops-text-4);
}

.trk-mini-operation {
  height: 100%;
  overflow: auto;
  padding: 10px 11px;
  scrollbar-width: thin;
}

.trk-mini-op-main {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.trk-mini-op-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--mini-tone) 14%, transparent);
  color: var(--mini-tone);
}

.trk-mini-op-copy {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.trk-mini-op-title {
  overflow: hidden;
  color: var(--ops-text);
  font-size: 11px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-mini-op-target {
  overflow: hidden;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 8.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.trk-mini-op-output {
  max-height: 116px;
  margin: 8px 0 0;
  overflow: auto;
  padding: 7px 8px;
  border: 0.5px solid var(--trk-border-soft);
  border-radius: 5px;
  background: color-mix(in srgb, var(--trk-panel-bg) 68%, var(--trk-editor-bg));
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 9px;
  line-height: 1.5;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.trk-mini-wait {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  color: var(--ops-text-3);
  font-size: 9.5px;
}

.trk-mini-muted {
  color: var(--ops-text-4);
  font-size: 9.5px;
  font-style: italic;
}

.trk-mini-jump {
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 7px;
  border: 0.5px solid color-mix(in srgb, var(--ops-accent) 40%, var(--trk-border));
  border-radius: 999px;
  background: color-mix(in srgb, var(--trk-panel-bg) 92%, var(--ops-accent) 8%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
  color: var(--ops-accent);
  font-family: var(--ops-sans);
  font-size: 8.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}

.trk-mini-jump:hover {
  background: var(--ops-hover);
}

.trk-mini-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  padding: 7px 10px 8px 12px;
}

.trk-mini-stats {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 2px 8px;
  min-width: 0;
  color: var(--ops-text-4);
  font-size: 8.5px;
  line-height: 1.4;
}

.trk-mini-stats b {
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}

.trk-mini-stats .is-running {
  color: var(--trk-cat-terminal);
}

.trk-mini-focus {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 23px;
  padding: 0 7px;
  border: 0.5px solid color-mix(in srgb, var(--agent-color) 30%, var(--trk-border));
  border-radius: 6px;
  background: color-mix(in srgb, var(--agent-color) 8%, transparent);
  color: color-mix(in srgb, var(--agent-color) 65%, var(--ops-text) 35%);
  font-family: var(--ops-sans);
  font-size: 9px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}

.trk-mini-focus:hover {
  border-color: color-mix(in srgb, var(--agent-color) 52%, var(--trk-border));
  background: color-mix(in srgb, var(--agent-color) 16%, transparent);
  color: var(--ops-text);
}

.trk-mini-focus svg {
  transform: rotate(-90deg);
}

.trk-overview-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  padding: 26px 18px;
  border: 0.5px dashed var(--trk-border);
  border-radius: 10px;
  color: var(--ops-text-4);
  text-align: center;
}

.trk-overview-empty-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  margin-bottom: 4px;
  border: 0.5px solid var(--trk-border);
  border-radius: 11px;
  background: color-mix(in srgb, var(--ops-text) 4%, transparent);
  color: var(--ops-text-3);
}

.trk-overview-empty b {
  color: var(--ops-text-2);
  font-size: 11px;
  font-weight: 650;
}

.trk-overview-empty > span:last-child {
  max-width: 290px;
  font-size: 10px;
  line-height: 1.6;
}

@keyframes trkAmbientDrift {
  0% { transform: translate3d(0, 0, 0) scale(0.9); opacity: 0.2; }
  50% { opacity: 0.48; }
  100% { transform: translate3d(18px, -22px, 0) scale(1.25); opacity: 0.16; }
}

@keyframes trkCorePulse {
  0%, 100% { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 0 0 color-mix(in srgb, var(--trk-tool-accent, var(--ops-accent)) 18%, transparent), 0 0 22px color-mix(in srgb, var(--trk-tool-accent, var(--ops-accent)) 20%, transparent); }
  50% { box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1), 0 0 0 7px transparent, 0 0 32px color-mix(in srgb, var(--trk-tool-accent, var(--ops-accent)) 34%, transparent); }
}

@keyframes trkSatFloat {
  0%, 100% { transform: translate3d(0, 0, 0) scale(0.9); opacity: 0.62; }
  50% { transform: translate3d(0, -4px, 0) scale(1.08); opacity: 1; }
}

@keyframes trkKickerPulse {
  0%, 100% { opacity: 0.62; box-shadow: 0 0 0 2px transparent; }
  50% { opacity: 1; box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 10%, transparent); }
}

@keyframes trkSkeleton {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@keyframes trkConsoleScan {
  0% { top: -45%; opacity: 0; }
  15% { opacity: 0.7; }
  80% { opacity: 0.45; }
  100% { top: 100%; opacity: 0; }
}

@keyframes trkAvatarPulse {
  0%, 100% { transform: scale(1); opacity: 0.86; }
  50% { transform: scale(1.04); opacity: 1; }
}

@keyframes trkMiniSpin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes trkMiniProgress {
  0% { left: -45%; opacity: 0; }
  18% { opacity: 0.9; }
  82% { opacity: 0.9; }
  100% { left: 100%; opacity: 0; }
}

@keyframes trkMiniBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
  30% { transform: translateY(-4px); opacity: 1; }
}

@container (max-width: 560px) {
  .trk-view-toggle span { display: none; }
  .trk-view-toggle { padding: 0 5px; }
  .trk-meta { gap: 5px; padding: 0 8px; }

  .trk-overview-scroll { padding: 12px 10px 22px; }
  .trk-overview-hero { gap: 12px; padding: 14px; }
  .trk-overview-hero h2 { font-size: 18px; }
  .trk-overview-hero p { font-size: 10.5px; }
  .trk-overview-orb { width: 70px; height: 70px; margin-right: 0; }
  .trk-overview-core { width: 35px; height: 35px; border-radius: 12px; }
  .trk-overview-core svg { width: 20px; height: 20px; }
  .trk-overview-orbit-a { inset: 0; }
  .trk-overview-orbit-b { inset: 10px; }
  .trk-overview-satellite-a { top: 2px; left: 16px; }
  .trk-overview-satellite-b { right: 6px; bottom: 11px; }
  .trk-overview-satellite-c { top: 25px; right: 3px; }
  .trk-overview-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .trk-overview-metric { padding: 8px 9px; }
  .trk-overview-metric-value { font-size: 17px; }
  .trk-agent-grid { grid-template-columns: 1fr; }
  .trk-mini-grid { grid-template-columns: 1fr; }
  .trk-mini-viewport { height: 184px; }
  .trk-feed-agent { width: 72px; }
  .trk-feed-time { display: none; }
  .trk-feed-cat { display: none; }
  .trk-tool-stage .trk-tool-hero { flex-direction: column; gap: 17px; text-align: center; }
  .trk-tool-stage .trk-tool-pills { justify-content: center; }
  .trk-tool-stage .trk-tool-orb { width: 86px; height: 86px; border-radius: 25px; }
  .trk-tool-stage .trk-orb-core { width: 44px; height: 44px; border-radius: 14px; }
  .trk-tool-stage .trk-orb-ring { border-radius: 32px; }
  .trk-tool-stage .trk-tool-body { padding: 20px 12px 22px; gap: 15px; }
  .trk-tool-terminal-body { min-height: 90px; max-height: 190px; padding: 12px; }
}

@container (max-width: 390px) {
  .trk-overview-orb { display: none; }
  .trk-overview-hero { padding: 13px; }
  .trk-overview-hero h2 { font-size: 17px; }
  .trk-agentbar-label { display: none; }
  .trk-agent-chip-count { display: none; }
  .trk-agent-chip-name { max-width: 86px; }
  .trk-mini-head { padding: 8px 8px 7px 10px; }
  .trk-mini-viewport { height: 176px; }
  .trk-mini-stats { gap: 2px 6px; }
  .trk-mini-sub { font-size: 8px; }
  .trk-feed-agent { width: 62px; }
  .trk-feed-agent-name { font-size: 9px; }
  .trk-tool-terminal-foot { align-items: flex-start; flex-direction: column; gap: 5px; }
  .trk-tool-char-count { display: none; }
  .trk-tool-steps { gap: 9px; font-size: 8.5px; }
  .trk-lang-badge { display: none; }
  .trk-meta { gap: 4px; padding: 0 7px; }
  .trk-sync { font-size: 9px; }
}

@media (prefers-reduced-motion: reduce) {
  .trk-tool-ambient i,
  .trk-orb-ring,
  .trk-orb-sweep,
  .trk-orb-core,
  .trk-orb-sat,
  .trk-kicker-dot,
  .trk-overview-signal,
  .trk-overview-orbit,
  .trk-overview-core,
  .trk-overview-satellite,
  .trk-agent-card.is-running::after,
  .trk-agent-window::after,
  .trk-agent-window.is-running .trk-agent-avatar,
  .trk-agent-avatar,
  .trk-mini-state.is-live > i,
  .trk-mini-orb-ring,
  .trk-mini-orb-core,
  .trk-mini-orb-sat,
  .trk-mini-tool-progress span,
  .trk-mini-thinking-dots span,
  .trk-agent-status.is-running .trk-agent-status-dot,
  .trk-agent-chip.is-running .trk-agent-dot,
  .trk-feed-status.is-running svg,
  .trk-console-state.is-running i,
  .trk-console-skeleton i,
  .trk-console-scan {
    animation: none !important;
  }
}
`
