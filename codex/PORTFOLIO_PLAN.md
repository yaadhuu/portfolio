# Yadhu Krishna portfolio: creative brief

**RESOLVE. "Engineering is art."**

This is a brief, not a blueprint. Sections 3 and 5 to 9 are the ground rules. **The design is yours:** act as art director and creative developer, and decide.

`MASTER_PROMPT.md` is the prompt to paste. It runs the stages.

## 1. The goal
A highly designed, senior-designer-level portfolio that can stand next to Awwwards winners. It shows two things: **my interests and my projects.** It must also work for a recruiter with 40 seconds.

Awwwards weighs Design 40%, Usability 30%, Creativity 20%, Content 10%.

## 2. My taste
- **I like dither, but it is optional.** It is one reveal technique among several, used where it looks best (see `DIRECTION.md`).
- Clean, premium and smooth, with an art-school sketchbook spirit used sparingly.
- My public Cosmos saves (cosmos.so/yaadhuu, partly visible without sign-in): blue duotone halftone, a grainy posterised portrait from *Provoke*, hard black-and-white spreads with a red band, classical bronze on orange, engraving and flash-tattoo sheets, collage with hand marks. Take the mood. Those images belong to others: never download, trace or ship them.

## 3. Fixed
- **`DIRECTION.md` is part of this section:** its art direction, motion library, scenes, footer and temp-image rules are required. It replaces `SHOW_DIRECTION.md`.
- **The idea:** RESOLVE. Things arrive rough (ink, grain, blinds, coarse pixels, a sketch line) and resolve into full colour and sharp type when the visitor scrolls, hovers or touches.
- Interests and projects get most of the site. A section that shows neither shrinks or goes.
- The **hero** and the **footer** must be unforgettable.
- Real **Three.js, custom WebGL shaders and GSAP**, acting on my own material: my images, screenshots, video, data and name.
- **Clean first:** a clear focal point on every screen, generous space, smooth scroll that never traps, type that holds still while read. If an effect costs smoothness, cut it.
- **No AI slop or cliché geometry:** no torus, knot, sphere, cube or lattice shapes, particle globes, starfields, gradient blobs, aurora, neon glow, glass cards, bento grids, reshape or rotate toy sliders, logo marquees, fake terminals, skill bars, invented stats or filler copy.
- Nothing like my earlier builds. Do not use them as design reference.

## 4. Yours to decide
Layout, grid, type, colour, composition, section order after the hero, naming, scroll length, motion, transitions, shaders, how each interest and project is presented, copy tone, libraries and fonts.

Do not ask me to choose these. Decide, show me, and I will react.

`DIRECTION.md` now fixes the show. These older ideas are background only:
- **Ink wake:** the pointer leaves a fluid trail that develops Plate into Proof.
- **Slow down to see:** images break into coarse dots on fast scroll and resolve at rest.
- **Name moment:** YEADHU drops its E to become YADHU; the footer lets you put it back.
- **One stage:** a persistent canvas that mirrors real DOM images, so shaders carry them between sections and pages (study: tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/).
- **Footer:** a giant wordmark of dots that stirs like fluid.
- **Projects you can try:** search a galaxy of photos (Bliss), raise the water until a rule fires (TrueFlood), poison a client (FedSentry), trace an answer to its page (StudyMind), turn a spectrogram into a piano roll (Lyra), dither your own image (Dithering Web).

## 5. What the site contains
- **Home:** hero, interests, featured projects (Bliss, TrueFlood, FedSentry, StudyMind, Lyra, Dithering Web), other projects, a short experience and honors section, and a footer with contact.
- **Pages:** a case study per featured project, about (short note, interests, experience, skills, certifications, LeetCode and GitHub), resume (real HTML), 404.
- **Contact:** copy-email, `mailto:` and links. No form.
- Label every illustration or scripted demo on screen, and state each project's limits.

## 6. My media comes later
Every photo, avatar, creative-side item, screenshot and video gets a slot. **Dropping a file in must be enough, with no code edit.**

| Slot | Under `v3/public/media/` |
|---|---|
| Portrait, avatar | `me/portrait.jpg`, `me/avatar.png` |
| Interests and creative side | `interests/<name>/` (images or mp4) |
| Project media | `<slug>/cover.jpg`, `<slug>/shot-01.png` onward, `<slug>/demo.mp4` |
| Event photos | `honors/` |

Slugs: `bliss`, `trueflood`, `fedsentry`, `studymind`, `lyra`, `dithering`, `compparity`, `ozilly`, `primetrade`, `devos`, `ocr-glasses`.

Until my file arrives, a slot shows a temporary image chosen as `DIRECTION.md` section 6 says (marked `TEMP` in development), or else an original stand-in at the final size stamped `STAND-IN` with the file name it wants. The portrait slot never shows a stranger's face. Write `public/media/README.md` and an `npm run media:check` script.

## 7. Quality floor
- Name and text are readable HTML at once. No loading screen in the way.
- Work, resume and contact are one click from the hero.
- Every interaction has a keyboard and touch version. Reduced motion gets a designed still version. If WebGL fails, images still show.
- Designed for phones, with no horizontal scroll at 360px. WCAG 2.2 AA.
- Aim for LCP 2.5s or less on throttled mobile, CLS 0.05 or less and 60fps on a mid laptop. Report real numbers.

## 8. Technical ground
- All new work goes in `v3/`, on port **3100**. The root app running at `localhost:3001` stays untouched.
- Never read content from `lib/data.ts`, `lib/projects.ts` or `lib/constants.ts`: they hold unsupported claims. Never use the face frames in `frames/` or `sequence/` folders (AI video with a watermark).
- M0 installs Next 16, React 19, TypeScript, Tailwind 4, GSAP, Lenis, Motion, three and React Three Fiber. Add what earns its place; remove what goes unused.
- Keep one clock: tick Lenis from `gsap.ticker` with `autoRaf` off and update ScrollTrigger on scroll. Prefer a single WebGL context.
- The Next 16 template enables `cacheComponents`, and anime.js 5 is a new major: read the installed docs and types first.
- Look at your work with `playwright-cli`, keep screenshots in `v3/docs/qa/`, and add a development-only `window.__qa` hook that seeks to a scroll position.

## 9. Content bible (the only source of facts)

**Use only this, plus what the linked public repos plainly show. Everything else is `TODO(owner)`.** Source order when they disagree: resume (2026) → owner's GitHub READMEs → owner's LinkedIn posts → older notes in `v2/BUILD_PLAN.md`.

### Person
- Name: **Yadhu Krishna** on the site. **Yeadhu Krishna P** on resume and certificates. Hero moment: YEADHU → YADHU.
- B.Tech Computer Science and Engineering, VIT-AP University, 2023–2027, CGPA 8.45/10. From Calicut (Kozhikode), Kerala.
- Kendriya Vidyalaya, Class XII CBSE, 89%, 2020–2022.
- Line to keep in spirit (v2 notes): "Building intelligent systems from neural architectures to scalable interfaces."
- Email yeadhukrishna.p@gmail.com
- github.com/yaadhuu · linkedin.com/in/yadhu-krishna-6424972bb · LeetCode `yaadhuu` · cosmos.so/yaadhuu · instagram.com/yaadhu__ (from v2 notes)

### Privacy
- The resume has a phone number. **Do not put it on the site, in content files or in the repo** without a clear yes.
- Do not copy the resume PDF into `public/` until the owner approves that exact file (the repo is public).
- Do not publish anything LinkedIn shows only privately, including job-search status.
- Credit teammates as listed here. No teammate photos or profile links without the owner's say.

### Interests
Only one is stated outright: **he likes dither.** His Cosmos saves suggest a taste (section 2) but are not a list of interests.
TODO(owner): 3 to 5 interests, one line each in his words, with media for each.

### Experience (resume)
| Role | Where | When | What he did |
|---|---|---|---|
| Machine Learning Intern | CompileIT, remote | Mar–Jun 2025 | Cleaned and prepared datasets with Pandas and NumPy (missing values, encoding), built reusable preprocessing, trained and evaluated scikit-learn models and connected them to backend REST APIs |
| Data Science and Machine Learning Intern | Zidio Development, remote | Jun–Aug 2025 | Forecast financial time series with ARIMA, SARIMA, Prophet and LSTM; modelled volatility with GARCH; compared with RMSE and MAE; built a dashboard for trends, forecasts, volatility and anomalies |
| Technical Team Member | Null Chapter Club, VIT-AP | Sep 2024–present | Organises technical events, workshops and hackathons (programming, cybersecurity, AI) |
| Open Source Contributor | GirlScript Summer of Code | May–Oct 2025 | Confirmed by the owner 2026-12-06 (GSSoC). Wording kept general: no project names or PR counts |

The current root site calls both internships software or full-stack engineering. The resume wins.

### Honors
- **1st place, team ACDC, with Bliss**: MLH Hacktoberfest Hack Day Amaravati (Bliss README). His LinkedIn post calls it first prize at Infinity AI Forage, hosted at VIT-AP as part of that Hack Day: a one-day build by a team of four with Anand Raja, Hrishi Koushal and Midhun Raj J.
- TODO(owner): older notes mention a "fixit" first prize (Nov 2026). Is it this same event? Show one entry until confirmed.

### Certifications (resume)
AWS Certified Cloud Practitioner (also posted on LinkedIn with a Credly badge) · IBM Generative AI Professional Certificate · MATLAB Onramp (MathWorks) · Machine Learning in Production (DeepLearning.AI) · Building LLM Applications with Prompt Engineering (NVIDIA). TODO(owner): verification links.

### Skills (resume)
| Group | Items |
|---|---|
| Languages | Python, SQL, Java, C++, JavaScript |
| Machine learning | Deep learning (CNN, LSTM), time-series forecasting, feature engineering, model evaluation |
| Libraries | scikit-learn, PyTorch, TensorFlow, Pandas, NumPy, Matplotlib, Seaborn, Librosa |
| AI and LLMs | RAG, Hugging Face, LangChain, embeddings, BM25, prompt engineering, Groq API, NLP |
| Software | FastAPI, Flask, REST APIs, MQTT, data structures and algorithms, OOP, CI/CD |
| Data and tools | PostgreSQL, SQLite, ChromaDB, Git, GitHub Actions, Pytest, Docker, AWS |

### LeetCode snapshot, 2026-12-04
227 solved (113 easy, 98 medium, 16 hard) · acceptance 79% · rank 762,245 · 492 submissions and 177 active days in the past year · longest streak 42 days · languages by solved: Java 202, Python3 18, Python 14 · topics include arrays 123, strings 40, hash tables 34, sorting 31, dynamic programming 29, math 25, depth-first search 19, backtracking 9, union-find 9 · 100 Days Badge 2026.

### Featured projects
**Bliss** — "See what your images mean." A 3D galaxy of photos grouped by meaning; plain-words search that shows why a photo matched, with the area highlighted; name people; share a galaxy by QR code without an account; per-user row level security. 768-dimension pgvector embeddings, Gemma 4, SigLIP in the Python pipeline. Next.js, TypeScript, react-three-fiber, Supabase, Cloudinary, Render. README reports 92.8% on 69 hand-checked images (Python pipeline). Live https://bliss-cmmx.onrender.com/ (first load can take up to a minute). Code https://github.com/yaadhuu/bliss. Not on the resume.

**TrueFlood** — simulated ESP32 (Wokwi) → MQTT → Flask and SQLite → alerts and a live dashboard. Rules decide alerts and give reasons; the model only advises. Random Forest on 19 years of real USGS data (gauge 05389500, Mississippi at McGregor, Iowa), 2 days ahead: F1 0.90, recall 99%, against a persistence baseline at F1 0.85, with time-series cross-validation. On the demo-data track the forest loses to persistence (0.46 against 0.71 macro-F1). Data-drift check, WhatsApp alerts with SMS fallback, 38 tests in CI, Docker. Built with Farukh Hussain. Code https://github.com/yaadhuu/TrueFlood

**FedSentry** (capstone, from v2 notes, not on the resume) — federated intrusion detection on Edge-IIoTset: LightGBM triage, federated three-stream network, open-set zero-day gate; FedAvg, FedProx, FedAvgM; differential-privacy noise; robust aggregation against label-flip poisoning; FastAPI dashboard. v9 quick run: cascade macro-F1 0.764, benign false positive rate 0.98%. TODO(owner): confirm status of the v10 run and give the repo link. Show no figure until confirmed.

**StudyMind AI** — questions over your PDFs with page citations. 500-character chunks, MiniLM embeddings, hybrid vector and BM25 retrieval with reciprocal rank fusion, top 3 chunks, Llama 3.3 70B through Groq. Four modes: Q&A, quiz, summary, simple explanation. Evaluated with recall@3 and MRR on a 33-question test set; 12 tests in CI. FastAPI, PyMuPDF, ChromaDB. No live demo. Code https://github.com/yaadhuu/pdf-summarizer-Ai

**Lyra** — piano audio to MIDI. 84-bin Constant-Q spectrograms to 88 keys with a CNN-BiLSTM-attention model in PyTorch, trained on OMAPS; weighted loss because only about 2% of labels are positive. Validation: 0.53 frame-level F1, 0.67 precision. Never 93%. Code https://github.com/yaadhuu/Lyra-Audio_to_MIDI-Converter (note the underscore; the similarly named hyphenated repo is a fork, do not link it).

**Dithering Web** — upload an image and turn continuous tone into pixel patterns in the browser. Code https://github.com/yaadhuu/Dithering-software. The README's Vercel link opened a Vercel login page on 2026-12-04: do not link it until the owner gives a public URL.

### More work
- **CompParity** — compensation data normalised to a shared 8-level ladder, P25/P50/P75, deduplication. Next.js 16, TypeScript, Prisma, Neon, Vercel. Live https://comp-parity-main.vercel.app · Code https://github.com/yaadhuu/comp-parity
- **Ozilly** — content-based movie recommender, cosine similarity, 18 recommendations with TMDB posters, Streamlit. Live https://weds2isikahulmykbeldox.streamlit.app/ · Code https://github.com/yaadhuu/ozilly
- **Multilingual OCR assistive glasses** — team project for visually impaired users: OpenCV, PaddleOCR (15+ languages), YOLO/CNN, FastText, text to speech. With Aswin M Raj Narayanan, Abhinav S P, Adithya Mohanan and Devanand M (his LinkedIn post). TODO(owner): his own part.
- **PrimeTrade.ai CLI** — Binance Futures **Testnet** command line tool: market, limit, stop-limit; Pydantic validation; layered services; pytest. TODO(owner): confirm the repo is https://github.com/yaadhuu/primetrade.ai
- **DevOS** — tasks, notes and focus sessions on an Express API with a Neo4j graph and a Cypher query browser. Code https://github.com/yaadhuu/DevOs

Check every link and claim against its repo before launch; report dead or unsupported ones, do not remove them silently.

## 10. What I will supply
None of this blocks the build.
- A portrait: plain wall, window side light, chest up, 2000px or taller.
- 3 to 5 interests with a line each and media, and a few lines about myself.
- Avatar, project screenshots and videos (including the Bliss demo), event photos.
- Answers to the `TODO(owner)` items above, a public URL for Dithering Web, and my decision on publishing a resume PDF.

## 11. Done means
- It looks like one designer made it, and nothing looks like a template or a library default.
- People remember the hero, the footer, the way images resolve, and at least one of my interests.
- A recruiter finds work, resume and contact within 40 seconds.
- Keyboard, phone and reduced motion all work.
- Every claim is true. Every empty media slot is deliberate.
