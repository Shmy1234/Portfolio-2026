> Historical revision 1. For the approved integrated implementation, use `REVISION_2.md`. New art, five employers, six projects, no public GPA and delivered assets supersede conflicting requirements below. Other worker branches are not modified.

# Art direction — The Engineer's Atelier

## Core concept
A software portfolio arranged like a working artist's studio: an illustrated desk opens the page, work is exhibited as small paintings and inked panels, and the sketchbook is genuinely usable. The site must still read as an engineer's portfolio, not an art-supply store or a static scrapbook screenshot.

Preserve the approved mockup's warm cream paper, navy serif headings, terracotta buttons, tactile framed images, watercolor desk and substantial negative space. Improve its responsiveness, content accuracy, readability and interaction. Implement real DOM content and assets, not one full-page background image.

## Cohesive mixed media
Use one lighting direction, one restrained palette and one paper grain across media. Visual area guideline: about 65% quiet paper/watercolor, 25% ink/pencil definition, 10% thicker acrylic/impasto accents. These are art-direction heuristics, not measurable implementation requirements.
- Watercolor: ALL project illustrations, distant studio scenery, soft background washes. Matching pigment edges, ink weight, paper grain, camera angle and contrast across the full four-image set.
- Comic-book ink: experience panel borders, small editorial arrows, labels and technical-detail diagrams. Muted navy, sparse hatching/halftone confined to art areas. No loud superhero interface, speech-bubble clutter or strobing line wobble.
- Acrylic/impasto: palette paint daubs, hero brush mark and one or two embossed section accents; small dimensional surfaces, not thick paint behind paragraphs.
- Graphite: sketchbook preview, annotations and subtle construction lines before artwork reveals.
- Ceramic, worn wood and cotton paper: 3D desk props and card depth. No glossy plastic/chrome look.

## Proposed tokens; coordinator maps to existing theme
Paper #F4EFE3; raised paper #FBF7EE; navy #203E54; terracotta #B4542D; ochre #D9A527; teal #527E7A; sage #7C876C. Existing theme variants must remain legible; do not make weather overlays their identity. Avoid color-only meaning. Verify actual contrast after applying textures/opacity.

Use the existing heading/body font setup unless there is a documented reason to change. Large editorial serif name, highly readable sans-serif body, handwritten type only for short decorative notes. At desktop, target approximately 65–75 characters per body line and 16–18px primary body copy, not tiny mockup text. Prefer consistent generous spacing to shrinking text.

## Page composition
1. Visible navigation and accessible skip link; no long gate before useful content.
2. Hero: left real HTML name, one concise positioning line and View Projects / Email CTAs; right painterly 3D studio vignette. Keep text outside WebGL and readable before the model loads.
3. About: concise layered paper note, accurate education/citizenship, optional expandable details. No need to display GPA twice.
4. Experience: four compact illustrated editorial panels; desktop grid or a restrained horizontal connective brush line, stacked in reading order on mobile. Avoid the huge empty zigzag timeline.
5. Projects: four consistent watercolor artwork cards, two featured engineering projects first, both games still available. Short summary, real stack, source/demo links and accessible detail disclosure.
6. Creative Lab: paper/spiral notebook around the actual drawing app. Deliberate empty state; sample sketch only as a preview or explicit opt-in, never silently painted into the user's artwork.
7. Contact: a studio correspondence card with email, copy address, LinkedIn and GitHub. No form or sent-message claim. A decorative folded letter or wax seal may move without affecting the links.

## What must not return
Weather particles, generic falling leaves/snow/rain, persistent floating debris, full-screen cursor followers, scroll jacking, forced sideways scrolling, flashy counters, neon/glass dashboard styling, repeated identical fade-up for every section, hidden main content while assets load, or a model spinning forever.

Static plants in a still-life illustration are allowed; the ban is on generic leaf particle animation. Do not replace the user's avatar with an invented face. A supplied sunset avatar can stay.
