/**
 * dsh-trace — client bundle. Built by scripts/build.mjs; do not edit by hand.
 */
window.__ModuleLoader__.load({
  id: "dsh-trace",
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
var import_react4 = __toESM(require("react"), 1);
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

// src/client/styles-track.js
var TRACK_STYLES = `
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
`;

// src/client/prefs.js
var PREF_PREFIX = "dsh-trace:";
var LEGACY_PREFIX = "dsh-agent-ops:";
var PREF_AUTO_OPEN = `${PREF_PREFIX}auto-open`;
var PREF_AUTO_FOLLOW = `${PREF_PREFIX}auto-follow`;
var PREF_MODE = `${PREF_PREFIX}mode`;
var PREF_EVENT = `${PREF_PREFIX}pref`;
function legacyKeyFor(key) {
  return key.startsWith(PREF_PREFIX) ? LEGACY_PREFIX + key.slice(PREF_PREFIX.length) : null;
}
function readPref(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key) ?? (() => {
      const legacy = legacyKeyFor(key);
      return legacy ? window.localStorage.getItem(legacy) : null;
    })();
    if (raw === null) return fallback;
    if (raw === "true") return true;
    if (raw === "false") return false;
    return typeof fallback === "string" ? raw : fallback;
  } catch {
    return fallback;
  }
}
function writePref(key, value) {
  try {
    window.localStorage.setItem(key, String(value));
    const legacy = legacyKeyFor(key);
    if (legacy) window.localStorage.removeItem(legacy);
  } catch {
  }
  try {
    window.dispatchEvent(new CustomEvent(PREF_EVENT, { detail: { key, value } }));
  } catch {
  }
}

// src/client/track-view.jsx
var import_react2 = __toESM(require("react"), 1);

// src/client/track-model.js
var WRITE_TOOLS = /* @__PURE__ */ new Set(["write", "write_file", "create", "create_file"]);
var EDIT_TOOLS = /* @__PURE__ */ new Set(["edit", "edit_file", "str_replace", "str_replace_editor", "notebook_edit"]);
var MULTI_EDIT_TOOLS = /* @__PURE__ */ new Set(["multi_edit", "multiedit"]);
var PATCH_TOOLS = /* @__PURE__ */ new Set(["apply_patch", "patch"]);
var COMMAND_TOOLS = /* @__PURE__ */ new Set(["bash", "shell", "pwsh", "powershell", "cmd", "terminal", "run_command", "execute"]);
var MAX_TRACK_ATTEMPTS = 8;
function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function firstString(...values) {
  for (const value of values) {
    if (typeof value === "string" && value !== "") return value;
    if (typeof value === "number") return String(value);
  }
  return "";
}
function normalizeToolName(raw) {
  const name2 = typeof raw === "string" ? raw : "";
  const parts = name2.split(/__|[.:/]/).filter(Boolean);
  return (parts.at(-1) ?? name2).toLowerCase();
}
function parseLooseJson(input) {
  const source = typeof input === "string" ? input : "";
  let index = 0;
  let incomplete = false;
  const isSpace = (ch) => ch === " " || ch === "\n" || ch === "\r" || ch === "	";
  const skipSpace = () => {
    while (index < source.length && isSpace(source[index])) index++;
  };
  const readString = () => {
    index++;
    let out = "";
    let closed = false;
    while (index < source.length) {
      const ch = source[index++];
      if (ch === '"') {
        closed = true;
        break;
      }
      if (ch !== "\\") {
        out += ch;
        continue;
      }
      if (index >= source.length) {
        incomplete = true;
        break;
      }
      const esc = source[index++];
      if (esc === "n") out += "\n";
      else if (esc === "r") out += "\r";
      else if (esc === "t") out += "	";
      else if (esc === "b") out += "\b";
      else if (esc === "f") out += "\f";
      else if (esc === "u") {
        let hex = "";
        while (hex.length < 4 && index < source.length) {
          const next = source[index];
          if (!/[0-9a-fA-F]/.test(next)) break;
          hex += next;
          index++;
        }
        if (hex.length < 4) {
          incomplete = true;
          return out;
        }
        out += String.fromCharCode(parseInt(hex, 16));
      } else if (esc === "\n") {
      } else {
        out += esc;
      }
    }
    if (!closed) incomplete = true;
    return out;
  };
  const readNumber = () => {
    const start = index;
    while (index < source.length && /[0-9eE+\-.]/.test(source[index])) index++;
    const text = source.slice(start, index);
    if (index >= source.length) incomplete = true;
    const number = Number(text);
    return Number.isFinite(number) ? number : void 0;
  };
  const readLiteral = (word, value2) => {
    const rest = source.slice(index);
    if (word.startsWith(rest)) {
      index = source.length;
      incomplete = true;
      return void 0;
    }
    if (rest.startsWith(word)) {
      index += word.length;
      return value2;
    }
    return void 0;
  };
  let readValue;
  const readArray = () => {
    const array = [];
    while (true) {
      skipSpace();
      if (index >= source.length) {
        incomplete = true;
        return array;
      }
      if (source[index] === "]") {
        index++;
        return array;
      }
      if (source[index] === ",") {
        index++;
        continue;
      }
      const before = index;
      const value2 = readValue();
      if (value2 !== void 0) array.push(value2);
      if (index === before) {
        incomplete = true;
        return array;
      }
      skipSpace();
      if (index >= source.length) {
        incomplete = true;
        return array;
      }
      if (source[index] === ",") {
        index++;
        continue;
      }
      if (source[index] === "]") {
        index++;
        return array;
      }
      incomplete = true;
      return array;
    }
  };
  const readObject = () => {
    const object = {};
    while (true) {
      skipSpace();
      if (index >= source.length) {
        incomplete = true;
        return object;
      }
      if (source[index] === "}") {
        index++;
        return object;
      }
      if (source[index] === ",") {
        index++;
        continue;
      }
      if (source[index] !== '"') {
        incomplete = true;
        return object;
      }
      const key = readString();
      if (incomplete) return object;
      skipSpace();
      if (source[index] !== ":") {
        incomplete = true;
        return object;
      }
      index++;
      const before = index;
      const value2 = readValue();
      if (value2 !== void 0) object[key] = value2;
      if (index === before && index >= source.length) {
        incomplete = true;
        return object;
      }
      skipSpace();
      if (index >= source.length) {
        incomplete = true;
        return object;
      }
      if (source[index] === ",") {
        index++;
        continue;
      }
      if (source[index] === "}") {
        index++;
        return object;
      }
      incomplete = true;
      return object;
    }
  };
  readValue = () => {
    skipSpace();
    if (index >= source.length) {
      incomplete = true;
      return void 0;
    }
    const ch = source[index];
    if (ch === "{") {
      index++;
      return readObject();
    }
    if (ch === "[") {
      index++;
      return readArray();
    }
    if (ch === '"') return readString();
    if (ch === "t") return readLiteral("true", true);
    if (ch === "f") return readLiteral("false", false);
    if (ch === "n") return readLiteral("null", null);
    if (ch === "-" || ch >= "0" && ch <= "9") return readNumber();
    return void 0;
  };
  let value;
  if (source.trim() === "") {
    return { value: void 0, complete: false };
  }
  value = readValue();
  skipSpace();
  const complete = !incomplete && index >= source.length;
  return { value, complete };
}
function textPreviewLines(text) {
  const normalized = String(text ?? "").replace(/\r\n?/g, "\n");
  if (normalized === "") return [];
  const lines = normalized.split("\n");
  if (lines.length > 1 && lines[lines.length - 1] === "") lines.pop();
  return lines;
}
function parseLivePatch(text) {
  const files = [];
  let current = null;
  const source = typeof text === "string" ? text : "";
  for (const line of source.split(/\r?\n/)) {
    const header = line.match(/^\*\*\* (Add|Update|Delete) File:\s*(.*)$/);
    if (header) {
      current = {
        path: header[2].trim(),
        status: header[1] === "Add" ? "added" : header[1] === "Delete" ? "deleted" : "modified",
        hunks: []
      };
      files.push(current);
      continue;
    }
    const move = line.match(/^\*\*\* Move to:\s*(.*)$/);
    if (move && current) {
      current.moveTo = move[1].trim();
      continue;
    }
    if (!current || line.startsWith("*** ")) continue;
    const info = line.match(/^@@\s+-(\d+)(?:,\d+)?\s+\+(\d+)(?:,\d+)?\s+@@/);
    if (info) {
      current.hunks.push({
        header: line,
        oldStart: Number(info[1]),
        newStart: Number(info[2]),
        lines: []
      });
      continue;
    }
    if (/^[+\- ]/.test(line)) {
      if (current.hunks.length === 0) {
        current.hunks.push({
          header: "",
          oldStart: current.status === "deleted" ? 1 : 0,
          newStart: current.status === "added" ? 1 : 0,
          lines: []
        });
      }
      const hunk = current.hunks.at(-1);
      hunk.lines.push({
        type: line[0] === "+" ? "add" : line[0] === "-" ? "del" : "ctx",
        text: line.slice(1)
      });
    }
  }
  return files;
}
function makeFileFromText(path, kind, oldText, newText, key) {
  const safeOld = typeof oldText === "string" ? oldText : "";
  const safeNew = typeof newText === "string" ? newText : "";
  return {
    key: String(key),
    path,
    kind,
    previewMode: kind === "write" ? "write" : "edit",
    oldText: safeOld,
    newText: safeNew,
    hunks: null,
    status: kind === "write" ? "generating" : "editing",
    moveTo: ""
  };
}
function summarizeWrite(normalized, args, complete, identity) {
  const path = firstString(args.file_path, args.path, args.filename, args.file);
  const content = firstString(args.content, args.file_text, args.text, args.contents);
  return {
    kind: "write",
    name: normalized,
    path,
    command: "",
    complete: Boolean(complete),
    files: [makeFileFromText(path, "write", "", content, `${identity}:0`)],
    title: "正在写入文件",
    summary: content
  };
}
function summarizeEdit(normalized, args, complete, identity) {
  const path = firstString(args.file_path, args.path, args.filename, args.file, args.notebook_path);
  const items = MULTI_EDIT_TOOLS.has(normalized) && Array.isArray(args.edits) ? args.edits.filter(isObject) : [args];
  const files = items.map((item, index) => {
    const oldText = firstString(item.old_string, item.old_str, item.oldText, item.old_text);
    const hasNew = ["new_string", "new_str", "newText", "new_text"].some((key) => Object.prototype.hasOwnProperty.call(item, key));
    const newText = hasNew ? firstString(item.new_string, item.new_str, item.newText, item.new_text) : oldText;
    return makeFileFromText(path, "edit", oldText, newText, `${identity}:${index}`);
  });
  return {
    kind: "edit",
    name: normalized,
    path,
    command: "",
    complete: Boolean(complete),
    files,
    title: "正在修改代码",
    summary: files.map((file) => file.newText).join("\n")
  };
}
function summarizePatch(normalized, args, complete, identity) {
  const text = firstString(args.patch, args.input, args.diff, args.content);
  const parsed = parseLivePatch(text);
  const files = parsed.map((file, index) => ({
    key: `${identity}:p${index}`,
    path: file.path,
    kind: "patch",
    previewMode: "patch",
    oldText: null,
    newText: null,
    hunks: file.hunks,
    status: file.status,
    moveTo: file.moveTo ?? ""
  }));
  return {
    kind: "patch",
    name: normalized,
    path: files[0]?.path ?? "",
    command: "",
    complete: Boolean(complete),
    files,
    title: files.length > 1 ? `正在生成 ${files.length} 个文件的补丁` : "正在生成补丁",
    summary: text
  };
}
function summarizeToolCall(call) {
  const rawName = firstString(call?.name);
  const normalized = normalizeToolName(rawName);
  const parsed = parseLooseJson(typeof call?.args === "string" ? call.args : call?.args && typeof call.args === "object" ? JSON.stringify(call.args) : "");
  const args = isObject(parsed.value) ? parsed.value : {};
  const complete = call?.complete === true && parsed.complete;
  const identity = firstString(call?.identity, normalized || "tool");
  if (PATCH_TOOLS.has(normalized)) return summarizePatch(normalized, args, complete, identity);
  if (WRITE_TOOLS.has(normalized)) return summarizeWrite(normalized, args, complete, identity);
  if (EDIT_TOOLS.has(normalized) || MULTI_EDIT_TOOLS.has(normalized)) return summarizeEdit(normalized, args, complete, identity);
  if (COMMAND_TOOLS.has(normalized)) {
    const command = firstString(args.command, args.cmd, args.script, args.code);
    return {
      kind: "command",
      name: normalized,
      path: "",
      command,
      complete,
      files: [],
      title: "正在生成命令",
      summary: command
    };
  }
  const description = firstString(args.description, args.explanation, args.summary, args.query, args.url);
  return {
    kind: "other",
    name: normalized || "tool",
    path: firstString(args.file_path, args.path, args.filename, args.file),
    command: firstString(args.command, args.cmd),
    complete,
    files: [],
    title: normalized ? `正在调用 ${normalized}` : "正在生成工具调用",
    summary: description
  };
}
function invalidateBlock(block) {
  block._summary = null;
  block._summaryArgs = null;
  block._summaryComplete = null;
}
function ensureAttempt(store, event, data) {
  const key = data.attemptId ?? "current";
  let attempt = store._getAttempt(key);
  if (!attempt) {
    attempt = {
      id: key,
      turn: typeof data.turn === "number" ? data.turn : null,
      step: typeof data.step === "number" ? data.step : null,
      startedAt: typeof event.time === "number" ? event.time : Date.now(),
      updatedAt: typeof event.time === "number" ? event.time : Date.now(),
      blocks: /* @__PURE__ */ new Map(),
      blockOrder: [],
      finishReason: null
    };
    store._putAttempt(attempt);
  }
  if (typeof data.turn === "number") attempt.turn = data.turn;
  if (typeof data.step === "number") attempt.step = data.step;
  if (typeof event.time === "number" && event.time > attempt.updatedAt) attempt.updatedAt = event.time;
  return attempt;
}
function ensureBlock(attempt, index, kind) {
  let block = attempt.blocks.get(index);
  if (!block) {
    block = {
      index,
      kind: kind || "text",
      text: "",
      reasoning: "",
      toolId: "",
      name: "",
      args: "",
      block: null,
      closed: false,
      updatedAt: 0,
      _summary: null,
      _summaryArgs: null,
      _summaryComplete: null
    };
    attempt.blocks.set(index, block);
    attempt.blockOrder.push(index);
  } else if (kind && block.kind === "text" && !block.text && !block.block) {
    block.kind = kind;
  }
  return block;
}
function applyLiveChunk(store, event) {
  if (!event || event.type !== "assistant/live-chunk") return false;
  const data = isObject(event.data) ? event.data : {};
  const chunk = isObject(data.chunk) ? data.chunk : null;
  if (!chunk) return false;
  const attempt = ensureAttempt(store, event, data);
  const time = typeof event.time === "number" ? event.time : Date.now();
  const index = typeof chunk.index === "number" ? chunk.index : 0;
  let changed = false;
  if (chunk.type === "text-delta" || chunk.type === "reasoning-delta") {
    const block = ensureBlock(attempt, index, chunk.type === "text-delta" ? "text" : "reasoning");
    if (block.block) return changed;
    if (chunk.type === "text-delta") block.text += typeof chunk.text === "string" ? chunk.text : "";
    else block.reasoning += typeof chunk.text === "string" ? chunk.text : "";
    block.updatedAt = time;
    changed = true;
  } else if (chunk.type === "tool-call-delta") {
    const block = ensureBlock(attempt, index, "tool-call");
    if (block.block) return changed;
    if (typeof chunk.id === "string") block.toolId = chunk.id;
    if (typeof chunk.name === "string" && chunk.name !== "") block.name = chunk.name;
    block.args += typeof chunk.argumentsDelta === "string" ? chunk.argumentsDelta : "";
    block.updatedAt = time;
    invalidateBlock(block);
    changed = true;
  } else if (chunk.type === "block-start") {
    const block = ensureBlock(attempt, index, chunk.blockType || "text");
    block.updatedAt = time;
    changed = true;
  } else if (chunk.type === "block-end") {
    const terminal = isObject(chunk.block) ? chunk.block : null;
    const kind = terminal?.type === "tool-call" ? "tool-call" : terminal?.type === "reasoning" ? "reasoning" : terminal?.type === "text" ? "text" : void 0;
    const block = ensureBlock(attempt, index, kind);
    if (block.block || !terminal) return changed;
    block.block = terminal;
    block.closed = true;
    block.updatedAt = time;
    if (terminal.type === "tool-call") {
      block.toolId = typeof terminal.id === "string" ? terminal.id : block.toolId;
      block.name = typeof terminal.name === "string" ? terminal.name : block.name;
      block.args = typeof terminal.arguments === "string" ? terminal.arguments : block.args;
    } else if (terminal.type === "text") {
      block.text = typeof terminal.text === "string" ? terminal.text : block.text;
    } else if (terminal.type === "reasoning") {
      block.reasoning = typeof terminal.text === "string" ? terminal.text : block.reasoning;
    }
    invalidateBlock(block);
    changed = true;
  } else if (chunk.type === "finish") {
    attempt.finishReason = chunk.reason ?? "finished";
    attempt.updatedAt = time;
    changed = true;
  }
  if (changed) store._touch();
  return changed;
}
function createTrackStore() {
  let attempts = [];
  let running = false;
  let lastRevision = null;
  let version = 0;
  let touchedAt = 0;
  const store = {
    _getAttempt(id) {
      return attempts.find((attempt) => attempt.id === id);
    },
    _putAttempt(attempt) {
      attempts.push(attempt);
      if (attempts.length > MAX_TRACK_ATTEMPTS) attempts = attempts.slice(-MAX_TRACK_ATTEMPTS);
      touchedAt = Math.max(touchedAt, attempt.updatedAt || Date.now());
    },
    _touch() {
      version++;
      let latest = 0;
      for (const attempt of attempts) latest = Math.max(latest, attempt.updatedAt || 0);
      touchedAt = latest;
    },
    getAttempts() {
      return attempts;
    },
    getVersion() {
      return version;
    },
    isRunning() {
      return running;
    },
    getTouchedAt() {
      return touchedAt;
    },
    setRunning(next) {
      const value = Boolean(next);
      if (running === value) return false;
      running = value;
      version++;
      return true;
    },
    reset() {
      attempts = [];
      lastRevision = null;
      touchedAt = 0;
      version++;
    },
    /** Ingest the full event window (initial load, reconnect, or a missed delta). */
    replaceFromEntries(entries) {
      attempts = [];
      lastRevision = null;
      if (Array.isArray(entries)) {
        for (const entry of entries) applyEntry(store, entry);
      }
      version++;
    },
    /**
     * Apply the latest event-window snapshot. Incremental changes are O(1) for
     * transient chunks; a revision gap safely falls back to the full window.
     */
    ingestWindow(window2) {
      if (!isObject(window2)) return false;
      const revision = window2.revision;
      if (revision === lastRevision) return false;
      if (lastRevision === null || revision !== lastRevision + 1 || !isObject(window2.change)) {
        const before = attempts;
        attempts = [];
        if (Array.isArray(window2.entries)) {
          for (const entry of window2.entries) applyEntry(store, entry);
        }
        lastRevision = revision ?? null;
        version++;
        return true;
      }
      const change = window2.change;
      lastRevision = revision;
      let changed = false;
      if (change.kind === "replace") {
        const before = attempts;
        attempts = [];
        if (Array.isArray(change.entries)) {
          for (const entry of change.entries) changed = applyEntry(store, entry) || changed;
        }
        if (attempts.length !== before.length || changed) changed = true;
      } else if (change.kind === "append") {
        if (Array.isArray(change.entries)) {
          for (const entry of change.entries) changed = applyEntry(store, entry) || changed;
        }
      } else if (change.kind === "settle-assistant") {
        const next = attempts.filter((attempt) => attempt.id !== change.attemptId);
        if (next.length !== attempts.length) {
          attempts = next;
          changed = true;
        }
      }
      if (changed) version++;
      return changed;
    }
  };
  return store;
}
function applyEntry(store, entry) {
  if (!isObject(entry) || !isObject(entry.event)) return false;
  if (entry.type === "transient" || entry.event.type === "assistant/live-chunk") {
    return applyLiveChunk(store, entry.event);
  }
  return false;
}
function summaryForBlock(block) {
  const identity = `${block.toolId || "tool"}:${block.index}`;
  if (block._summary && block._summaryArgs === block.args && block._summaryComplete === Boolean(block.closed)) {
    return block._summary;
  }
  const summary = summarizeToolCall({
    name: block.name,
    args: block.args,
    complete: Boolean(block.closed),
    identity
  });
  block._summary = summary;
  block._summaryArgs = block.args;
  block._summaryComplete = Boolean(block.closed);
  return summary;
}
function blocksOf(attempt) {
  return attempt.blockOrder.map((index) => attempt.blocks.get(index)).filter(Boolean);
}
function deriveLiveStage(attempts) {
  const list = Array.isArray(attempts) ? attempts.filter(isObject) : [];
  if (list.length === 0) return { kind: "none", files: [], text: "", title: "等待操作" };
  for (let index = list.length - 1; index >= 0; index--) {
    const attempt = list[index];
    const blocks = blocksOf(attempt);
    const toolEntries = blocks.filter((block) => block.kind === "tool-call" || block.block?.type === "tool-call").map((block) => ({ block, summary: summaryForBlock(block) }));
    const fileEntries = toolEntries.filter((entry) => entry.summary.files.length > 0);
    if (fileEntries.length > 0) {
      const latest = fileEntries[fileEntries.length - 1];
      const files = fileEntries.flatMap((entry) => entry.summary.files).map((file) => ({
        ...file,
        blockKey: latest.block.index
      }));
      return {
        kind: "file",
        attemptId: attempt.id,
        turn: attempt.turn,
        step: attempt.step,
        title: latest.summary.title,
        toolName: latest.summary.name,
        stageKey: `live:${attempt.id}:${latest.block.index}`,
        files,
        text: "",
        updatedAt: attempt.updatedAt,
        startedAt: attempt.startedAt,
        thinking: ""
      };
    }
    if (toolEntries.length > 0) {
      const latest = toolEntries[toolEntries.length - 1];
      return {
        kind: "tool",
        attemptId: attempt.id,
        turn: attempt.turn,
        step: attempt.step,
        title: latest.summary.title,
        toolName: latest.summary.name,
        stageKey: `live:${attempt.id}:${latest.block.index}:tool`,
        files: [],
        text: latest.summary.command || latest.summary.summary,
        command: latest.summary.command,
        updatedAt: attempt.updatedAt,
        startedAt: attempt.startedAt,
        thinking: ""
      };
    }
    for (let blockIndex = blocks.length - 1; blockIndex >= 0; blockIndex--) {
      const block = blocks[blockIndex];
      if (block.kind === "reasoning" && (block.reasoning || block.block?.text)) {
        return {
          kind: "prose",
          attemptId: attempt.id,
          turn: attempt.turn,
          step: attempt.step,
          title: "正在思考",
          toolName: "",
          stageKey: `live:${attempt.id}:${block.index}:reasoning`,
          files: [],
          text: block.block?.text ?? block.reasoning,
          command: "",
          updatedAt: block.updatedAt || attempt.updatedAt,
          startedAt: attempt.startedAt,
          thinking: true
        };
      }
      if (block.kind === "text" && (block.text || block.block?.text)) {
        return {
          kind: "prose",
          attemptId: attempt.id,
          turn: attempt.turn,
          step: attempt.step,
          title: "正在回复",
          toolName: "",
          stageKey: `live:${attempt.id}:${block.index}:text`,
          files: [],
          text: block.block?.text ?? block.text,
          command: "",
          updatedAt: block.updatedAt || attempt.updatedAt,
          startedAt: attempt.startedAt,
          thinking: false
        };
      }
    }
    return {
      kind: "thinking",
      attemptId: attempt.id,
      turn: attempt.turn,
      step: attempt.step,
      title: "正在准备下一步",
      toolName: "",
      stageKey: `live:${attempt.id}:thinking`,
      files: [],
      text: "",
      command: "",
      updatedAt: attempt.updatedAt,
      startedAt: attempt.startedAt,
      thinking: true
    };
  }
  return { kind: "none", files: [], text: "", title: "等待操作" };
}
function durableFileFromDiff(diff, index, op) {
  const rawStatus = typeof diff.status === "string" ? diff.status.toLowerCase() : "";
  const path = firstString(diff.path, diff.file, diff.filename, op?.path);
  const hasHunks = Array.isArray(diff.hunks) && diff.hunks.length > 0;
  const hasText = typeof diff.oldText === "string" || typeof diff.newText === "string";
  let status = "modified";
  if (rawStatus === "added" || rawStatus === "add" || rawStatus === "created" || rawStatus === "create") status = "added";
  else if (rawStatus === "deleted" || rawStatus === "delete" || rawStatus === "removed") status = "deleted";
  else if (typeof diff.oldText !== "string" && typeof diff.newText === "string") status = "added";
  else if (typeof diff.newText !== "string" && typeof diff.oldText === "string") status = "deleted";
  const previewMode = hasHunks ? "patch" : status === "added" && typeof diff.oldText !== "string" ? "write" : "edit";
  return {
    key: `${op?.id ?? "op"}:${index}`,
    path,
    kind: "durable",
    previewMode,
    oldText: typeof diff.oldText === "string" ? diff.oldText : "",
    newText: typeof diff.newText === "string" ? diff.newText : "",
    hunks: hasHunks ? diff.hunks : null,
    status,
    moveTo: typeof diff.moveTo === "string" ? diff.moveTo : "",
    hasText
  };
}
function durableFilesFor(op) {
  if (!isObject(op)) return [];
  const diffs = Array.isArray(op.diffs) && op.diffs.length > 0 ? op.diffs : Array.isArray(op.draftDiffs) ? op.draftDiffs : [];
  return diffs.filter((diff) => isObject(diff) && (firstString(diff.path, diff.file, diff.filename) !== "" || diff.hunks)).map((diff, index) => durableFileFromDiff(diff, index, op));
}
function pickDurableStage(operations) {
  const list = Array.isArray(operations) ? operations : [];
  const op = list[list.length - 1] ?? null;
  if (op) {
    const files = durableFilesFor(op);
    if (files.length > 0) {
      return {
        kind: "file",
        op,
        files,
        stageKey: `durable:${op.id}`
      };
    }
    if (op.category === "terminal") {
      return { kind: "console", op, files: [], stageKey: `durable:${op.id}` };
    }
    return {
      kind: "operation",
      op,
      files: [],
      stageKey: `durable:${op.id}`
    };
  }
  return { kind: "none", op: null, files: [], stageKey: "durable:none" };
}
function selectTrackStage(liveStage, durableStage) {
  const live = isObject(liveStage) ? liveStage : { kind: "none" };
  const durable = isObject(durableStage) ? durableStage : { kind: "none" };
  const hasLiveWork = live.kind === "file" || live.kind === "tool" || live.kind === "console" || live.kind === "operation";
  if (hasLiveWork) {
    return {
      stage: live,
      live: true,
      waitingForModel: false,
      activity: "LIVE"
    };
  }
  if (durable.kind !== "none") {
    const waiting = live.kind !== "none";
    return {
      stage: durable,
      live: waiting,
      waitingForModel: waiting,
      activity: waiting ? live.kind === "prose" && !live.thinking ? "STREAM" : "THINKING" : "IDLE"
    };
  }
  return {
    stage: live,
    live: live.kind !== "none",
    waitingForModel: false,
    activity: live.kind === "thinking" ? "THINKING" : live.kind === "prose" ? "STREAM" : "IDLE"
  };
}
function splitPreviewLines(text) {
  return textPreviewLines(text);
}
function computeLineDiffRows(oldText, newText) {
  const a = splitPreviewLines(oldText ?? "");
  const b = splitPreviewLines(newText ?? "");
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
function previewRowsForFile(file) {
  if (!isObject(file)) return [];
  if (file.previewMode === "patch" && Array.isArray(file.hunks)) {
    const rows = [];
    for (const hunk of file.hunks) {
      rows.push({ type: "hunk", text: hunk.header || "@@" });
      let oldNo = Number.isFinite(hunk.oldStart) ? hunk.oldStart : 1;
      let newNo = Number.isFinite(hunk.newStart) ? hunk.newStart : 1;
      for (const line of hunk.lines ?? []) {
        const kind = line.type === "add" ? "add" : line.type === "del" ? "del" : "ctx";
        rows.push({
          type: kind,
          oldNo: kind === "add" ? null : oldNo++,
          newNo: kind === "del" ? null : newNo++,
          text: typeof line.text === "string" ? line.text : ""
        });
      }
    }
    return rows;
  }
  if (file.previewMode === "write") {
    const lines = splitPreviewLines(file.newText ?? "");
    if (lines.length === 0) return [];
    return lines.map((text, index) => ({ type: "add", oldNo: null, newNo: index + 1, text }));
  }
  return computeLineDiffRows(file.oldText ?? "", file.newText ?? "");
}
function countFileRows(rows) {
  let added = 0;
  let removed = 0;
  let code = 0;
  for (const row of rows) {
    if (!row || row.type === "hunk" || row.type === "skip") continue;
    code++;
    if (row.type === "add") added++;
    else if (row.type === "del") removed++;
  }
  return { added, removed, code };
}
function countChangeBlocks(rows) {
  if (!Array.isArray(rows)) return 0;
  let blocks = 0;
  let inBlock = false;
  for (const row of rows) {
    if (row?.type === "add" || row?.type === "del") {
      if (!inBlock) blocks++;
      inBlock = true;
    } else if (row?.type !== "hunk" && row?.type !== "skip") {
      inBlock = false;
    }
  }
  return blocks;
}
function rowTextLength(rows) {
  if (!Array.isArray(rows)) return 0;
  let total = 0;
  for (const row of rows) {
    if (row?.type === "skip") continue;
    if (typeof row?.text === "string") total += row.text.length;
  }
  return total;
}
function revealRowsByBudget(rows, budget) {
  if (!Array.isArray(rows)) return [];
  let remaining = Number.isFinite(budget) ? Math.max(0, Math.floor(budget)) : 0;
  const out = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    if (row.type === "skip") {
      out.push(row);
      continue;
    }
    const text = typeof row.text === "string" ? row.text : "";
    if (text.length === 0) {
      out.push(row);
      continue;
    }
    if (remaining <= 0) break;
    if (text.length <= remaining) {
      out.push(row);
      remaining -= text.length;
      continue;
    }
    out.push({ ...row, text: text.slice(0, remaining), typing: true });
    break;
  }
  return out;
}

// src/client/use-projection.js
var import_react = require("react");
var PROJECTION_KEY = "agentOperations";
function useProjection(sessions, sessionId2, { retain = false } = {}) {
  const [entry, setEntry] = (0, import_react.useState)({ sessionId: null, value: null });
  (0, import_react.useLayoutEffect)(() => {
    let cancelled = false;
    let unsubscribe = null;
    let attachedFace = null;
    let retainRef = null;
    const publish = (value) => {
      if (cancelled) return;
      setEntry((previous) => previous.sessionId === sessionId2 && previous.value === value ? previous : { sessionId: sessionId2, value });
    };
    if (!sessions || !sessionId2) {
      publish(null);
      return void 0;
    }
    const tick = () => {
      if (cancelled) return;
      let binding = null;
      try {
        binding = sessions.binding?.(sessionId2) ?? null;
      } catch {
      }
      const face = binding?.session?.projections?.faceOf?.(PROJECTION_KEY);
      if (!face) {
        if (attachedFace) {
          try {
            unsubscribe?.();
          } catch {
          }
          unsubscribe = null;
          attachedFace = null;
        }
        publish(null);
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
        try {
          publish(face.getSnapshot() ?? null);
        } catch {
        }
      };
      read();
      try {
        unsubscribe = face.subscribe(read);
      } catch {
        unsubscribe = null;
      }
    };
    if (retain && typeof sessions.retain === "function") {
      try {
        retainRef = sessions.retain(sessionId2, { source: "dsh-trace", connection: true });
        retainRef?.ready?.then?.(() => {
          if (!cancelled) tick();
        }, () => {
        });
      } catch {
        retainRef = null;
      }
    }
    tick();
    const timer = window.setInterval(tick, 600);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      try {
        unsubscribe?.();
      } catch {
      }
      try {
        retainRef?.release?.();
      } catch {
      }
    };
  }, [sessions, sessionId2, retain]);
  return entry.sessionId === sessionId2 ? entry.value : null;
}
function useSessionList(sessions) {
  const [list, setList] = (0, import_react.useState)(() => {
    try {
      return sessions?.list?.getSnapshot?.() ?? null;
    } catch {
      return null;
    }
  });
  (0, import_react.useEffect)(() => {
    const observable = sessions?.list;
    if (!observable?.getSnapshot) {
      setList(null);
      return void 0;
    }
    let cancelled = false;
    const read = () => {
      if (cancelled) return;
      try {
        setList(observable.getSnapshot() ?? null);
      } catch {
      }
    };
    read();
    let unsubscribe = null;
    try {
      unsubscribe = observable.subscribe(read);
    } catch {
      unsubscribe = null;
    }
    return () => {
      cancelled = true;
      try {
        unsubscribe?.();
      } catch {
      }
    };
  }, [sessions]);
  return list;
}

// src/client/track-view.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var EMPTY = [];
var ICON_PATHS = {
  ops: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 12h4l2.2-6 4.2 12 2.4-6H21" }),
  code: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16" }) }),
  history: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 12a8 8 0 1 0 2.3-5.6L4 8.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 4v4.5h4.5M12 8v4.5l3 1.7" })
  ] }),
  follow: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3v14M6.5 11.5 12 17l5.5-5.5M5 21h14" }),
  chevron: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m6 9 6 6 6-6" }),
  terminal: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", { x: "3", y: "4.5", width: "18", height: "15", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m7 9 3 3-3 3M12.5 15H17" })
  ] }),
  file: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 3.5h7L17.5 8v12.5H6z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M13 3.5V8h4.5M9 12h5M9 15.5h5" })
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
  alert: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4 2.8 20h18.4L12 4Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 9.5v4.8M12 17.2v.2" })
  ] }),
  spark: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m12 3 1.6 4.7L18 9.3l-4.4 1.6L12 15.6l-1.6-4.7L6 9.3l4.4-1.6L12 3ZM19 15l.7 2.1 2.1.7-2.1.7L19 20.6l-.7-2.1-2.1-.7 2.1-.7L19 15Z" }),
  arrowDown: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 4v15M6 13l6 6 6-6" }),
  wrap: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 6h10a4 4 0 0 1 0 8H8" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "m11 11-3 3 3 3M4 19h6" })
  ] }),
  diff: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 4v10M1 9h10M15 18h8M19 14v8" }) }),
  quill: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M20.5 3.5c-6.6.6-11.4 4.4-13 10.6L6 18l3.8-1.7c6.2-1.8 9.9-6.4 10.7-12.8Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 20 14.5 9.5M9 14.5h5" })
  ] })
};
function TrackIcon({ name: name2, size = 14, strokeWidth = 1.7, className }) {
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
      children: ICON_PATHS[name2] ?? ICON_PATHS.ops
    }
  );
}
function ModeSwitch({ mode, onModeChange }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mode", role: "tablist", "aria-label": "Trace 视图", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": mode === "track",
        className: `trk-mode-btn ${mode === "track" ? "is-active" : ""}`,
        title: "实时代码流",
        onClick: () => onModeChange("track"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "code", size: 12 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "实时" })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": mode === "timeline",
        className: `trk-mode-btn ${mode === "timeline" ? "is-active" : ""}`,
        title: "完整操作时间线",
        onClick: () => onModeChange("timeline"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "history", size: 12 }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "时间线" })
        ]
      }
    )
  ] });
}
var LANGUAGES = {
  javascript: { id: "javascript", label: "JavaScript", short: "JS", cls: "js" },
  jsx: { id: "jsx", label: "JavaScript JSX", short: "JSX", cls: "jsx" },
  typescript: { id: "typescript", label: "TypeScript", short: "TS", cls: "ts" },
  tsx: { id: "tsx", label: "TypeScript JSX", short: "TSX", cls: "tsx" },
  json: { id: "json", label: "JSON", short: "JSON", cls: "json" },
  css: { id: "css", label: "CSS", short: "CSS", cls: "css" },
  html: { id: "html", label: "HTML", short: "HTML", cls: "html" },
  markdown: { id: "markdown", label: "Markdown", short: "MD", cls: "md" },
  python: { id: "python", label: "Python", short: "PY", cls: "py" },
  rust: { id: "rust", label: "Rust", short: "RS", cls: "rs" },
  go: { id: "go", label: "Go", short: "GO", cls: "go" },
  shell: { id: "shell", label: "Shell", short: "SH", cls: "sh" },
  powershell: { id: "powershell", label: "PowerShell", short: "PS", cls: "ps" },
  yaml: { id: "yaml", label: "YAML", short: "YML", cls: "yaml" },
  sql: { id: "sql", label: "SQL", short: "SQL", cls: "sql" },
  java: { id: "java", label: "Java", short: "JAVA", cls: "java" },
  c: { id: "c", label: "C / C++", short: "C", cls: "c" },
  plain: { id: "plain", label: "Plain Text", short: "TXT", cls: "text" }
};
var EXTENSIONS = {
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  jsx: "jsx",
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  tsx: "tsx",
  json: "json",
  jsonc: "json",
  css: "css",
  scss: "css",
  less: "css",
  html: "html",
  htm: "html",
  vue: "html",
  svelte: "html",
  md: "markdown",
  mdx: "markdown",
  markdown: "markdown",
  py: "python",
  pyw: "python",
  rs: "rust",
  go: "go",
  sh: "shell",
  bash: "shell",
  zsh: "shell",
  ps1: "powershell",
  psm1: "powershell",
  yml: "yaml",
  yaml: "yaml",
  toml: "yaml",
  sql: "sql",
  java: "java",
  kt: "java",
  c: "c",
  h: "c",
  cc: "c",
  cpp: "c",
  cxx: "c",
  hpp: "c",
  cs: "c"
};
function languageForPath(path) {
  const parts = String(path ?? "").split(/[\\/]/);
  const base = (parts[parts.length - 1] || "").toLowerCase();
  if (base === "dockerfile") return LANGUAGES.shell;
  if (base === "makefile") return LANGUAGES.shell;
  const dot = base.lastIndexOf(".");
  const ext = dot >= 0 ? base.slice(dot + 1) : "";
  return LANGUAGES[EXTENSIONS[ext]] ?? LANGUAGES.plain;
}
var KEYWORDS = {
  javascript: "async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof undefined var void while with yield true false null",
  jsx: "async await break case catch class const continue default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof undefined var void while with yield true false null",
  typescript: "abstract any as asserts async await boolean break case catch class const constructor continue declare default delete do else enum export extends false finally for from function get if implements import in infer instanceof interface is keyof let namespace never new null number of private protected public readonly return satisfies set static string super switch symbol this throw true try type typeof undefined unknown var void while with yield",
  tsx: "abstract any as asserts async await boolean break case catch class const constructor continue declare default delete do else enum export extends false finally for from function get if implements import in infer instanceof interface is keyof let namespace never new null number of private protected public readonly return satisfies set static string super switch symbol this throw true try type typeof undefined unknown var void while with yield",
  json: "true false null",
  css: "",
  html: "",
  markdown: "",
  python: "and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield match case",
  rust: "as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while",
  go: "break case chan const continue default defer else fallthrough false for func go goto if import interface map nil package range return select struct switch true type var",
  shell: "if then elif else fi for in do done case esac while until function select time coproc export local readonly return exit echo printf cd source alias set unset test",
  powershell: "if elseif else switch foreach for while do until break continue function param return throw try catch finally begin process end filter class enum using hidden static echo Write-Host Get-ChildItem Set-Location",
  yaml: "true false null yes no on off",
  sql: "select from where insert into values update set delete create table alter drop index join left right inner outer on group by order having limit offset union all as and or not null is in like between exists distinct case when then else end primary key foreign references default constraint",
  java: "abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while true false null var record sealed permits yield",
  c: "auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while bool true false nullptr class public private protected namespace template typename virtual override new delete using try catch throw std string",
  plain: ""
};
var SYMBOL_LANGUAGES = /* @__PURE__ */ new Set(["javascript", "jsx", "typescript", "tsx", "json", "css", "html", "rust", "go", "java", "c"]);
var HASH_COMMENT_LANGUAGES = /* @__PURE__ */ new Set(["python", "shell", "powershell", "yaml"]);
var regexCache = /* @__PURE__ */ new Map();
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function regexForLanguage(langId) {
  if (regexCache.has(langId)) return regexCache.get(langId);
  const parts = [];
  if (SYMBOL_LANGUAGES.has(langId)) {
    parts.push("(?<comment>\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)");
  } else if (HASH_COMMENT_LANGUAGES.has(langId)) {
    parts.push("(?<comment>#[^\\n]*)");
  }
  if (langId !== "css" && langId !== "html") {
    parts.push("(?<string>\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\])*'|`(?:\\\\.|[^`\\\\])*`)");
  } else {
    parts.push(`(?<string>"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*')`);
  }
  const keywords = (KEYWORDS[langId] || "").split(/\s+/).filter(Boolean).map(escapeRegExp);
  if (keywords.length > 0) parts.push(`(?<keyword>\\b(?:${keywords.join("|")})\\b)`);
  if (langId === "css") {
    parts.push("(?<tag>#[0-9a-fA-F]{3,8}\\b|\\.[\\w-]+|@[\\w-]+|--[\\w-]+)");
    parts.push("(?<fn>[a-zA-Z-]+(?=\\s*:\\s))");
  } else if (langId !== "markdown" && langId !== "plain") {
    parts.push("(?<number>\\b(?:0x[0-9a-fA-F]+|\\d+(?:\\.\\d+)?)\\b)");
    if (langId === "html" || langId === "jsx" || langId === "tsx" || langId === "javascript" || langId === "typescript") {
      parts.push("(?<tag><\\/?[A-Za-z][\\w.:-]*)");
    }
    if (langId !== "html" && langId !== "json") {
      parts.push("(?<fn>\\b[A-Za-z_$][\\w$]*(?=\\s*\\())");
    }
  }
  if (parts.length === 0) {
    regexCache.set(langId, null);
    return null;
  }
  const re = new RegExp(parts.join("|"), `g${langId === "sql" ? "i" : ""}`);
  regexCache.set(langId, re);
  return re;
}
function highlightLine(text, langId) {
  if (!text) return text;
  if (langId === "markdown" || langId === "plain") return text;
  const re = regexForLanguage(langId);
  if (!re) return text;
  re.lastIndex = 0;
  if (!re.test(text)) return text;
  re.lastIndex = 0;
  const out = [];
  let last = 0;
  let match;
  let index = 0;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const kind = match.groups ? Object.keys(match.groups).find((key) => match.groups[key] !== void 0) : "keyword";
    out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `trk-tk trk-tk--${kind || "keyword"}`, children: match[0] }, `tk${index++}`));
    last = match.index + match[0].length;
    if (match[0].length === 0) re.lastIndex++;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
function useLiveTrack(sessions, sessionId2) {
  const storeRef = (0, import_react2.useRef)(null);
  if (storeRef.current === null) storeRef.current = createTrackStore();
  const [frame, setFrame] = (0, import_react2.useState)({ version: 0, connected: false });
  (0, import_react2.useEffect)(() => {
    const store = storeRef.current;
    let cancelled = false;
    let source = null;
    let unsubscribe = null;
    let raf = 0;
    let poll = 0;
    const publish = () => {
      if (cancelled) return;
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        if (!cancelled) setFrame({ version: store.getVersion(), connected: Boolean(source) });
      });
    };
    const tick = () => {
      if (cancelled) return;
      const nextSource = sessions?.binding?.(sessionId2)?.session?.eventSource ?? null;
      if (nextSource === source) return;
      try {
        unsubscribe?.();
      } catch {
      }
      unsubscribe = null;
      source = nextSource;
      store.reset();
      if (source?.getSnapshot) {
        const read = () => {
          if (cancelled) return;
          const win = source.getSnapshot?.();
          if (win && store.ingestWindow(win)) publish();
        };
        read();
        unsubscribe = source.subscribe?.(read) ?? null;
      }
      publish();
    };
    tick();
    poll = window.setInterval(tick, 600);
    return () => {
      cancelled = true;
      window.clearInterval(poll);
      if (raf) window.cancelAnimationFrame(raf);
      try {
        unsubscribe?.();
      } catch {
      }
    };
  }, [sessions, sessionId2]);
  return { store: storeRef.current, version: frame.version, connected: frame.connected };
}
function useTypewriterCount(targetLength, active, resetKey) {
  const length = Number.isFinite(targetLength) ? Math.max(0, Math.floor(targetLength)) : 0;
  const lengthRef = (0, import_react2.useRef)(length);
  lengthRef.current = length;
  const [reveal, setReveal] = (0, import_react2.useState)(() => ({ key: resetKey, count: length }));
  const resetPending = reveal.key !== resetKey;
  const count = resetPending ? length : Math.min(reveal.count, length);
  const countRef = (0, import_react2.useRef)(count);
  countRef.current = count;
  const frameRef = (0, import_react2.useRef)(0);
  const keyRef = (0, import_react2.useRef)(resetKey);
  keyRef.current = resetKey;
  (0, import_react2.useEffect)(() => {
    if (reveal.key === resetKey) return;
    const next = lengthRef.current;
    countRef.current = next;
    setReveal({ key: resetKey, count: next });
  }, [reveal.key, resetKey]);
  (0, import_react2.useEffect)(() => {
    if (!active) {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
      if (countRef.current !== lengthRef.current) {
        const next = lengthRef.current;
        countRef.current = next;
        setReveal((previous) => previous.key === keyRef.current ? { ...previous, count: next } : previous);
      }
      return void 0;
    }
    let last = 0;
    const tick = (now) => {
      frameRef.current = 0;
      const target = lengthRef.current;
      let cursor = Math.min(countRef.current, target);
      const remaining = target - cursor;
      if (remaining <= 0) return;
      if (!last) last = now;
      const dt = Math.min(48, Math.max(6, now - last));
      last = now;
      const rate = remaining > 6e3 ? 3e4 + (remaining - 6e3) * 4 : remaining > 1200 ? 3e3 + (remaining - 1200) * 2 : 120 + remaining * 0.7;
      const maxStep = remaining > 6e3 ? 520 : remaining > 1200 ? 120 : 36;
      const step = Math.max(1, Math.min(maxStep, Math.round(rate * dt / 1e3)));
      cursor = Math.min(target, cursor + step);
      countRef.current = cursor;
      setReveal((previous) => previous.key === keyRef.current ? { ...previous, count: cursor } : previous);
      if (cursor < target) frameRef.current = window.requestAnimationFrame(tick);
    };
    if (countRef.current < lengthRef.current) frameRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
      }
    };
  }, [active, length, resetKey]);
  return active ? count : length;
}
function useTypewriterText(target, active, resetKey = "") {
  const text = typeof target === "string" ? target : "";
  const visible = useTypewriterCount(text.length, active, resetKey);
  return active ? text.slice(0, visible) : text;
}
function useTypewriterRows(rows, active, resetKey = "") {
  const list = Array.isArray(rows) ? rows : EMPTY;
  const total = (0, import_react2.useMemo)(() => rowTextLength(list), [list]);
  const visible = useTypewriterCount(total, active, resetKey);
  return (0, import_react2.useMemo)(
    () => !active || visible >= total ? list : revealRowsByBudget(list, visible),
    [list, active, visible, total]
  );
}
function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return "0s";
  const total = Math.round(ms / 1e3);
  if (total < 60) return `${total}s`;
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  if (minutes < 60) return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ${String(minutes % 60).padStart(2, "0")}m`;
}
function baseName(path) {
  const parts = String(path ?? "").split(/[\\/]/);
  return parts[parts.length - 1] || path || "未命名文件";
}
function pathParts(path) {
  return String(path ?? "").split(/[\\/]/).filter((part) => part !== "");
}
function statusLabel(status) {
  if (status === "running") return "执行中";
  if (status === "error") return "失败";
  if (status === "success") return "完成";
  return "已记录";
}
function opTarget(op) {
  if (!op) return "";
  if (op.path) return String(op.path);
  if (Array.isArray(op.paths) && op.paths.length > 0) return String(op.paths[0]);
  return String(op.command || op.query || op.url || op.target || op.description || "");
}
function opIconName(op) {
  switch (op?.category) {
    case "file":
      return "file";
    case "terminal":
      return "terminal";
    case "search":
      return "search";
    case "web":
      return "web";
    case "agent":
      return "agent";
    default:
      return "other";
  }
}
function toolVisual(toolName) {
  const tool = String(toolName || "").toLowerCase();
  if (/shell|bash|pwsh|powershell|exec|terminal|command|cmd|run/.test(tool)) {
    return { icon: "terminal", tone: "terminal", label: "终端命令", verb: "正在生成命令" };
  }
  if (/write|edit|patch|file|read|apply|replace/.test(tool)) {
    return { icon: "file", tone: "file", label: "文件操作", verb: "正在生成文件参数" };
  }
  if (/grep|search|glob|find|query|locate/.test(tool)) {
    return { icon: "search", tone: "search", label: "检索", verb: "正在生成检索参数" };
  }
  if (/web|fetch|scrape|browser|http|url/.test(tool)) {
    return { icon: "web", tone: "web", label: "网络请求", verb: "正在生成请求参数" };
  }
  if (/agent|task|team|subagent|delegate|send_message/.test(tool)) {
    return { icon: "agent", tone: "agent", label: "智能体协作", verb: "正在生成协作参数" };
  }
  return { icon: "other", tone: "other", label: "工具调用", verb: "正在生成工具参数" };
}
function fileGlyphClass(lang) {
  return `trk-fglyph trk-fglyph--${lang.cls}`;
}
function markdownRowClass(text) {
  if (/^#{1,6}\s/.test(text)) return "trk-line--md-heading";
  if (/^\s*```/.test(text)) return "trk-line--md-fence";
  if (/^\s*>/.test(text)) return "trk-line--md-quote";
  if (/^\s*[-*+]\s/.test(text)) return "trk-line--md-list";
  return "";
}
function displayRowsFor(file, isStreaming) {
  if (!file) return { rows: [], added: 0, removed: 0, total: 0 };
  let rows = previewRowsForFile(file);
  const last = rows[rows.length - 1];
  if (isStreaming && file.previewMode !== "patch" && typeof file.newText === "string" && file.newText.endsWith("\n")) {
    rows.push({
      type: file.previewMode === "write" ? "add" : "ctx",
      oldNo: null,
      newNo: last?.newNo !== null && Number.isFinite(last?.newNo) ? last.newNo + 1 : rows.length + 1,
      text: "",
      trailing: true
    });
  }
  if (isStreaming && rows.length > 0 && last?.type === "del") {
    rows.push({ type: "add", oldNo: null, newNo: rows.filter((row) => row.type !== "del").length + 1, text: "", trailing: true });
  }
  const stats = countFileRows(rows);
  return { rows, ...stats, total: rows.length };
}
function CodeRows({ rows, lang, showOldGutter, isStreaming, wrap }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `trk-lines ${showOldGutter ? "has-old-gutter" : "has-single-gutter"} ${wrap ? "trk-lines--wrap" : "trk-lines--nowrap"}`, children: rows.map((row, index) => {
    const key = `r${index}:${row.type}:${row.oldNo ?? ""}:${row.newNo ?? ""}`;
    if (row.type === "hunk") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-line trk-line--hunk", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-hunk-text", children: row.text || "@@" }) }, key);
    }
    if (row.type === "skip") {
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-line trk-line--skip", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-skip-label", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-skip-dots", "aria-hidden": "true", children: "···" }),
        row.count,
        " 行未改动"
      ] }) }, key);
    }
    const isFront = isStreaming && index === rows.length - 1 && row.type !== "del";
    const isLive = isStreaming && (row.type === "add" || row.type === "del");
    const sign = row.type === "add" ? "+" : row.type === "del" ? "−" : "";
    const mdClass = lang.id === "markdown" ? markdownRowClass(row.text) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: `trk-line trk-line--${row.type} ${isFront ? "is-front" : ""} ${isLive ? "is-live" : ""} ${row.typing ? "is-typing" : ""} ${row.trailing ? "is-trailing" : ""} ${mdClass}`,
        children: [
          showOldGutter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-ln trk-ln--old", "aria-hidden": "true", children: row.oldNo ?? "" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-ln trk-ln--new", "aria-hidden": "true", children: row.newNo ?? "" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `trk-sign ${row.type === "add" ? "trk-sign--add" : row.type === "del" ? "trk-sign--del" : ""}`, "aria-hidden": "true", children: sign }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-src", children: [
            highlightLine(row.text, lang.id),
            isFront && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret", "aria-hidden": "true" })
          ] })
        ]
      },
      key
    );
  }) });
}
function FileStage({ stage, isStreaming, autoFollow, onEnableFollow }) {
  const files = Array.isArray(stage.files) ? stage.files : EMPTY;
  const latestFileKey = files.length > 0 ? files[files.length - 1]?.key ?? null : null;
  const [selectedKey, setSelectedKey] = (0, import_react2.useState)(() => files[files.length - 1]?.key ?? null);
  const [wrap, setWrap] = (0, import_react2.useState)(true);
  const [onlyChanges, setOnlyChanges] = (0, import_react2.useState)(false);
  (0, import_react2.useEffect)(() => {
    if (autoFollow && isStreaming && latestFileKey) setSelectedKey(latestFileKey);
  }, [autoFollow, isStreaming, latestFileKey]);
  const file = files.find((candidate) => candidate.key === selectedKey) ?? files[0] ?? null;
  const { rows: allRows, added, removed, code } = (0, import_react2.useMemo)(
    () => displayRowsFor(file, isStreaming && Boolean(file)),
    [file, isStreaming]
  );
  const typedRows = useTypewriterRows(allRows, isStreaming && Boolean(file), file?.key ?? "");
  const targetChars = (0, import_react2.useMemo)(() => rowTextLength(allRows), [allRows]);
  const typedCount = (0, import_react2.useMemo)(() => Math.min(rowTextLength(typedRows), targetChars), [typedRows, targetChars]);
  const changeBlocks = (0, import_react2.useMemo)(() => countChangeBlocks(allRows), [allRows]);
  const visibleRows = (0, import_react2.useMemo)(() => {
    if (!onlyChanges) return typedRows;
    return typedRows.filter((row) => row.type === "add" || row.type === "del" || row.type === "hunk");
  }, [typedRows, onlyChanges]);
  const diffMap = (0, import_react2.useMemo)(() => {
    const segments = [];
    for (const row of typedRows) {
      if (row.type !== "add" && row.type !== "del") continue;
      const previous = segments[segments.length - 1];
      if (previous?.type === row.type) previous.count++;
      else segments.push({ type: row.type, count: 1 });
    }
    return segments;
  }, [typedRows]);
  const lang = (0, import_react2.useMemo)(() => languageForPath(file?.path), [file?.path]);
  const showOldGutter = file?.previewMode !== "write";
  const scrollRef = (0, import_react2.useRef)(null);
  const atBottomRef = (0, import_react2.useRef)(true);
  const [atBottom, setAtBottom] = (0, import_react2.useState)(true);
  const lastRow = typedRows[typedRows.length - 1];
  const activeLine = lastRow && lastRow.type !== "hunk" && lastRow.type !== "skip" ? lastRow.newNo ?? lastRow.oldNo ?? null : null;
  const followSignal = `${file?.key ?? ""}:${allRows.length}:${typedCount}:${lastRow?.text?.length ?? 0}:${lastRow?.type ?? ""}:${lastRow?.trailing ? "t" : ""}`;
  const fileKeyRef = (0, import_react2.useRef)(file?.key ?? null);
  (0, import_react2.useEffect)(() => {
    const el = scrollRef.current;
    const changed = fileKeyRef.current !== (file?.key ?? null);
    fileKeyRef.current = file?.key ?? null;
    if (changed) {
      if (autoFollow) {
        atBottomRef.current = true;
        setAtBottom(true);
        if (el) el.scrollTop = el.scrollHeight;
      } else if (el) {
        el.scrollTop = 0;
        const near = el.scrollHeight - el.clientHeight <= 4;
        atBottomRef.current = near;
        setAtBottom(near);
      } else {
        atBottomRef.current = true;
        setAtBottom(true);
      }
      return;
    }
    if (autoFollow) {
      atBottomRef.current = true;
      setAtBottom(true);
      if (el) el.scrollTop = el.scrollHeight;
    }
  }, [file?.key, autoFollow]);
  (0, import_react2.useEffect)(() => {
    if (!autoFollow || !atBottomRef.current) return void 0;
    const el = scrollRef.current;
    if (!el) return void 0;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [autoFollow, followSignal, wrap, onlyChanges, selectedKey]);
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36;
    if (near !== atBottomRef.current) {
      atBottomRef.current = near;
      setAtBottom(near);
    }
  };
  const goToBottom = () => {
    const el = scrollRef.current;
    if (!el) return;
    if (!autoFollow) onEnableFollow?.();
    atBottomRef.current = true;
    setAtBottom(true);
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  };
  let writing = null;
  if (isStreaming && file) {
    if (file.previewMode === "write") {
      writing = { title: "正在书写", sub: `绿色逐行写入 · ${typedCount} / ${targetChars} 字符`, tone: "write" };
    } else if (file.previewMode === "edit" && (added > 0 || removed > 0)) {
      writing = {
        title: "正在重写",
        sub: `−${removed} 行旧代码红色标出 · +${added} 行新代码绿色写入 · ${typedCount} / ${targetChars} 字符`,
        tone: "rewrite"
      };
    } else if (file.previewMode === "edit") {
      writing = { title: "正在读取原文", sub: "正在定位要替换的代码…", tone: "read" };
    } else {
      writing = { title: "正在生成补丁", sub: `${typedCount} / ${targetChars} 字符`, tone: "patch" };
    }
  }
  if (!file) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { className: "trk-stage trk-editor-stage", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-wait trk-wait--full", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner" }),
      " 正在准备文件预览…"
    ] }) });
  }
  const parts = pathParts(file.path);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "trk-stage trk-editor-stage", "aria-label": "实时代码预览", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tabs", role: "tablist", "aria-label": "本次操作涉及的文件", children: [
      files.map((candidate) => {
        const candidateLang = languageForPath(candidate.path);
        const active = candidate.key === file.key;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": active,
            className: `trk-tab ${active ? "is-active" : ""}`,
            title: candidate.path || "未命名文件",
            onClick: () => setSelectedKey(candidate.key),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: fileGlyphClass(candidateLang), children: candidateLang.short }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-name", children: baseName(candidate.path) }),
              isStreaming && active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-live", "aria-hidden": "true" })
            ]
          },
          candidate.key
        );
      }),
      files.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tab-count", children: [
        files.length,
        " 个文件"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-breadcrumbs", title: file.path || "", children: parts.length > 0 ? parts.map((part, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react2.default.Fragment, { children: [
        index > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb-sep", children: "›" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `trk-crumb ${index === parts.length - 1 ? "is-file" : ""}`, children: part })
      ] }, `${part}:${index}`)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb is-file", children: "未命名文件" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-meta-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `trk-sync ${isStreaming ? "is-live" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-sync-dot" }),
        isStreaming ? "生成中" : statusLabel(stage.op?.status || "success")
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          className: `trk-view-toggle ${wrap ? "is-active" : ""}`,
          "aria-pressed": wrap,
          title: wrap ? "自动换行：开（长行完整显示）" : "自动换行：关（横向滚动查看长行）",
          onClick: () => setWrap((value) => !value),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "wrap", size: 11 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "换行" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "button",
        {
          type: "button",
          className: `trk-view-toggle ${onlyChanges ? "is-active" : ""}`,
          "aria-pressed": onlyChanges,
          title: onlyChanges ? "正在仅显示新增与删除的代码" : "仅显示新增与删除的代码，隐藏上下文",
          onClick: () => setOnlyChanges((value) => !value),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "diff", size: 11 }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "仅看改动" })
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-lang-badge", children: lang.label })
    ] }),
    writing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-writing trk-writing--${writing.tone}`, "aria-label": `${writing.title}${Number.isFinite(activeLine) ? `，第 ${activeLine} 行` : ""}。${writing.sub}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-writing-icon", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "quill", size: 14 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-writing-copy", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-writing-title", children: [
          writing.title,
          Number.isFinite(activeLine) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
            "第 ",
            activeLine,
            " 行"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-writing-sub", children: writing.sub })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-writing-meter", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-code-wrap ${wrap ? "is-wrapping" : "is-nowrap"}`, children: [
      isStreaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-progress", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}) }),
      diffMap.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-diffmap", "aria-hidden": "true", children: diffMap.map((segment, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `is-${segment.type}`, style: { flexGrow: segment.count } }, `${segment.type}:${index}`)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `trk-scroll ${wrap ? "is-wrapping" : "is-nowrap"}`, ref: scrollRef, onScroll, tabIndex: 0, "aria-label": `${baseName(file.path)} 代码`, children: visibleRows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeRows, { rows: visibleRows, lang, showOldGutter, isStreaming, wrap }) : onlyChanges && typedRows.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-wait", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-wait-lines", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "还没有新增或删除的代码" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-wait", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-wait-lines", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "等待第一个字符…" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret trk-caret--standalone", "aria-hidden": "true" })
      ] }) }),
      !atBottom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "trk-jump", onClick: goToBottom, title: autoFollow ? "跳回最新生成位置并继续跟随" : "跳回末尾并重新开启自动跟随", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "arrowDown", size: 12 }),
        autoFollow ? "回到生成位置" : "回到末尾并跟随"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-editor-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-label", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "spark", size: 12 }),
        isStreaming ? stage.title || "正在写入文件" : file.status === "added" ? "文件已写入" : file.status === "deleted" ? "文件已删除" : "文件已更新"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tool-chip", children: stage.toolName || "write" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-foot-spacer" }),
      changeBlocks > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-stat trk-stat--blocks", children: [
        changeBlocks,
        " 处改动"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-stat trk-stat--add", children: [
        "+",
        added
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-stat trk-stat--del", children: [
        "−",
        removed
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-stat trk-stat--lines", children: [
        code,
        " 行"
      ] })
    ] })
  ] });
}
function DraftToolStage({ stage }) {
  const tool = stage.toolName || "tool";
  const visual = toolVisual(tool);
  const draft = useTypewriterText(stage.command || stage.text || "", true, stage.stageKey || tool);
  const [elapsed, setElapsed] = (0, import_react2.useState)(0);
  (0, import_react2.useEffect)(() => {
    const started = Date.now();
    const timer = window.setInterval(() => setElapsed(Date.now() - started), 250);
    return () => window.clearInterval(timer);
  }, [stage.stageKey]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: `trk-stage trk-tool-stage trk-tool-stage--${visual.tone}`, "aria-label": "实时工具调用", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-tabs", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tab is-active is-static", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `trk-fglyph trk-fglyph--${visual.tone}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: visual.icon, size: 12 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-name", children: tool }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-live", "aria-hidden": "true" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-breadcrumbs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb", children: "tool call" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb-sep", children: "›" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb is-file", children: tool })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-meta-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-sync is-live", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-sync-dot" }),
        "生成参数中"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-tool-body trk-tool-body--${visual.tone}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-ambient", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-orb", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-orb-ring trk-orb-ring--outer" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-orb-ring trk-orb-ring--inner" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-orb-sweep" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-orb-core", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: visual.icon, size: 26, strokeWidth: 1.5 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-orb-sat trk-orb-sat--a" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-orb-sat trk-orb-sat--b" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-orb-sat trk-orb-sat--c" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-hero-copy", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-kicker", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-kicker-dot" }),
            "LIVE TOOL CALL"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "trk-tool-title", children: stage.title || visual.verb }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-pills", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-name-pill", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: visual.icon, size: 12 }),
              tool
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tool-kind-pill", children: visual.label }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-clock", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner spinner--small" }),
              formatDuration(elapsed)
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-tool-terminal trk-tool-terminal--${visual.tone}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-terminal-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-terminal-dots", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-terminal-title", children: [
            visual.label,
            " · 参数流"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-terminal-live", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
            "LIVE"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-tool-terminal-body", children: stage.command ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-draft-terminal", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-prompt", children: "❯" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: draft }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret", "aria-hidden": "true" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-draft-args", children: [
          draft ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: draft }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-draft-placeholder", children: "正在等待工具参数…" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret", "aria-hidden": "true" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-terminal-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-hint", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner" }),
            " 参数流式生成中，调用完成后会在这里展开结果"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-char-count", children: [
            draft.length,
            " 字符"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-steps", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "is-active", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          "生成参数"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          "调用工具"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          "展开结果"
        ] })
      ] })
    ] })
  ] });
}
function ConsoleStage({ stage, autoFollow, onEnableFollow }) {
  const op = stage.op;
  const running = op?.status === "running";
  const output = typeof op?.output === "string" ? op.output : "";
  const shownCommand = useTypewriterText(op?.command || "", running, op?.id || "");
  const shownOutput = useTypewriterText(output, running, op?.id || "");
  const [now, setNow] = (0, import_react2.useState)(() => Date.now());
  const scrollRef = (0, import_react2.useRef)(null);
  const atBottomRef = (0, import_react2.useRef)(true);
  const [atBottom, setAtBottom] = (0, import_react2.useState)(true);
  (0, import_react2.useEffect)(() => {
    if (!running) return void 0;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [running, op?.id]);
  (0, import_react2.useEffect)(() => {
    atBottomRef.current = true;
    setAtBottom(true);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [op?.id]);
  (0, import_react2.useEffect)(() => {
    if (!autoFollow || !atBottomRef.current) return void 0;
    const el = scrollRef.current;
    if (!el) return void 0;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [autoFollow, shownOutput.length, running, op?.id]);
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36;
    if (near !== atBottomRef.current) {
      atBottomRef.current = near;
      setAtBottom(near);
    }
  };
  const elapsedMs = typeof op?.durationMs === "number" ? op.durationMs : running && Number.isFinite(op?.startTime) ? Math.max(0, now - op.startTime) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: `trk-stage trk-console-stage trk-console-stage--${op?.status || "success"}`, "aria-label": "命令运行", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-tabs", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tab is-active is-static", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-fglyph trk-fglyph--terminal", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "terminal", size: 12 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-name", children: op?.title || "终端" }),
      running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-live", "aria-hidden": "true" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-breadcrumbs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb", children: "Run" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb-sep", children: "›" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb is-file", children: op?.toolName || op?.rawName || "shell" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-meta-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `trk-sync ${running ? "is-live" : op?.status === "error" ? "is-error" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-sync-dot" }),
        running ? "正在运行" : op?.status === "error" ? "执行失败" : "执行完成"
      ] })
    ] }),
    running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-progress", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-scroll trk-console-scroll", ref: scrollRef, onScroll, tabIndex: 0, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-console-card ${running ? "is-running" : "is-settled"}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-console-chrome", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-console-dots", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-console-chrome-title", children: op?.cwd || "shell session" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `trk-console-state is-${running ? "running" : op?.status === "error" ? "error" : "done"}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          running ? "RUNNING" : op?.status === "error" ? "FAILED" : "DONE"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-console-prompt", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-prompt", children: "❯" }),
        op?.cwd && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-cwd", children: op.cwd }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-cmd-text", children: shownCommand || "等待命令…" }),
        running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret", "aria-hidden": "true" })
      ] }),
      shownOutput ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", { className: "trk-console-output", children: [
        shownOutput,
        running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret trk-caret--after", "aria-hidden": "true" })
      ] }) : running ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-console-wait", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-console-skeleton", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-console-wait-line", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: op?.command ? "进程运行中，等待输出…" : "正在生成命令参数…" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-dots", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
          ] })
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-console-empty", children: op?.status === "error" ? "进程以错误状态结束，没有输出。" : "命令执行完成，没有输出。" }),
      running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-console-scan", "aria-hidden": "true" })
    ] }) }),
    !atBottom && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "trk-jump trk-jump--console", onClick: () => {
      if (!autoFollow) onEnableFollow?.();
      atBottomRef.current = true;
      setAtBottom(true);
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "arrowDown", size: 12 }),
      " ",
      autoFollow ? "跳到最新输出" : "回到末尾并跟随"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-editor-foot", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-tool-label", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "terminal", size: 12 }),
        running ? "进程正在运行" : "命令记录"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tool-chip", children: op?.name || "terminal" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-foot-spacer" }),
      running && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-stat trk-stat--live", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner spinner--tiny" }),
        "实时输出"
      ] }),
      Number.isFinite(elapsedMs) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-stat trk-stat--lines", children: formatDuration(elapsedMs) }),
      op?.outputTruncated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-stat trk-stat--lines", children: "输出已截断" })
    ] })
  ] });
}
function OperationStage({ stage }) {
  const op = stage.op;
  const text = typeof op?.output === "string" ? op.output : "";
  const label = op?.title || "操作详情";
  const target = opTarget(op);
  const running = op?.status === "running";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: `trk-stage trk-generic-stage trk-generic-stage--${op?.status || "success"}`, "aria-label": "最近的操作", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-tabs", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tab is-active is-static", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-fglyph trk-fglyph--generic", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: opIconName(op), size: 12 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-name", children: label }),
      running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-live", "aria-hidden": "true" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-breadcrumbs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb", children: op?.category || "operation" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb-sep", children: "›" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb is-file", children: op?.toolName || op?.rawName || "tool" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-meta-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `trk-sync ${running ? "is-live" : op?.status === "error" ? "is-error" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-sync-dot" }),
        statusLabel(op?.status)
      ] })
    ] }),
    running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-progress", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-generic-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-generic-icon", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: opIconName(op), size: 24, strokeWidth: 1.5 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-kicker", children: "LATEST OPERATION" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "trk-tool-title", children: label }),
      target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-generic-target", title: target, children: target }),
      op?.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "trk-generic-desc", children: op.description }),
      text && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-generic-output", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-generic-output-head", children: "输出" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { children: text.length > 5e3 ? `${text.slice(0, 5e3)}
…` : text })
      ] }),
      running && !text && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tool-hint", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner" }),
        " 正在等待结果…"
      ] }),
      !running && !text && !target && !op?.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-console-empty", children: "这项操作没有可预览的详细内容。" })
    ] })
  ] });
}
function ProseStage({ stage, autoFollow }) {
  const scrollRef = (0, import_react2.useRef)(null);
  const textRef = (0, import_react2.useRef)(null);
  const [atBottom, setAtBottom] = (0, import_react2.useState)(true);
  const atBottomRef = (0, import_react2.useRef)(true);
  const fullText = stage.text || "";
  const text = useTypewriterText(fullText, true, stage.stageKey || "");
  (0, import_react2.useEffect)(() => {
    atBottomRef.current = true;
    setAtBottom(true);
  }, [stage.stageKey]);
  (0, import_react2.useEffect)(() => {
    if (!autoFollow || !atBottomRef.current) return;
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [autoFollow, text.length, stage.stageKey]);
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 36;
    atBottomRef.current = near;
    setAtBottom(near);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: `trk-stage trk-prose-stage ${stage.thinking ? "is-thinking" : ""}`, "aria-label": stage.title || "实时文本", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-tabs", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tab is-active is-static", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-fglyph trk-fglyph--generic", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: stage.thinking ? "spark" : "code", size: 12 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-name", children: stage.thinking ? "推理过程" : "回复草稿" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-live", "aria-hidden": "true" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-meta", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-breadcrumbs", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb", children: "assistant" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb-sep", children: "›" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-crumb is-file", children: stage.title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-meta-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-sync is-live", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-sync-dot" }),
        "实时流"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-prose-wrap", ref: scrollRef, onScroll, tabIndex: 0, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-prose-paper", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-kicker", children: stage.thinking ? "REASONING STREAM" : "ASSISTANT DRAFT" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-prose-text", ref: textRef, children: [
        text,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret trk-caret--after", "aria-hidden": "true" })
      ] })
    ] }) }),
    !atBottom && autoFollow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "trk-jump trk-jump--console", onClick: () => {
      atBottomRef.current = true;
      setAtBottom(true);
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "arrowDown", size: 12 }),
      " 回到最新内容"
    ] })
  ] });
}
function ThinkingStage({ stage }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "trk-stage trk-thinking-stage", "aria-label": "模型正在准备下一步", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-tabs", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-tab is-active is-static", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-fglyph trk-fglyph--generic", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "spark", size: 12 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-name", children: "准备中" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-tab-live", "aria-hidden": "true" })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-thinking-body", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-thinking-pulse", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "trk-tool-title", children: stage.title || "正在准备下一步" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "推理完成后，文件改动与命令会立即在这里展开。" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-skeleton", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: "62%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: "88%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: "74%" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { width: "42%" } })
      ] })
    ] })
  ] });
}
function miniStageInfo(stage, presentation) {
  const kind = stage?.kind;
  if (kind === "file") {
    const file = stage.files?.[stage.files.length - 1];
    const name2 = baseName(file?.path);
    if (stage.attemptId) {
      const verb = file?.previewMode === "write" ? "正在书写" : file?.previewMode === "edit" ? "正在重写" : "正在生成补丁";
      return { icon: "file", tone: "file", label: `${verb} · ${name2}` };
    }
    return { icon: "file", tone: "file", label: `${stage.op?.status === "error" ? "文件操作失败" : "文件"} · ${name2}` };
  }
  if (kind === "console") {
    const op = stage.op;
    return {
      icon: "terminal",
      tone: "terminal",
      label: `${op?.status === "running" ? "正在运行" : op?.status === "error" ? "运行失败" : "命令"} · ${op?.title || "终端"}`
    };
  }
  if (kind === "tool") {
    const visual = toolVisual(stage.toolName);
    return { icon: visual.icon, tone: visual.tone, label: `${visual.verb} · ${stage.toolName || "tool"}` };
  }
  if (kind === "prose") {
    return {
      icon: stage.thinking ? "spark" : "quill",
      tone: "agent",
      label: stage.thinking ? "推理中" : "回复中"
    };
  }
  if (kind === "thinking") {
    return { icon: "spark", tone: "agent", label: stage.title || "准备下一步" };
  }
  if (kind === "operation") {
    const op = stage.op;
    return { icon: opIconName(op), tone: op?.category || "other", label: `${statusLabel(op?.status)} · ${op?.title || "操作"}` };
  }
  if (presentation?.waitingForModel) {
    return { icon: "spark", tone: "agent", label: "等待模型下一步" };
  }
  return { icon: "other", tone: "other", label: "等待操作" };
}
function useMiniScroll(autoFollow, resetKey, followSignal) {
  const scrollRef = (0, import_react2.useRef)(null);
  const atBottomRef = (0, import_react2.useRef)(true);
  const [atBottom, setAtBottom] = (0, import_react2.useState)(true);
  (0, import_react2.useEffect)(() => {
    atBottomRef.current = true;
    setAtBottom(true);
    const el = scrollRef.current;
    if (el) el.scrollTop = 0;
  }, [resetKey]);
  (0, import_react2.useEffect)(() => {
    if (!autoFollow || !atBottomRef.current) return void 0;
    const el = scrollRef.current;
    if (!el) return void 0;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [autoFollow, resetKey, followSignal]);
  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const near = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
    atBottomRef.current = near;
    setAtBottom(near);
  };
  const jumpToBottom = () => {
    atBottomRef.current = true;
    setAtBottom(true);
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  };
  return { scrollRef, atBottom, onScroll, jumpToBottom };
}
function MiniJump({ autoFollow, onJump }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "trk-mini-jump", title: autoFollow ? "回到最新位置" : "回到末尾并重新开启自动跟随", onClick: onJump, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "arrowDown", size: 11 }),
    autoFollow ? "回到最新" : "回到末尾并跟随"
  ] });
}
function MiniEmpty({ hasSnapshot = true, waiting = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-empty-orb", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: waiting ? "spark" : "other", size: 15 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: waiting ? "等待模型下一步" : hasSnapshot ? "尚无操作 · 等待开始工作" : "正在连接该 Agent 的会话…" })
  ] });
}
function MiniFileStage({ stage, isStreaming, autoFollow, onEnableFollow }) {
  const files = Array.isArray(stage.files) ? stage.files : EMPTY;
  const file = files[files.length - 1] ?? null;
  const lang = (0, import_react2.useMemo)(() => languageForPath(file?.path), [file?.path]);
  const { rows, added, removed } = (0, import_react2.useMemo)(
    () => displayRowsFor(file, isStreaming && Boolean(file)),
    [file, isStreaming]
  );
  const last = rows[rows.length - 1];
  const followSignal = last ? `${rows.length}:${last.type}:${last.text?.length ?? 0}:${last.trailing ? "t" : ""}` : "0";
  const { scrollRef, atBottom, onScroll, jumpToBottom } = useMiniScroll(autoFollow, file?.key ?? "", followSignal);
  if (!file) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniEmpty, {});
  const jump = () => {
    if (!autoFollow) onEnableFollow?.();
    jumpToBottom();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-file", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-file-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: fileGlyphClass(lang), children: lang.short }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-file-name", title: file.path || "", children: baseName(file.path) }),
      files.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-mini-file-count", children: [
        files.length,
        " 文件"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-mini-file-stat is-add", children: [
        "+",
        added
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-mini-file-stat is-del", children: [
        "−",
        removed
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-mini-scroll trk-mini-code", ref: scrollRef, onScroll, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeRows, { rows, lang, showOldGutter: false, isStreaming, wrap: true }) }),
    !atBottom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniJump, { autoFollow, onJump: jump })
  ] });
}
function MiniConsoleStage({ stage, isStreaming, autoFollow, onEnableFollow }) {
  const op = stage.op;
  const running = isStreaming || op?.status === "running";
  const output = typeof op?.output === "string" ? op.output : "";
  const tail = output.length > 5e3 ? output.slice(-5e3) : output;
  const followSignal = `${tail.length}:${tail.charCodeAt(tail.length - 1) || 0}`;
  const { scrollRef, atBottom, onScroll, jumpToBottom } = useMiniScroll(autoFollow, op?.id || "", followSignal);
  const jump = () => {
    if (!autoFollow) onEnableFollow?.();
    jumpToBottom();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-mini-console ${running ? "is-running" : ""} ${op?.status === "error" ? "is-error" : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-scroll trk-mini-console-body", ref: scrollRef, onScroll, children: [
      op?.command && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-console-cmd", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-prompt", children: "❯" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: op.command })
      ] }),
      tail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pre", { className: "trk-mini-console-text", children: [
        tail,
        running && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret", "aria-hidden": "true" })
      ] }) : running ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-wait", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner spinner--small" }),
        "进程运行中，等待输出…"
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-mini-muted", children: "无输出" })
    ] }),
    !atBottom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniJump, { autoFollow, onJump: jump })
  ] });
}
function MiniToolStage({ stage }) {
  const tool = stage.toolName || "tool";
  const visual = toolVisual(tool);
  const draft = String(stage.command || stage.text || "");
  const text = draft.length > 320 ? `${draft.slice(0, 320)}…` : draft;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-mini-tool trk-mini-tool--${visual.tone}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-orb", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-orb-ring" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-orb-core", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: visual.icon, size: 17, strokeWidth: 1.5 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-orb-sat" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-tool-copy", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-tool-name", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: visual.icon, size: 11 }),
        tool,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: visual.label })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-tool-draft", children: [
        stage.command ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-prompt", children: "❯" }),
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: text })
        ] }) : text ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: text }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-muted", children: "正在等待工具参数…" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret", "aria-hidden": "true" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-mini-tool-progress", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}) })
    ] })
  ] });
}
function MiniProseStage({ stage, autoFollow, onEnableFollow }) {
  const fullText = stage.text || "";
  const text = fullText.length > 4e3 ? fullText.slice(-4e3) : fullText;
  const followSignal = `${text.length}:${text.charCodeAt(text.length - 1) || 0}`;
  const { scrollRef, atBottom, onScroll, jumpToBottom } = useMiniScroll(autoFollow, stage.stageKey || "", followSignal);
  const jump = () => {
    if (!autoFollow) onEnableFollow?.();
    jumpToBottom();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-mini-prose ${stage.thinking ? "is-thinking" : ""}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-mini-scroll trk-mini-prose-body", ref: scrollRef, onScroll, children: text ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
      text,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-caret trk-caret--after", "aria-hidden": "true" })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-muted", children: stage.thinking ? "正在推理…" : "正在组织回复…" }) }),
    !atBottom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniJump, { autoFollow, onJump: jump })
  ] });
}
function MiniThinkingStage({ stage }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-thinking", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-thinking-dots", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: stage.title || "正在准备下一步" })
  ] });
}
function MiniOperationStage({ stage }) {
  const op = stage.op;
  const target = opTarget(op);
  const output = typeof op?.output === "string" ? op.output : "";
  const tail = output.length > 900 ? output.slice(-900) : output;
  const running = op?.status === "running";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-operation", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-op-main", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `trk-mini-op-icon trk-mini-op-icon--${op?.category || "other"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: opIconName(op), size: 14 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-op-copy", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-op-title", children: op?.title || "操作" }),
        target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-mini-op-target", title: target, children: target })
      ] })
    ] }),
    tail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "trk-mini-op-output", children: tail }),
    running && !tail && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-wait", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "spinner spinner--small" }),
      "正在等待结果…"
    ] })
  ] });
}
function MiniStageBody({ stage, isStreaming, autoFollow, onEnableFollow, hasSnapshot, waiting }) {
  switch (stage.kind) {
    case "file":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniFileStage, { stage, isStreaming, autoFollow, onEnableFollow }, stage.stageKey);
    case "console":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniConsoleStage, { stage, isStreaming, autoFollow, onEnableFollow }, stage.stageKey);
    case "tool":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniToolStage, { stage }, stage.stageKey);
    case "prose":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniProseStage, { stage, autoFollow, onEnableFollow }, stage.stageKey);
    case "thinking":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniThinkingStage, { stage }, stage.stageKey);
    case "operation":
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniOperationStage, { stage }, stage.stageKey);
    default:
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniEmpty, { hasSnapshot, waiting });
  }
}
function AgentMiniTrace({
  sessions,
  sessionId: sessionId2,
  isRoot = false,
  hasSnapshot = true,
  autoFollow = true,
  onEnableFollow
}) {
  const snapshot = useProjection(sessions, sessionId2, { retain: !isRoot });
  const { store, version } = useLiveTrack(sessions, sessionId2);
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY;
  const liveStage = (0, import_react2.useMemo)(() => deriveLiveStage(store.getAttempts()), [store, version]);
  const durableStage = (0, import_react2.useMemo)(() => pickDurableStage(operations), [operations]);
  const presentation = (0, import_react2.useMemo)(() => selectTrackStage(liveStage, durableStage), [liveStage, durableStage]);
  const stage = presentation.stage;
  const info = miniStageInfo(stage, presentation);
  const isStreaming = Boolean(stage.attemptId) || stage.op?.status === "running";
  const isError = stage.op?.status === "error";
  const activity = isError ? "ERROR" : presentation.activity;
  const live = presentation.activity !== "IDLE" || isStreaming;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: `trk-mini-trace trk-mini-trace--${stage.kind}`, "data-tone": info.tone, "aria-label": info.label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-mini-strip", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-mini-kind", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: info.icon, size: 11 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: info.label })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `trk-mini-state ${live ? "is-live" : ""} ${isError ? "is-error" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { "aria-hidden": "true" }),
        activity
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-mini-viewport", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      MiniStageBody,
      {
        stage,
        isStreaming,
        autoFollow,
        onEnableFollow,
        hasSnapshot,
        waiting: presentation.waitingForModel
      }
    ) })
  ] });
}
function OperationsDock({ operations, dockOpen, onToggle, onShowTimeline, now }) {
  const recent = operations.slice(-8).reverse();
  const latest = operations[operations.length - 1];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: `trk-dock ${dockOpen ? "is-open" : ""}`, "aria-label": "最近操作", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "button",
      {
        type: "button",
        className: "trk-dock-head",
        "aria-expanded": dockOpen,
        onClick: onToggle,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-mark", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "ops", size: 13 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-title", children: "执行轨迹" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-count", children: operations.length }),
          latest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `trk-dock-latest trk-dock-latest--${latest.status || "success"}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: `trk-dot trk-dot--${latest.status || "success"}` }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: latest.title })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-spacer" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-tip", children: "最近操作" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-chevron", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "chevron", size: 12 }) })
        ]
      }
    ),
    dockOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "trk-dock-list", role: "list", children: [
      recent.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-dock-empty", children: "还没有已记录的操作" }),
      recent.map((op) => {
        const target = opTarget(op);
        const elapsed = typeof op.durationMs === "number" ? op.durationMs : op.status === "running" && typeof op.startTime === "number" ? now - op.startTime : null;
        return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "button",
          {
            type: "button",
            role: "listitem",
            className: `trk-dock-row trk-dock-row--${op.status || "success"}`,
            title: op.title,
            onClick: onShowTimeline,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `trk-dock-row-icon trk-dock-row-icon--${op.category || "other"}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: opIconName(op), size: 12 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-dock-row-main", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-row-title", children: op.title }),
                target && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-row-target", children: target })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-dock-row-meta", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `trk-dot trk-dot--${op.status || "success"}` }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusLabel(op.status) }),
                Number.isFinite(elapsed) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "trk-dock-row-time", children: formatDuration(elapsed) })
              ] })
            ]
          },
          op.id
        );
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: "trk-dock-all", onClick: onShowTimeline, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "history", size: 12 }),
        " 查看全部 ",
        operations.length,
        " 项操作"
      ] })
    ] })
  ] });
}
function TrackView({
  sessions,
  sessionId: sessionId2,
  snapshot,
  loadingNode,
  emptyState,
  mode,
  onModeChange,
  autoFollow,
  onToggleAutoFollow,
  agentBar = null
}) {
  const { store, version, connected } = useLiveTrack(sessions, sessionId2);
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY;
  const runningCount = operations.filter((op) => op.status === "running").length;
  const [dockOpen, setDockOpen] = (0, import_react2.useState)(false);
  const [now, setNow] = (0, import_react2.useState)(() => Date.now());
  const liveStage = (0, import_react2.useMemo)(() => deriveLiveStage(store.getAttempts()), [store, version]);
  const durableStage = (0, import_react2.useMemo)(() => pickDurableStage(operations), [operations]);
  const presentation = (0, import_react2.useMemo)(() => selectTrackStage(liveStage, durableStage), [liveStage, durableStage]);
  const stage = presentation.stage;
  const live = liveStage.kind !== "none";
  const waitingForModel = presentation.waitingForModel;
  const isBusy = runningCount > 0 || live && liveStage.kind !== "prose" && liveStage.kind !== "thinking";
  (0, import_react2.useEffect)(() => {
    if (!isBusy && !(live && liveStage.kind === "prose")) return void 0;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1e3);
    return () => window.clearInterval(timer);
  }, [isBusy, live, liveStage.kind]);
  const stageStarted = stage.kind === "file" && stage.attemptId ? stage.startedAt : stage.op?.startTime ?? (stage.attemptId ? stage.startedAt : null);
  const elapsed = Number.isFinite(stageStarted) ? stage.op?.durationMs ?? Math.max(0, now - stageStarted) : null;
  const stageCategory = stage.kind === "file" ? "file" : stage.kind === "tool" ? toolVisual(stage.toolName).tone : stage.kind === "console" ? "terminal" : stage.op?.category || (stage.kind === "prose" || stage.kind === "thinking" ? "agent" : "other");
  const badge = isBusy ? "LIVE" : presentation.activity;
  const topbar = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "topbar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "brand", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "ops", size: 16, strokeWidth: 2.1 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "brand-copy", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "brand-name", children: "Trace" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "brand-sub", children: "实时操作" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeSwitch, { mode, onModeChange }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: `live-badge ${isBusy || live ? "is-live" : ""}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "live-dot" }),
      badge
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
        onClick: onToggleAutoFollow,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackIcon, { name: "follow", size: 15 })
      }
    )
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "root trk-root", "data-ops-root": "", "data-cat": stageCategory, children: [
    topbar,
    agentBar,
    !snapshot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-empty-wrap", children: loadingNode }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-workspace", children: stage.kind === "file" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        FileStage,
        {
          stage,
          isStreaming: Boolean(stage.attemptId) || stage.op?.status === "running",
          autoFollow,
          onEnableFollow: () => {
            if (!autoFollow) onToggleAutoFollow?.();
          }
        },
        stage.stageKey
      ) : stage.kind === "tool" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DraftToolStage, { stage }, stage.stageKey) : stage.kind === "console" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        ConsoleStage,
        {
          stage,
          autoFollow,
          onEnableFollow: () => {
            if (!autoFollow) onToggleAutoFollow?.();
          }
        },
        stage.stageKey
      ) : stage.kind === "operation" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OperationStage, { stage }, stage.stageKey) : stage.kind === "prose" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProseStage, { stage, autoFollow }, stage.stageKey) : stage.kind === "thinking" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThinkingStage, { stage }, stage.stageKey) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-empty-wrap", children: emptyState ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "trk-wait trk-wait--full", children: "等待智能体开始操作" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        OperationsDock,
        {
          operations,
          dockOpen,
          onToggle: () => setDockOpen((value) => !value),
          onShowTimeline: () => onModeChange("timeline"),
          now
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { className: "statusbar trk-statusbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `status-dot ${isBusy || live ? "is-live" : ""}` }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBusy ? "实时同步中" : waitingForModel ? "等待模型下一步" : live ? "模型输出中" : connected ? "会话已连接" : "正在连接会话" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-sep", children: "·" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
          operations.length,
          " 项操作"
        ] }),
        stage.kind === "file" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-sep", children: "·" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "trk-status-lang", children: [
            stage.files.length,
            " 个文件"
          ] })
        ] }),
        Number.isFinite(elapsed) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-sep", children: "·" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDuration(elapsed) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "statusbar-spacer" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "statusbar-mono", children: stage.kind === "file" ? isBusy || live ? "LIVE EDITOR" : "EDITOR" : waitingForModel ? "HOLDING VIEW" : "TRACE" })
      ] })
    ] })
  ] });
}

// src/client/agents.jsx
var import_react3 = __toESM(require("react"), 1);

// src/client/agents-model.js
var AGENT_PALETTE = [
  "#4b8bf5",
  // cobalt
  "#c586f2",
  // violet
  "#f09a4a",
  // amber
  "#3cba9a",
  // jade
  "#e86f92",
  // rose
  "#48b4d4",
  // cyan
  "#d2b14a",
  // gold
  "#8d9cf4",
  // periwinkle
  "#ee7f68",
  // coral
  "#7bc96f"
  // green
];
var MODE_LABELS = {
  continuable: "可续聊",
  "one-shot": "一次性",
  unknown: "未知",
  external: "外部"
};
function isObject2(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function firstString2(...values) {
  for (const value of values) {
    if (typeof value === "string" && value.trim() !== "") return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}
function subagentEntriesOf(source) {
  if (!isObject2(source)) return [];
  let raw = source.subagentCatalog;
  if (raw == null && isObject2(source.values)) raw = source.values.subagentCatalog;
  if (raw == null && Array.isArray(source.entries)) raw = source.entries;
  if (Array.isArray(raw)) return raw.filter(isObject2);
  if (isObject2(raw) && Array.isArray(raw.entries)) return raw.entries.filter(isObject2);
  return [];
}
function agentColorAt(index) {
  const n = Number.isFinite(index) ? Math.max(0, Math.floor(index)) : 0;
  return AGENT_PALETTE[n % AGENT_PALETTE.length];
}
function agentModeLabel(mode) {
  return MODE_LABELS[mode] ?? MODE_LABELS.unknown;
}
function operationTime(op) {
  if (!isObject2(op)) return 0;
  for (const key of ["endTime", "finishedAt", "updatedAt", "startTime", "startedAt", "createdAt"]) {
    const value = op[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
  }
  return 0;
}
function summarizeOperations(operations) {
  const list = Array.isArray(operations) ? operations.filter(isObject2) : [];
  const categories = { file: 0, terminal: 0, search: 0, web: 0, agent: 0, other: 0 };
  let running = 0;
  let success = 0;
  let error = 0;
  let lastAt = 0;
  let latest = null;
  for (const op of list) {
    const category = Object.prototype.hasOwnProperty.call(categories, op.category) ? op.category : "other";
    categories[category]++;
    if (op.status === "running") running++;
    else if (op.status === "error") error++;
    else success++;
    const time = operationTime(op);
    if (time >= lastAt) {
      lastAt = time;
      latest = op;
    }
  }
  return {
    total: list.length,
    running,
    success,
    error,
    files: categories.file,
    commands: categories.terminal,
    categories,
    lastAt,
    latest,
    latestAt: latest ? operationTime(latest) : 0
  };
}
function collectAgents({ rootId, rootSnapshot, list, focusedId, focusedSnapshot } = {}) {
  if (typeof rootId !== "string" || rootId === "") return [];
  const byId = isObject2(list?.byId) ? list.byId : {};
  const projections = isObject2(list?.projectionsBySession) ? list.projectionsBySession : {};
  const agents = [];
  const visited = /* @__PURE__ */ new Set([rootId]);
  const queue = [{ id: rootId, parentId: null, depth: 0, isRoot: true, entry: null }];
  const snapshotFor = (id) => {
    if (id === rootId && isObject2(rootSnapshot) && Array.isArray(rootSnapshot.operations)) return rootSnapshot;
    const values = projections[id]?.values;
    if (isObject2(values)) {
      const projected = values.agentOperations;
      if (isObject2(projected) && Array.isArray(projected.operations)) return projected;
      if (Array.isArray(values.operations)) return values;
    }
    if (focusedId && id === focusedId && isObject2(focusedSnapshot)) return focusedSnapshot;
    if (id === rootId && isObject2(rootSnapshot)) return rootSnapshot;
    return null;
  };
  const catalogFor = (id, snapshot) => {
    const fromList = subagentEntriesOf(projections[id]?.values);
    return fromList.length > 0 ? fromList : subagentEntriesOf(snapshot);
  };
  while (queue.length > 0) {
    const node = queue.shift();
    const summary = isObject2(byId[node.id]) ? byId[node.id] : null;
    const snapshot = snapshotFor(node.id);
    const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : [];
    const stats = summarizeOperations(operations);
    const entry = node.entry;
    const isRoot = node.isRoot === true;
    const activity = entry?.activity;
    const running = summary?.running === true || stats.running > 0 || activity === "running";
    const title = firstString2(summary?.title, summary?.displayTitle);
    const label = firstString2(entry?.label);
    const alias = firstString2(entry?.name, title, isRoot ? "主 Agent" : "");
    const displayName = isRoot ? "主 Agent" : firstString2(label, alias, "子 Agent");
    const mode = entry?.mode === "external" ? "external" : MODE_LABELS[entry?.mode] ? entry.mode : "unknown";
    agents.push({
      id: node.id,
      parentId: node.parentId,
      depth: node.depth,
      isRoot,
      displayName,
      label,
      alias,
      title,
      mode,
      modeLabel: isRoot ? "主 Agent" : agentModeLabel(mode),
      // Raw subagentCatalog entries carry no `activity`; running is derived
      // from the Session list and the live operations snapshot.
      activity: running ? "running" : "inactive",
      running,
      hasError: stats.error > 0 && !running,
      status: running ? "running" : stats.error > 0 ? "error" : operations.length > 0 ? "idle" : "empty",
      stats,
      operations,
      hasSnapshot: snapshot !== null,
      color: agentColorAt(agents.length),
      colorIndex: agents.length,
      sessionSummary: summary
    });
    if (entry?.mode === "external") continue;
    const entries = catalogFor(node.id, snapshot);
    for (const child of entries) {
      if (!isObject2(child)) continue;
      if (child.mode === "external") continue;
      const childId = firstString2(child.id);
      if (!childId || visited.has(childId)) continue;
      visited.add(childId);
      queue.push({ id: childId, parentId: node.id, depth: node.depth + 1, isRoot: false, entry: child });
    }
  }
  const seen = /* @__PURE__ */ new Map();
  for (const agent of agents) {
    const key = agent.displayName.toLowerCase();
    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    if (count > 1) agent.displayName = `${agent.displayName} #${count}`;
  }
  return agents;
}
function normalizeAgentSelection(selection, rootId, agents) {
  const list = Array.isArray(agents) ? agents : [];
  const multi = list.length > 1;
  const has = (id) => list.some((agent) => agent.id === id);
  if (selection === "overview") return multi ? "overview" : rootId;
  if (selection && selection !== "auto" && has(selection)) return selection;
  return multi ? "overview" : rootId;
}
function teamSummary(agents) {
  const list = Array.isArray(agents) ? agents : [];
  const total = { agents: list.length, runningAgents: 0, operations: 0, running: 0, success: 0, error: 0, files: 0, commands: 0 };
  for (const agent of list) {
    if (!isObject2(agent)) continue;
    const stats = isObject2(agent.stats) ? agent.stats : summarizeOperations(agent.operations);
    if (agent.running) total.runningAgents++;
    total.operations += stats.total;
    total.running += stats.running;
    total.success += stats.success;
    total.error += stats.error;
    total.files += stats.files;
    total.commands += stats.commands;
  }
  return total;
}

// src/client/agents.jsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function initialsOf(agent) {
  if (agent?.isRoot) return "主";
  const source = String(agent?.alias || agent?.displayName || "A").trim();
  return Array.from(source).slice(0, 2).join("").toUpperCase();
}
function statusText(agent) {
  if (agent.running) return "运行中";
  if (agent.hasError) return "有失败";
  if (agent.stats.total > 0) return "空闲";
  return "等待";
}
function useAgentUniverse(sessions, rootId, rootSnapshot, focusedId, focusedSnapshot, { refresh = true } = {}) {
  const list = useSessionList(sessions);
  const agents = (0, import_react3.useMemo)(
    () => collectAgents({ rootId, rootSnapshot, list, focusedId, focusedSnapshot }),
    [rootId, rootSnapshot, list, focusedId, focusedSnapshot]
  );
  const agentsRef = (0, import_react3.useRef)(agents);
  agentsRef.current = agents;
  const idsKey = agents.map((agent) => agent.id).join("|");
  const runningKey = agents.map((agent) => agent.running ? "1" : "0").join("");
  const anyRunning = runningKey.includes("1");
  (0, import_react3.useEffect)(() => {
    if (!refresh || !sessions?.refreshProjections) return void 0;
    let disposed = false;
    let inFlight = false;
    const refreshAll = () => {
      if (disposed || inFlight) return;
      const pending = [];
      for (const agent of agentsRef.current) {
        try {
          pending.push(Promise.resolve(sessions.refreshProjections(agent.id)));
        } catch {
        }
      }
      if (pending.length === 0) return;
      inFlight = true;
      Promise.allSettled(pending).finally(() => {
        inFlight = false;
      });
    };
    refreshAll();
    if (!anyRunning) return () => {
      disposed = true;
    };
    const timer = window.setInterval(refreshAll, 1100);
    return () => {
      disposed = true;
      window.clearInterval(timer);
    };
  }, [sessions, idsKey, runningKey, anyRunning, refresh]);
  return { list, agents };
}
function AgentSwitcher({ agents, active, onSelect }) {
  const list = Array.isArray(agents) ? agents : [];
  if (list.length <= 1) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("nav", { className: "trk-agentbar", "aria-label": "Agent 切换", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "trk-agentbar-label", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrackIcon, { name: "agent", size: 12 }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "AGENTS" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agentbar-total", children: list.length })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "trk-agentbar-chips", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: `trk-agent-chip trk-agent-chip-overview ${active === "overview" ? "is-active" : ""}`,
          "aria-pressed": active === "overview",
          title: "查看全部 Agent 的总览",
          onClick: () => onSelect("overview"),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrackIcon, { name: "ops", size: 12 }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agent-chip-name", children: "总览" })
          ]
        }
      ),
      list.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
        "button",
        {
          type: "button",
          className: `trk-agent-chip ${active === agent.id ? "is-active" : ""} ${agent.running ? "is-running" : ""}`,
          style: { "--agent-color": agent.color },
          "aria-pressed": active === agent.id,
          title: `${agent.displayName} · ${agent.modeLabel}${agent.alias && agent.alias !== agent.displayName ? ` · ${agent.alias}` : ""}`,
          onClick: () => onSelect(agent.id),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agent-dot" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agent-chip-name", children: agent.displayName }),
            agent.running && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agent-chip-pulse", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agent-chip-count", children: agent.stats.total })
          ]
        },
        agent.id
      ))
    ] })
  ] });
}
function Metric({ label, value, sub, tone }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "trk-overview-metric", "data-tone": tone, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-metric-label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-metric-value", children: value }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-metric-sub", children: sub })
  ] });
}
function AgentMiniWindow({ agent, sessions, autoFollow, onEnableFollow, onFocus }) {
  const stats = agent.stats;
  const handleClick = (event) => {
    const target = event.target;
    if (target && typeof target.closest === "function" && target.closest("button, a, input, select, textarea")) return;
    onFocus(agent.id);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "article",
    {
      className: `trk-agent-window ${agent.running ? "is-running" : ""} ${agent.hasError ? "is-error" : ""}`,
      style: { "--agent-color": agent.color },
      "aria-label": `${agent.displayName} 的实时小窗`,
      onClick: handleClick,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "trk-mini-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agent-avatar", children: initialsOf(agent) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "trk-mini-head-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-mini-name", children: agent.displayName }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-mini-sub", children: agent.isRoot ? agent.title || "根会话" : agent.alias && agent.alias !== agent.displayName ? agent.alias : agent.modeLabel })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `trk-agent-status is-${agent.status}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-agent-status-dot" }),
            statusText(agent)
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          AgentMiniTrace,
          {
            sessions,
            sessionId: agent.id,
            isRoot: agent.isRoot,
            hasSnapshot: agent.hasSnapshot,
            autoFollow,
            onEnableFollow
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "trk-mini-foot", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "trk-mini-stats", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: stats.total }),
              " 操作"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: stats.files }),
              " 文件"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: stats.commands }),
              " 命令"
            ] }),
            stats.running > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "is-running", children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: stats.running }),
              " 运行"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "button",
            {
              type: "button",
              className: "trk-mini-focus",
              title: `专注 ${agent.displayName}`,
              "aria-label": `专注 ${agent.displayName}`,
              onClick: () => onFocus(agent.id),
              children: [
                "专注",
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrackIcon, { name: "chevron", size: 11 })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function AgentOverview({
  sessions,
  agents,
  mode,
  onModeChange,
  autoFollow,
  onToggleAutoFollow,
  active,
  onSelectAgent
}) {
  const list = Array.isArray(agents) ? agents : [];
  const team = (0, import_react3.useMemo)(() => teamSummary(list), [list]);
  const enableFollow = () => {
    if (!autoFollow) onToggleAutoFollow?.();
  };
  const focusAgent = (id) => {
    if (id !== "overview" && mode !== "track") onModeChange?.("track");
    onSelectAgent(id);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "root trk-root trk-overview", "data-ops-root": "", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrackIcon, { name: "agent", size: 16, strokeWidth: 2.1 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "brand-copy", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "brand-name", children: "Trace" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "brand-sub", children: "Agent 总览" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: `live-badge ${team.runningAgents > 0 ? "is-live" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "live-dot" }),
        team.runningAgents > 0 ? "LIVE" : "IDLE"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "topbar-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: `icon-btn ${autoFollow ? "is-active" : ""}`,
          title: autoFollow ? "自动跟随：开" : "自动跟随：关",
          "aria-label": "切换自动跟随",
          "aria-pressed": autoFollow,
          onClick: onToggleAutoFollow,
          children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrackIcon, { name: "follow", size: 15 })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AgentSwitcher, { agents: list, active, onSelect: focusAgent }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "trk-overview-scroll", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "trk-overview-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "trk-overview-hero-copy", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "trk-overview-eyebrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-signal" }),
            "TEAM WORKSPACE"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { children: "每个 Agent，一个实时小窗。" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { children: "小窗各自跟随对应 Agent 的 trace：文件、命令、工具调用和推理同步滚动。点击任意小窗或「专注」，进入该 Agent 的完整工作现场。" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "trk-overview-orb", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-orbit trk-overview-orbit-a" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-orbit trk-overview-orbit-b" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-core", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrackIcon, { name: "agent", size: 26 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-satellite trk-overview-satellite-a" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-satellite trk-overview-satellite-b" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-satellite trk-overview-satellite-c" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "trk-overview-metrics", "aria-label": "团队统计", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Metric, { label: "AGENTS", value: team.agents, sub: `${team.runningAgents} 个运行中`, tone: "agent" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Metric, { label: "OPERATIONS", value: team.operations, sub: `${team.running} 个正在执行`, tone: "file" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Metric, { label: "FILES", value: team.files, sub: `${team.commands} 次命令`, tone: "terminal" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Metric, { label: "ATTENTION", value: team.error, sub: team.error > 0 ? "需要查看失败操作" : "没有失败操作", tone: team.error > 0 ? "error" : "ok" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "trk-overview-section-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { children: "Agent 实时小窗" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { children: [
          "各自跟随对应 trace · ",
          list.length,
          " 个 Agent"
        ] })
      ] }),
      list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "trk-overview-empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "trk-overview-empty-icon", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TrackIcon, { name: "history", size: 22 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "还没有可显示的 Agent" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "当会话创建子 Agent 或开始执行操作后，它们的小窗会出现在这里。" })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("section", { className: "trk-mini-grid", "aria-label": "Agent 实时小窗", children: list.map((agent) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        AgentMiniWindow,
        {
          agent,
          sessions,
          autoFollow,
          onEnableFollow: enableFollow,
          onFocus: focusAgent
        },
        agent.id
      )) })
    ] })
  ] });
}

// src/client/index.jsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var name = "dsh-trace";
var inject = ["slots", "sessions"];
var TAB_ID = "dsh-trace:trace-operations";
var TAB_KIND = "trace-operations";
var EMPTY2 = [];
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
  ops: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3 12h4l2.2-6 4.2 12 2.4-6H21" }) }),
  file: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M6 3.5h7L17.5 8v12.5H6z" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M13 3.5V8h4.5M9 12h5M9 15.5h5" })
  ] }),
  terminal: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "3", y: "4.5", width: "18", height: "15", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m7 9 3 3-3 3M12.5 15H17" })
  ] }),
  search: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "11", cy: "11", r: "6.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m16 16 4.5 4.5" })
  ] }),
  web: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "12", cy: "12", r: "8.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M3.5 12h17M12 3.5c2.4 2.3 3.8 5.3 3.8 8.5s-1.4 6.2-3.8 8.5c-2.4-2.3-3.8-5.3-3.8-8.5S9.6 5.8 12 3.5Z" })
  ] }),
  agent: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "7", y: "7", width: "10", height: "10", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M9 3.5v3.5M15 3.5v3.5M9 17v3.5M15 17v3.5M3.5 9H7M3.5 15H7M17 9h3.5M17 15h3.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "12", cy: "12", r: "1.3" })
  ] }),
  other: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "4", y: "4", width: "6.5", height: "6.5", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "13.5", y: "4", width: "6.5", height: "6.5", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "4", y: "13.5", width: "6.5", height: "6.5", rx: "1.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M16.75 14v5M14.25 16.5h5" })
  ] }),
  check: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m4.5 12.5 5 5 10-11" }),
  x: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m6 6 12 12M18 6 6 18" }),
  chevron: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m6 9 6 6 6-6" }),
  copy: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "8.5", y: "8.5", width: "11", height: "11", rx: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" })
  ] }),
  settings: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "12", cy: "12", r: "3" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M19 12a7 7 0 0 0-.1-1.2l1.7-1.3-1.9-3.3-2 .8a7 7 0 0 0-2.1-1.2L14.2 3h-4.4l-.4 2.8a7 7 0 0 0-2.1 1.2l-2-.8-1.9 3.3 1.7 1.3a7 7 0 0 0 0 2.4l-1.7 1.3 1.9 3.3 2-.8a7 7 0 0 0 2.1 1.2l.4 2.8h4.4l.4-2.8a7 7 0 0 0 2.1-1.2l2 .8 1.9-3.3-1.7-1.3c.06-.4.1-.8.1-1.2Z" })
  ] }),
  follow: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 3v14M6.5 11.5 12 17l5.5-5.5M5 21h14" }),
  clock: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "12", cy: "12", r: "8.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 7.5V12l3 2" })
  ] }),
  alert: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 4 2.8 20h18.4L12 4Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 9.5v4.8M12 17.2v.2" })
  ] }),
  arrowDown: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M12 4v15M6 13l6 6 6-6" }),
  prompt: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M4 5.5h16v11H9l-4 3v-3H4z" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M8 9h8M8 12.5h5" })
  ] }),
  spark: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m12 3 1.6 4.7L18 9.3l-4.4 1.6L12 15.6l-1.6-4.7L6 9.3l4.4-1.6L12 3ZM19 15l.7 2.1 2.1.7-2.1.7L19 20.6l-.7-2.1-2.1-.7 2.1-.7L19 15Z" }),
  sliders: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M4 7h9M17 7h3M4 17h3M11 17h9" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "15", cy: "7", r: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "9", cy: "17", r: "2" })
  ] }),
  layers: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m12 3 9 5-9 5-9-5 9-5Z" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "m3 12 9 5 9-5M3 16l9 5 9-5" })
  ] })
};
function Icon({ name: name2, size = 14, strokeWidth = 1.7, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
function formatDuration2(ms) {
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
function statusLabel2(status) {
  if (status === "running") return "执行中";
  if (status === "error") return "失败";
  return "完成";
}
function opStatusMarkdown(op, now) {
  if (op.status === "running") return `执行中 (${formatDuration2(opDuration(op, now))})`;
  if (op.status === "error") return "失败";
  return `完成 (${formatDuration2(op.durationMs)})`;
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
function buildSessionSummary(state, sessionId2, now) {
  const operations = Array.isArray(state?.operations) ? state.operations : [];
  const turns = Array.isArray(state?.turns) ? state.turns : [];
  const running = operations.filter((op) => op.status === "running").length;
  const errors = operations.filter((op) => op.status === "error").length;
  const done = operations.length - running - errors;
  const lines = [
    "# Trace 操作摘要",
    "",
    `- 会话：\`${sessionId2}\``,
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
function CopyButton({ copyKey, text, label = "复制", copiedKey, onCopy, className = "", title }) {
  if (!text) return null;
  const copied = copiedKey === copyKey;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: copied ? "check" : "copy", size: 11 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: copied ? "已复制" : label })
      ]
    }
  );
}
function CodeBar({ label, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "codebar", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "codebar-spacer" }),
    children
  ] });
}
function OutputBlock({ text, running, truncated, copyKey, copiedKey, onCopy }) {
  if (!text && running) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "codeblock", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CodeBar, { label: "RESULT" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Waiting, { text: "正在执行，等待输出…" })
    ] });
  }
  if (!text) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "codeblock", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CodeBar, { label: "RESULT", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CopyButton, { copyKey, text, label: "输出", copiedKey, onCopy }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("pre", { className: `output-pre ${running ? "is-live" : ""}`, children: text }),
    truncated && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "trunc-note", children: "输出过长，首尾已保留，中间部分已截断。" })
  ] });
}
function Waiting({ text }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "waiting", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "spinner", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: text }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "waiting-lines", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", {}),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", {})
    ] })
  ] });
}
function TerminalBlock({ op, running, copiedKey, onCopy }) {
  const hasCommand = Boolean(op.command);
  const hasOutput = Boolean(op.output);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "codeblock terminal-block", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CodeBar, { label: "TERMINAL", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CopyButton, { copyKey: `output:${op.id}`, text: op.output, label: "输出", copiedKey, onCopy }) }),
    (hasCommand || running) && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "terminal-command", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "terminal-prompt", children: "❯" }),
      op.cwd && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "terminal-cwd", children: [
        " ",
        op.cwd
      ] }),
      hasCommand && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "terminal-cmd-text", children: [
        " ",
        op.command
      ] }),
      !hasCommand && running && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "terminal-cwd", children: " 正在启动命令…" })
    ] }),
    hasOutput && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("pre", { className: `terminal-output ${running ? "is-live" : ""}`, children: [
      op.output,
      running && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "cursor", "aria-hidden": "true" })
    ] }),
    !hasOutput && running && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Waiting, { text: "进程运行中，等待输出…" }),
    !hasOutput && !running && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "terminal-empty", children: op.status === "error" ? "进程以错误状态结束，没有输出。" : "命令执行完成，没有输出。" }),
    op.outputTruncated && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "trunc-note", children: "输出过长，首尾已保留，中间部分已截断。" })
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
  const [showAll, setShowAll] = (0, import_react4.useState)(() => /* @__PURE__ */ new Set());
  const toggleFile = (index) => {
    setShowAll((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diff-list", children: diffs.map((diff, index) => {
    const status = diffStatus(diff);
    const rows = collapseContext(buildDiffRows(diff));
    const expanded = showAll.has(index);
    const limit = expanded ? MAX_EXPANDED_DIFF_ROWS : MAX_RENDERED_DIFF_ROWS;
    const shown = rows.slice(0, limit);
    const hiddenCount = rows.length - shown.length;
    const path = diff.moveTo ? `${diff.path} → ${diff.moveTo}` : diff.path;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diff", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diff-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "file", size: 12 }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diff-path", title: path, children: path }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `diff-badge diff-badge--${status}`, children: DIFF_BADGES[status] ?? status }),
        draft && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diff-badge diff-badge--draft", children: "预演" })
      ] }),
      rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diff-note", children: "没有可显示的差异内容。" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diff-body", children: shown.map((row, rowIndex) => {
        if (row.type === "skip") {
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diff-skip", children: [
            "··· ",
            row.count,
            " 行未改动 ···"
          ] }, `skip:${rowIndex}`);
        }
        if (row.type === "hunk") {
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "diff-hunk", children: row.text }, `hunk:${rowIndex}`);
        }
        return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `diff-row diff-row--${row.type}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "diff-gutter", "aria-hidden": "true", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diff-no", children: row.oldNo ?? "" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diff-no", children: row.newNo ?? "" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diff-sign", children: row.type === "add" ? "+" : row.type === "del" ? "-" : " " })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "diff-text", children: clipDiffLine(row.text) })
        ] }, `row:${rowIndex}`);
      }) }),
      hiddenCount > 0 && !expanded && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "diff-more", onClick: () => toggleFile(index), children: [
        "展开其余 ",
        hiddenCount,
        " 行"
      ] }),
      expanded && rows.length > MAX_EXPANDED_DIFF_ROWS && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diff-note", children: [
        "差异较大，仅显示前 ",
        MAX_EXPANDED_DIFF_ROWS,
        " 行。"
      ] }),
      expanded && rows.length > MAX_RENDERED_DIFF_ROWS && rows.length <= MAX_EXPANDED_DIFF_ROWS && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "diff-more", onClick: () => toggleFile(index), children: "收起差异" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "diff-note", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: draft ? "spark" : "check", size: 11 }),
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
  if (duration !== null && duration !== void 0) meta.push(status === "running" ? `已运行 ${formatDuration2(duration)}` : `耗时 ${formatDuration2(duration)}`);
  if (op.cwd) meta.push(op.cwd);
  if (op.callId) meta.push(`ID ${shortId(op.callId)}`);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "article",
    {
      className: `op op--${status} ${open ? "is-open" : ""}`,
      "data-op-key": op.id,
      "data-cat": category,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
          "button",
          {
            type: "button",
            className: "op-head",
            "aria-expanded": open,
            "aria-label": `${open ? "折叠" : "展开"} ${op.title}`,
            onClick: onToggle,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-icon", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: CATEGORY_META[category].icon, size: 15 }) }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "op-main", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "op-title-line", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-title", children: op.title }),
                  op.rawName && op.rawName !== op.title && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-name", children: op.rawName })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-target", title: target, children: target || "—" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "op-sub", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-time", children: formatClock(op.startTime) }),
                  duration !== null && duration !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: formatDuration2(duration) })
                  ] }),
                  op.turn !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-dot", children: "·" }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
                      "T",
                      op.turn
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "op-side", children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: `op-status op-status--${status}`, children: [
                  status === "running" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "spinner", "aria-hidden": "true" }),
                  status === "success" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "check", size: 11 }),
                  status === "error" && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "x", size: 11 }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "status-text", children: statusLabel2(status) })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "op-chevron", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "chevron", size: 14 }) })
              ] })
            ]
          }
        ),
        hasBody && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "op-body", children: [
          op.description && op.description !== target && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "op-description", children: op.description }),
          op.error && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "error-banner", role: "alert", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "alert", size: 14 }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "error-text", children: op.error })
          ] }),
          showTerminal && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(TerminalBlock, { op, running: status === "running", copiedKey, onCopy }),
          !showTerminal && diffs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DiffViewer, { diffs, draft: isDraft, copiedKey, onCopy }),
          !showTerminal && (hasOutput || status === "running" && diffs.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
          !showTerminal && status !== "running" && !hasOutput && diffs.length === 0 && !op.error && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "no-output", children: "该工具没有返回可展示的输出。" }),
          showTerminal && status === "success" && !hasOutput && !op.error && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "no-output", children: "命令执行完成，没有标准输出。" }),
          op.url && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "url-row", title: op.url, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "web", size: 12 }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: op.url })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "meta-row", children: [
            op.step !== null && op.step !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "meta-pill", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "layers", size: 10 }),
              "STEP ",
              op.step
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "meta-pill", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "clock", size: 10 }),
              formatClock(op.startTime)
            ] }),
            duration !== null && duration !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `meta-pill ${status === "running" ? "meta-pill--live" : ""}`, children: status === "running" ? `已运行 ${formatDuration2(duration)}` : `耗时 ${formatDuration2(duration)}` }),
            op.cwd && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "meta-pill meta-pill--path", title: op.cwd, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "terminal", size: 10 }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: op.cwd })
            ] }),
            op.callId && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "meta-pill meta-pill--id", title: op.callId, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("code", { children: [
              "ID ",
              shortId(op.callId)
            ] }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "op-actions", children: [
            op.command && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CopyButton, { copyKey: `command:${op.id}`, text: op.command, label: "复制命令", copiedKey, onCopy, className: "action-btn" }),
            op.path && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CopyButton, { copyKey: `path:${op.id}`, text: op.path, label: "复制路径", copiedKey, onCopy, className: "action-btn" }),
            op.callId && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CopyButton, { copyKey: `call:${op.id}`, text: op.callId, label: "复制调用 ID", copiedKey, onCopy, className: "action-btn" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("svg", { className: "empty-art", viewBox: "0 0 260 150", role: "img", "aria-label": "Trace 等待操作", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("defs", { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("linearGradient", { id: "opsArtAccent", x1: "0", y1: "0", x2: "1", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "0", stopColor: "var(--ops-accent)" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "1", stopColor: "var(--ops-agent)" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("linearGradient", { id: "opsArtFade", x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "0", stopColor: "var(--ops-accent)", stopOpacity: "0.16" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("stop", { offset: "1", stopColor: "var(--ops-accent)", stopOpacity: "0" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("ellipse", { cx: "130", cy: "134", rx: "86", ry: "9", className: "art-shadow" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "34", y: "16", width: "192", height: "106", rx: "12", className: "art-window" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M34 28a12 12 0 0 1 12-12h168a12 12 0 0 1 12 12v12H34z", className: "art-titlebar" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "48", cy: "28", r: "3", className: "art-dot art-dot--red" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "59", cy: "28", r: "3", className: "art-dot art-dot--warn" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "70", cy: "28", r: "3", className: "art-dot art-dot--ok" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "104", y: "24", width: "52", height: "8", rx: "4", className: "art-tab" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "46", y: "52", width: "60", height: "9", rx: "4.5", className: "art-bar" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "46", y: "69", width: "102", height: "6", rx: "3", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "46", y: "82", width: "82", height: "6", rx: "3", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "46", y: "95", width: "52", height: "6", rx: "3", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M168 54h22M168 54l6-5M168 54l6 5", className: "art-arrow" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "178", y: "66", width: "36", height: "24", rx: "7", className: "art-chip" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: "M185 78h5l3-7 5 14 3-7h4", className: "art-pulse", stroke: "url(#opsArtAccent)" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "46", y: "108", width: "164", height: "1", className: "art-rule" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "46", y: "114", width: "22", height: "3", rx: "1.5", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "74", y: "114", width: "14", height: "3", rx: "1.5", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "170", y: "114", width: "40", height: "3", rx: "1.5", className: "art-bar art-bar--dim" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "184", y: "8", width: "42", height: "20", rx: "10", fill: "url(#opsArtFade)" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: "199", cy: "18", r: "3", className: "art-live-dot" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("rect", { x: "206", y: "15", width: "14", height: "6", rx: "3", className: "art-bar art-bar--accent" })
  ] });
}
function EmptyState({ noMatch, onReset, listening = true }) {
  if (noMatch) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "empty empty--nomatch", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "empty-no-match-icon", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "search", size: 24 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { children: "没有匹配的操作" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: "试试更换关键词，或清除当前的分类与状态筛选。" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "empty-action", onClick: onReset, children: "清除筛选" })
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "empty", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(EmptyArt, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { children: "等待智能体开始操作" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { children: "运行命令、写入文件或修改代码时，每一次操作都会实时出现在这里。" }),
    listening && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "empty-listening", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "listening-dots", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", {}),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", {})
      ] }),
      "正在监听会话"
    ] })
  ] });
}
function Switch({ checked, onChange, label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "button",
    {
      type: "button",
      className: "switch",
      role: "switch",
      "aria-checked": checked,
      "aria-label": label,
      onClick: onChange,
      children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "switch-knob", "aria-hidden": "true" })
    }
  );
}
function ActivityStrip({ operations, onPick }) {
  const ticks = (0, import_react4.useMemo)(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "activity", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "activity-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "活动节律" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "activity-legend", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "legend-dot legend-dot--ok" }),
        "完成",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "legend-dot legend-dot--error" }),
        "失败",
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "legend-dot legend-dot--running" }),
        "执行中"
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "spark", "aria-label": "操作活动柱状图", children: ticks.map(({ key, op, height }, index) => op ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        type: "button",
        className: `tick tick--${op.status} tick--cat-${categoryOf(op)}`,
        style: { height: `${height}%`, animationDelay: `${index % 7 * -0.13}s` },
        title: `${op.title} · ${statusLabel2(op.status)} · ${formatClock(op.startTime)}`,
        "aria-label": `${op.title} ${statusLabel2(op.status)}`,
        onClick: () => onPick(op)
      },
      key
    ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "tick is-idle", style: { height: `${height}%` } }, key)) })
  ] });
}
function LoadingView() {
  const [slow, setSlow] = (0, import_react4.useState)(false);
  (0, import_react4.useEffect)(() => {
    const timer = window.setTimeout(() => setSlow(true), 5e3);
    return () => window.clearTimeout(timer);
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "loading", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "loading-spinner", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "spinner spinner--large" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "loading-title", children: "正在读取操作记录…" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "loading-sub", children: "连接 Trace 会话投影" }),
    slow && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "loading-hint", children: [
      "还没有收到宿主插件的数据。请确认 ",
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("code", { children: "dsh-trace" }),
      " 已安装并启用，然后重新打开此标签页。"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "loading-skeleton", "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {})
    ] })
  ] });
}
function TimelineView({ snapshot, mode, onModeChange, autoFollow, onToggleAutoFollow, agentBar = null }) {
  const operations = Array.isArray(snapshot?.operations) ? snapshot.operations : EMPTY2;
  const turns = Array.isArray(snapshot?.turns) ? snapshot.turns : EMPTY2;
  const [autoOpen, setAutoOpen] = (0, import_react4.useState)(() => readPref(PREF_AUTO_OPEN, true));
  const [query, setQuery] = (0, import_react4.useState)("");
  const deferredQuery = (0, import_react4.useDeferredValue)(query);
  const [category, setCategory] = (0, import_react4.useState)("all");
  const [status, setStatus] = (0, import_react4.useState)("all");
  const [expanded, setExpanded] = (0, import_react4.useState)(() => /* @__PURE__ */ new Set());
  const [collapsedTurns, setCollapsedTurns] = (0, import_react4.useState)(() => /* @__PURE__ */ new Set());
  const [settingsOpen, setSettingsOpen] = (0, import_react4.useState)(false);
  const [copiedKey, setCopiedKey] = (0, import_react4.useState)("");
  const [toast, setToast] = (0, import_react4.useState)("");
  const [atBottom, setAtBottom] = (0, import_react4.useState)(true);
  const [now, setNow] = (0, import_react4.useState)(() => Date.now());
  const scrollRef = (0, import_react4.useRef)(null);
  const searchRef = (0, import_react4.useRef)(null);
  const autoSeenRef = (0, import_react4.useRef)(null);
  const copiedTimerRef = (0, import_react4.useRef)(null);
  const toastTimerRef = (0, import_react4.useRef)(null);
  const atBottomRef = (0, import_react4.useRef)(true);
  const hasRunning = operations.some((op) => op.status === "running");
  const stats = (0, import_react4.useMemo)(() => {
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
  const categoryCounts = (0, import_react4.useMemo)(() => {
    const counts = { all: operations.length };
    for (const op of operations) {
      const c = categoryOf(op);
      counts[c] = (counts[c] ?? 0) + 1;
    }
    return counts;
  }, [operations]);
  const filtered = (0, import_react4.useMemo)(() => {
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
  const groups = (0, import_react4.useMemo)(() => {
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
  (0, import_react4.useEffect)(() => {
    const onPref = (event) => {
      if (event?.detail?.key === PREF_AUTO_OPEN) setAutoOpen(event.detail.value === true);
    };
    const onStorage = (event) => {
      if (event.key === PREF_AUTO_OPEN) setAutoOpen(event.newValue !== "false");
    };
    window.addEventListener(PREF_EVENT, onPref);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PREF_EVENT, onPref);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  (0, import_react4.useEffect)(() => {
    if (!hasRunning) return void 0;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1e3);
    return () => window.clearInterval(timer);
  }, [hasRunning]);
  (0, import_react4.useEffect)(() => {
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
  (0, import_react4.useEffect)(() => {
    if (!autoFollow || !atBottomRef.current) return void 0;
    const el = scrollRef.current;
    if (!el) return void 0;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [autoFollow, followSignal]);
  (0, import_react4.useEffect)(() => {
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
  (0, import_react4.useEffect)(() => () => {
    if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
  }, []);
  const showToast = (0, import_react4.useCallback)((message) => {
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
  const copy = (0, import_react4.useCallback)(async (key, text) => {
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
  const toggleExpanded = (0, import_react4.useCallback)((id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const resetFilters = (0, import_react4.useCallback)(() => {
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
  const totalDuration = (0, import_react4.useMemo)(() => {
    let total = 0;
    for (const op of operations) {
      if (typeof op.durationMs === "number") total += op.durationMs;
      else if (op.status === "running") total += Math.max(0, now - op.startTime);
    }
    return total;
  }, [operations, now]);
  const overviewStatus = stats.running > 0 ? `${stats.running} 项正在执行` : stats.total > 0 ? "当前没有运行中的操作" : "等待智能体操作";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "root", "data-ops-root": "", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "ops", size: 16, strokeWidth: 2.1 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "brand-copy", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "brand-name", children: "Trace" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "brand-sub", children: mode === "track" ? "实时操作" : "操作时间线" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ModeSwitch, { mode, onModeChange }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: `live-badge ${stats.running > 0 ? "is-live" : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "live-dot" }),
        stats.running > 0 ? "LIVE" : "IDLE"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "topbar-spacer" }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          type: "button",
          className: `icon-btn ${autoFollow ? "is-active" : ""}`,
          title: autoFollow ? "自动跟随：开" : "自动跟随：关",
          "aria-label": "切换自动跟随",
          "aria-pressed": autoFollow,
          onClick: onToggleAutoFollow,
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "follow", size: 15 })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          type: "button",
          className: `icon-btn ${settingsOpen ? "is-active" : ""}`,
          title: "显示设置",
          "aria-label": "打开显示设置",
          "aria-expanded": settingsOpen,
          onClick: () => setSettingsOpen((value) => !value),
          children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "settings", size: 15 })
        }
      )
    ] }),
    agentBar,
    !snapshot ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoadingView, {}) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "controlbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `search ${query ? "has-query" : ""}`, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "search", size: 13 }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
          query ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "x", size: 12 })
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("kbd", { className: "kbd", title: "按 / 聚焦搜索", children: "/" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "chips", role: "tablist", "aria-label": "按类别筛选", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": category === "all",
              className: `chip ${category === "all" ? "is-active" : ""}`,
              onClick: () => setCategory("all"),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "全部" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "chip-count", children: categoryCounts.all ?? 0 })
              ]
            }
          ),
          CATEGORY_ORDER.filter((key) => (categoryCounts[key] ?? 0) > 0 || key === category).map((key) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": category === key,
              className: `chip ${category === key ? "is-active" : ""}`,
              onClick: () => setCategory(key),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: `chip-dot chip-dot--${key}` }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: CATEGORY_META[key].label }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "chip-count", children: categoryCounts[key] ?? 0 })
              ]
            },
            key
          )),
          activeFilterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "chip chip--reset", onClick: resetFilters, title: "清除全部筛选", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "x", size: 11 }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "清除" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "scroll", ref: scrollRef, onScroll, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "overview", "aria-label": "操作总览", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "overview-top", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "eyebrow", children: "SESSION ACTIVITY" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: `overview-status ${stats.running > 0 ? "is-running" : ""}`, children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "overview-dot" }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: overviewStatus })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "overview-total", title: "全部操作累计耗时", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "overview-total-label", children: "累计耗时" }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "overview-total-value", children: formatDuration2(totalDuration) })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "stat-grid", children: statusTiles.map((tile) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            "button",
            {
              type: "button",
              className: `stat ${tile.className} ${status === tile.key ? "is-active" : ""}`,
              "aria-pressed": status === tile.key,
              title: tile.key === "all" ? "显示全部状态" : `只看${tile.label}的操作`,
              onClick: () => setStatus(status === tile.key ? "all" : tile.key),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stat-icon", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: tile.icon, size: 13 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "stat-copy", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stat-value", children: tile.value }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "stat-label", children: tile.label })
                ] })
              ]
            },
            tile.key
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ActivityStrip, { operations, onPick: pickFromActivity })
        ] }),
        operations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(EmptyState, { noMatch: false, onReset: resetFilters, listening: stats.running === 0 }) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(EmptyState, { noMatch: true, onReset: resetFilters }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "turns", children: groups.map(({ turn, items, meta }) => {
          const collapsed = collapsedTurns.has(turn);
          const errors = items.filter((op) => op.status === "error").length;
          const running = items.filter((op) => op.status === "running").length;
          return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: `turn ${collapsed ? "is-collapsed" : ""}`, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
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
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "turn-chevron", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "chevron", size: 12 }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "turn-label", children: [
                    "TURN ",
                    String(turn).padStart(2, "0")
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "turn-count", children: [
                    items.length,
                    " 项操作"
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "turn-summary", children: [
                    running > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "turn-running", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "spinner" }),
                      running
                    ] }),
                    errors > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "turn-errors", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "alert", size: 11 }),
                      errors
                    ] })
                  ] })
                ]
              }
            ),
            !collapsed && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
              meta?.prompt && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "turn-prompt", title: meta.prompt, children: [
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "prompt-mark", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "prompt", size: 13 }) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "prompt-text", children: meta.prompt })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "turn-ops", children: items.map((op) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
      operations.length > 0 && !atBottom && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "jump", onClick: () => scrollToLatest(true), children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "arrowDown", size: 12 }),
        "跳到最新"
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("footer", { className: "statusbar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `status-dot ${stats.running > 0 ? "is-live" : ""}` }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: stats.running > 0 ? "实时同步中" : "会话已连接" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "status-sep", children: "·" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { children: [
          operations.length,
          " 项操作"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "statusbar-spacer" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "statusbar-mono", children: "TRACE" })
      ] })
    ] }),
    settingsOpen && snapshot && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        "button",
        {
          type: "button",
          className: "scrim",
          "aria-label": "关闭设置",
          onClick: () => setSettingsOpen(false)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "settings", role: "dialog", "aria-label": "Trace 显示设置", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "settings-title", children: "显示设置" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "setting-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "setting-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "setting-label", children: "自动打开面板" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "setting-desc", children: "检测到操作时在右侧打开 Trace" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Switch, { checked: autoOpen, onChange: () => setAutoOpenPref(!autoOpen), label: "自动打开面板" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "setting-row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "setting-copy", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "setting-label", children: "自动跟随最新操作" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "setting-desc", children: "滚动到底部时跟随新事件与实时输出" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Switch, { checked: autoFollow, onChange: onToggleAutoFollow, label: "自动跟随最新操作" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "settings-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "settings-action", onClick: copySessionSummary, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "copy", size: 13 }),
            "复制 Markdown 摘要"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: "settings-action", onClick: collapseAll, children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Icon, { name: "chevron", size: 13 }),
            "折叠全部操作"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "settings-foot", children: "Trace 0.4.0 · 只读会话投影" })
      ] })
    ] }),
    toast && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "toast", role: "status", children: toast })
  ] });
}
function normalizeMode(value) {
  return value === "timeline" ? "timeline" : "track";
}
function TraceView({ sessions, sessionId: sessionId2 }) {
  const snapshot = useProjection(sessions, sessionId2);
  const [selection, setSelection] = (0, import_react4.useState)("auto");
  const [mode, setMode] = (0, import_react4.useState)(() => normalizeMode(readPref(PREF_MODE, "track")));
  const [autoFollow, setAutoFollow] = (0, import_react4.useState)(() => readPref(PREF_AUTO_FOLLOW, true));
  (0, import_react4.useEffect)(() => {
    const onPref = (event) => {
      if (event?.detail?.key === PREF_MODE) setMode(normalizeMode(event.detail.value));
      if (event?.detail?.key === PREF_AUTO_FOLLOW) setAutoFollow(event.detail.value === true);
    };
    const onStorage = (event) => {
      if (event.key === PREF_MODE) setMode(normalizeMode(event.newValue));
      if (event.key === PREF_AUTO_FOLLOW) setAutoFollow(event.newValue !== "false");
    };
    window.addEventListener(PREF_EVENT, onPref);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(PREF_EVENT, onPref);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  const requestedChildId = selection !== "auto" && selection !== "overview" && selection !== sessionId2 ? selection : null;
  const selectedSnapshot = useProjection(sessions, requestedChildId, { retain: requestedChildId !== null });
  const { list, agents } = useAgentUniverse(sessions, sessionId2, snapshot, requestedChildId, selectedSnapshot);
  const resolvedSelection = selection === "auto" ? agents.length > 1 ? "overview" : sessionId2 : selection;
  const effective = normalizeAgentSelection(resolvedSelection, sessionId2, agents);
  const focusedId = effective !== "overview" && effective !== sessionId2 ? effective : null;
  const onModeChange = (0, import_react4.useCallback)((nextMode) => {
    const next = normalizeMode(nextMode);
    setMode(next);
    writePref(PREF_MODE, next);
  }, []);
  const onToggleAutoFollow = (0, import_react4.useCallback)(() => {
    const next = !autoFollow;
    setAutoFollow(next);
    writePref(PREF_AUTO_FOLLOW, next);
  }, [autoFollow]);
  const onSelectAgent = (0, import_react4.useCallback)((nextSelection) => {
    setSelection(nextSelection);
  }, []);
  const agentBar = agents.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(AgentSwitcher, { agents, active: effective, onSelect: onSelectAgent }) : null;
  if (effective === "overview") {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      AgentOverview,
      {
        sessions,
        agents,
        mode,
        onModeChange,
        autoFollow,
        onToggleAutoFollow,
        active: effective,
        onSelectAgent
      }
    );
  }
  const focusedSnapshot = effective === sessionId2 ? snapshot : focusedId && focusedId === requestedChildId ? selectedSnapshot : null;
  if (mode === "track") {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      TrackView,
      {
        sessions,
        sessionId: effective,
        snapshot: focusedSnapshot,
        loadingNode: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LoadingView, {}),
        emptyState: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(EmptyState, { noMatch: false, onReset: () => {
        }, listening: true }),
        mode,
        onModeChange,
        autoFollow,
        onToggleAutoFollow,
        agentBar
      }
    );
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    TimelineView,
    {
      snapshot: focusedSnapshot,
      mode,
      onModeChange,
      autoFollow,
      onToggleAutoFollow,
      agentBar
    }
  );
}
function TraceTitle({ sessions, sessionId: sessionId2 }) {
  const snapshot = useProjection(sessions, sessionId2);
  const { agents } = useAgentUniverse(sessions, sessionId2, snapshot, null, null, { refresh: false });
  const running = agents.reduce((sum, agent) => sum + (agent.stats.running || 0), 0);
  const hasTeam = agents.length > 1;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "dsh-trace-title", style: { display: "inline-flex", alignItems: "center", gap: "5px", minWidth: 0 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: {
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      flex: "none",
      background: running > 0 ? "#e8a33d" : "var(--dsw-alias-label-tertiary, #8c919b)",
      boxShadow: running > 0 ? "0 0 0 2px rgba(232,163,61,.18)" : "none"
    } }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: [
      "Trace",
      running > 0 ? ` · ${running}` : hasTeam ? ` · ${agents.length}` : ""
    ] })
  ] });
}
function TracePanel(props) {
  const hostRef = (0, import_react4.useRef)(null);
  const [mount, setMount] = (0, import_react4.useState)(null);
  (0, import_react4.useEffect)(() => {
    const host = hostRef.current;
    if (!host) return void 0;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    let styleEl = shadow.querySelector("style[data-trace-style]");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.setAttribute("data-trace-style", "");
      styleEl.textContent = STYLES + TRACK_STYLES;
      shadow.appendChild(styleEl);
    }
    let mountEl = shadow.querySelector("[data-trace-mount]");
    if (!mountEl) {
      mountEl = document.createElement("div");
      mountEl.setAttribute("data-trace-mount", "");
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    "div",
    {
      ref: hostRef,
      className: "dsh-trace-host",
      style: {
        display: "block",
        width: "100%",
        height: "100%",
        minHeight: 0,
        minWidth: 0,
        flex: "1 1 auto",
        overflow: "hidden"
      },
      children: mount ? (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime3.jsx)(TraceView, { ...props }), mount) : null
    }
  );
}
function readAutoOpen() {
  return readPref(PREF_AUTO_OPEN, true);
}
function hasLiveToolCall(eventWindow) {
  const entries = eventWindow?.entries;
  if (!Array.isArray(entries)) return false;
  let inspected = 0;
  for (let index = entries.length - 1; index >= 0 && inspected < 200; index--, inspected++) {
    const entry = entries[index];
    if (entry?.type !== "transient" || entry.event?.type !== "assistant/live-chunk") continue;
    const chunk = entry.event?.data?.chunk;
    if (!chunk) continue;
    if (chunk.type === "tool-call-delta") return true;
    if (chunk.type === "block-start" && chunk.blockType === "tool-call") return true;
    if (chunk.type === "block-end" && chunk.block?.type === "tool-call") return true;
  }
  return false;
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
        title: () => "Trace",
        guide: [{
          id: "trace-operations",
          order: 60,
          title: () => "Trace",
          description: () => "实时查看命令、文件与代码操作"
        }]
      }));
      add(slots.inject("sidebar.right.pane.tab", () => slots.register({
        name: "sidebar.right.pane.tab",
        key: TAB_ID,
        inject: (sessionId2) => ({ sessionId: sessionId2, sessions })
      }, TracePanel)));
      add(slots.inject("sidebar.right.pane.tab.title", () => slots.register({
        name: "sidebar.right.pane.tab.title",
        key: TAB_ID,
        inject: (sessionId2) => ({ sessionId: sessionId2, sessions })
      }, TraceTitle)));
      let disposed = false;
      let stopFace = null;
      let stopEvents = null;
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
        if (stopEvents) {
          try {
            stopEvents();
          } catch {
          }
          stopEvents = null;
        }
        if (retryTimer) {
          window.clearTimeout(retryTimer);
          retryTimer = null;
        }
      };
      const openIfReady = (sessionId2, face, source) => {
        if (disposed || !sessionId2 || opened.has(sessionId2) || !readAutoOpen()) return;
        const value = face.getSnapshot?.();
        const hasOperations = Boolean(value && Array.isArray(value.operations) && value.operations.length > 0);
        const hasLiveCall = Boolean(source?.getSnapshot && hasLiveToolCall(source.getSnapshot()));
        if (hasOperations || hasLiveCall) {
          opened.add(sessionId2);
          if (sidebarRight.mounted.getSnapshot() === sessionId2) {
            sidebarRight.openTab(TAB_KIND);
          }
        }
      };
      const attach = (sessionId2) => {
        clearFace();
        currentSession = sessionId2;
        if (disposed || !sessionId2) return;
        const binding = sessions.binding(sessionId2);
        if (!binding) {
          retryTimer = window.setTimeout(() => {
            if (!disposed && currentSession === sessionId2) attach(sessionId2);
          }, 450);
          return;
        }
        const face = binding.session.projections.faceOf(PROJECTION_KEY);
        const source = binding.session.eventSource ?? null;
        const sync = () => openIfReady(sessionId2, face, source);
        stopFace = face.subscribe(sync);
        stopEvents = source?.subscribe ? source.subscribe(sync) : null;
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
    }, "dsh-trace: sidebar page and auto-open");
  });
}

    return module.exports;
  },
});
