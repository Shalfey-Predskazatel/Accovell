![Accovell — local account manager](assets/social-preview.png)

# Accovell

**English** · [Русский](README.ru.md) · [Support on Boosty](https://boosty.to/shalfey_predskazatel)

**A local Windows dashboard for Codex profiles.** Free to download.  
Product identity: **Accovell** · by **Shalfey Predskazatel**

[Download the latest release](https://github.com/Shalfey-Predskazatel/Accovell/releases/latest) · [Source code](https://github.com/Shalfey-Predskazatel/Accovell) · [Release notes](RELEASE-NOTES.md) · [Report an issue](https://github.com/Shalfey-Predskazatel/Accovell/issues)

Accovell brings Codex profile selection, usage information, shared settings, and a local request route together in one Windows app. Sign-in and quota information come from the official Codex CLI installed on your PC.

## What it does

- Add and manage multiple local Codex profiles.
- View the usage and reset information returned by Codex CLI.
- Choose a profile manually, or enable automatic selection for future requests after Codex explicitly reports an exhausted quota. The stopped request is not replayed, and existing response chains stay with the profile that started them.
- Change shared model, reasoning, approval, sandbox, and instruction settings.
- Use the system tray, refresh schedule, startup option, sounds, and app themes.
- Create user-selected backups. An export without a password contains OAuth credentials in plain text; protect it and never upload it to this repository.

### What's new

- Improved detection of the Codex CLI installed through Microsoft Store.
- Automatic selection accounts for an exhausted usage window even when the profile is still signed in.
- The dashboard shows the profile and time of the last routed request in this session.
- **Glass** is a separate experimental portable edition. It uses its own profile storage, local port and Codex home. Sign in separately and extract it to a different folder.

## Downloads

- [Windows x64 installer](https://github.com/Shalfey-Predskazatel/Accovell/releases/latest/download/CodexAccounts-r85-Setup-x64.exe)
- [Windows x64 portable build](https://github.com/Shalfey-Predskazatel/Accovell/releases/latest/download/CodexAccounts-Portable-x64.zip)
- [Glass · Windows x64 ZIP](https://github.com/Shalfey-Predskazatel/Accovell/releases/latest/download/CodexAccounts-Glass-Portable-x64.zip)
- [SHA-256](https://github.com/Shalfey-Predskazatel/Accovell/releases/latest/download/SHA256SUMS.txt)

The installer uses Microsoft's WebView2 bootstrapper if the runtime is missing and needs an internet connection for that step. The portable folder contains the app and WebView2 loader; Windows WebView2 Runtime must already be installed. See the release notes for the exact build contents.

## Requirements

- Windows 10 or 11, x64.
- The official Codex CLI installed and signed in for profile and usage operations.
- A compatible WebView2 Runtime.

Accovell stores its profiles on the local PC and uses Windows DPAPI for credential protection. Do not publish profile exports, app data, or personal Codex configuration.

## Source and build

[Codex Accounts](src-tauri/) · [Glass](CodexAccountsGlass/) · [Windows x64](BUILDING.md)

The repository includes the application source and installer source. See [BUILDING.md](BUILDING.md). Offline dependency caches from the private handoff bundle are not included.

## License

Original Accovell source code is licensed under the [MIT License](LICENSE). The license does not cover the product name, logos, artwork, or third-party components. Dependencies, fonts, and bundled installer assets retain their own terms; see [third-party notices](NOTICE.md) and the notices under `installer/third_party/`.

## Product name

Accovell is the product brand. The supplied r85 executable and installer still show **Codex Accounts** in some Windows UI labels.

## Independent project

Accovell is an independent community project and is not affiliated with or endorsed by OpenAI. Codex and OpenAI are referenced only to describe compatibility.
