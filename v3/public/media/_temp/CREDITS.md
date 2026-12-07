# Temporary image credits

Rebuilt 2026-12-04 per `codex/DIRECTION.md` section 0. All art-supply, paintbrush, vinyl and printing-press photographs were removed. No stock photographs remain, and nothing was downloaded from a photo library.

## 1. Captures of the owner's own live projects

| Local file | Source | Notes |
|---|---|---|
| `bliss/cover.jpg` | [Bliss live demo](https://bliss-cmmx.onrender.com/) · Playwright capture | Kept from M3 |
| `bliss/shot-01.png` | [Bliss live demo](https://bliss-cmmx.onrender.com/) · Playwright capture, 2026-12-04 | Landing page. Search results need a login, so none were captured |
| `bliss/thumb-01.jpg` to `thumb-48.jpg` | The first 48 distinct photographs shown on the Bliss demo landing page, each rendered alone at 640 × 480 and captured with Playwright on 2026-12-04 | `thumb-17` is cropped to exclude a person. **TODO(owner):** confirm where the Bliss demo photographs come from and that they may be shown here. If not, swap them for your own photos |
| `compparity/cover.jpg` | [CompParity live demo](https://comp-parity-main.vercel.app/) · Playwright capture | Kept from M3 |

## 2. Generated from project facts (`npm run media:temp`, script `scripts/temp-art.mjs`)

Drawn from `codex/PORTFOLIO_PLAN.md` section 9 only. Each image carries its own label (ILLUSTRATION, SCRIPTED DEMO, or the diagram name). No numbers appear that are not in the content bible.

| Local file | What it shows |
|---|---|
| `trueflood/cover.jpg` | River level crossing a threshold, rule fires. Illustrative series, not gauge data |
| `trueflood/shot-01.png` | ESP32 → MQTT → Flask + SQLite → rules → alerts; Random Forest advises. F1 0.90, recall 99%, baseline 0.85 |
| `fedsentry/cover.jpg` | Five clients, client 3 label-flipped, rejected by robust aggregation. No figures |
| `fedsentry/shot-01.png` | LightGBM triage → three-stream federated network → open-set gate; FedAvg, FedProx, FedAvgM, DP noise |
| `studymind/cover.jpg` | PDF → 500-character chunks → MiniLM + BM25 → RRF top 3 → Llama 3.3 70B. Metric names only |
| `studymind/shot-01.png` | Scripted demo: answer threaded to a highlighted source line on p. 3. Text is drawn as bars |
| `lyra/cover.jpg` | Synthetic 84-bin spectrogram turning into a piano roll. Not model output |
| `lyra/shot-01.png` | CQT → CNN → BiLSTM → attention → 88 keys. F1 0.53, precision 0.67 (validation) |
| `dithering/cover.jpg`, `shot-01.png` | Bayer 4×4, Floyd–Steinberg and Atkinson computed on one procedural source |
| `ozilly/cover.jpg` | Cosine-similarity matrix and 18 empty poster slots. No real posters |
| `primetrade/cover.jpg` | CLI → Pydantic → order services → Binance Futures Testnet |
| `devos/cover.jpg` | Task, note and focus-session graph; Express API, Neo4j, Cypher |
| `ocr-glasses/cover.jpg` | Camera frame with EXIT in English, Hindi and Malayalam; OpenCV → PaddleOCR → FastText → speech |
| `honors/01.jpg` | Type card: 1st place, Hack Day Amaravati, team ACDC. Event photo TODO(owner) |
| `interests/interest-01` to `05/01.jpg` | Neutral dither fields. Captions stay TODO(owner) |
| `me/portrait.jpg` | Atkinson dither field marked "Portrait · TODO(owner)". Not a face |
| `me/avatar.png` | "YK" monogram |

Fonts in the generated images: Barlow Condensed and Source Sans 3 (SIL OFL, already in the project), Courier New and Nirmala UI (system fonts, rendered to pixels only).
