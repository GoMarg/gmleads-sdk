# Changelog

## 3.0.0 (2026-07-30)

### ⚠️ Breaking Changes

- **Removed `identify` and `track` methods** from the SDK public API. These methods are no longer exposed on `GmLeads` or exported as named functions. Visitor identification and event tracking are now handled entirely by the widget itself.
- **Removed `on` and `off` methods** from the SDK public API. Event subscription is no longer available through the SDK. Widget lifecycle events are handled internally.
- **Removed `events.ts`** — the internal `EventEmitter` class and its dependency have been deleted.
- **Removed `GmLeadsEvents['identify']` and `GmLeadsEvents['track']`** type definitions from `types.ts`.
- **Removed `identify`, `track`, `on`, `off`** from the `GmLeadsInstance` interface.
- **Removed `debug` and `autoIdentify`** configuration options from `GmLeadsConfig`.

### What's Left

The SDK now exposes only three public APIs:
- `GmLeads.init(config)` — Initialize the widget
- `GmLeads.destroy()` — Tear down the widget
- `GmLeads.version` — Current SDK version string

### Migration from v2.x

1. Remove any calls to `GmLeads.identify()`, `GmLeads.track()`, `GmLeads.on()`, and `GmLeads.off()`.
2. Remove any imports of `identify`, `track`, `on`, `off` from `@gomarg/sdk`.
3. Remove `debug` and `autoIdentify` from your config object passed to `GmLeads.init()`.
4. Update your `package.json` dependency from `"@gomarg/sdk": "^2.1.1"` to `"@gomarg/sdk": "^3.0.0"`.