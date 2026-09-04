# E10 file type icons

Extracted from the user-owned Iconfont project `E10知识管理2.0` (project `3082363`) on 2026-07-27.

The original SVG geometry is preserved. The standalone SVG exports use values sampled from the current B2B foundation palette. The Upload component references these local SVG files directly; no external icon URL or hand-drawn fallback is used at runtime.

The Upload specimen displays all 15 icon categories. Runtime extension coverage is:

- `doc/docx` → `word`; `xls/xlsx/csv` → `excel`; `ppt/pptx` → `ppt`; `pdf` → `pdf`; `zip/rar/7z` → `zip`.
- `png/jpg/jpeg/gif/webp/svg` → `img`; `mp4/mov/avi/mkv/webm` → `video`; `mp3/wav/aac/flac/ogg/m4a` → `music`.
- `txt/md/rtf` → `text`; `url/webloc/link` → `link`; `vsd/vsdx` → `visio`; common source formats (`html`, `css`, `js`, `ts`, `json`, `py`, `go`, `java`, and peers) → `code`.
- Explicit semantic `fileType` values cover the existing `multimedia` and `folder` assets; unrecognised extensions always resolve to the local `default.svg` fallback.
