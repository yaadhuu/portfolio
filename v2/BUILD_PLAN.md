# BUILD_PLAN — Yadhu Krishna portfolio v2

## 1. Goal
Rebuild github.com/yaadhuu/portfolio. The old one is laggy, buggy, not smooth, has no unique motion, and its projects are outdated.
The new site must feel like a person, not a list. Scrollytelling, 3D, very interactive, smooth, artistic, professional, experimental. Visitors are recruiters, peers and anyone curious.
Discovery first: little explaining text, few labels, things reveal as people scroll, hover and poke. One quiet always-visible menu keeps recruiters from getting lost. Recruiters must reach Work, Resume and Contact in one click.

## 2. Mood
Warm graphite background, amber accent (matches the warm light in his face frames). A cool lattice-cyan appears only inside the 3D parts.
Type: Satoshi (sans), Instrument Serif (italic accents), Geist Mono (small labels). All local.
Tokens (CSS vars in globals.css): --bg #0d0c0b, --bg-2 #151311, --fg #efe9e1, --fg-dim #a39a8e, --fg-mute #6b645b, --line rgba(239,233,225,.12), --accent #f0a23c, --ice #7fd4ff.

## 3. Pages
- Home: short scroll story, about 3 minutes.
- Work: project index plus one case-study page per project (`/projects/[slug]`) with photos and videos.
- Code: LeetCode live stats (username `yaadhuu`) plus GitHub highlights.
- Lab: experimental 3D lattice sandbox the visitor can play with.
- Me: short, honest, first-person note in his own words (waiting for 3 to 5 lines from him). No hobby gallery, no music.
- Resume: experience, education, skills, honors, PDF download (button only if /resume.pdf exists).
- Contact: links, email, resume.
Shared: Cmd+K palette, custom cursor, smooth scroll (Lenis), page transitions, loader.

## 4. Home story (chapters)
1. Loader: preload first frames, about 1.5 s.
2. Face reveal: scroll-scrubbed 144 frames, name beat, text beats, warm light that follows the cursor.
3. Dissolve: the face breaks into particles and locks into a crystal lattice (ties to his computational materials science). Short closing line.
4. Three featured projects as scenes (Bliss, TrueFlood, StudyMind or FedSentry).
5. Doors to Work, Code, Lab, Me, Resume, Contact.

### Hero timeline (progress p over a ~600vh sticky stage)
- Frames 0 to 143 over p 0 to 0.62, hold to 0.70.
- Text beats: name 0.03 to 0.20, second 0.24 to 0.40, third 0.44 to 0.60.
- YEADHU to YADHU: the E drops out around p >= 0.32 (spring or GSAP).
- Dissolve 0.66 to 0.90. Lattice hold plus closing text 0.90 to 1.0.
- Old copy to keep in spirit: "AI/ML & Full-Stack Engineering." and "Building intelligent systems from neural architectures to scalable interfaces." Given name extralight, "KRISHNA." black weight with an SVG rule underline.

## 5. Tech
- Next.js 16 App Router, React 19, TypeScript, Tailwind 3, Lenis, GSAP plus ScrollTrigger (synced to the Lenis ticker), vanilla three.js loaded lazily after first paint.
- Frame engine: `public/frames/d/f_000..143.webp` (desktop 1600x831) and `public/frames/m/f_000..143.webp` (mobile 720x748). The "Veo" corner tag is already cropped out. Do not edit pixels.
  Preload first frames at once, the rest in the background via fetch then createImageBitmap. Draw only when the frame index changes. Lerp the frame toward the scroll target. Cap DPR. Cover-fit anchored to the top because the bottom was cropped.
- Particle dissolve: render the last frame as a dense grid of points (about 90k desktop, 40k mobile) sampled from the texture, so it cross-fades from the 2D canvas. Camera z set so the z=0 plane maps 1:1 to pixels. Shader uniform uProgress drives face, then scatter (curl noise), then lattice. About 13.8k points (24^3 rock-salt cubic lattice) take real lattice sites, coloured by species (amber and cyan). The rest are dust that fades. Cursor repulsion in the shader. The lattice rotates and responds to the cursor.
- Performance: no full-screen noise overlay (tiny static tile or none), Lenis lerp about 0.08 to 0.1, pause render loops off-screen, IntersectionObserver reveals, device-tier detection, reduced-motion fallback. First load of the hero under about 4 MB.
- LeetCode: server route with revalidate (about 1 hour) calling the public LeetCode GraphQL for `yaadhuu`. Static fallback if it fails.

## 6. Assets slots (owner supplies later)
- `public/resume.pdf` (Resume page shows a download only if present).
- `public/media/<slug>/` photos and videos per project. Bliss: first-prize photos and the demo video. Use clean placeholders until then.
- Short intro video or voice line for Home or Me (optional).

## 7. Content (use only this; do not invent)
### Person
Yadhu Krishna (legal and resume name: Yeadhu Krishna P). B.Tech CSE, VIT-AP University, Amaravati, 2023 to 2027, CGPA 8.45. From Calicut, Kerala. Studies computational materials science, applied mathematics, data structures, CS. GitHub github.com/yaadhuu. LeetCode yaadhuu. Targets AI engineer, data scientist, ML engineer, AI software engineer, SDE roles.
### Experience (keep modest, no invented numbers; owner will add specifics)
- ML Intern, CompileIT, Mar to Jun 2025.
- Data Science Intern, Zidio Development.
- Open Source Contributor, GSSoC, May to Oct 2025.
- Technical Team Member, Null Chapter Club, VIT-AP, Sep 2024 to present.
### Education
- VIT-AP University: B.Tech CSE, 2023 to 2027, CGPA 8.45.
- Kendriya Vidyalaya, Calicut: Class XII, 2020 to 2022, 89%.
### Honors
- 1st place, MLH Hacktoberfest Hack Day Amaravati, with Bliss (team ACDC).
- TODO(owner): details of the "fixit" hackathon first prize (Nov 2026) and any certificates.
### Projects (honest facts from the repos)
- Bliss: "See what your images mean." 3D "galaxy" photo explorer arranged by meaning. Natural-language search that shows why a photo matched. 768-d pgvector embeddings, Gemma 4 and SigLIP. Next.js, TypeScript, three.js / react-three-fiber, Supabase, Cloudinary, Render. 92.8% tagging accuracy on 69 hand-checked images. QR-shared galaxies with no account. Per-user Row Level Security. Live https://bliss-cmmx.onrender.com/ , repo github.com/yaadhuu/bliss. Note: free-tier first load can take up to a minute. Won 1st place at MLH Hacktoberfest Hack Day Amaravati (team ACDC).
- TrueFlood: ESP32 (Wokwi) to MQTT to a Flask bridge. Three layers: safety rules fire all alarms with readable reasons; a Random Forest is advisory only; Open-Meteo weather fusion only adds reasons. Honest note: on the demo data the RF loses to persistence (0.46 vs 0.71 macro-F1), so the build fails and the ML never touches the siren. Real-data track (USGS 05389500, 2-day-ahead): F1 0.9016, recall 0.9912 vs persistence 0.8519. 38 pytest tests, GitHub Actions CI, Prometheus, PSI drift monitor, SQLite, Twilio.
- StudyMind AI (repo pdf-summarizer-Ai): RAG PDF assistant. Hybrid vector plus BM25 fused with RRF. Page citations [p.N]. Four modes: chat, quiz, summary, ELI5. Persistent index. Evaluation (recall@k, MRR). 12 offline tests in CI. FastAPI, PyMuPDF, ChromaDB, MiniLM, Groq Llama 3.3 70B, Docker. No live demo (needs about 2 GB).
- FedSentry (capstone): federated network intrusion detection on Edge-IIoTset. LightGBM triage, a federated 3-stream net, an open-set zero-day gate. FedAvg, FedProx, FedAvgM. Differential-privacy noise. Robust aggregation against label-flip poisoning. FastAPI dashboard. v9 quick run: cascade macro-F1 0.764, benign FPR 0.98%. The v10 full run is still in progress; say so.
- CompParity: level-normalised compensation APIs (8-level shared ladder, P25/P50/P75, dedupe). Next.js 16, TypeScript, Prisma, Neon Postgres, Vercel. Live https://comp-parity-main.vercel.app
- Lyra: audio to MIDI. CQT spectrograms, 88 piano keys, CNN / CNN-BiLSTM-Attention / hybrid onset-frame models, PyTorch, WandB. Do NOT claim the old README's 93% F1; logs show about 0.526 val F1.
- Ozilly: content-based movie recommender. NLP features, precomputed cosine-similarity matrix, 18 recommendations with live TMDB posters. Streamlit. Live https://weds2isikahulmykbeldox.streamlit.app/
- PrimeTrade.ai: Binance Futures Testnet CLI (MARKET, LIMIT, STOP-LIMIT), Pydantic validation, layered services, pytest.
Each project gets generated abstract art (shader or SVG) as its scene backdrop until real screenshots arrive.

## 8. Milestones
1. Home hero: loader, frame engine, name moment, text beats, cursor light, dissolve to lattice, About stub, menu. Stop and let the owner judge the feel.
2. Home rest: featured project scenes, doors.
3. Work index plus case-study pages with media gallery.
4. Code, Resume, Contact, Me.
5. Lab sandbox, Cmd+K, cursor, page transitions, polish.
6. QA: typecheck, build, Lighthouse, mobile, reduced motion, check no "Veo" tag visible.

## 9. Setup
`cd v2 && npm install && npm run dev`
