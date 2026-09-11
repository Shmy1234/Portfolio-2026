import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import ts from 'typescript';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { profile, projects, experiences, chatbotKnowledge } from '../../src/data/portfolio.ts';
import { ATELIER_SECTIONS, ATELIER_MODEL_NODES } from '../../src/lib/atelier/contracts.ts';
import { atelierAssets, canLoadAsset } from '../../src/lib/atelier/assets.ts';
import { shouldReduceEffects, parseEffectsPreference } from '../../src/lib/atelier/effects.ts';
import { EffectsProvider } from '../../src/contexts/EffectsContext.tsx';
import { AtelierArtwork } from '../../src/components/atelier/shared/AtelierArtwork.tsx';
import { AtelierReveal, InkReveal, WatercolorReveal, PaperLift } from '../../src/components/atelier/motion/index.tsx';
const read = (path) => readFileSync(path, 'utf8');

test('notebook runtime and slider blobs are unchanged; only five React 19 nullable ref annotations differ', () => {
  const fixture = JSON.parse(read('scripts/fixtures/notebook-baseline.json'));
  for (const [path, expected] of Object.entries(fixture.gitBlobHashes)) {
    let source = readFileSync(path);
    if (path === 'src/hooks/useDrawingEngine.ts') {
      const updated = source.toString('utf8');
      const annotations = /React\.RefObject<(HTMLCanvasElement|HTMLDivElement) \| null>/g;
      assert.equal([...updated.matchAll(annotations)].length, 5);
      const original = updated.replace(annotations, 'React.RefObject<$1>');
      const emit = text => ts.transpileModule(text, {compilerOptions: {target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext}}).outputText;
      assert.equal(emit(updated), emit(original), 'The React 19 repair must not change emitted drawing-engine JavaScript');
      source = Buffer.from(original);
    }
    const actual = createHash('sha1').update(`blob ${source.length}\0`).update(source).digest('hex');
    assert.equal(actual, expected, path);
  }
});
test('approved revision 2 preserves all original work and includes the updated five-role / six-project inventory', () => {
  assert.deepEqual(projects.map(p=>p.id), ['sec-document-copilot','accessigo','skillsnap','pathfinder','trial-of-knight','dungeon-runner']);
  assert.deepEqual(experiences.map(e=>e.id), ['seagulls','applied-optimal','inclusifai','pash-motors','ontario-inc']);
  assert.equal(experiences.find(e=>e.id==='ontario-inc').title,'AI Engineering Intern');
  assert.match(experiences[0].teamNote,/ongoing/);
  const accessi=projects.find(p=>p.id==='accessigo');
  assert.equal(accessi.ownership,'Team project');assert.equal(accessi.metrics[0].value,'67%');
  assert.match(accessi.highlights.join(' '),/does not certify wheelchair accessibility/);
  assert.doesNotMatch(JSON.stringify({projects,experiences}),/98%|14\.1 MB|estimated 30%|222.*passing/);
  assert.deepEqual(projects.find(p=>p.id==='dungeon-runner').tags,['JavaScript','HTML','CSS']);
});
test('canonical biography and derived knowledge agree without a public academic score', () => {
  assert.ok(!('gpa' in profile));
  assert.equal(profile.degree, 'B.Sc. — Computer Science major; Mathematics and Statistics minors');
  assert.doesNotMatch(JSON.stringify({profile,chatbotKnowledge}), /GPA|3\.49|3\.54/);
  assert.ok(chatbotKnowledge.education.includes(profile.degree));
  for (const key of ['email','linkedin','github']) assert.ok(chatbotKnowledge.contact.includes(profile[key]));
});
test('composition has one notebook mount and no transformed page ancestor', () => {
  const screen = read('src/screens/Index.tsx');
  const sections = ['ScrollRevealIntro', 'HeroSection', 'ExperienceSection', 'ProjectsSection', 'CreativeLabSection', 'ContactSection'];
  let previous = -1;
  for (const name of sections) {
    assert.equal((screen.match(new RegExp(`<${name}\\s*/>`, 'g')) || []).length, 1);
    const index = screen.indexOf(`<${name}`); assert.ok(index > previous); previous = index;
  }
  assert.doesNotMatch(screen, /motion\.|useScroll|useTransform|PaintCanvas/);
  assert.doesNotMatch(read('src/components/HeroSection.tsx'), /PaintCanvas|<motion.h1/);
  const lab = read('src/components/CreativeLabSection.tsx');
  assert.equal((lab.match(/<PaintCanvas\s*\/>/g) || []).length, 1);
  assert.doesNotMatch(lab, /motion\.|key=|transform:|useScroll/);
  assert.match(lab, /id="notebook"/);
  assert.equal(ATELIER_SECTIONS.length, 6);
  assert.equal(new Set(ATELIER_SECTIONS.map(s => s.id)).size, 6);
});
test('OS reduction cannot be overridden, SSR is conservative, invalid storage is safe', () => {
  assert.equal(parseEffectsPreference('reduced'), 'reduced');
  for (const value of [null, '', 'full', 'garbage']) assert.equal(parseEffectsPreference(value), 'system');
  for (const preference of ['system', 'reduced']) {
    assert.equal(shouldReduceEffects(preference, true), true);
    assert.equal(shouldReduceEffects(preference, false, false), true);
  }
  assert.equal(shouldReduceEffects('reduced', false), true);
  assert.equal(shouldReduceEffects('system', false), false);
});
test('motion exports render visible HTML without opacity gates on the server', () => {
  for (const Component of [AtelierReveal, InkReveal, WatercolorReveal, PaperLift]) {
    const html = renderToStaticMarkup(h(EffectsProvider, null, h(Component, { className: 'test' }, 'Readable now')));
    assert.match(html, /Readable now/);
    assert.match(html, /data-atelier-motion="static"/);
    assert.doesNotMatch(html, /opacity|transform|hidden/);
  }
});
test('unavailable artwork preserves a designed fallback without a broken fetch', () => {
  const asset={...atelierAssets.hero.poster,status:'pending'};
  assert.equal(canLoadAsset(asset),false);
  const html=renderToStaticMarkup(h(AtelierArtwork,{asset}));
  assert.match(html,/Artwork unavailable/);assert.doesNotMatch(html,/<img|<canvas/);
  assert.equal(ATELIER_MODEL_NODES.root,'AtelierRoot');
});
test('all delivered posters reserve dimensions, describe their subject and load lazily', () => {
  for (const asset of [atelierAssets.hero.poster,...Object.values(atelierAssets.projects)]) {
    assert.equal(asset.status,'ready');assert.equal(canLoadAsset(asset),true);
    const html=renderToStaticMarkup(h(AtelierArtwork,{asset}));
    assert.match(html,/<img/);assert.match(html,/loading="lazy"/);
    assert.ok(html.includes(`width="${asset.width}"`));assert.ok(asset.alt.length>20);
  }
});
