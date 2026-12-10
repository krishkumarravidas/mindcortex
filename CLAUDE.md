# mindcortex desktop

A second-brain visualizer. Every note (or AI chat message) is a glowing dot on a black canvas.
The dots morph between 16 layouts: Anatomy (brain), Grid, Ribbon, Wheel, Spheres, Strata, Clusters,
Folders, Stream, Chord, Clock, Calendar, Waves, Columns, Bars, Ranks.

## What exists now
- `index.html` is the whole web prototype: canvas renderer, layouts, panel, search, Ask box, import.
- The desktop shell is **Tauri 2 (Rust)** in `src-tauri/`. The page runs in Windows' WebView2.
  - `src-tauri/src/main.rs` opens the window. `src-tauri/tauri.conf.json` holds the window size,
    app id `com.mindcortex.desktop` and the NSIS installer settings (per-user install).
  - `src-tauri/icons/` is the app icon set (lime dots on black).
  - `scripts/prep-web.mjs` copies `index.html` and `node_modules/jszip/dist/jszip.min.js` into
    `build/web/` (JSZip goes to `build/web/vendor/`). Tauri embeds only that folder. Any new file the
    page needs must be added to the list in that script. Tauri refuses to embed a `node_modules` folder.
  - JSZip comes from npm (`jszip`) and loads from `vendor/jszip.min.js`, so import works offline.
- Run it: `npm install`, then `npm start` (= `tauri dev`). Build the installer with `npm run build`
  (= `tauri build`); it lands in `src-tauri/target/release/bundle/nsis/`. Needs Rust (rustup, MSVC).
- There is no Electron any more. Do not add it back.
- There is no demo data. The app starts empty (`loadDataset([])`) and shows a "No notes yet" message;
  layouts only run when there is at least one note. Import accepts `.md`, `.txt`,
  `conversations.json` or the Claude export `.zip`. Nothing is saved between launches.

## How index.html is organised (search for these names)
- `buildDataset` turns raw notes into typed arrays, links and buckets.
- `LAY.<name>` are the 16 layout functions. Each returns target x/y for every note plus labels and shapes.
- `frame` is the render loop. `parseChats` reads Claude exports. `ask` is the keyword Ask.
- A raw note looks like `{id, t (ms), folder, tag, words, title, body}`.

## Rules
- Everything stays local. No telemetry, no server, no account.
- Keep the look: black background, lime/green dots, monospace UI, no new colours without asking.
- Do not rewrite the layouts. Add to them.
- Keep 60 fps with 8,000 notes. Check before and after any render change.

## Build order (do one step at a time, run the app after each)
1. **Package it.** DONE for Windows: Tauri NSIS installer (about 1.2 MB), JSZip from npm.
   A Mac dmg is not done; Tauri can only build it on a Mac (`"targets": ["dmg"]` there).
2. **Save the data.** Store notes as one Markdown file per note in a folder under the app data
   directory (Tauri's `app_data_dir()`). Read and write the files in Rust and expose them to the page
   as Tauri commands. Load them on launch. Writing a note in the app must create a file. Edits become
   new versions, never overwrites.
3. **Live import of Claude Code sessions.** Watch `~/.claude/projects/**/*.jsonl`, turn each user
   message into a note (folder = project name), and add dots as they arrive. Watch the files in Rust
   (the `notify` crate) and push new notes to the page with Tauri events.
4. **Real Ask.** Keep the keyword search as the offline fallback. Add a settings field for an
   Anthropic API key, stored in the OS credential store (Windows Credential Manager, e.g. the
   `keyring` crate), never in the page. Make the API call from Rust. On Ask, send only the top 20
   matching notes plus the question, and show the answer with the cited notes highlighted as dots.
5. **Auto-tagging.** A background pass that gives each note a folder and tag using the same model,
   keeping the original text untouched and the machine's tags stored separately so you can correct them.
6. **Living files.** Notes that regenerate a summary when new matching notes arrive, citing their sources.
7. **MCP server.** Let Claude Code search and add notes to the record, behind an on/off switch in settings.

## Next prompt to paste into Claude Code
Read CLAUDE.md and index.html. Run `npm install` and `npm start` and confirm the window opens.
Then do build step 2 only and tell me what you changed.
