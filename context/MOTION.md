> Historical revision 1. For the approved integrated implementation, use `REVISION_2.md`. New art, five employers, six projects, no public GPA and delivered assets supersede conflicting requirements below. Other worker branches are not modified.

# Motion storyboard

Design proposals, not implemented effects. Chat 5 owns reusable motion/runtime; section owners use documented components or local variants. Reuse installed framer-motion first. Do not import from motion/react unless the coordinator deliberately installs/migrates that package. Do not add GSAP/Lenis/another scroll scheduler without a measured need and coordinator approval.

## Motion grammar
Use useScroll with section refs, useTransform/motion values, CSS masks and short transform/opacity transitions. No React state update on every scroll event. Expensive textured reveals are short, bounded and restricted to artwork regions. Content is visible independently of animation. Stop frame work when offscreen or the document is hidden. Avoid global turbulence filters and full-page animated blur.

Desktop progress windows below are approximate normalized section progress, to tune in the actual browser. Do not turn them into mandatory page-scroll delays.

## 1. Hero: sketch becomes studio
First paint: immediately visible typography, CTAs and static studio poster. During first deliberate scroll: graphite construction lines reveal around the desk (0–0.20); a watercolor mask fills the artwork (0.15–0.45); laptop lid turns only a few degrees and a brush settles beside the palette (0.35–0.70); the acrylic underline finishes and the scene rests (0.70–1). One integrated sequence, not every object bouncing separately.

Use a short sticky scene at most on sufficiently wide/tall viewports; ordinary document flow on mobile. No fixed overlay intercepting reading or blocking buttons. Coarse pointers get no hover parallax. Optional fine-pointer tilt is bounded to about 2 degrees and is disabled with reduced motion.

## 2. Experience: inked proof panels
As each panel enters, its decorative border draws once, then a watercolor wash reveals behind the company mark. A small brush path connects the panel markers. Body copy is not stroke-animated or hidden waiting for a path to finish. Expand details through a keyboard-operable button; subtle paper-edge depth, no disorienting card flips. Keep all four employers in chronological reading order.

## 3. Projects: paintings arriving on paper
A single shared reveal treatment for every thumbnail: pale pencil silhouette, soft irregular pigment reveal, final navy contour. Do not make one photorealistic, another pixel art and another watercolor. Frame lifts about 2–4px on hover/focus when appropriate; touch uses an explicit details control. Sparse optional micro-scenes: AccessiGo ramp route line; SEC citation thread linking a paper to a footnote; game torch glow and one small pose change. No endless combat or distracting loops.

## 4. Creative Lab: open a real sketchbook
Decorative cover/spiral edge opens once before drawing starts; sample illustration may erase from the PREVIEW only. The actual paint canvases and their ancestors must not be rotated/scaled while the pointer is active. Freeze decorative movement on focus, drawing, slider drag and image placement. Keep slider track width constant across digits and values (PR #2). Page turn is only for an explicit control and must not clear or lose drawing history.

## 5. Contact: correspondence, not a fake send
On entry, a torn-paper note settles and a decorative wax seal becomes visible. On hover/focus a letter corner may lift slightly. Email opens the user's mail application; copy feedback occurs only after clipboard success. Never imply that an envelope animation sent a message.

## Reduced motion / fallback for EVERY scene
Render the fully revealed artwork, stationary desk, complete panel outlines, flat notebook and static letter. Preserve identical content and tab order. Disable parallax, scrubbing, continuous loops and large spatial transforms. Offer a visible 'Reduce effects' control in addition to respecting the OS preference. No-WebGL and model-load-error states render a real poster image (or a designed paper fallback while assets are pending), not an indefinite spinner.

## Motion deliverable
For each effect: trigger, duration/progress, affected DOM/model nodes, reduced-motion equivalent, pointer/focus behavior, cleanup, screenshot or real browser recording, and measured limitations. Browser evidence is separate from an image-generation mockup.

Primary reference: https://motion.dev/docs/react-use-scroll and https://motion.dev/docs/react-use-reduced-motion . Verify APIs against the installed version; current website examples may use a different import path or newer options.
