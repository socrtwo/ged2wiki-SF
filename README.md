<!--MODERNIZED:v1-->
# Ged2wiki

> Migrated from SourceForge via SF2GH Migrator

[![Live page](https://img.shields.io/badge/live-page-ff2e93?style=for-the-badge)](https://socrtwo.github.io/ged2wiki-SF/)
[![Releases](https://img.shields.io/github/v/release/socrtwo/ged2wiki-SF?style=for-the-badge&color=7c3aed)](https://github.com/socrtwo/ged2wiki-SF/releases)
[![License](https://img.shields.io/github/license/socrtwo/ged2wiki-SF?style=for-the-badge&color=22d3ee)](https://github.com/socrtwo/ged2wiki-SF/blob/main/LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/socrtwo/ged2wiki-SF?style=for-the-badge&color=34d399)](https://github.com/socrtwo/ged2wiki-SF/commits)

🌐 **Live:** https://socrtwo.github.io/ged2wiki-SF/  
📦 **Downloads:** [Releases](https://github.com/socrtwo/ged2wiki-SF/releases)  
📂 **Source:** [socrtwo/ged2wiki-SF](https://github.com/socrtwo/ged2wiki-SF)

---

[![Release](https://img.shields.io/github/v/release/socrtwo/ged2wiki-SF)](https://github.com/socrtwo/ged2wiki-SF/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Build](https://github.com/socrtwo/ged2wiki-SF/actions/workflows/build.yml/badge.svg)](https://github.com/socrtwo/ged2wiki-SF/actions/workflows/build.yml)

Convert standard GEDCOM genealogy files into Wikipedia/Wikimedia
[`{{familytree}}`](https://en.wikipedia.org/wiki/Template:Family_tree)
template markup &mdash; entirely in your browser. No server, no upload, no
tracking.

**Language:** JavaScript (browser) &nbsp;|&nbsp; **License:** MIT

## Features

- Reads standard GEDCOM 5.5 genealogy files
- Outputs Wikipedia `{{familytree}}` template markup
- Handles multi-generation structures, marriages, and siblings
- 100% client-side &mdash; works offline after the first load
- Installable as a Progressive Web App (PWA) on Android, iOS, ChromeOS,
  and desktop
- Distributed as unsigned downloads for Windows, macOS, Linux, ChromeOS,
  Android, iOS, and Web

## Downloads

Grab the latest unsigned build for your platform from
[**Releases**](https://github.com/socrtwo/ged2wiki-SF/releases/latest), or use
the direct links below:

| Platform | Download | Launcher |
|----------|----------|----------|
| Web      | [`gedcom2wiki-web-v2.1.1.zip`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-web-v2.1.1.zip)           | open `index.html`           |
| Windows  | [`gedcom2wiki-windows-v2.1.1.zip`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-windows-v2.1.1.zip)   | `launch.bat`                |
| macOS    | [`gedcom2wiki-macos-v2.1.1.zip`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-macos-v2.1.1.zip)       | `launch.command`            |
| Linux    | [`gedcom2wiki-linux-v2.1.1.tar.gz`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-linux-v2.1.1.tar.gz) | `launch.sh` + `.desktop`    |
| ChromeOS | [`gedcom2wiki-chromeos-v2.1.1.zip`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-chromeos-v2.1.1.zip) | PWA (install from Chrome)   |
| Android  | [`gedcom2wiki-android-v2.1.1.zip`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-android-v2.1.1.zip)   | PWA (Add to Home Screen)    |
| Termux   | [`gedcom2wiki-termux-v2.1.1.tar.gz`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-termux-v2.1.1.tar.gz) | `install.sh`, then `gedcom2wiki` |
| iOS      | [`gedcom2wiki-ios-v2.1.1.zip`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/gedcom2wiki-ios-v2.1.1.zip)           | PWA (Add to Home Screen)    |

Checksums: [`SHA256SUMS.txt`](https://github.com/socrtwo/ged2wiki-SF/releases/download/v2.1.1/SHA256SUMS.txt)

## Quick start

### Use it online

Open [`index.html`](index.html) in any modern browser and pick a `.ged`
file &mdash; that's it.

### Install as a desktop app (Windows / macOS / Linux)

1. Download the archive for your platform from the
   [latest release](https://github.com/socrtwo/ged2wiki-SF/releases/latest).
2. Extract it.
3. Double-click the launcher:
   - **Windows:** `launch.bat`
   - **macOS:** `launch.command` &mdash; first run only: right-click
     &rarr; Open &rarr; Open (Gatekeeper blocks unsigned apps by default).
   - **Linux:** `./launch.sh` (or open `index.html` directly).

The launcher opens `index.html` in your default browser.

### Install on Android / iOS

1. Download the Android or iOS archive and extract it.
2. Host the folder on any HTTPS static host &mdash;
   [GitHub Pages](https://pages.github.com/), Netlify, Cloudflare Pages,
   Vercel, S3, or any web server. Locally: `python3 -m http.server 8080`
   works for testing.
3. Open the URL on your phone.
4. Use the browser's **"Add to Home Screen"** option to install as a PWA.

### Install on Android with Termux (command line)

For a no-browser option, the Termux bundle adds a `gedcom2wiki` command.
Install Termux from [Google Play](https://play.google.com/store/apps/details?id=com.termux)
(actively updated; last seen Oct 2026) or from
[F-Droid](https://f-droid.org/packages/com.termux/) (last seen May 2025).
Pick one source and don't mix them, since the builds use different signing
keys. Then:

```bash
termux-setup-storage                     # once: lets Termux read your files
tar -xzf ~/storage/shared/Download/gedcom2wiki-termux-v2.1.1.tar.gz
cd gedcom2wiki-termux-v2.1.1 && ./install.sh
gedcom2wiki ~/storage/shared/Download/family.ged -o ~/storage/shared/Download/tree.txt
```

The same CLI works anywhere Node.js runs: `node gedcom2wiki-cli.js family.ged`.

### Install on ChromeOS

Open the live app at https://socrtwo.github.io/ged2wiki-SF/ in Chrome and
click the install icon in the address bar (or menu &rarr; *Install
gedcom2wiki*). The ChromeOS download archive contains the same PWA plus
`INSTALL-CHROMEOS.txt` with step-by-step instructions, including how to
run it directly from the extracted folder without installing.

## Usage

1. Click **Load sample** or select a `.ged` file.
2. The converted wiki markup appears in the output panel.
3. Click **Copy output** or **Download .txt** and paste the result into
   any Wikimedia-compatible wiki article.

## Programmatic use

The converter is a UMD module &mdash; it works in both browsers and Node.

```js
// Node
const fs = require('fs');
const gedcom2wiki = require('./gedcom2wiki.js');
const text = fs.readFileSync('family.ged', 'utf8');
const { output, warning, individualCount, familyCount } = gedcom2wiki(text);
console.log(output);
```

```html
<!-- Browser -->
<script src="gedcom2wiki.js"></script>
<script>
  const { output } = gedcom2wiki(gedcomText);
</script>
```

## Project layout

| File                      | Purpose                                  |
| ------------------------- | ---------------------------------------- |
| `index.html`              | Main app UI                              |
| `gedcom2wiki.js`          | GEDCOM &rarr; wiki conversion engine     |
| `manifest.webmanifest`    | PWA manifest                             |
| `sw.js`                   | Service worker for offline use           |
| `icon.svg` / `icon-*.png` | App icons                                |
| `gedcom2wiki-cli.js`      | Command-line interface (Termux bundle)   |
| `sample.ged`              | Example GEDCOM input                     |
| `tests/`                  | Test suite (`node tests/run.js`) and fixtures |
| `build-releases.sh`       | Build all eight platform distributions   |
| `releases/`               | Prebuilt unsigned distribution archives  |

## Tests

```bash
node tests/run.js
```

No dependencies needed. The suite compares the converter's output against
golden files generated by the **original PHP converter** (so the JavaScript
port must match it exactly) and covers edge cases: multiple marriages, CRLF
line endings, lowercase tags, ancestry cycles, wide families, empty input,
and files with no family links. It runs in CI on every push and before every
release.

Input problems are reported rather than crashing: a file with no `INDI`
records raises a clear error, and a file whose people aren't linked to any
family returns a warning instead of a silently empty tree.

## Build distributions locally

```bash
./build-releases.sh v2.1.1   # or just ./build-releases.sh for the default version
```

Produces all eight platform bundles in `releases/`:

- `gedcom2wiki-web-v2.1.1.zip`
- `gedcom2wiki-windows-v2.1.1.zip`
- `gedcom2wiki-macos-v2.1.1.zip`
- `gedcom2wiki-linux-v2.1.1.tar.gz`
- `gedcom2wiki-chromeos-v2.1.1.zip`
- `gedcom2wiki-android-v2.1.1.zip`
- `gedcom2wiki-termux-v2.1.1.tar.gz`
- `gedcom2wiki-ios-v2.1.1.zip`

All archives are **unsigned**. On macOS and Windows you may need to
allow the launcher explicitly on first run.

## Publish a new release

1. Bump the default version in `build-releases.sh` (or pass the tag as an
   argument, e.g. `./build-releases.sh v2.2`) and commit.
2. Go to **Actions &rarr; Release gedcom2wiki &rarr; Run workflow**.
3. Enter the tag (e.g. `v2.1.1`) and click **Run workflow**.

The workflow smoke-tests the converter, builds all eight archives,
computes SHA-256 checksums, generates release notes, and publishes a
GitHub Release with the archives attached.

## History

- Originally hosted on [SourceForge](https://sourceforge.net/projects/ged2wiki/)
  as a PHP web service that required a server.
- **v2.0** (2026): rewritten in client-side JavaScript so the same code
  runs as a static web app, an offline-capable PWA, and as unsigned
  launchers for every major platform. Output is byte-for-byte identical
  to the original PHP on the bundled `sample.ged`.
- **v2.1** (2026): added a ChromeOS distribution
  (`gedcom2wiki-chromeos-v2.1.zip`), completing coverage of all seven
  platforms; `build-releases.sh` now accepts the version tag as an
  argument.
- **v2.1.1** (2026): fixed a port bug that silently dropped the spouse in a
  second marriage (the original PHP handled it); inputs that crashed the
  converter (empty files, ancestry cycles, lowercase tags) are now handled;
  added a test suite checked against the original PHP's output; added a
  Termux (Android command line) bundle with a `gedcom2wiki` command.

## License

MIT License &mdash; see [LICENSE](LICENSE).

---

## 📜 SourceForge heritage

This project originated on **SourceForge** before being migrated to GitHub. The legacy SourceForge entry, if still available, can be searched at:

🔗 https://sourceforge.net/projects/ged2wiki/

The repository here at `socrtwo/ged2wiki-SF` is the canonical, actively-maintained home. All future updates, issue tracking, and releases happen on GitHub.

## 🛠️ Contributing

Issues and pull requests are welcome at [https://github.com/socrtwo/ged2wiki-SF/issues](https://github.com/socrtwo/ged2wiki-SF/issues).

## 📝 License

See the [LICENSE](https://github.com/socrtwo/ged2wiki-SF/blob/main/LICENSE) file in this repository. If no license file is present, the project is shared as-is for reference and personal use; please contact the maintainer for other use cases.

---

*Maintained by [@socrtwo](https://github.com/socrtwo)*