// Source-level regression guards only; these do not replace browser/build tests.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const contact = readFileSync(new URL('src/components/ContactSection.tsx', root), 'utf8');
const screen = readFileSync(new URL('src/screens/Index.tsx', root), 'utf8');

test('main screen does not import or mount weather effects', () => {
  assert.doesNotMatch(screen, /Falling(?:Leaves|Rain|Snow)|renderParticles/);
});
test('contact has no simulated submission or visitor form', () => {
  assert.doesNotMatch(contact, /<form\b|<Input\b|<Textarea\b|handleSubmit|isSubmitted|console\.log|setTimeout/);
});
test('contact links use the canonical profile', () => {
  assert.match(contact, /mailto:\$\{profile\.email\}/);
  assert.match(contact, /href=\{profile\.linkedin\}/);
  assert.match(contact, /href=\{profile\.github\}/);
});
test('clipboard success is after the awaited write and failure is explicit', () => {
  assert.match(contact, /await navigator\.clipboard\.writeText\(profile\.email\);\s*setCopyStatus\("Email address copied\."\)/);
  assert.match(contact, /catch\s*\{\s*setCopyStatus\("Copy is unavailable/);
});
test('contact keeps its anchor, live status and honest email explanation', () => {
  assert.match(contact, /id="contact"/);
  assert.match(contact, /aria-live="polite"/);
  assert.match(contact, /No message is sent by this website/);
});
test('existing portfolio sections remain mounted once', () => {
  for (const name of ['ScrollRevealIntro', 'Navbar', 'HeroSection', 'ExperienceSection', 'ProjectsSection', 'ContactSection']) {
    assert.equal((screen.match(new RegExp(`<${name}\\s*/>`, 'g')) ?? []).length, 1, name);
  }
});
