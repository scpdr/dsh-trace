/**
 * Agent Ops styles. They live inside the panel's shadow root, so nothing here
 * leaks into the DSH shell. Colours follow the host's --dsw-alias-* tokens and
 * fall back to a JetBrains-style dark palette when a token is absent.
 */
export const STYLES = `
:host {
  display: block;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  color-scheme: light dark;
}

.root {
  --ops-bg: var(--dsw-alias-bg-base, #1e1f22);
  --ops-surface: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-l1, #2b2d30));
  --ops-card: var(--dsw-alias-card-fill, #2b2d30);
  --ops-card-hover: var(--dsw-alias-card-fill-hover, #32353a);
  --ops-border: var(--dsw-alias-border-l2, #393b40);
  --ops-border-soft: var(--dsw-alias-border-l1, #313338);
  --ops-border-strong: var(--dsw-alias-border-l3, #4e5157);
  --ops-text: var(--dsw-alias-label-primary, #dfe1e5);
  --ops-text-2: var(--dsw-alias-label-secondary, #b4b8c0);
  --ops-text-3: var(--dsw-alias-label-tertiary, #8b909b);
  --ops-text-4: var(--dsw-alias-label-caption, #6f737c);
  --ops-hover: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, 0.06));
  --ops-active: var(--dsw-alias-interactive-bg-active, rgba(255, 255, 255, 0.1));
  --ops-accent: var(--dsw-alias-state-business-primary, #3574f0);
  --ops-accent-soft: var(--dsw-alias-state-business-tertiary, rgba(53, 116, 240, 0.16));
  --ops-error: var(--dsw-alias-state-error-primary, #f75464);
  --ops-warn: var(--dsw-alias-state-warn-primary, #e8a33d);
  --ops-ok: #4da678;
  --ops-ok-soft: color-mix(in srgb, var(--ops-ok) 14%, transparent);
  --ops-error-soft: color-mix(in srgb, var(--ops-error) 14%, transparent);
  --ops-code-bg: var(--dsw-alias-markdown-code-block, #1b1c1f);
  --ops-input-bg: var(--dsw-alias-bg-module-platform, #18191b);
  --ops-scroll: var(--dsw-alias-scrollbar-bg-l2, rgba(255, 255, 255, 0.18));
  --ops-scroll-hover: var(--dsw-alias-scrollbar-hover-l2, rgba(255, 255, 255, 0.3));
  --ops-file: var(--dsw-alias-state-business-primary, #4b8bf5);
  --ops-terminal: var(--dsw-alias-state-warn-primary, #e8a33d);
  --ops-search: #b48ce8;
  --ops-web: #34b3c7;
  --ops-agent: #e37aa4;
  --ops-other: #8f98a5;
  --ops-mono: ui-monospace, 'JetBrains Mono', 'Cascadia Code', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  --ops-sans: var(--dsw-font-family, 'Inter', 'Segoe UI Variable', 'Segoe UI', system-ui, -apple-system, sans-serif);
  --ops-radius: 9px;
  --ops-radius-sm: 6px;

  position: relative;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  container-type: inline-size;
  background: var(--ops-bg);
  color: var(--ops-text);
  font-family: var(--ops-sans);
  font-size: 12px;
  line-height: 1.45;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
  isolation: isolate;
}

.root *,
.root *::before,
.root *::after {
  box-sizing: border-box;
}

.root button {
  font: inherit;
  color: inherit;
  -webkit-tap-highlight-color: transparent;
}

.root button:focus-visible {
  outline: 2px solid var(--ops-accent);
  outline-offset: 1px;
}

.root svg {
  display: block;
  flex: none;
}

/* ── Top bar ───────────────────────────────────────────────────────────── */

.topbar {
  position: relative;
  z-index: 20;
  flex: none;
  display: flex;
  align-items: center;
  gap: 7px;
  min-height: 46px;
  padding: 0 9px 0 11px;
  background: var(--ops-surface);
  border-bottom: 0.5px solid var(--ops-border);
}

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.brand-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 27px;
  height: 27px;
  border-radius: 8px;
  color: #fff;
  background: linear-gradient(135deg, var(--ops-accent), color-mix(in srgb, var(--ops-accent) 45%, #8a5cf6));
  box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.3), 0 2px 8px color-mix(in srgb, var(--ops-accent) 30%, transparent);
}

.brand-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.15;
}

.brand-name {
  font-size: 13.5px;
  font-weight: 650;
  letter-spacing: 0.01em;
  color: var(--ops-text);
  white-space: nowrap;
}

.brand-sub {
  margin-top: 2px;
  font-size: 9.5px;
  letter-spacing: 0.08em;
  color: var(--ops-text-3);
  white-space: nowrap;
}

.live-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  padding: 2px 6px;
  border: 0.5px solid transparent;
  border-radius: 999px;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.09em;
  color: var(--ops-text-3);
  background: color-mix(in srgb, var(--ops-text) 6%, transparent);
}

.live-badge.is-live {
  color: var(--ops-ok);
  background: var(--ops-ok-soft);
  border-color: color-mix(in srgb, var(--ops-ok) 35%, transparent);
}

.live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.live-badge.is-live .live-dot {
  animation: opsPulse 1.35s ease-in-out infinite;
}

.topbar-spacer {
  flex: 1 1 auto;
}

.icon-btn {
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ops-text-2);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.icon-btn:hover {
  background: var(--ops-hover);
  color: var(--ops-text);
}

.icon-btn.is-active {
  color: var(--ops-accent);
  background: var(--ops-accent-soft);
}

/* ── Filter bar ────────────────────────────────────────────────────────── */

.controlbar {
  flex: none;
  padding: 9px 11px 8px;
  background: var(--ops-bg);
  border-bottom: 0.5px solid var(--ops-border-soft);
}

.search {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 7px 0 9px;
  border: 0.5px solid var(--ops-border);
  border-radius: 7px;
  background: var(--ops-input-bg);
  color: var(--ops-text-3);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.search:focus-within {
  border-color: var(--ops-accent);
  box-shadow: 0 0 0 2px var(--ops-accent-soft);
  color: var(--ops-text-2);
}

.search input {
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ops-text);
  font-family: var(--ops-sans);
  font-size: 12px;
}

.search input::placeholder {
  color: var(--ops-text-3);
  opacity: 0.9;
}

.search input::-webkit-search-cancel-button {
  display: none;
}

.kbd {
  flex: none;
  display: inline-grid;
  place-items: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border: 0.5px solid var(--ops-border);
  border-bottom-width: 1.5px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--ops-surface) 70%, transparent);
  color: var(--ops-text-3);
  font-family: var(--ops-mono);
  font-size: 10px;
  line-height: 1;
}

.search-clear {
  flex: none;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ops-text-3);
  cursor: pointer;
}

.search-clear:hover {
  background: var(--ops-hover);
  color: var(--ops-text);
}

.chips {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 7px;
  overflow-x: auto;
  scrollbar-width: none;
}

.chips::-webkit-scrollbar {
  display: none;
}

.chip {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 8px;
  border: 0.5px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--ops-text-2);
  font-size: 11px;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.chip:hover {
  background: var(--ops-hover);
  color: var(--ops-text);
}

.chip.is-active {
  color: var(--ops-text);
  background: var(--ops-accent-soft);
  border-color: color-mix(in srgb, var(--ops-accent) 42%, transparent);
}

.chip-count {
  color: var(--ops-text-3);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}

.chip.is-active .chip-count {
  color: var(--ops-accent);
}

.chip-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--chip-dot, var(--ops-text-3));
}

.chip-dot--file { --chip-dot: var(--ops-file); }
.chip-dot--terminal { --chip-dot: var(--ops-terminal); }
.chip-dot--search { --chip-dot: var(--ops-search); }
.chip-dot--web { --chip-dot: var(--ops-web); }
.chip-dot--agent { --chip-dot: var(--ops-agent); }
.chip-dot--other { --chip-dot: var(--ops-other); }

.chip--reset {
  color: var(--ops-accent);
}

/* ── Scroll area and overview ──────────────────────────────────────────── */

.scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 11px 11px 20px;
  scrollbar-width: thin;
  scrollbar-color: var(--ops-scroll) transparent;
}

.scroll::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

.scroll::-webkit-scrollbar-track {
  background: transparent;
}

.scroll::-webkit-scrollbar-thumb {
  background: var(--ops-scroll);
  border: 3px solid transparent;
  border-radius: 999px;
  background-clip: padding-box;
}

.scroll::-webkit-scrollbar-thumb:hover {
  background: var(--ops-scroll-hover);
  border: 3px solid transparent;
  background-clip: padding-box;
}

.overview {
  position: relative;
  padding: 11px 11px 10px;
  overflow: hidden;
  border: 0.5px solid var(--ops-border);
  border-radius: 11px;
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--ops-accent) 8%, var(--ops-card)), var(--ops-card));
}

.overview::before {
  content: '';
  position: absolute;
  top: 0;
  left: 14px;
  right: 14px;
  height: 1px;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--ops-accent) 70%, transparent), transparent);
  opacity: 0.65;
  pointer-events: none;
}

.overview-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 9px;
}

.eyebrow {
  font-size: 9.5px;
  font-weight: 650;
  letter-spacing: 0.11em;
  color: var(--ops-text-3);
  text-transform: uppercase;
}

.overview-status {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  color: var(--ops-text-2);
  font-size: 12px;
  font-weight: 600;
}

.overview-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ops-text-3);
}

.overview-status.is-running {
  color: var(--ops-text);
}

.overview-status.is-running .overview-dot {
  background: var(--ops-ok);
  box-shadow: 0 0 0 3px var(--ops-ok-soft);
  animation: opsPulse 1.5s ease-in-out infinite;
}

.overview-total {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  padding-top: 1px;
}

.overview-total-label {
  font-size: 9.5px;
  color: var(--ops-text-3);
}

.overview-total-value {
  font-family: var(--ops-mono);
  font-size: 11px;
  color: var(--ops-text-2);
  font-variant-numeric: tabular-nums;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
}

.stat {
  --stat-color: var(--ops-accent);
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding: 6px 6px;
  border: 0.5px solid var(--ops-border-soft);
  border-radius: 8px;
  background: color-mix(in srgb, var(--ops-surface) 62%, transparent);
  color: var(--ops-text);
  text-align: left;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}

.stat:hover {
  transform: translateY(-1px);
  border-color: var(--ops-border-strong);
  background: var(--ops-hover);
}

.stat:active {
  transform: translateY(0);
}

.stat.is-active {
  border-color: color-mix(in srgb, var(--stat-color) 60%, transparent);
  background: color-mix(in srgb, var(--stat-color) 12%, transparent);
}

.stat--total { --stat-color: var(--ops-accent); }
.stat--success { --stat-color: var(--ops-ok); }
.stat--error { --stat-color: var(--ops-error); }
.stat--running { --stat-color: var(--ops-warn); }

.stat-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  color: var(--stat-color);
  background: color-mix(in srgb, var(--stat-color) 14%, transparent);
}

.stat-copy {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.12;
}

.stat-value {
  font-size: 15px;
  font-weight: 700;
  color: var(--ops-text);
  font-variant-numeric: tabular-nums;
}

.stat-label {
  margin-top: 2px;
  color: var(--ops-text-3);
  font-size: 9.5px;
  white-space: nowrap;
}

.activity {
  margin-top: 9px;
  padding-top: 8px;
  border-top: 0.5px dashed var(--ops-border-soft);
}

.activity-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
  color: var(--ops-text-3);
  font-size: 9.5px;
  letter-spacing: 0.03em;
}

.activity-legend {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
  color: var(--ops-text-3);
  font-size: 9px;
  letter-spacing: 0;
}

.legend-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-left: 4px;
  border-radius: 50%;
  background: var(--ops-text-3);
}

.legend-dot:first-child { margin-left: 0; }
.legend-dot--ok { background: var(--ops-ok); }
.legend-dot--error { background: var(--ops-error); }
.legend-dot--running { background: var(--ops-warn); }

.spark {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 28px;
  overflow: hidden;
}

.tick {
  flex: 1 1 0;
  min-width: 2px;
  max-width: 9px;
  padding: 0;
  border: 0;
  border-radius: 2px 2px 1px 1px;
  background: var(--tick-color, var(--ops-border-strong));
  opacity: 0.78;
  cursor: pointer;
  transform-origin: bottom;
  transition: opacity 0.15s ease, transform 0.15s ease, height 0.2s ease;
}

.tick:hover {
  opacity: 1;
  transform: scaleY(1.08);
}

.tick.is-idle {
  cursor: default;
  opacity: 0.24;
  background: var(--ops-text-3);
}

.tick.is-idle:hover {
  opacity: 0.24;
  transform: none;
}

.tick--cat-file { --tick-color: var(--ops-file); }
.tick--cat-terminal { --tick-color: var(--ops-terminal); }
.tick--cat-search { --tick-color: var(--ops-search); }
.tick--cat-web { --tick-color: var(--ops-web); }
.tick--cat-agent { --tick-color: var(--ops-agent); }
.tick--cat-other { --tick-color: var(--ops-other); }
.tick--error { --tick-color: var(--ops-error); opacity: 1; }
.tick--running { animation: opsTick 1.1s ease-in-out infinite; }

/* ── Turns and cards ───────────────────────────────────────────────────── */

.turns {
  display: flex;
  flex-direction: column;
}

.turn {
  margin-top: 14px;
}

.turn-head {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 2px 2px 6px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ops-text-2);
  text-align: left;
  cursor: pointer;
}

.turn-head:hover .turn-label {
  color: var(--ops-text);
}

.turn-chevron {
  display: grid;
  place-items: center;
  color: var(--ops-text-3);
  transition: transform 0.18s ease;
}

.turn.is-collapsed .turn-chevron {
  transform: rotate(-90deg);
}

.turn-label {
  color: var(--ops-text-2);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  white-space: nowrap;
}

.turn-count {
  color: var(--ops-text-3);
  font-size: 10px;
  white-space: nowrap;
}

.turn-summary {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-left: auto;
  font-size: 10px;
  white-space: nowrap;
}

.turn-running {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--ops-warn);
}

.turn-errors {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--ops-error);
}

.turn-prompt {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 0 0 8px 2px;
  padding: 7px 9px;
  border-left: 2px solid color-mix(in srgb, var(--ops-accent) 62%, transparent);
  border-radius: 0 7px 7px 0;
  background: color-mix(in srgb, var(--ops-accent) 6%, transparent);
  color: var(--ops-text-2);
  font-size: 11.5px;
  line-height: 1.55;
}

.prompt-mark {
  display: grid;
  flex: none;
  margin-top: 1px;
  color: var(--ops-accent);
}

.prompt-text {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  min-width: 0;
}

.turn-ops {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.op {
  --op-cat-color: var(--ops-other);
  position: relative;
  overflow: hidden;
  border: 0.5px solid var(--ops-border);
  border-radius: var(--ops-radius);
  background: var(--ops-card);
  animation: opsIn 0.24s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  transition: border-color 0.16s ease, background 0.16s ease, box-shadow 0.16s ease;
}

.op[data-cat="file"] { --op-cat-color: var(--ops-file); }
.op[data-cat="terminal"] { --op-cat-color: var(--ops-terminal); }
.op[data-cat="search"] { --op-cat-color: var(--ops-search); }
.op[data-cat="web"] { --op-cat-color: var(--ops-web); }
.op[data-cat="agent"] { --op-cat-color: var(--ops-agent); }
.op[data-cat="other"] { --op-cat-color: var(--ops-other); }

.op::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  width: 2px;
  background: var(--ops-border-strong);
  opacity: 0.7;
}

.op--running::before {
  background: var(--ops-warn);
  opacity: 1;
}

.op--success::before {
  background: var(--ops-ok);
  opacity: 0.72;
}

.op--error::before {
  background: var(--ops-error);
  opacity: 1;
}

.op:hover {
  border-color: var(--ops-border-strong);
}

.op.is-open {
  border-color: var(--ops-border-strong);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
}

.op-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  padding: 9px 9px 8px 11px;
  border: 0;
  background: transparent;
  color: var(--ops-text);
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease;
}

.op-head:hover {
  background: color-mix(in srgb, var(--ops-hover) 70%, transparent);
}

.op-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 27px;
  height: 27px;
  margin-top: 1px;
  border-radius: 7px;
  color: color-mix(in srgb, var(--op-cat-color) 82%, var(--ops-text));
  background: color-mix(in srgb, var(--op-cat-color) 13%, transparent);
  box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--op-cat-color) 25%, transparent);
}

.op--running .op-icon {
  animation: opsIconPulse 1.6s ease-in-out infinite;
}

.op-main {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.op-title-line {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.op-title {
  flex: none;
  color: var(--ops-text);
  font-size: 12.5px;
  font-weight: 650;
  white-space: nowrap;
}

.op-name {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 1px 5px;
  border: 0.5px solid var(--ops-border-soft);
  border-radius: 4px;
  color: var(--ops-text-4);
  font-family: var(--ops-mono);
  font-size: 9.5px;
  line-height: 1.4;
}

.op-target {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 11px;
  line-height: 1.45;
}

.op-sub {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow: hidden;
  color: var(--ops-text-3);
  font-size: 9.5px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.op-dot {
  color: var(--ops-text-4);
}

.op-side {
  flex: none;
  display: flex;
  align-items: center;
  gap: 3px;
  padding-top: 2px;
}

.op-status {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 6px;
  border-radius: 999px;
  font-size: 9.5px;
  font-weight: 600;
  white-space: nowrap;
  line-height: 1.5;
}

.op-status--running {
  color: var(--ops-warn);
  background: color-mix(in srgb, var(--ops-warn) 13%, transparent);
}

.op-status--success {
  color: var(--ops-ok);
  background: var(--ops-ok-soft);
}

.op-status--error {
  color: var(--ops-error);
  background: var(--ops-error-soft);
}

.op-chevron {
  display: grid;
  place-items: center;
  color: var(--ops-text-3);
  transition: transform 0.18s ease, color 0.15s ease;
}

.op.is-open .op-chevron {
  transform: rotate(180deg);
  color: var(--ops-text-2);
}

.spinner {
  flex: none;
  display: inline-block;
  width: 10px;
  height: 10px;
  border: 1.5px solid color-mix(in srgb, var(--ops-warn) 30%, transparent);
  border-top-color: var(--ops-warn);
  border-radius: 50%;
  animation: opsSpin 0.7s linear infinite;
}

.spinner--large {
  width: 22px;
  height: 22px;
  border-width: 2px;
  border-color: color-mix(in srgb, var(--ops-accent) 24%, transparent);
  border-top-color: var(--ops-accent);
}

.op-body {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 9px 10px 10px 11px;
  border-top: 0.5px solid var(--ops-border-soft);
  background: color-mix(in srgb, var(--ops-bg) 35%, transparent);
  animation: opsReveal 0.18s ease both;
}

.op-description {
  margin: 0;
  color: var(--ops-text-2);
  font-size: 11.5px;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.error-banner {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 8px 9px;
  border: 0.5px solid color-mix(in srgb, var(--ops-error) 36%, transparent);
  border-radius: 7px;
  background: var(--ops-error-soft);
  color: var(--ops-text);
  font-size: 11.5px;
  line-height: 1.5;
}

.error-banner > svg {
  margin-top: 2px;
  color: var(--ops-error);
}

.error-text {
  min-width: 0;
  max-height: 150px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-family: var(--ops-mono);
  font-size: 10.5px;
}

.no-output {
  padding: 8px 9px;
  border: 0.5px dashed var(--ops-border-soft);
  border-radius: 7px;
  color: var(--ops-text-3);
  font-size: 10.5px;
}

.url-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  border: 0.5px solid var(--ops-border-soft);
  border-radius: 7px;
  background: color-mix(in srgb, var(--ops-surface) 60%, transparent);
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 10px;
}

.url-row > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 5px;
}

.meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  max-width: 100%;
  padding: 2px 6px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--ops-text) 6%, transparent);
  color: var(--ops-text-3);
  font-size: 9.5px;
  line-height: 1.5;
  white-space: nowrap;
}

.meta-pill--live {
  color: var(--ops-warn);
  background: color-mix(in srgb, var(--ops-warn) 12%, transparent);
}

.meta-pill--path,
.meta-pill--id {
  min-width: 0;
}

.meta-pill code {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 240px;
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 9.5px;
}

.op-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px 4px;
  margin: -1px 0 -2px;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 5px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 10px;
  line-height: 1.5;
  text-transform: none;
  letter-spacing: 0;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.copy-btn:hover {
  background: var(--ops-hover);
  color: var(--ops-text);
}

.copy-btn.is-copied {
  color: var(--ops-ok);
}

.action-btn {
  padding: 3px 6px;
  border: 0.5px solid var(--ops-border-soft);
  border-radius: 5px;
  background: color-mix(in srgb, var(--ops-surface) 45%, transparent);
  font-size: 10px;
}

.action-btn:hover {
  border-color: var(--ops-border-strong);
}

/* ── Code, terminal, and diffs ─────────────────────────────────────────── */

.codeblock {
  min-width: 0;
  overflow: hidden;
  border: 0.5px solid var(--ops-border);
  border-radius: 7px;
  background: var(--ops-code-bg);
}

.codebar {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 5px 4px 9px;
  border-bottom: 0.5px solid var(--ops-border-soft);
  background: color-mix(in srgb, var(--ops-surface) 55%, transparent);
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.codebar-spacer {
  flex: 1 1 auto;
}

.codebar .copy-btn {
  padding: 1px 4px;
}

.output-pre,
.terminal-output {
  margin: 0;
  padding: 8px 10px 9px;
  color: var(--ops-text-2);
  font-family: var(--ops-mono);
  font-size: 10.5px;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  tab-size: 2;
}

.output-pre {
  max-height: 280px;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--ops-scroll) transparent;
}

.terminal-output {
  max-height: 270px;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--ops-scroll) transparent;
}

.output-pre.is-live,
.terminal-output.is-live {
  color: var(--ops-text);
}

.terminal-command {
  max-height: 130px;
  overflow: auto;
  padding: 8px 10px 7px;
  border-bottom: 0.5px solid var(--ops-border-soft);
  color: var(--ops-text);
  font-family: var(--ops-mono);
  font-size: 10.5px;
  line-height: 1.55;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.terminal-prompt {
  color: var(--ops-ok);
  font-weight: 700;
  user-select: none;
}

.terminal-cwd {
  color: var(--ops-text-3);
}

.terminal-cmd-text {
  color: var(--ops-text);
}

.cursor {
  display: inline-block;
  width: 6px;
  height: 12px;
  margin-left: 2px;
  vertical-align: -2px;
  background: var(--ops-ok);
  animation: opsBlink 1s steps(1) infinite;
}

.terminal-empty {
  padding: 9px 10px;
  color: var(--ops-text-3);
  font-size: 10.5px;
}

.waiting {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 10px;
  color: var(--ops-text-3);
  font-size: 10.5px;
}

.waiting-lines {
  display: inline-flex;
  gap: 3px;
  margin-left: auto;
}

.waiting-lines i {
  display: block;
  width: 16px;
  height: 4px;
  border-radius: 2px;
  background: color-mix(in srgb, var(--ops-text-3) 25%, transparent);
  animation: opsShimmer 1.4s ease-in-out infinite;
}

.waiting-lines i:nth-child(2) {
  width: 24px;
  animation-delay: 0.16s;
}

.waiting-lines i:nth-child(3) {
  width: 11px;
  animation-delay: 0.32s;
}

.trunc-note {
  padding: 5px 9px;
  border-top: 0.5px dashed var(--ops-border-soft);
  color: var(--ops-text-3);
  font-size: 9.5px;
}

.diff-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.diff {
  min-width: 0;
  overflow: hidden;
  border: 0.5px solid var(--ops-border);
  border-radius: 7px;
  background: var(--ops-code-bg);
}

.diff-head {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  padding: 5px 7px;
  border-bottom: 0.5px solid var(--ops-border-soft);
  background: color-mix(in srgb, var(--ops-surface) 55%, transparent);
  color: var(--ops-text-3);
}

.diff-path {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--ops-text);
  font-family: var(--ops-mono);
  font-size: 10px;
}

.diff-badge {
  flex: none;
  padding: 1px 5px;
  border-radius: 3px;
  font-size: 8.5px;
  font-weight: 650;
  letter-spacing: 0.03em;
  white-space: nowrap;
}

.diff-badge--added {
  color: var(--ops-ok);
  background: var(--ops-ok-soft);
}

.diff-badge--deleted {
  color: var(--ops-error);
  background: var(--ops-error-soft);
}

.diff-badge--modified {
  color: var(--ops-accent);
  background: var(--ops-accent-soft);
}

.diff-badge--draft {
  color: var(--ops-warn);
  background: color-mix(in srgb, var(--ops-warn) 13%, transparent);
}

.diff-body {
  max-height: 310px;
  overflow: auto;
  font-family: var(--ops-mono);
  font-size: 10px;
  line-height: 1.55;
  scrollbar-width: thin;
  scrollbar-color: var(--ops-scroll) transparent;
}

.diff-row {
  display: flex;
  align-items: stretch;
  min-width: max-content;
  color: var(--ops-text);
}

.diff-row--add {
  background: color-mix(in srgb, var(--ops-ok) 15%, transparent);
}

.diff-row--del {
  background: color-mix(in srgb, var(--ops-error) 14%, transparent);
}

.diff-gutter {
  flex: none;
  display: flex;
  align-items: stretch;
  width: 78px;
  border-right: 0.5px solid var(--ops-border-soft);
  background: color-mix(in srgb, var(--ops-surface) 42%, transparent);
  color: var(--ops-text-4);
  user-select: none;
}

.diff-no {
  flex: none;
  width: 29px;
  padding: 0 4px;
  overflow: hidden;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.diff-sign {
  flex: none;
  width: 16px;
  padding-right: 3px;
  text-align: center;
  font-weight: 700;
}

.diff-row--add .diff-sign {
  color: var(--ops-ok);
}

.diff-row--del .diff-sign {
  color: var(--ops-error);
}

.diff-text {
  padding: 0 9px 0 3px;
  white-space: pre;
  color: var(--ops-text);
}

.diff-skip {
  padding: 3px 9px;
  border-top: 0.5px dashed var(--ops-border-soft);
  border-bottom: 0.5px dashed var(--ops-border-soft);
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 9.5px;
  text-align: center;
}

.diff-hunk {
  padding: 3px 8px;
  border-top: 0.5px solid var(--ops-border-soft);
  border-bottom: 0.5px solid var(--ops-border-soft);
  background: color-mix(in srgb, var(--ops-accent) 9%, transparent);
  color: var(--ops-text-3);
  font-size: 9.5px;
  white-space: pre;
}

.diff-note {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 5px 8px;
  border-top: 0.5px dashed var(--ops-border-soft);
  color: var(--ops-text-3);
  font-family: var(--ops-sans);
  font-size: 9.5px;
  line-height: 1.45;
}

.diff-more {
  display: block;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-top: 0.5px solid var(--ops-border-soft);
  background: transparent;
  color: var(--ops-accent);
  font-family: var(--ops-sans);
  font-size: 10px;
  text-align: center;
  cursor: pointer;
}

.diff-more:hover {
  background: var(--ops-hover);
}

/* ── Empty and loading states ──────────────────────────────────────────── */

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 14px 24px;
  text-align: center;
  animation: opsReveal 0.28s ease both;
}

.empty-art {
  width: min(228px, 82%);
  height: auto;
  margin-bottom: 10px;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.16));
}

.empty-art .art-shadow { fill: rgba(0, 0, 0, 0.2); }
.empty-art .art-window { fill: var(--ops-card); stroke: var(--ops-border-strong); stroke-width: 1; }
.empty-art .art-titlebar { fill: var(--ops-surface); }
.empty-art .art-tab { fill: var(--ops-bg); }
.empty-art .art-dot--red { fill: var(--ops-error); }
.empty-art .art-dot--warn { fill: var(--ops-warn); }
.empty-art .art-dot--ok { fill: var(--ops-ok); }
.empty-art .art-bar { fill: var(--ops-text-3); opacity: 0.45; }
.empty-art .art-bar--dim { opacity: 0.22; }
.empty-art .art-bar--accent { fill: var(--ops-accent); opacity: 0.85; }
.empty-art .art-arrow { fill: none; stroke: var(--ops-text-3); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; opacity: 0.7; }
.empty-art .art-chip { fill: var(--ops-bg); stroke: var(--ops-border-strong); stroke-width: 1; }
.empty-art .art-pulse { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.empty-art .art-rule { fill: var(--ops-border-soft); }
.empty-art .art-live-dot { fill: var(--ops-ok); animation: opsPulse 1.4s ease-in-out infinite; transform-origin: 199px 18px; }

.empty h2 {
  margin: 0 0 5px;
  color: var(--ops-text);
  font-size: 14px;
  font-weight: 650;
  letter-spacing: 0.01em;
}

.empty p {
  max-width: 260px;
  margin: 0;
  color: var(--ops-text-3);
  font-size: 11.5px;
  line-height: 1.65;
}

.empty-listening {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 13px;
  padding: 4px 9px;
  border: 0.5px solid var(--ops-border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--ops-surface) 70%, transparent);
  color: var(--ops-text-2);
  font-size: 10px;
  letter-spacing: 0.02em;
}

.listening-dots {
  display: inline-flex;
  gap: 2px;
}

.listening-dots i {
  display: block;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--ops-accent);
  animation: opsBounce 1.2s ease-in-out infinite;
}

.listening-dots i:nth-child(2) { animation-delay: 0.16s; }
.listening-dots i:nth-child(3) { animation-delay: 0.32s; }

.empty--nomatch {
  padding-top: 34px;
}

.empty-no-match-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 11px;
  border: 0.5px solid var(--ops-border);
  border-radius: 14px;
  background: color-mix(in srgb, var(--ops-surface) 70%, transparent);
  color: var(--ops-text-3);
}

.empty-action {
  margin-top: 12px;
  padding: 5px 11px;
  border: 0.5px solid var(--ops-border-strong);
  border-radius: 6px;
  background: var(--ops-surface);
  color: var(--ops-text);
  font-size: 11px;
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.empty-action:hover {
  border-color: var(--ops-accent);
  background: var(--ops-accent-soft);
}

.loading {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 0;
  padding: 24px 22px;
  text-align: center;
}

.loading-spinner {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin-bottom: 13px;
  border: 0.5px solid var(--ops-border);
  border-radius: 14px;
  background: color-mix(in srgb, var(--ops-surface) 72%, transparent);
}

.loading-title {
  color: var(--ops-text);
  font-size: 13px;
  font-weight: 600;
}

.loading-sub {
  margin-top: 5px;
  color: var(--ops-text-3);
  font-size: 10.5px;
}

.loading-sub code,
.loading-hint code {
  font-family: var(--ops-mono);
  font-size: 10px;
  color: var(--ops-text-2);
}

.loading-hint {
  max-width: 280px;
  margin-top: 12px;
  padding: 8px 10px;
  border: 0.5px solid color-mix(in srgb, var(--ops-warn) 35%, transparent);
  border-radius: 7px;
  background: color-mix(in srgb, var(--ops-warn) 9%, transparent);
  color: var(--ops-text-2);
  font-size: 10.5px;
  line-height: 1.55;
}

.loading-skeleton {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: min(260px, 90%);
  margin-top: 22px;
}

.loading-skeleton span {
  display: block;
  height: 34px;
  border-radius: 8px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--ops-surface) 60%, transparent) 0%, color-mix(in srgb, var(--ops-text) 10%, transparent) 45%, color-mix(in srgb, var(--ops-surface) 60%, transparent) 100%);
  background-size: 220% 100%;
  animation: opsLoading 1.6s linear infinite;
}

.loading-skeleton span:nth-child(2) { animation-delay: 0.15s; width: 86%; }
.loading-skeleton span:nth-child(3) { animation-delay: 0.3s; width: 70%; }

/* ── Status bar, jump button, settings, toast ──────────────────────────── */

.statusbar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 25px;
  padding: 0 10px;
  overflow: hidden;
  border-top: 0.5px solid var(--ops-border);
  background: var(--ops-surface);
  color: var(--ops-text-3);
  font-size: 9.5px;
  white-space: nowrap;
}

.status-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ops-ok);
  opacity: 0.8;
}

.status-dot.is-live {
  opacity: 1;
  animation: opsPulse 1.4s ease-in-out infinite;
}

.status-sep {
  color: var(--ops-text-4);
}

.statusbar-spacer {
  flex: 1 1 auto;
}

.statusbar-mono {
  font-family: var(--ops-mono);
  font-size: 9px;
  color: var(--ops-text-4);
}

.jump {
  position: absolute;
  right: 11px;
  bottom: 34px;
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 9px;
  border: 0.5px solid var(--ops-border-strong);
  border-radius: 999px;
  background: var(--ops-surface);
  color: var(--ops-text);
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.26);
  animation: opsJumpIn 0.2s ease both;
  transition: background 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
}

.jump:hover {
  background: var(--ops-card-hover);
  border-color: var(--ops-accent);
  transform: translateY(-1px);
}

.scrim {
  position: absolute;
  inset: 0;
  z-index: 40;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: default;
}

.settings {
  position: absolute;
  top: 42px;
  right: 8px;
  z-index: 41;
  width: 252px;
  max-width: calc(100% - 16px);
  padding: 10px;
  border: 0.5px solid var(--ops-border-strong);
  border-radius: 10px;
  background: var(--ops-surface);
  box-shadow: 0 14px 38px rgba(0, 0, 0, 0.36), 0 0 0 0.5px rgba(0, 0, 0, 0.2);
  animation: opsPopIn 0.15s ease both;
}

.settings-title {
  padding: 2px 3px 7px;
  color: var(--ops-text-3);
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.setting-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 4px;
  border-radius: 6px;
}

.setting-row:hover {
  background: var(--ops-hover);
}

.setting-copy {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.setting-label {
  color: var(--ops-text);
  font-size: 12px;
  font-weight: 550;
}

.setting-desc {
  color: var(--ops-text-3);
  font-size: 10px;
  line-height: 1.45;
}

.switch {
  position: relative;
  flex: none;
  width: 30px;
  height: 17px;
  padding: 0;
  border: 0.5px solid var(--ops-border-strong);
  border-radius: 999px;
  background: var(--ops-input-bg);
  cursor: pointer;
  transition: background 0.16s ease, border-color 0.16s ease;
}

.switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  display: block;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--ops-text-3);
  transition: transform 0.16s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.16s ease;
}

.switch[aria-checked="true"] {
  border-color: var(--ops-accent);
  background: var(--ops-accent);
}

.switch[aria-checked="true"] .switch-knob {
  transform: translateX(13px);
  background: #fff;
}

.settings-actions {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 0.5px solid var(--ops-border-soft);
}

.settings-action {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 6px 5px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ops-text-2);
  font-size: 11.5px;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.settings-action:hover {
  background: var(--ops-hover);
  color: var(--ops-text);
}

.settings-foot {
  margin-top: 7px;
  padding: 7px 4px 1px;
  border-top: 0.5px dashed var(--ops-border-soft);
  color: var(--ops-text-4);
  font-size: 9.5px;
}

.toast {
  position: absolute;
  left: 50%;
  bottom: 36px;
  z-index: 50;
  max-width: calc(100% - 24px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--ops-text);
  color: var(--ops-bg);
  font-size: 11px;
  font-weight: 600;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
  transform: translateX(-50%);
  animation: opsToastIn 0.2s ease both;
  pointer-events: none;
}

/* ── Responsive (container) rules ──────────────────────────────────────── */

@container (max-width: 430px) {
  .topbar {
    gap: 6px;
    padding: 0 7px 0 9px;
  }

  .brand-sub {
    display: none;
  }

  .brand-name {
    font-size: 13px;
  }

  .controlbar {
    padding: 8px 9px 7px;
  }

  .scroll {
    padding: 9px 9px 18px;
  }

  .overview {
    padding: 10px 9px 9px;
  }

  .stat {
    gap: 4px;
    padding: 6px 5px;
  }

  .stat-icon {
    width: 20px;
    height: 20px;
  }

  .stat-value {
    font-size: 14px;
  }

  .activity-legend {
    display: none;
  }

  .op-head {
    gap: 7px;
    padding: 8px 7px 7px 10px;
  }

  .op-icon {
    width: 25px;
    height: 25px;
  }

  .op-name {
    display: none;
  }

  .op-status {
    padding: 2px 5px;
    font-size: 9px;
  }

  .op-body {
    padding: 8px 8px 9px 10px;
  }

  .turn-prompt {
    padding: 6px 8px;
  }

  .statusbar-mono {
    display: none;
  }

  .jump {
    right: 8px;
  }
}

@container (max-width: 340px) {
  .stat-icon {
    display: none;
  }

  .stat {
    justify-content: center;
  }

  .stat-copy {
    align-items: center;
  }

  .op-status .status-text {
    display: none;
  }

  .op-status {
    padding: 3px;
    background: transparent;
  }

  .op-status--running {
    background: transparent;
  }

  .op-status--success {
    background: transparent;
  }

  .op-status--error {
    background: transparent;
  }

  .op-side {
    gap: 1px;
  }

  .op-sub .op-dot:nth-of-type(2),
  .op-sub span:nth-last-child(1) {
    display: none;
  }

  .diff-gutter {
    width: 62px;
  }

  .diff-no {
    width: 22px;
    padding: 0 3px;
  }

  .diff-sign {
    width: 14px;
  }

  .meta-pill code {
    max-width: 170px;
  }

  .live-badge {
    padding: 2px 4px;
    font-size: 8.5px;
  }

  .topbar {
    min-height: 42px;
  }

  .icon-btn {
    width: 26px;
    height: 26px;
  }
}

@container (max-width: 270px) {
  .brand-name {
    font-size: 12px;
  }

  .live-badge {
    display: none;
  }

  .stat-label {
    font-size: 9px;
  }

  .overview-total-label {
    display: none;
  }

  .op-title {
    font-size: 12px;
  }

  .op-sub {
    font-size: 9px;
  }
}

/* ── Motion ────────────────────────────────────────────────────────────── */

@keyframes opsSpin {
  to { transform: rotate(360deg); }
}

@keyframes opsPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.82); }
}

@keyframes opsTick {
  0%, 100% { opacity: 0.5; transform: scaleY(0.82); }
  50% { opacity: 1; transform: scaleY(1); }
}

@keyframes opsIn {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes opsReveal {
  from { opacity: 0; transform: translateY(-3px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes opsIconPulse {
  0%, 100% { box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--op-cat-color) 25%, transparent), 0 0 0 0 transparent; }
  50% { box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--op-cat-color) 40%, transparent), 0 0 0 3px color-mix(in srgb, var(--op-cat-color) 10%, transparent); }
}

@keyframes opsBlink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

@keyframes opsShimmer {
  0%, 100% { opacity: 0.35; transform: scaleX(0.8); }
  50% { opacity: 0.9; transform: scaleX(1); }
}

@keyframes opsBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
  30% { transform: translateY(-3px); opacity: 1; }
}

@keyframes opsLoading {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}

@keyframes opsPopIn {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes opsToastIn {
  from { opacity: 0; transform: translate(-50%, 6px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

@keyframes opsJumpIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .root *,
  .root *::before,
  .root *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
`
