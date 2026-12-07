# CHAT_CONTEXT — what the owner said and decided (planning chat, Nov 2026)

Read this with BUILD_PLAN.md. BUILD_PLAN is the spec. This file is the story and the owner's intent, so you understand the "why".

## Owner
Yadhu Krishna (legal name Yeadhu Krishna). CSE student, computational materials science plus AI/ML. Prefers short, plain answers. Gets annoyed when I build before the plan is agreed. Types fast with typos, so read for intent.

## Why the rebuild
Old site (github.com/yaadhuu/portfolio, copy in the parent folder, do not edit): laggy, buggy, not smooth, not very scrolly-telling, no interesting motion or uniqueness, outdated projects and descriptions.

## His vision, in his words (cleaned up)
- "Landing page should be my scrollytelling face reveal, then the rest in different styles and animation using three.js and more." Keep the face-reveal idea, improve it.
- "Storytelling, scrollytelling, animated, balanced, smooth portfolio webpage."
- "Something very unique, highly interactive, no one has ever seen like that," keeping the tech and his vision. More into an artsy and artistic vibe.
- Later: "OMG scrollystory, 3D, whatever, mix artistic aesthetic professional clean smooth webpage." More features and pages to explore, but the main scroll should end fast. "Clean and smooth."
- "It should be scrollytelling / storytelling / 3D / very interactive / smooth / artistic / aesthetic / designer-level professional and experimental webpage."
- "The made webpage should not look generic."
- Mood: "Surprise me." Chosen: warm graphite plus amber, cool lattice-cyan only inside 3D.
- 3D: "do what suits and give the best output." Chosen: one strong 3D moment (face dissolves into a crystal lattice, tying to materials science), then a lighter rest.
- Audience: "recruiters + myself + everyone who visits." It is an experimental webpage that should tell who he is.
- Discovery first: "No need to specifically mention everything. People should find things by themselves. It should mostly reveal itself." So little explaining text, hidden reveals, but keep one quiet always-visible menu so recruiters never get lost.

## Pages decided
Home (short scroll story, about 3 min), Work (+ case studies with photos and videos), Code (LeetCode live stats, username `yaadhuu`, plus GitHub), Lab (experimental 3D lattice sandbox), Me (short honest first-person note, his own words, 3 to 5 lines still to come), Resume, Contact. Shared: Cmd+K, custom cursor, smooth scroll, page transitions, loader.
Dropped by him: separate Journey and Life pages, and music or hobby showcases. Reason: it is also for HR and recruiters and he feels those add nothing. At most one short non-technical line in Me or About, only if he wants it.
He wants LeetCode shown, and project media shown (for example Bliss with first-prize hackathon photos and video).

## Locked decisions
- Keep the scroll-scrubbed face reveal (his face frames). Crop out the "Veo" tag by framing. No pixel editing. Frames are already cropped and converted to WebP in public/frames/d and /m.
- Name moment must stay: hero "YEADHU" animates to "YADHU" (the E drops out). Legal name Yeadhu Krishna P (resume, certificates only). Everywhere else "Yadhu Krishna".
- Old hero copy kept in spirit: "AI/ML & Full-Stack Engineering." and "Building intelligent systems from neural architectures to scalable interfaces."
- Stack: Next.js 16, React 19, TS, Tailwind 3, Lenis, GSAP + ScrollTrigger, three.js (lazy). Local fonts only.
- Build as v2 in its own folder. The old project is untouched.
- Honest content only. No invented numbers. Lyra must not claim 93% F1. FedSentry v10 is still running. TrueFlood ML is advisory only.

## Skills he installed (globally and in the parent .claude\skills)
8 GSAP skills; Emil Kowalski animate and review-animations; MengTo scroll-scrubbed-visual-sequence, scroll-scrubbed-word-reveal, cinematic-gsap-lenis-motion-system, cinematic-scroll-storytelling, horizontal-scroll-scenes, optimize-web-animations, no-ai-design-slop; Vercel web-design-guidelines. He wants you to pick and use them as needed.

## Still missing from him
- 3 to 5 lines about himself for the Me page.
- Resume PDF, project screenshots and videos (Bliss prize photos and demo video), optional intro video or voice line.
- Details of the "fixit" hackathon first prize (Nov 2026). Do not guess how it relates to Bliss.
- Specifics for experience bullets (no invented percentages).
Use clean placeholders until these arrive. Mark gaps with TODO(owner).

## Process
Build Milestone 1 (Home hero) first, stop, let him judge the feel. Do not run ahead. He chose Opus 5.5 medium for this work.
