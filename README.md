# GitHub for bb

[![Theme checks](https://github.com/jtreminio/bb-github/actions/workflows/theme.yml/badge.svg)](https://github.com/jtreminio/bb-github/actions/workflows/theme.yml)

A light and dark theme for bb inspired by the GitHub appearance in Codex.
One installation covers both modes. bb follows your existing appearance preference.

## Install

Run these commands on the machine hosting bb. They require Git and the bb CLI.
If you already have a folder named `codex-github`, back up any customizations first.

### macOS and Linux

```sh
git clone https://github.com/jtreminio/bb-github.git "$(bb theme dir)/codex-github"
bb theme set codex-github
bb theme show
```

### Windows PowerShell

```powershell
$theme = Join-Path (bb theme dir) 'codex-github'
git clone https://github.com/jtreminio/bb-github.git $theme
bb theme set codex-github
bb theme show
```

Alternatively, [download the ZIP](https://github.com/jtreminio/bb-github/archive/refs/heads/main.zip).
Extract it and rename the inner folder to `codex-github` under the directory printed by
`bb theme dir`. Check that `theme.css` sits directly inside `codex-github`, then run
`bb theme set codex-github`.

The output of `bb theme show` should include `bb:codex-github:dark / bb:codex-github:light`.
To update a cloned installation, run `git pull --ff-only` inside its directory and
reapply the theme. Run `bb theme reset` to return to bb's default appearance.

## How closely does it match Codex?

The reference was Codex 26.715.21425 with GitHub selected for both modes
and a 16px text and code preference. Both syntax files match the complete
parsed GitHub Default themes in that build, including all 49 token rules per mode.
[theme.json](theme.json) tells bb which file to load for each mode.

| Color | Light | Dark |
| --- | --- | --- |
| Canvas | `#ffffff` | `#0d1117` |
| Text | `#1f2328` | `#e6edf3` |
| Accent | `#0969da` | `#1f6feb` |
| Additions | `#1a7f37` | `#3fb950` |
| Deletions | `#cf222e` | `#f85149` |

These colors match the reference settings. Secondary surfaces, borders and
hover states are adapted for bb. bb retains its layout, integrated terminal
font and 18px source rows. The theme targets 16px base text, 16px source
and 15px diffs at default zoom. The source and diff overrides rely on bb's
current wrapper classes and may need adjustment after bb updates.

The theme uses the operating system's UI font and local monospace fallbacks.
No fonts are bundled. Font metrics and line wrapping vary across systems.
Chrome selected these fonts on the machines tested.

| Platform | UI | Source and diffs |
| --- | --- | --- |
| macOS | San Francisco | Menlo |
| Windows Server 2025 | Segoe UI | Consolas |
| Ubuntu | DejaVu Sans | Liberation Mono |

## Verification

[Chrome checks](https://github.com/jtreminio/bb-github/actions/workflows/theme.yml)
exercise both modes on Windows, Ubuntu and macOS. A small HTML fixture checks
the palette, syntax files, font sizes and fixed-width rendering and logs the
actual fonts. It does not run the full bb desktop app.

To repeat the checks locally with Node.js and Chrome installed, run

```sh
npm install --no-save --no-package-lock --ignore-scripts playwright-core@1.56.1
node test.mjs
```

## License

[MIT](LICENSE). See [third-party notices](ATTRIBUTIONS.md) for Primer and Shiki.
This is an independent community theme.
