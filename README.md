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
- **`SupportDetails.getWebGLRendererInfo`**: added static V13.351 GPU renderer helper on `SupportDetails`.
- **`ClientSettings._SettingConfig.choices`**: allowed numeric keys (`CreateData extends string | number`) matching core `"core.performanceMode"` and custom numeric choice settings.
- **`AllHooks["error"]` & `Hooks.GetApplicationV2ContextOptions`**: widened `error` hook listener to `(location: string, err: Error, data: Record<string, unknown>) => void`, added `"Hooks.#call"` to `ErrorCallbackParameters`, and changed `GetApplicationV2ContextOptions` controls to `ContextMenu.Entry<HTMLElement>[]` (`{ jQuery: false }` in V13 `ApplicationV2`).
- **`PIXI.UPDATE_PRIORITY.LOW` & `UTILITY`**: fixed sign typos from `25`/`50` to `-25`/`-50` matching Foundry's bundled `pixi.js`.
- **`Game#keybindings`**: typed synchronously initialized `ClientKeybindings` (available during `"init"` hook where `register()` must run).
- **`ApplicationV2#_prePosition` & `#_onPosition`**: corrected parameter type from `DeepPartial<RenderOptions>` to `ApplicationV2.Position`.
- **`Sidebar#popouts`**: corrected value type from `Sidebar` to `AbstractSidebarTab.Any`.
- **`DeepPartial` & `DeepInexactPartial`**: treated DOM `Node` as a leaf type so `HTMLDivElement` passes cleanly to `DialogV2`.

## Packaging & pnpm Compatibility

- Replaced upstream GitHub-hosted Pixi forks with official npm registry `pixi.js@7.4.3` and `@pixi/particle-emitter@5.0.8` so `pnpm 11` installs cleanly without triggering `ERR_PNPM_EXOTIC_SUBDEP`.
- Dropped the redundant `@pixi/basis` dependency (inlining `[void, void]` in `TextureLoader.InitializeBasisTranscoderReturn`) to avoid its global `Window.BASIS` collision with `pixi-basis-ktx2`.
- Explicitly declared previously implicit direct dependencies (`@codemirror/lint`, `@codemirror/state`, `@pixi/core`, `@pixi/display`, `@pixi/events`, `@pixi/utils`) for strict `pnpm` `node_modules` isolation.
- Added a `pnpm-workspace.yaml` override (`"@types/earcut": "^3.0.0"`) for strict self-typechecking without `skipLibCheck`.

## Installation

```sh
pnpm add -D github:5esimforall/fvtt-types-v13#v13.351.1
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
