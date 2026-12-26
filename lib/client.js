/**
 * dsh-agent-ops — client bundle. Built by scripts/build.mjs; do not edit by hand.
 */
window.__ModuleLoader__.load({
  id: "dsh-agent-ops",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var import_react = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");

// src/client/styles.js
var STYLES = `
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
`;

// src/client/prefs.js
var PREF_AUTO_OPEN = "dsh-agent-ops:auto-open";
var PREF_AUTO_FOLLOW = "dsh-agent-ops:auto-follow";
var PREF_EVENT = "dsh-agent-ops:pref";
function readPref(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === "true") return true;
    if (raw === "false") return false;
    return fallback;
  } catch {
    return fallback;
  }
}
function writePref(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
  } catch {
  }
  try {
    window.dispatchEvent(new CustomEvent(PREF_EVENT, { detail: { key, value } }));
  } catch {
  }
}

// src/client/index.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var name = "dsh-agent-ops";
var inject = ["slots", "sessions"];
var PROJECTION_KEY = "agentOperations";
var TAB_ID = "dsh-agent-ops:agent-operations";
var TAB_KIND = "agent-operations";
var EMPTY = [];
var MAX_RENDERED_DIFF_ROWS = 120;
var MAX_EXPANDED_DIFF_ROWS = 600;
var CATEGORY_ORDER = ["file", "terminal", "search", "web", "agent", "other"];
var CATEGORY_META = {
  file: { label: "文件", icon: "file" },
  terminal: { label: "命令", icon: "terminal" },
  search: { label: "检索", icon: "search" },
  web: { label: "网络", icon: "web" },
  agent: { label: "智能体", icon: "agent" },
  other: { label: "其他", icon: "other" }
};
var ICONS = {
  ops: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12h4l2.2-6 4.2 12 2.4-6H21" }) }),
  file: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 3.5h7L17.5 8v12.5H6z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 3.5V8h4.5M9 12h5M9 15.5h5" })
  ] }),
  terminal: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4.5", width: "18", height: "15", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m7 9 3 3-3 3M12.5 15H17" })
  ] }),
  search: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m16 16 4.5 4.5" })
  ] }),
  web: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "8.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3.5 12h17M12 3.5c2.4 2.3 3.8 5.3 3.8 8.5s-1.4 6.2-3.8 8.5c-2.4-2.3-3.8-5.3-3.8-8.5S9.6 5.8 12 3.5Z" })
  ] }),
  agent: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "7", y: "7", width: "10", height: "10", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 3.5v3.5M15 3.5v3.5M9 17v3.5M15 17v3.5M3.5 9H7M3.5 15H7M17 9h3.5M17 15h3.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "1.3" })
  ] }),
  other: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "4", width: "6.5", height: "6.5", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "13.5", y: "4", width: "6.5", height: "6.5", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "13.5", width: "6.5", height: "6.5", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M16.75 14v5M14.25 16.5h5" })
  ] }),
  check: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m4.5 12.5 5 5 10-11" }),
  x: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 6 12 12M18 6 6 18" }),
  chevron: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 9 6 6 6-6" }),
  copy: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "8.5", y: "8.5", width: "11", height: "11", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" })
  ] }),
  settings: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19 12a7 7 0 0 0-.1-1.2l1.7-1.3-1.9-3.3-2 .8a7 7 0 0 0-2.1-1.2L14.2 3h-4.4l-.4 2.8a7 7 0 0 0-2.1 1.2l-2-.8-1.9 3.3 1.7 1.3a7 7 0 0 0 0 2.4l-1.7 1.3 1.9 3.3 2-.8a7 7 0 0 0 2.1 1.2l.4 2.8h4.4l.4-2.8a7 7 0 0 0 2.1-1.2l2 .8 1.9-3.3-1.7-1.3c.06-.4.1-.8.1-1.2Z" })
  ] }),
  follow: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3v14M6.5 11.5 12 17l5.5-5.5M5 21h14" }),
  clock: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "12", cy: "12", r: "8.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 7.5V12l3 2" })
  ] }),
  alert: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4 2.8 20h18.4L12 4Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 9.5v4.8M12 17.2v.2" })
  ] }),
  arrowDown: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4v15M6 13l6 6 6-6" }),
  prompt: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 5.5h16v11H9l-4 3v-3H4z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 9h8M8 12.5h5" })
  ] }),
  spark: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 3 1.6 4.7L18 9.3l-4.4 1.6L12 15.6l-1.6-4.7L6 9.3l4.4-1.6L12 3ZM19 15l.7 2.1 2.1.7-2.1.7L19 20.6l-.7-2.1-2.1-.7 2.1-.7L19 15Z" }),
  sliders: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 7h9M17 7h3M4 17h3M11 17h9" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "15", cy: "7", r: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "9", cy: "17", r: "2" })
  ] }),
  layers: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 3 9 5-9 5-9-5 9-5Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m3 12 9 5 9-5M3 16l9 5 9-5" })
  ] })
};
function Icon({ name: name2, size = 14, strokeWidth = 1.7, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "svg",
    {
      className,
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false",
      children: ICONS[name2] ?? ICONS.other
    }
  );
}
function categoryOf(op) {
  return CATEGORY_META[op?.category] ? op.category : "other";
}
function primaryTarget(op) {
  if (!op) return "";
  return op.target || op.path || op.command || op.query || op.url || op.description || op.name || "";
}
function shortId(id) {
  if (typeof id !== "string") return "";
  return id.length > 16 ? `${id.slice(0, 8)}…${id.slice(-4)}` : id;
}
function formatClock(timestamp) {
  if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) return "--:--:--";
  const d = new Date(timestamp);
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map((n) => String(n).padStart(2, "0")).join(":");
}
function formatDuration(ms) {
  if (typeof ms !== "number" || !Number.isFinite(ms) || ms < 0) return "—";
  if (ms < 1e3) return `${Math.round(ms)} ms`;
  if (ms < 6e4) return `${(ms / 1e3).toFixed(ms < 1e4 ? 1 : 0)} s`;
  const totalSeconds = Math.floor(ms / 1e3);
  return `${Math.floor(totalSeconds / 60)}m ${String(totalSeconds % 60).padStart(2, "0")}s`;
}
function opDuration(op, now) {
  if (op.status === "running") return Math.max(0, now - (op.startTime ?? now));
  return op.durationMs;
}
function statusLabel(status) {
  if (status === "running") return "执行中";
  if (status === "error") return "失败";
  return "完成";
}
function opStatusMarkdown(op, now) {
  if (op.status === "running") return `执行中 (${formatDuration(opDuration(op, now))})`;
  if (op.status === "error") return "失败";
  return `完成 (${formatDuration(op.durationMs)})`;
}
function opSummaryMarkdown(op, now) {
  const lines = [];
  lines.push(`### ${op.title} · ${op.rawName || op.name}`);
  lines.push(`- 状态：${opStatusMarkdown(op, now)}`);
  if (op.turn !== void 0) lines.push(`- 回合：${op.turn}`);
  if (op.target) lines.push(`- 目标：\`${String(op.target).replace(/`/g, "'").slice(0, 300)}\``);
  if (op.path) lines.push(`- 路径：\`${String(op.path).replace(/`/g, "'")}\``);
  if (op.command) {
    lines.push("- 命令：");
    lines.push("```shell");
    lines.push(op.command);
    lines.push("```");
  }
  if (op.output) {
    lines.push("- 输出：");
    lines.push("```text");
    lines.push(op.output.slice(0, 8e3));
    lines.push("```");
  }
  if (op.error) {
    lines.push("- 错误：");
    lines.push("```text");
    lines.push(op.error.slice(0, 4e3));
    lines.push("```");
  }
  return lines.join("\n");
}
function buildSessionSummary(state, sessionId, now) {
  const operations = Array.isArray(state?.operations) ? state.operations : [];
  const turns = Array.isArray(state?.turns) ? state.turns : [];
  const running = operations.filter((op) => op.status === "running").length;
  const errors = operations.filter((op) => op.status === "error").length;
  const done = operations.length - running - errors;
  const lines = [
    "# Agent Ops 操作摘要",
    "",
    `- 会话：\`${sessionId}\``,
    `- 生成时间：${new Date(now).toLocaleString("zh-CN", { hour12: false })}`,
    `- 共 ${operations.length} 项操作：完成 ${done} · 失败 ${errors} · 执行中 ${running}`,
    ""
  ];
  const turnIds = [...new Set(operations.map((op) => op.turn))].sort((a, b) => a - b);
  for (const turn of turnIds) {
    const items = operations.filter((op) => op.turn === turn);
    const meta = turns.find((item) => item.turn === turn);
    lines.push(`## 回合 ${turn}`);
    if (meta?.prompt) {
      lines.push("");
      lines.push(...meta.prompt.split("\n").map((line) => `> ${line}`));
    }
    lines.push("");
    for (const op of items) {
      const target = primaryTarget(op).replace(/\s+/g, " ").trim();
      const clippedTarget = target.length > 160 ? `${target.slice(0, 157)}…` : target;
      lines.push(
        `- [${opStatusMarkdown(op, now)}] **${op.title}** \`${op.rawName || op.name}\`${clippedTarget ? ` — \`${clippedTarget.replace(/`/g, "'")}\`` : ""}`
      );
    }
    lines.push("");
  }
  return `${lines.join("\n").trim()}
`;
}
function useProjection(sessions, sessionId) {
  const [snapshot, setSnapshot] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    let cancelled = false;
    let unsubscribe = null;
    let attachedFace = null;
    const tick = () => {
      if (cancelled) return;
      const binding = sessions?.binding?.(sessionId);
      const face = binding?.session?.projections?.faceOf?.(PROJECTION_KEY);
      if (!face) {
        if (attachedFace) {
          try {
            unsubscribe?.();
          } catch {
          }
          unsubscribe = null;
          attachedFace = null;
          setSnapshot(null);
        }
        return;
      }
      if (face === attachedFace) return;
      try {
        unsubscribe?.();
      } catch {
      }
      attachedFace = face;
      const read = () => {
        if (cancelled) return;
        setSnapshot(face.getSnapshot() ?? null);
      };
      read();
      unsubscribe = face.subscribe(read);
    };
    tick();
    const timer = window.setInterval(tick, 600);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      try {
        unsubscribe?.();
      } catch {
      }
    };
  }, [sessions, sessionId]);
  return snapshot;
}
function CopyButton({ copyKey, text, label = "复制", copiedKey, onCopy, className = "", title }) {
  if (!text) return null;
  const copied = copiedKey === copyKey;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      type: "button",
      className: `copy-btn ${copied ? "is-copied" : ""} ${className}`.trim(),
      title: title ?? label,
      "aria-label": label,
      onClick: (event) => {
        event.stopPropagation();
        onCopy(copyKey, text);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: copied ? "check" : "copy", size: 11 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "已复制" : label })
      ]
    }
  );
}
function CodeBar({ label, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "codebar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "codebar-spacer" }),
    children
  ] });
}
function OutputBlock({ text, running, truncated, copyKey, copiedKey, onCopy }) {
  if (!text && running) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "codeblock", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBar, { label: "RESULT" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waiting, { text: "正在执行，等待输出…" })
    ] });
  }
  if (!text) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "codeblock", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBar, { label: "RESULT", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { copyKey, text, label: "输出", copiedKey, onCopy }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: `output-pre ${running ? "is-live" : ""}`, children: text }),
    truncated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trunc-note", children: "输出过长，首尾已保留，中间部分已截断。" })
  ] });
}
function Waiting({ text }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "waiting", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: text }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "waiting-lines", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
    ] })
  ] });
}
function TerminalBlock({ op, running, copiedKey, onCopy }) {
  const hasCommand = Boolean(op.command);
  const hasOutput = Boolean(op.output);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "codeblock terminal-block", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeBar, { label: "TERMINAL", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { copyKey: `output:${op.id}`, text: op.output, label: "输出", copiedKey, onCopy }) }),
    (hasCommand || running) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "terminal-command", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "terminal-prompt", children: "❯" }),
      op.cwd && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "terminal-cwd", children: [
        " ",
        op.cwd
      ] }),
      hasCommand && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "terminal-cmd-text", children: [
        " ",
        op.command
      ] }),
      !hasCommand && running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "terminal-cwd", children: " 正在启动命令…" })
    ] }),
    hasOutput && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", { className: `terminal-output ${running ? "is-live" : ""}`, children: [
      op.output,
      running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "cursor", "aria-hidden": "true" })
    ] }),
    !hasOutput && running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Waiting, { text: "进程运行中，等待输出…" }),
    !hasOutput && !running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "terminal-empty", children: op.status === "error" ? "进程以错误状态结束，没有输出。" : "命令执行完成，没有输出。" }),
    op.outputTruncated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trunc-note", children: "输出过长，首尾已保留，中间部分已截断。" })
  ] });
}
function splitLines(text) {
  if (typeof text !== "string" || text === "") return [];
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  if (lines.length > 1 && lines[lines.length - 1] === "") lines.pop();
  return lines;
}
function computeLineDiff(oldText, newText) {
  const a = splitLines(oldText ?? "");
  const b = splitLines(newText ?? "");
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }
  const rows = [];
  let oldNo = 1;
  let newNo = 1;
  for (let i = 0; i < start; i++) rows.push({ type: "ctx", oldNo: oldNo++, newNo: newNo++, text: a[i] });
  const aMid = a.slice(start, endA);
  const bMid = b.slice(start, endB);
  if (aMid.length * bMid.length <= 25e4) {
    const dp = Array.from({ length: aMid.length + 1 }, () => new Uint32Array(bMid.length + 1));
    for (let i2 = aMid.length - 1; i2 >= 0; i2--) {
      for (let j2 = bMid.length - 1; j2 >= 0; j2--) {
        dp[i2][j2] = aMid[i2] === bMid[j2] ? dp[i2 + 1][j2 + 1] + 1 : Math.max(dp[i2 + 1][j2], dp[i2][j2 + 1]);
      }
    }
    let i = 0;
    let j = 0;
    while (i < aMid.length && j < bMid.length) {
      if (aMid[i] === bMid[j]) {
        rows.push({ type: "ctx", oldNo: oldNo++, newNo: newNo++, text: aMid[i] });
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        rows.push({ type: "del", oldNo: oldNo++, newNo: null, text: aMid[i++] });
      } else {
        rows.push({ type: "add", oldNo: null, newNo: newNo++, text: bMid[j++] });
      }
    }
    while (i < aMid.length) rows.push({ type: "del", oldNo: oldNo++, newNo: null, text: aMid[i++] });
    while (j < bMid.length) rows.push({ type: "add", oldNo: null, newNo: newNo++, text: bMid[j++] });
  } else {
    for (const line of aMid) rows.push({ type: "del", oldNo: oldNo++, newNo: null, text: line });
    for (const line of bMid) rows.push({ type: "add", oldNo: null, newNo: newNo++, text: line });
  }
  for (let i = endA; i < a.length; i++) rows.push({ type: "ctx", oldNo: oldNo++, newNo: newNo++, text: a[i] });
  return rows;
}
function buildDiffRows(diff) {
  if (Array.isArray(diff.hunks) && diff.hunks.length > 0) {
    const rows = [];
    for (const hunk of diff.hunks) {
      rows.push({ type: "hunk", text: hunk.header });
      let oldNo = hunk.oldStart ?? 1;
      let newNo = hunk.newStart ?? 1;
      for (const line of hunk.lines ?? []) {
        const kind = line.type === "add" ? "add" : line.type === "del" ? "del" : "ctx";
        rows.push({
          type: kind,
          oldNo: kind === "add" ? null : oldNo++,
          newNo: kind === "del" ? null : newNo++,
          text: line.text ?? ""
        });
      }
    }
    return rows;
  }
  if (typeof diff.oldText === "string" || typeof diff.newText === "string") {
    return computeLineDiff(diff.oldText ?? "", diff.newText ?? "");
  }
  return [];
}
function collapseContext(rows, keep = 3) {
  const out = [];
  let i = 0;
  while (i < rows.length) {
    if (rows[i].type !== "ctx") {
      out.push(rows[i]);
      i++;
      continue;
    }
    let j = i;
    while (j < rows.length && rows[j].type === "ctx") j++;
    const run = rows.slice(i, j);
    if (run.length > keep * 2 + 1) {
      out.push(...run.slice(0, keep));
      out.push({ type: "skip", count: run.length - keep * 2 });
      out.push(...run.slice(-keep));
    } else {
      out.push(...run);
    }
    i = j;
  }
  return out;
}
function clipDiffLine(text) {
  const value = typeof text === "string" ? text : "";
  return value.length > 1600 ? `${value.slice(0, 1600)} …` : value;
}
function diffStatus(diff) {
  const status = typeof diff.status === "string" ? diff.status.toLowerCase() : "";
  if (status === "added" || status === "add" || status === "create" || status === "created") return "added";
  if (status === "deleted" || status === "delete" || status === "removed") return "deleted";
  if (status === "modified" || status === "update" || status === "updated" || status === "edit") return "modified";
  if (typeof diff.oldText !== "string" && typeof diff.newText === "string") return "added";
  if (typeof diff.newText !== "string" && typeof diff.oldText === "string") return "deleted";
  return "modified";
}
var DIFF_BADGES = {
  added: "新增",
  deleted: "删除",
  modified: "修改"
};
function DiffViewer({ diffs, draft, copiedKey, onCopy }) {
  const [showAll, setShowAll] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const toggleFile = (index) => {
    setShowAll((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "diff-list", children: diffs.map((diff, index) => {
    const status = diffStatus(diff);
    const rows = collapseContext(buildDiffRows(diff));
    const expanded = showAll.has(index);
    const limit = expanded ? MAX_EXPANDED_DIFF_ROWS : MAX_RENDERED_DIFF_ROWS;
    const shown = rows.slice(0, limit);
    const hiddenCount = rows.length - shown.length;
    const path = diff.moveTo ? `${diff.path} → ${diff.moveTo}` : diff.path;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diff", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diff-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "file", size: 12 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diff-path", title: path, children: path }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `diff-badge diff-badge--${status}`, children: DIFF_BADGES[status] ?? status }),
        draft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diff-badge diff-badge--draft", children: "预演" })
      ] }),
      rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "diff-note", children: "没有可显示的差异内容。" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "diff-body", children: shown.map((row, rowIndex) => {
        if (row.type === "skip") {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diff-skip", children: [
            "··· ",
            row.count,
            " 行未改动 ···"
          ] }, `skip:${rowIndex}`);
        }
        if (row.type === "hunk") {
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "diff-hunk", children: row.text }, `hunk:${rowIndex}`);
        }
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `diff-row diff-row--${row.type}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "diff-gutter", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diff-no", children: row.oldNo ?? "" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diff-no", children: row.newNo ?? "" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diff-sign", children: row.type === "add" ? "+" : row.type === "del" ? "-" : " " })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "diff-text", children: clipDiffLine(row.text) })
        ] }, `row:${rowIndex}`);
      }) }),
      hiddenCount > 0 && !expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "diff-more", onClick: () => toggleFile(index), children: [
        "展开其余 ",
        hiddenCount,
        " 行"
      ] }),
      expanded && rows.length > MAX_EXPANDED_DIFF_ROWS && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diff-note", children: [
        "差异较大，仅显示前 ",
        MAX_EXPANDED_DIFF_ROWS,
        " 行。"
      ] }),
      expanded && rows.length > MAX_RENDERED_DIFF_ROWS && rows.length <= MAX_EXPANDED_DIFF_ROWS && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "diff-more", onClick: () => toggleFile(index), children: "收起差异" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "diff-note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: draft ? "spark" : "check", size: 11 }),
        draft ? "预演 · 根据调用参数还原，最终以工具结果为准" : "来自工具返回的变更"
      ] })
    ] }, `${path}:${index}`);
  }) });
}
function OpCard({ op, open, onToggle, onCopy, copiedKey, now }) {
  const category = categoryOf(op);
  const status = op.status === "running" || op.status === "error" ? op.status : "success";
  const duration = opDuration(op, now);
  const target = primaryTarget(op);
  const actualDiffs = Array.isArray(op.diffs) && op.diffs.length > 0 ? op.diffs : null;
  const draftDiffs = !actualDiffs && Array.isArray(op.draftDiffs) && op.draftDiffs.length > 0 ? op.draftDiffs : null;
  const diffs = actualDiffs ?? draftDiffs ?? [];
  const isDraft = !actualDiffs && Boolean(draftDiffs);
  const showTerminal = category === "terminal";
  const hasOutput = Boolean(op.output);
  const hasBody = open;
  const meta = [];
  if (op.step !== null && op.step !== void 0) meta.push(`STEP ${op.step}`);
  meta.push(formatClock(op.startTime));
  if (duration !== null && duration !== void 0) meta.push(status === "running" ? `已运行 ${formatDuration(duration)}` : `耗时 ${formatDuration(duration)}`);
  if (op.cwd) meta.push(op.cwd);
  if (op.callId) meta.push(`ID ${shortId(op.callId)}`);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "article",
    {
      className: `op op--${status} ${open ? "is-open" : ""}`,
      "data-op-key": op.id,
      "data-cat": category,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            className: "op-head",
            "aria-expanded": open,
            "aria-label": `${open ? "折叠" : "展开"} ${op.title}`,
            onClick: onToggle,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: CATEGORY_META[category].icon, size: 15 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "op-main", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "op-title-line", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-title", children: op.title }),
                  op.rawName && op.rawName !== op.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-name", children: op.rawName })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-target", title: target, children: target || "—" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "op-sub", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-time", children: formatClock(op.startTime) }),
                  duration !== null && duration !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDuration(duration) })
                  ] }),
                  op.turn !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
                      "T",
                      op.turn
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "op-side", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `op-status op-status--${status}`, children: [
                  status === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner", "aria-hidden": "true" }),
                  status === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "check", size: 11 }),
                  status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "x", size: 11 }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-text", children: statusLabel(status) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "op-chevron", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevron", size: 14 }) })
              ] })
            ]
          }
        ),
        hasBody && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "op-body", children: [
          op.description && op.description !== target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "op-description", children: op.description }),
          op.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "error-banner", role: "alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "alert", size: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "error-text", children: op.error })
          ] }),
          showTerminal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TerminalBlock, { op, running: status === "running", copiedKey, onCopy }),
          !showTerminal && diffs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffViewer, { diffs, draft: isDraft, copiedKey, onCopy }),
          !showTerminal && (hasOutput || status === "running" && diffs.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            OutputBlock,
            {
              text: op.output,
              running: status === "running",
              truncated: op.outputTruncated,
              copyKey: `output:${op.id}`,
              copiedKey,
              onCopy
            }
          ),
          !showTerminal && status !== "running" && !hasOutput && diffs.length === 0 && !op.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "no-output", children: "该工具没有返回可展示的输出。" }),
          showTerminal && status === "success" && !hasOutput && !op.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "no-output", children: "命令执行完成，没有标准输出。" }),
          op.url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "url-row", title: op.url, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "web", size: 12 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: op.url })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "meta-row", children: [
            op.step !== null && op.step !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "meta-pill", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "layers", size: 10 }),
              "STEP ",
              op.step
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "meta-pill", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "clock", size: 10 }),
              formatClock(op.startTime)
            ] }),
            duration !== null && duration !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `meta-pill ${status === "running" ? "meta-pill--live" : ""}`, children: status === "running" ? `已运行 ${formatDuration(duration)}` : `耗时 ${formatDuration(duration)}` }),
            op.cwd && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "meta-pill meta-pill--path", title: op.cwd, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "terminal", size: 10 }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: op.cwd })
            ] }),
            op.callId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "meta-pill meta-pill--id", title: op.callId, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", { children: [
              "ID ",
              shortId(op.callId)
            ] }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "op-actions", children: [
            op.command && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { copyKey: `command:${op.id}`, text: op.command, label: "复制命令", copiedKey, onCopy, className: "action-btn" }),
            op.path && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { copyKey: `path:${op.id}`, text: op.path, label: "复制路径", copiedKey, onCopy, className: "action-btn" }),
            op.callId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { copyKey: `call:${op.id}`, text: op.callId, label: "复制调用 ID", copiedKey, onCopy, className: "action-btn" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              CopyButton,
              {
                copyKey: `op:${op.id}`,
                text: opSummaryMarkdown(op, now),
                label: "复制此项",
                copiedKey,
                onCopy,
                className: "action-btn"
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function EmptyArt() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { className: "empty-art", viewBox: "0 0 260 150", role: "img", "aria-label": "Agent Ops 等待操作", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", { id: "opsArtAccent", x1: "0", y1: "0", x2: "1", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "0", stopColor: "var(--ops-accent)" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "1", stopColor: "var(--ops-agent)" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", { id: "opsArtFade", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "0", stopColor: "var(--ops-accent)", stopOpacity: "0.16" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", { offset: "1", stopColor: "var(--ops-accent)", stopOpacity: "0" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", { cx: "130", cy: "134", rx: "86", ry: "9", className: "art-shadow" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "34", y: "16", width: "192", height: "106", rx: "12", className: "art-window" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M34 28a12 12 0 0 1 12-12h168a12 12 0 0 1 12 12v12H34z", className: "art-titlebar" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "48", cy: "28", r: "3", className: "art-dot art-dot--red" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "59", cy: "28", r: "3", className: "art-dot art-dot--warn" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "70", cy: "28", r: "3", className: "art-dot art-dot--ok" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "104", y: "24", width: "52", height: "8", rx: "4", className: "art-tab" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "52", width: "60", height: "9", rx: "4.5", className: "art-bar" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "69", width: "102", height: "6", rx: "3", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "82", width: "82", height: "6", rx: "3", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "95", width: "52", height: "6", rx: "3", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M168 54h22M168 54l6-5M168 54l6 5", className: "art-arrow" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "178", y: "66", width: "36", height: "24", rx: "7", className: "art-chip" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M185 78h5l3-7 5 14 3-7h4", className: "art-pulse", stroke: "url(#opsArtAccent)" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "108", width: "164", height: "1", className: "art-rule" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "46", y: "114", width: "22", height: "3", rx: "1.5", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "74", y: "114", width: "14", height: "3", rx: "1.5", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "170", y: "114", width: "40", height: "3", rx: "1.5", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "184", y: "8", width: "42", height: "20", rx: "10", fill: "url(#opsArtFade)" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", { cx: "199", cy: "18", r: "3", className: "art-live-dot" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "206", y: "15", width: "14", height: "6", rx: "3", className: "art-bar art-bar--accent" })
  ] });
}
function EmptyState({ noMatch, onReset, listening = true }) {
  if (noMatch) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "empty empty--nomatch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "empty-no-match-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "search", size: 24 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "没有匹配的操作" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "试试更换关键词，或清除当前的分类与状态筛选。" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "empty-action", onClick: onReset, children: "清除筛选" })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyArt, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "等待智能体开始操作" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "运行命令、写入文件或修改代码时，每一次操作都会实时出现在这里。" }),
    listening && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "empty-listening", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "listening-dots", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
      ] }),
      "正在监听会话"
    ] })
  ] });
}
function Switch({ checked, onChange, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      className: "switch",
      role: "switch",
      "aria-checked": checked,
      "aria-label": label,
      onClick: onChange,
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "switch-knob", "aria-hidden": "true" })
    }
  );
}
function ActivityStrip({ operations, onPick }) {
  const ticks = (0, import_react.useMemo)(() => {
    const visibleCount = Math.min(48, operations.length);
    const slotCount = Math.min(48, Math.max(24, operations.length));
    const idleCount = slotCount - visibleCount;
    const visible = operations.slice(-visibleCount);
    const result = [];
    for (let i = 0; i < idleCount; i++) {
      result.push({ key: `idle:${i}`, op: null, height: 10 + i * 7 % 10 });
    }
    for (let i = 0; i < visible.length; i++) {
      const op = visible[i];
      const base = 32 + (i * 19 + 7) % 54;
      result.push({
        key: op.id,
        op,
        height: Math.min(100, base + (op.status === "error" ? 8 : 0))
      });
    }
    return result;
  }, [operations]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "activity", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "activity-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "活动节律" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "activity-legend", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "legend-dot legend-dot--ok" }),
        "完成",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "legend-dot legend-dot--error" }),
        "失败",
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "legend-dot legend-dot--running" }),
        "执行中"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "spark", "aria-label": "操作活动柱状图", children: ticks.map(({ key, op, height }, index) => op ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        className: `tick tick--${op.status} tick--cat-${categoryOf(op)}`,
        style: { height: `${height}%`, animationDelay: `${index % 7 * -0.13}s` },
        title: `${op.title} · ${statusLabel(op.status)} · ${formatClock(op.startTime)}`,
        "aria-label": `${op.title} ${statusLabel(op.status)}`,
        onClick: () => onPick(op)
      },
      key
    ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tick is-idle", style: { height: `${height}%` } }, key)) })
  ] });
}
function LoadingView() {
  const [slow, setSlow] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    const timer = window.setTimeout(() => setSlow(true), 5e3);
    return () => window.clearTimeout(timer);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "loading", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "loading-spinner", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner spinner--large" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "loading-title", children: "正在读取操作记录…" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "loading-sub", children: [
      "连接会话投影 ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "agentOperations" })
    ] }),
    slow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "loading-hint", children: [
      "还没有收到宿主插件的数据。请确认 ",
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "dsh-agent-ops" }),
      " 已安装并启用，然后重新打开此标签页。"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "loading-skeleton", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
    ] })
  ] });
}
function AgentOpsView({ sessions, sessionId }) {
  const snapshot = useProjection(sessions, sessionId);
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY;
  const turns = Array.isArray(snapshot?.turns) ? snapshot.turns : EMPTY;
  const [autoOpen, setAutoOpen] = (0, import_react.useState)(() => readPref(PREF_AUTO_OPEN, true));
  const [autoFollow, setAutoFollow] = (0, import_react.useState)(() => readPref(PREF_AUTO_FOLLOW, true));
  const [query, setQuery] = (0, import_react.useState)("");
  const deferredQuery = (0, import_react.useDeferredValue)(query);
  const [category, setCategory] = (0, import_react.useState)("all");
  const [status, setStatus] = (0, import_react.useState)("all");
  const [expanded, setExpanded] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const [collapsedTurns, setCollapsedTurns] = (0, import_react.useState)(() => /* @__PURE__ */ new Set());
  const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
  const [copiedKey, setCopiedKey] = (0, import_react.useState)("");
  const [toast, setToast] = (0, import_react.useState)("");
  const [atBottom, setAtBottom] = (0, import_react.useState)(true);
  const [now, setNow] = (0, import_react.useState)(() => Date.now());
  const scrollRef = (0, import_react.useRef)(null);
  const searchRef = (0, import_react.useRef)(null);
  const autoSeenRef = (0, import_react.useRef)(null);
  const copiedTimerRef = (0, import_react.useRef)(null);
  const toastTimerRef = (0, import_react.useRef)(null);
  const atBottomRef = (0, import_react.useRef)(true);
  const hasRunning = operations.some((op) => op.status === "running");
  const stats = (0, import_react.useMemo)(() => {
    let running = 0;
    let success = 0;
    let error = 0;
    for (const op of operations) {
      if (op.status === "running") running++;
      else if (op.status === "error") error++;
      else success++;
    }
    return { total: operations.length, running, success, error };
  }, [operations]);
  const categoryCounts = (0, import_react.useMemo)(() => {
    const counts = { all: operations.length };
    for (const op of operations) {
      const c = categoryOf(op);
      counts[c] = (counts[c] ?? 0) + 1;
    }
    return counts;
  }, [operations]);
  const filtered = (0, import_react.useMemo)(() => {
    const q = deferredQuery.trim().toLowerCase();
    return operations.filter((op) => {
      if (category !== "all" && categoryOf(op) !== category) return false;
      if (status !== "all" && op.status !== status) return false;
      if (!q) return true;
      const haystack = [
        op.title,
        op.rawName,
        op.name,
        op.callId,
        op.target,
        op.path,
        ...Array.isArray(op.paths) ? op.paths : [],
        op.query,
        op.url,
        op.command,
        op.description,
        typeof op.output === "string" ? op.output.slice(0, 4e3) : ""
      ].join("\n").toLowerCase();
      return haystack.includes(q);
    });
  }, [operations, category, status, deferredQuery]);
  const groups = (0, import_react.useMemo)(() => {
    const map = /* @__PURE__ */ new Map();
    for (const op of filtered) {
      const turn = typeof op.turn === "number" ? op.turn : 0;
      if (!map.has(turn)) map.set(turn, []);
      map.get(turn).push(op);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]).map(([turn, items]) => ({
      turn,
      items,
      meta: turns.find((item) => item.turn === turn)
    }));
  }, [filtered, turns]);
  const activeFilterCount = (category !== "all" ? 1 : 0) + (status !== "all" ? 1 : 0) + (query.trim() ? 1 : 0);
  const lastOp = operations.length > 0 ? operations[operations.length - 1] : null;
  const followSignal = `${operations.length}:${lastOp?.status ?? ""}:${lastOp?.output?.length ?? 0}:${lastOp?.endTime ?? 0}`;
  (0, import_react.useEffect)(() => {
    const onPref = (event) => {
      if (event?.detail?.key === PREF_AUTO_OPEN) setAutoOpen(event.detail.value === true);
      if (event?.detail?.key === PREF_AUTO_FOLLOW) setAutoFollow(event.detail.value === true);
    };
    const onStorage = (event) => {
      if (event.key === PREF_AUTO_OPEN) setAutoOpen(event.newValue !== "false");
      if (event.key === PREF_AUTO_FOLLOW) setAutoFollow(event.newValue !== "false");
    };
    window.addEventListener(PREF_EVENT, onPref);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PREF_EVENT, onPref);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  (0, import_react.useEffect)(() => {
    if (!hasRunning) return void 0;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1e3);
    return () => window.clearInterval(timer);
  }, [hasRunning]);
  (0, import_react.useEffect)(() => {
    if (!snapshot) return;
    const seen = autoSeenRef.current;
    if (seen === null) {
      autoSeenRef.current = new Set(operations.map((op) => op.id));
      const initialOpen = operations.filter((op) => op.status === "running" || op.status === "error").map((op) => op.id);
      if (initialOpen.length > 0) {
        setExpanded((prev) => {
          const next = new Set(prev);
          for (const id of initialOpen) next.add(id);
          return next;
        });
      }
      return;
    }
    setExpanded((prev) => {
      let changed = false;
      const next = new Set(prev);
      for (const op of operations) {
        if (seen.has(op.id)) continue;
        seen.add(op.id);
        if (op.status === "running" || op.status === "error") {
          next.add(op.id);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [operations, snapshot]);
  (0, import_react.useEffect)(() => {
    if (!autoFollow || !atBottomRef.current) return void 0;
    const el = scrollRef.current;
    if (!el) return void 0;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [autoFollow, followSignal]);
  (0, import_react.useEffect)(() => {
    const onKey = (event) => {
      const path = typeof event.composedPath === "function" ? event.composedPath() : [event.target];
      const target = path[0] ?? event.target;
      const tag = typeof target?.tagName === "string" ? target.tagName.toLowerCase() : "";
      const typing = tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable === true;
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setSettingsOpen(false);
        searchRef.current?.focus();
        searchRef.current?.select?.();
      } else if (event.key === "Escape") {
        if (settingsOpen) setSettingsOpen(false);
        else if (typing && query) setQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [settingsOpen, query]);
  (0, import_react.useEffect)(() => () => {
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
  }, []);
  const showToast = (0, import_react.useCallback)((message) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 1900);
  }, []);
  const fallbackCopy = (text) => {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      area.style.top = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  };
  const copy = (0, import_react.useCallback)(async (key, text) => {
    if (!text) return;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = fallbackCopy(text);
    if (!ok) {
      showToast("复制失败，请手动选择文本");
      return;
    }
    setCopiedKey(key);
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = window.setTimeout(() => setCopiedKey(""), 1700);
  }, [showToast]);
  const toggleExpanded = (0, import_react.useCallback)((id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const resetFilters = (0, import_react.useCallback)(() => {
    setQuery("");
    setCategory("all");
    setStatus("all");
  }, []);
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 72;
    atBottomRef.current = near;
    setAtBottom(near);
  };
  const scrollToLatest = (smooth = true) => {
    const el = scrollRef.current;
    if (!el) return;
    atBottomRef.current = true;
    setAtBottom(true);
    if (smooth) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    else el.scrollTop = el.scrollHeight;
  };
  const pickFromActivity = (op) => {
    resetFilters();
    setExpanded((prev) => {
      const next = new Set(prev);
      next.add(op.id);
      return next;
    });
    window.setTimeout(() => {
      const el = scrollRef.current;
      if (!el) return;
      const target = [...el.querySelectorAll("[data-op-key]")].find((node) => node.dataset.opKey === op.id);
      if (target) target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 60);
  };
  const setAutoOpenPref = (next) => {
    setAutoOpen(next);
    writePref(PREF_AUTO_OPEN, next);
  };
  const setAutoFollowPref = (next) => {
    setAutoFollow(next);
    writePref(PREF_AUTO_FOLLOW, next);
    if (next) scrollToLatest(true);
  };
  const copySessionSummary = () => {
    const markdown = buildSessionSummary(snapshot, sessionId, Date.now());
    copy("summary", markdown);
    setSettingsOpen(false);
    showToast("已复制 Markdown 摘要");
  };
  const collapseAll = () => {
    setExpanded(/* @__PURE__ */ new Set());
    setSettingsOpen(false);
    showToast("已折叠全部操作");
  };
  const statusTiles = [
    { key: "all", label: "操作", value: stats.total, icon: "layers", className: "stat--total" },
    { key: "success", label: "完成", value: stats.success, icon: "check", className: "stat--success" },
    { key: "error", label: "失败", value: stats.error, icon: "x", className: "stat--error" },
    { key: "running", label: "进行中", value: stats.running, icon: "ops", className: "stat--running" }
  ];
  const totalDuration = (0, import_react.useMemo)(() => {
    let total = 0;
    for (const op of operations) {
      if (typeof op.durationMs === "number") total += op.durationMs;
      else if (op.status === "running") total += Math.max(0, now - op.startTime);
    }
    return total;
  }, [operations, now]);
  const overviewStatus = stats.running > 0 ? `${stats.running} 项正在执行` : stats.total > 0 ? "当前没有运行中的操作" : "等待智能体操作";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "root", "data-ops-root": "", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "ops", size: 16, strokeWidth: 2.1 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "brand-copy", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "brand-name", children: "Agent Ops" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "brand-sub", children: "操作时间线" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `live-badge ${stats.running > 0 ? "is-live" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-dot" }),
        stats.running > 0 ? "LIVE" : "IDLE"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "topbar-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: `icon-btn ${autoFollow ? "is-active" : ""}`,
          title: autoFollow ? "自动跟随：开" : "自动跟随：关",
          "aria-label": "切换自动跟随",
          "aria-pressed": autoFollow,
          onClick: () => setAutoFollowPref(!autoFollow),
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "follow", size: 15 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: `icon-btn ${settingsOpen ? "is-active" : ""}`,
          title: "显示设置",
          "aria-label": "打开显示设置",
          "aria-expanded": settingsOpen,
          onClick: () => setSettingsOpen((value) => !value),
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "settings", size: 15 })
        }
      )
    ] }),
    !snapshot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingView, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "controlbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `search ${query ? "has-query" : ""}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "search", size: 13 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              ref: searchRef,
              type: "search",
              value: query,
              spellCheck: "false",
              placeholder: "搜索命令、文件、输出…",
              "aria-label": "搜索操作",
              onChange: (event) => setQuery(event.target.value)
            }
          ),
          query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: "search-clear",
              "aria-label": "清除搜索",
              title: "清除搜索",
              onClick: () => {
                setQuery("");
                searchRef.current?.focus();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "x", size: 12 })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", { className: "kbd", title: "按 / 聚焦搜索", children: "/" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "chips", role: "tablist", "aria-label": "按类别筛选", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": category === "all",
              className: `chip ${category === "all" ? "is-active" : ""}`,
              onClick: () => setCategory("all"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "全部" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "chip-count", children: categoryCounts.all ?? 0 })
              ]
            }
          ),
          CATEGORY_ORDER.filter((key) => (categoryCounts[key] ?? 0) > 0 || key === category).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": category === key,
              className: `chip ${category === key ? "is-active" : ""}`,
              onClick: () => setCategory(key),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `chip-dot chip-dot--${key}` }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: CATEGORY_META[key].label }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "chip-count", children: categoryCounts[key] ?? 0 })
              ]
            },
            key
          )),
          activeFilterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "chip chip--reset", onClick: resetFilters, title: "清除全部筛选", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "x", size: 11 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "清除" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "scroll", ref: scrollRef, onScroll, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "overview", "aria-label": "操作总览", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "overview-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "eyebrow", children: "SESSION ACTIVITY" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `overview-status ${stats.running > 0 ? "is-running" : ""}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "overview-dot" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: overviewStatus })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "overview-total", title: "全部操作累计耗时", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "overview-total-label", children: "累计耗时" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "overview-total-value", children: formatDuration(totalDuration) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "stat-grid", children: statusTiles.map((tile) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
            "button",
            {
              type: "button",
              className: `stat ${tile.className} ${status === tile.key ? "is-active" : ""}`,
              "aria-pressed": status === tile.key,
              title: tile.key === "all" ? "显示全部状态" : `只看${tile.label}的操作`,
              onClick: () => setStatus(status === tile.key ? "all" : tile.key),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "stat-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: tile.icon, size: 13 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "stat-copy", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "stat-value", children: tile.value }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "stat-label", children: tile.label })
                ] })
              ]
            },
            tile.key
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityStrip, { operations, onPick: pickFromActivity })
        ] }),
        operations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { noMatch: false, onReset: resetFilters, listening: stats.running === 0 }) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { noMatch: true, onReset: resetFilters }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "turns", children: groups.map(({ turn, items, meta }) => {
          const collapsed = collapsedTurns.has(turn);
          const errors = items.filter((op) => op.status === "error").length;
          const running = items.filter((op) => op.status === "running").length;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: `turn ${collapsed ? "is-collapsed" : ""}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "button",
              {
                type: "button",
                className: "turn-head",
                "aria-expanded": !collapsed,
                onClick: () => setCollapsedTurns((prev) => {
                  const next = new Set(prev);
                  if (next.has(turn)) next.delete(turn);
                  else next.add(turn);
                  return next;
                }),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "turn-chevron", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevron", size: 12 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "turn-label", children: [
                    "TURN ",
                    String(turn).padStart(2, "0")
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "turn-count", children: [
                    items.length,
                    " 项操作"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "turn-summary", children: [
                    running > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "turn-running", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner" }),
                      running
                    ] }),
                    errors > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "turn-errors", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "alert", size: 11 }),
                      errors
                    ] })
                  ] })
                ]
              }
            ),
            !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
              meta?.prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "turn-prompt", title: meta.prompt, children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "prompt-mark", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "prompt", size: 13 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "prompt-text", children: meta.prompt })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "turn-ops", children: items.map((op) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                OpCard,
                {
                  op,
                  open: expanded.has(op.id),
                  onToggle: () => toggleExpanded(op.id),
                  onCopy: copy,
                  copiedKey,
                  now
                },
                op.id
              )) })
            ] })
          ] }, `turn:${turn}`);
        }) })
      ] }),
      operations.length > 0 && !atBottom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "jump", onClick: () => scrollToLatest(true), children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "arrowDown", size: 12 }),
        "跳到最新"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "statusbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `status-dot ${stats.running > 0 ? "is-live" : ""}` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: stats.running > 0 ? "实时同步中" : "会话已连接" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-sep", children: "·" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          operations.length,
          " 项操作"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "statusbar-spacer" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "statusbar-mono", children: "agentOperations" })
      ] })
    ] }),
    settingsOpen && snapshot && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "button",
        {
          type: "button",
          className: "scrim",
          "aria-label": "关闭设置",
          onClick: () => setSettingsOpen(false)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "settings", role: "dialog", "aria-label": "Agent Ops 显示设置", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "settings-title", children: "显示设置" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "setting-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "setting-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "setting-label", children: "自动打开面板" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "setting-desc", children: "检测到操作时在右侧打开 Agent Ops" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, { checked: autoOpen, onChange: () => setAutoOpenPref(!autoOpen), label: "自动打开面板" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "setting-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "setting-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "setting-label", children: "自动跟随最新操作" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "setting-desc", children: "滚动到底部时跟随新事件与实时输出" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, { checked: autoFollow, onChange: () => setAutoFollowPref(!autoFollow), label: "自动跟随最新操作" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "settings-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "settings-action", onClick: copySessionSummary, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "copy", size: 13 }),
            "复制 Markdown 摘要"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "settings-action", onClick: collapseAll, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "chevron", size: 13 }),
            "折叠全部操作"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "settings-foot", children: "Agent Ops 0.1.0 · 只读会话投影" })
      ] })
    ] }),
    toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "toast", role: "status", children: toast })
  ] });
}
function AgentOpsTitle({ sessions, sessionId }) {
  const snapshot = useProjection(sessions, sessionId);
  const running = Array.isArray(snapshot?.operations) ? snapshot.operations.filter((op) => op.status === "running").length : 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "dsh-agent-ops-title", style: { display: "inline-flex", alignItems: "center", gap: "5px", minWidth: 0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: {
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      flex: "none",
      background: running > 0 ? "#e8a33d" : "var(--dsw-alias-label-tertiary, #8c919b)",
      boxShadow: running > 0 ? "0 0 0 2px rgba(232,163,61,.18)" : "none"
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: [
      "Agent Ops",
      running > 0 ? ` · ${running}` : ""
    ] })
  ] });
}
function AgentOpsPanel(props) {
  const hostRef = (0, import_react.useRef)(null);
  const [mount, setMount] = (0, import_react.useState)(null);
  (0, import_react.useEffect)(() => {
    const host = hostRef.current;
    if (!host) return void 0;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    let styleEl = shadow.querySelector("style[data-agent-ops-style]");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.setAttribute("data-agent-ops-style", "");
      styleEl.textContent = STYLES;
      shadow.appendChild(styleEl);
    }
    let mountEl = shadow.querySelector("[data-agent-ops-mount]");
    if (!mountEl) {
      mountEl = document.createElement("div");
      mountEl.setAttribute("data-agent-ops-mount", "");
      mountEl.style.height = "100%";
      mountEl.style.width = "100%";
      mountEl.style.display = "flex";
      mountEl.style.minHeight = "0";
      mountEl.style.minWidth = "0";
      shadow.appendChild(mountEl);
    }
    setMount(mountEl);
    return () => setMount(null);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      ref: hostRef,
      className: "dsh-agent-ops-host",
      style: {
        display: "block",
        width: "100%",
        height: "100%",
        minHeight: 0,
        minWidth: 0,
        flex: "1 1 auto",
        overflow: "hidden"
      },
      children: mount ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AgentOpsView, { ...props }), mount) : null
    }
  );
}
function readAutoOpen() {
  return readPref(PREF_AUTO_OPEN, true);
}
function apply(ctx) {
  ctx.inject(["sidebarRight", "sidebarRightTabs"], (injected) => {
    const sidebarRight = injected.sidebarRight;
    const tabs = injected.sidebarRightTabs;
    const sessions = injected.sessions;
    const slots = injected.slots;
    injected.effect(() => {
      const disposers = [];
      const add = (disposer) => {
        if (typeof disposer === "function") disposers.push(disposer);
      };
      add(tabs.register({
        id: TAB_ID,
        kind: TAB_KIND,
        priority: "extension",
        title: () => "Agent Ops",
        guide: [{
          id: "agent-operations",
          order: 60,
          title: () => "Agent Ops",
          description: () => "实时查看命令、文件与代码操作"
        }]
      }));
      add(slots.inject("sidebar.right.pane.tab", () => slots.register({
        name: "sidebar.right.pane.tab",
        key: TAB_ID,
        inject: (sessionId) => ({ sessionId, sessions })
      }, AgentOpsPanel)));
      add(slots.inject("sidebar.right.pane.tab.title", () => slots.register({
        name: "sidebar.right.pane.tab.title",
        key: TAB_ID,
        inject: (sessionId) => ({ sessionId, sessions })
      }, AgentOpsTitle)));
      let disposed = false;
      let stopFace = null;
      let retryTimer = null;
      let currentSession;
      const opened = /* @__PURE__ */ new Set();
      const clearFace = () => {
        if (stopFace) {
          try {
            stopFace();
          } catch {
          }
          stopFace = null;
        }
        if (retryTimer) {
          window.clearTimeout(retryTimer);
          retryTimer = null;
        }
      };
      const openIfReady = (sessionId, face) => {
        if (disposed || !sessionId || opened.has(sessionId) || !readAutoOpen()) return;
        const value = face.getSnapshot?.();
        if (value && Array.isArray(value.operations) && value.operations.length > 0) {
          opened.add(sessionId);
          if (sidebarRight.mounted.getSnapshot() === sessionId) {
            sidebarRight.openTab(TAB_KIND);
          }
        }
      };
      const attach = (sessionId) => {
        clearFace();
        currentSession = sessionId;
        if (disposed || !sessionId) return;
        const binding = sessions.binding(sessionId);
        if (!binding) {
          retryTimer = window.setTimeout(() => {
            if (!disposed && currentSession === sessionId) attach(sessionId);
          }, 450);
          return;
        }
        const face = binding.session.projections.faceOf(PROJECTION_KEY);
        const sync = () => openIfReady(sessionId, face);
        stopFace = face.subscribe(sync);
        sync();
      };
      const onMounted = () => attach(sidebarRight.mounted.getSnapshot());
      const unsubscribeMounted = sidebarRight.mounted.subscribe(onMounted);
      onMounted();
      const onPref = (event) => {
        if (event?.detail?.key !== PREF_AUTO_OPEN) return;
        opened.clear();
        if (event.detail.value === true) attach(sidebarRight.mounted.getSnapshot());
      };
      window.addEventListener(PREF_EVENT, onPref);
      return () => {
        disposed = true;
        currentSession = void 0;
        try {
          unsubscribeMounted?.();
        } catch {
        }
        window.removeEventListener(PREF_EVENT, onPref);
        clearFace();
        for (const disposer of disposers.reverse()) {
          try {
            disposer();
          } catch {
          }
        }
      };
    }, "dsh-agent-ops: sidebar page and auto-open");
  });
}

    return module.exports;
  },
});
