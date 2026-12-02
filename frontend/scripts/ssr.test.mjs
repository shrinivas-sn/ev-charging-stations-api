import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { createServer } from 'vite';

const scriptsDir = fileURLToPath(new URL('.', import.meta.url));
const projectDir = path.resolve(scriptsDir, '..');
const h = React.createElement;

let vite;
let App;
let datasetMod;

before(async () => {
  vite = await createServer({
    root: projectDir,
    server: { middlewareMode: true },
    appType: 'custom',
    mode: 'test',
    logLevel: 'error',
  });
  App = await vite.ssrLoadModule('/src/App.jsx');
  datasetMod = await vite.ssrLoadModule('/src/lib/dataset.jsx');
});

after(async () => {
  await vite?.close();
});

const renderRoute = (route) =>
  renderToString(
    h(
      datasetMod.DatasetProvider,
      { value: datasetMod.readInjectedDataset() },
      h(MemoryRouter, { initialEntries: [route] }, h(App.AppContent)),
    ),
  );

test('SSR renders /about with required sections, mailto links, and footer byline on /', () => {
  const identity = JSON.parse(fs.readFileSync(path.join(projectDir, 'src', 'content', 'identity.json'), 'utf8'));
  const aboutHtml = renderRoute('/about');
  assert.equal((aboutHtml.match(/<h1\b/gi) || []).length, 1, '/about expected 1 h1');
  for (const heading of [
    'Why this API exists',
    'Who it is for',
    'How the data is made',
    'What it does not cover',
    'Who built it',
    'Contact and feedback',
  ]) {
    assert.ok(aboutHtml.includes(heading), `/about missing heading "${heading}"`);
  }
  assert.ok(aboutHtml.includes('id="contact"'), '/about missing id="contact"');
  for (const cat of identity.contact.categories) {
    assert.ok(aboutHtml.includes(cat.label), `/about missing topic "${cat.label}"`);
  }
  const mailtos = [...aboutHtml.matchAll(/href="mailto:([^"?]+)/gi)].map((m) => m[1]);
  assert.equal(mailtos.filter((e) => e === identity.contact.primaryEmail).length, 1);
  assert.equal(mailtos.filter((e) => e === identity.contact.secondaryEmail).length, 1);
  assert.ok(aboutHtml.includes(identity.project.repo), '/about missing repo URL');

  const homeHtml = renderRoute('/');
  const headerMatch = homeHtml.match(/<header[\s\S]*?<\/header>/i);
  assert.ok(headerMatch && headerMatch[0].includes('href="/about"'), 'header navbar missing /about link');
  const footerMatch = homeHtml.match(/<footer[\s\S]*?<\/footer>/i);
  assert.ok(footerMatch, 'missing <footer> on /');
  const footerHtml = footerMatch[0];
  assert.ok(footerHtml.includes('aria-label="Footer navigation"'), 'footer missing nav landmark');
  assert.ok(footerHtml.includes(identity.person.url), 'footer on / missing person.url');
  assert.ok(footerHtml.includes('href="/about"'), 'footer on / missing /about link');
  assert.equal(footerHtml.split(identity.project.repo).length - 1, 1, 'footer should link repo once');
});
