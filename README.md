# mindcortex

A second-brain visualizer. Every note (or AI chat message) is a glowing dot on a black canvas, and the
dots morph between 16 layouts: Anatomy (brain), Grid, Ribbon, Wheel, Spheres, Strata, Clusters, Folders,
Stream, Chord, Clock, Calendar, Waves, Columns, Bars and Ranks.

Everything stays on your computer. No telemetry, no server, no account.

## Install (Windows)

Download `mindcortex_<version>_x64-setup.exe` from the
[Releases](../../releases) page and run it. It installs for your user only, no admin needed.
The installer is not code-signed yet, so Windows SmartScreen may warn you: choose
**More info → Run anyway**.

## Use

- **+ Add** imports `.md` / `.txt` notes, a folder of them, or your Claude chat export
  (the `.zip` or its `conversations.json`).
- **Write** adds a note by hand.
- Pick a layout in the panel, search with `/`, and press `1`–`9` or the arrow keys to switch layouts.

Notes are not saved between launches yet. That is the next thing on the list.

## Build from source

Needs [Node.js](https://nodejs.org) and [Rust](https://rustup.rs) (with the MSVC build tools on Windows).

```
npm install
npm start          # run in dev (tauri dev)
npm run build      # make the installer (tauri build)
```

The installer is written to `src-tauri/target/release/bundle/nsis/`.

Built with [Tauri 2](https://tauri.app). The whole UI is `index.html`.

## License

[MIT](LICENSE)
