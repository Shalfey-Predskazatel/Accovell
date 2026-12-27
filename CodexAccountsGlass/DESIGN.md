# Visual direction and interface architecture

## Direction

Codex Accounts is a Windows desktop dashboard for choosing an account with
enough usage left and checking the active Codex route. Use Tauri 2 with React,
TypeScript, Framer Motion, and handcrafted CSS. Keep account storage, OAuth,
usage polling, switching, the local route, and backup encryption in Rust.

The visual direction takes cues from CleanMyMac X's polished macOS utility
surfaces: layered graphite, crisp type, generous spacing, luminous violet and
pink accents, and restrained motion. Use a circular quota meter as the
dashboard's signature visual. The supplied screenshots inform proportions and
interaction, not exact styling. Keep the interface recognizable as Codex
Accounts; use violet and pink for primary actions, amber for caution, and coral
for errors. Avoid grain overlays and always-running decorative animations; use
motion to explain updates and account reordering.

The account list answers “which profile has the most room?”. The session panel
answers “which profile and route is Codex using?”. The activity panel explains
recent checks and changes. Every panel should earn its space by answering one
of those questions.

The Windows app, tray, and installer use the connected-profile mark from the
author's Accovell kit. Codex Accounts keeps its product name and violet glass
surfaces in both themes.

## Color and type

| Role | Value | Use |
| --- | --- | --- |
| Window background | `#100A18` | Deep violet graphite base |
| Surface | `#21122F` | Header and working panels |
| Raised surface | `#2D1B40` | Buttons and inactive account cards |
| Border | `rgba(244, 220, 255, .14)` | Quiet panel and control separation |
| Primary text | `#F8EFFC` | Account identity and key values |
| Muted text | `#CDB9D4` | Labels, reset times, and helper copy |
| Violet | `#D799FF` | Selected account, healthy usage, and primary action |
| Pink | `#FFB9ED` | Highlights and theme accents |
| Blue | `#84B7CC` | Secondary status and information |
| Amber | `#EFC36F` | Low usage and upcoming reset |
| Coral | `#EF9283` | Errors and destructive actions |

- Keep the account email and remaining percentage as the first things the eye
  finds in each card. Keep the current-account marker distinct from the plan.
- Use one size scale: 25–37 px for headings, 14 px for body text, and
  10–12 px for secondary labels. Reserve monospace for short technical labels,
  timestamps, and interval values.
- Use 8 px spacing increments for repeated content, 10 px card spacing, and
  9–16 px corner radii. Give primary actions a visible fill and destructive
  controls a clear icon and hover state.
- Use status color with text labels. Quota colors supplement the percentage and
  never carry the only meaning.

## Layout and motion

- At 820 px and wider, put the independently scrolling account list to the
  left of the session and activity panels. Keep the profile overview above
  the list. Account rows size to their content, with a stacked quota badge and
  footer on narrow cards.
- Keep compact top-right controls for refresh, backups, application settings,
  sound, theme, visual effects, and shared Codex settings. Add-account remains
  next to the account heading, where it is easy to find.
- Keep the empty-account state useful: explain that sign-in uses the official
  Codex login and show the add-account action without invented sample data.
- Animate quota bars when fresh usage arrives and briefly mark accounts whose
  order changed. Use short fades for window transitions. Keep one slow orbit in
  the summary card; avoid repainting the rest of the screen while idle.
- Use repeatable press timings and small, action-specific icon movements.
  For instance, refresh rotates and account switching points forward. Keep a
  stable pitch and rhythm per sound cue, with a soft attack and decay.
- Keep the default usage check at 60 seconds and let the configured interval
  control the refresh loop independently from visual animation.
- Cards that share a grid row must have the same outer height. Align each card's
  avatar, remaining-quota badge, quota rows, and footer actions to the same
  baselines. Reserve a consistent compact header area so longer email or plan
  metadata cannot push the quota rows down. In two- and three-column modes,
  identify the active account with its avatar status dot and selected action;
  omit the redundant text pill when it would steal room from the email.
- Animate at the display's normal compositor cadence through CSS and
  requestAnimationFrame. Do not add a timer-driven animation loop. Suspend
  native glass and decorative motion while the window is hidden; keep it active
  while the window is visible behind other windows.
- The current Tauri window opens at 1100 by 700 px and permits resizing down to
  820 by 600 px (`src-tauri/tauri.conf.json`). Keep the dashboard usable across
  that range and at full-screen sizes. Verify the account list, empty state,
  error state, settings overlays, and tray restore at normal and minimum window
  sizes before packaging.

## Patterns from GitHub references

The repositories below were reviewed as design and implementation references;
none is treated as a safety guarantee or copied wholesale. Their README files
and behavior can change independently of this project.

- [Switchy](https://github.com/registered2nd/switchy) and
  [CC Switch](https://github.com/farion1231/cc-switch) informed the choice to
  keep saved profiles, settings, and request routing as separate concerns.
- [codex-lb](https://github.com/Soju06/codex-lb),
  [CodexBar for Windows](https://github.com/ZyyoungM/Codexbar-win), and
  [QuotaCrew](https://github.com/erkanpulat/codex-quotacrew) informed the
  account-usage overview and compact profile list. Their quota-routing or
  continuation behavior is not an implementation requirement for this app.
- [codex-account-switcher](https://github.com/JJLiebig/codex-account-switcher),
  [Vaguul's Windows switcher](https://github.com/vaguul/codex-account-switcher-windows),
  and [codex-switcher](https://github.com/tsuyoshi-otake/codex-switcher) were
  useful references for explicit profile selection, process boundaries, and
  local credential storage. The current app keeps its own DPAPI vault and does
  not overwrite live credentials while a request is in progress.
- [Codex Switch](https://github.com/Gaebabi/codex-switch) and
  [codex-multi-auth](https://github.com/ndycode/codex-multi-auth) were reviewed
  for local routing and diagnostics. This app changes the active profile after
  a confirmed quota response only when another profile has verified positive
  usage and a rankable recovery time. It does not replay the stopped request.

A quota response is returned without resending the request. The app selects an
available profile with the soonest known quota recovery for subsequent
requests, and shows the affected profile and reset information. Existing
response chains remain attached to their original profile. This is a product
boundary, not a claim that any third-party tool or account is policy-approved.

The UI translates CleanMyMac X's graphite surfaces, violet-pink accent, soft
luminous focus, clear status color, and circular centerpiece into quota
monitoring. When enabled, the native Windows 11 Mica or Windows 10 blur
backdrop sits behind translucent surfaces; an opaque theme remains the
fallback if the operating system does not support the material. It keeps the
requested single-screen account list and top-right actions rather than
importing CleanMyMac's unrelated navigation or cleaning flows.

## Windows runtime and delivery

The current UI uses Tauri 2 with React and runs on WebView2. This is the
implementation that produced the closest visual match to the requested
CleanMyMac X direction while keeping application logic in Rust. WebView2 is a
Windows runtime dependency. The user-facing installer uses the Tauri/WebView
screen in `src-tauri/src/installer.rs` and `src/App.tsx`, launched by the silent
NSIS transport wrapper in `installer/CodexAccounts.nsi`. Build that wrapper with
`installer/build.ps1` after building the app. The separate default NSIS Setup
generated by `npm run tauri build` does not launch the branded `--installer`
screen and is not the current distributable. Old XML themes and the DuiLib
prototype are not used by this Tauri installer flow.
