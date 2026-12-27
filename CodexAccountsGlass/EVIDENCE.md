# Evidence guide — Codex Accounts r82

User-facing claims must match the state the local implementation can observe. A CSS rule or a file name does not prove runtime behavior or visual correctness.

| Claim | Implementation source | Safe wording / boundary |
| --- | --- | --- |
| Usage values, reset time, last refresh | `src-tauri/src/codex.rs`, `commands.rs`, `model.rs` | Show the values returned by the installed Codex CLI and the last local check time. |
| Manual/automatic profile mode | settings model and `src-tauri/src/core.rs`, `proxy.rs` | Automatic selection affects future requests only after a confirmed exhausted-quota response and a verified available profile. The failed request is not retried. |
| Existing response ownership | `src-tauri/src/proxy.rs` | Preserve response-chain ownership for the profile that started the chain. |
| Local Codex route | `src-tauri/src/codex_config.rs`, `proxy.rs` | Report connection based on saved route state; preserve and restore preexisting config values. |
| Startup setting | `src-tauri/src/storage.rs`, `desktop.rs` | Describe the current user's Windows Run setting, not a guarantee that Windows will start the app. |
| Local credential protection | `src-tauri/src/storage.rs` | Credentials are protected with Windows DPAPI on this machine; do not claim the DPAPI vault is portable across a Windows reinstall. |
| Export safety | backup code under `src-tauri/src` | An export without a password contains OAuth secrets in plaintext; password export is encrypted. |
| Release binary identity | root `BUILD-INFO.md` and `CHECKSUMS-SHA256.txt` | Hashes identify copied files; they do not prove the UI launched or the installer completed successfully. |
| Visual appearance | live WebView2 window and screenshots | Source CSS describes intent only. Do not call it visually verified without screenshots from the exact binary. |

The handoff includes application sources and prompts, not a backup of the user's whole Windows profile.
