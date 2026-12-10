# JetCore Hero Slider — Drop-in Screenshots

Drop your real Android app screenshots into this folder (`v2/screenshots/`) using the filenames below.
The slider automatically detects them and replaces the built-in preview UI inside the phone frames as soon as the files exist.

## Expected Filenames

| Slide | App | Left (Primary Phone) | Right (Secondary Phone) |
|---|---|---|---|
| 1 | **Tresorex** | `tresorex-1.png` | `tresorex-2.png` |
| 2 | **BrainClear** | `brainclear-1.png` | `brainclear-2.png` |
| 3 | **CertLynx** | `certlynx-1.png` | `certlynx-2.png` |
| 4 | **WasserTracker** | `wassertracker-1.png` | `wassertracker-2.png` |

## Tips for Best Results

- **Aspect ratio:** Standard tall Android portrait screenshots (~9:19.5, e.g. `1080 × 2340` or `1440 × 3120`) fit edge-to-edge cleanly.
- **Partial replacement works:** You can add just one screenshot (e.g. `tresorex-1.png`) and the other phone will keep showing its built-in fallback preview until you add `-2.png`.
- **No code edits needed:** Just save the PNGs here and reload `v2/index.html`.
