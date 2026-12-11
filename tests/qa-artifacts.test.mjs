import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const readJson = async (path) => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));

test('QA results expose the general summary totals', async () => {
  const results = await readJson('../src/data/qa-results.json');

  assert.equal(results.summary.casesExecuted, 3230);
  assert.equal(results.summary.defectsRegistered, 1450);
  assert.equal(results.summary.criticalDefects, 300);
  assert.equal(results.summary.pythonSeleniumAutomations, 50);
  assert.equal(results.summary.copilotMcpAutomations, 100);
  assert.match(results.notice, /ejecuté personalmente los casos y registré los defectos/);
  assert.match(results.notice, /Eficacia, Track, PROQC/);
  assert.match(results.countingNote, /distintos entornos o plataformas/);
  assert.match(results.countingNote, /no equivalen a defectos únicos por caso ejecutado/);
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
  const [plan, cases, bugs, excel, planPdf, bugsPdf] = await Promise.all([
    readFile(new URL('../public/qa/test-plan.md', import.meta.url), 'utf8'),
    readFile(new URL('../public/qa/test-cases.csv', import.meta.url), 'utf8'),
    readFile(new URL('../public/qa/bug-reports.md', import.meta.url), 'utf8'),
    readFile(new URL('../public/qa/test-cases.xlsx', import.meta.url)),
    readFile(new URL('../public/qa/test-plan.pdf', import.meta.url)),
    readFile(new URL('../public/qa/bug-reports.pdf', import.meta.url)),
  ]);
  const caseLines = cases.trim().split('\n');
  const caseRows = caseLines.slice(1);

  assert.match(plan, /Criterios de salida/);
  assert.equal(caseRows.length, 10);
  assert.match(caseLines[0], /Test Case ID/);
  assert.match(caseLines[0], /Description of Test Steps/);
  assert.match(caseLines[0], /Enlace de la tarea BACK/);
  assert.equal(excel.subarray(0, 2).toString('hex'), '504b');
  assert.equal(planPdf.subarray(0, 4).toString('ascii'), '%PDF');
  assert.equal(bugsPdf.subarray(0, 4).toString('ascii'), '%PDF');
  assert.equal((bugs.match(/^## BUG-\d{3}/gm) ?? []).length, 3);
  assert.match(bugs, /fictic/i);
});

test('social preview image is a valid PNG', async () => {
  const image = await readFile(new URL('../public/og-qa-portfolio.png', import.meta.url));

  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
});
