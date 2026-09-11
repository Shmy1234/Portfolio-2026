import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { profile, projects, experiences, chatbotKnowledge } from '../../src/data/portfolio.ts';
import { ATELIER_SECTIONS, ATELIER_MODEL_NODES } from '../../src/lib/atelier/contracts.ts';
import { atelierAssets, canLoadAsset } from '../../src/lib/atelier/assets.ts';
import { shouldReduceEffects, parseEffectsPreference } from '../../src/lib/atelier/effects.ts';
import { EffectsProvider } from '../../src/contexts/EffectsContext.tsx';
import { AtelierArtwork } from '../../src/components/atelier/shared/AtelierArtwork.tsx';
import { AtelierScene } from '../../src/components/atelier/scene/AtelierScene.tsx';
import { AtelierReveal, InkReveal, WatercolorReveal, PaperLift } from '../../src/components/atelier/motion/index.tsx';
const read = (path) => readFileSync(path, 'utf8');

test('all notebook engine/control files preserve the reviewed slider-fix blobs', () => {
  const fixture = JSON.parse(read('scripts/fixtures/notebook-baseline.json'));
  for (const [path, expected] of Object.entries(fixture.gitBlobHashes)) {
    const source = readFileSync(path);
    const actual = createHash('sha1').update(`blob ${source.length}\0`).update(source).digest('hex');
    assert.equal(actual, expected, path);
  }
});
test('four projects, four employers, awards, metrics, dates and qualifiers are unchanged', () => {
  const source = read('src/data/portfolio.ts');
  const block = source.slice(source.indexOf('export const projects:'), source.indexOf('export const chatbotKnowledge'));
  const expected = JSON.parse(read('scripts/fixtures/portfolio-baseline.json')).projectsExperiencesAwardsSha256;
  assert.equal(createHash('sha256').update(block).digest('hex'), expected);
  assert.deepEqual(projects.map(p => p.id), ['accessigo', 'sec-document-copilot', 'trial-of-knight', 'dungeon-runner']);
  assert.equal(experiences.length, 4);
});
test('canonical biography and derived knowledge agree', () => {
  assert.equal(profile.gpa, '3.49/4.00');
  assert.equal(profile.degree, 'B.Sc. — Computer Science major; Mathematics and Statistics minors');
  assert.match(chatbotKnowledge.summary, /3\.49\/4\.00/);
  assert.ok(chatbotKnowledge.education.includes(profile.degree));
  for (const key of ['email', 'linkedin', 'github']) assert.ok(chatbotKnowledge.contact.includes(profile[key]));
  assert.doesNotMatch(read('src/data/portfolio.ts'), /3\.54|B\.S\. Computer Science and Mathematics/);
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
test('all pending artwork renders a real HTML fallback without asset requests', () => {
  for (const asset of [atelierAssets.hero.poster, ...Object.values(atelierAssets.projects)]) {
    assert.equal(asset.status, 'pending');
    assert.equal(canLoadAsset(asset), false);
    assert.equal(asset.width / asset.height, 1.6);
    const html = renderToStaticMarkup(h(AtelierArtwork, { asset }));
    assert.match(html, /Illustration in progress/);
    assert.doesNotMatch(html, /<img|<canvas/);
  }
  assert.equal(atelierAssets.hero.model.status, 'pending');
  assert.equal(ATELIER_MODEL_NODES.root, 'AtelierRoot');
  assert.doesNotMatch(renderToStaticMarkup(h(AtelierScene)), /\.glb|<canvas|<img/);
});
test('delivered images have reserved dimensions, alt text and lazy loading', () => {
  const html = renderToStaticMarkup(h(AtelierArtwork, { asset: { ...atelierAssets.projects.accessigo, status: 'ready' } }));
  assert.match(html, /<img/); assert.match(html, /loading="lazy"/);
  assert.match(html, /width="1600"/); assert.match(html, /alt="Concept illustration/);
});
