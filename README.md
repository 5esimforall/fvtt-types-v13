# fvtt-types-v13

Maintained TypeScript type definitions targeting **Foundry VTT v13.351**.

## Upstream Origin & License

Forked from [`League-of-Foundry-Developers/foundry-vtt-types`](https://github.com/League-of-Foundry-Developers/foundry-vtt-types) at commit `f21275a93f8bfbea3e193baa92352970e1b094ec` (the final V13 commit before V14 development on upstream `main`), under the [MIT License](./LICENSE).

## Foundry V13.351 Fixes & Additions

- **`getJournalEntryContextOptions` hook** (`Hooks.HookConfig`): added the actual V13.351 `DocumentDirectory` hook name (`get${this.documentName}ContextOptions`), deprecating the misnamed `getJournalContextOptions`.
- **`GetHeaderControlsApplicationV2` hook** (`Hooks.GetHeaderControlsApplicationV2`): fixed `controls` parameter from `HeaderControlsEntry` to `HeaderControlsEntry[]`.
- **`ApplicationV2.HeaderControlsEntry.onClick`**: added the optional `onClick` click handler property supported by Foundry V13.351.
- **`DocumentDirectory#collection`**: added `get collection(): Configuration["collection"]`.
- **`ChatLog#notify` & `ChatLog#renderBatch`**: typed public V13.351 `ChatLog` methods and `ChatLog.NotifyOptions`.

## Packaging & pnpm Compatibility

- Replaced upstream GitHub-hosted Pixi forks with official npm registry `pixi.js@7.4.3` and `@pixi/particle-emitter@5.0.8` so `pnpm 11` installs cleanly without triggering `ERR_PNPM_EXOTIC_SUBDEP`.
- Dropped the redundant `@pixi/basis` dependency (inlining `[void, void]` in `TextureLoader.InitializeBasisTranscoderReturn`) to avoid its global `Window.BASIS` collision with `pixi-basis-ktx2`.
- Explicitly declared previously implicit direct dependencies (`@codemirror/lint`, `@codemirror/state`, `@pixi/core`, `@pixi/display`, `@pixi/events`, `@pixi/utils`) for strict `pnpm` `node_modules` isolation.
- Added a `pnpm-workspace.yaml` override (`"@types/earcut": "^3.0.0"`) for strict self-typechecking without `skipLibCheck`.

## Installation

```sh
pnpm add -D github:5esimforall/fvtt-types-v13#v13.351.0
```

Configure `tsconfig.json`:

```json
{
  "compilerOptions": {
    "types": ["fvtt-types"],
    "target": "ES2023",
    "lib": ["ES2023", "DOM"],
    "allowJs": true,
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true
  }
}
```

## Verification

```sh
pnpm run typecheck
```
