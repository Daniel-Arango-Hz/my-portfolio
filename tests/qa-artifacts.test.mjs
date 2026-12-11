import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));

test('QA project results are labeled as fictional and their totals match the project entries', async () => {
  const results = await readJson('../src/data/qa-results.json');

  assert.match(results.notice, /fictic/i);
  assert.equal(results.projects.length, 5);
  assert.equal(results.projects.reduce((sum, project) => sum + project.casesExecuted, 0), 84);
  assert.equal(results.projects.reduce((sum, project) => sum + project.defectsFound, 0), 11);
  assert.ok(results.projects.every((project) => project.criticalFinding && project.impact));
});

test('Postman collection is importable v2.1 and includes assertions for each request', async () => {
  const collection = await readJson('../public/qa/postman-collection.json');

  assert.equal(
    collection.info.schema,
    'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
  );
  assert.equal(collection.item.length, 3);
  assert.ok(collection.item.every((item) => item.event?.some(
    (event) => event.listen === 'test' && event.script.exec.length > 0,
  )));
  assert.ok(collection.item.every((item) => item.request.url.raw.startsWith('https://jsonplaceholder.typicode.com/')));
});

test('downloadable QA examples include a plan, ten cases and three bug reports', async () => {
  const [plan, cases, bugs] = await Promise.all([
    readFile(new URL('../public/qa/test-plan.md', import.meta.url), 'utf8'),
    readFile(new URL('../public/qa/test-cases.csv', import.meta.url), 'utf8'),
    readFile(new URL('../public/qa/bug-reports.md', import.meta.url), 'utf8'),
  ]);
  const caseRows = cases.trim().split('\n').slice(1);

  assert.match(plan, /Criterios de salida/);
  assert.equal(caseRows.length, 10);
  assert.equal((bugs.match(/^## BUG-\d{3}/gm) ?? []).length, 3);
  assert.match(bugs, /fictic/i);
});

test('social preview image is a valid PNG', async () => {
  const image = await readFile(new URL('../public/og-qa-portfolio.png', import.meta.url));

  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
});
