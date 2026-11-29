'use strict';
// Run with: node tests/run.js
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const gedcom2wiki = require('../gedcom2wiki.js');

const fx = f => fs.readFileSync(path.join(__dirname, 'fixtures', f), 'utf8');
const indi = (n, name, extra = '') => `0 @I${n}@ INDI\n1 NAME ${name}\n${extra}`;
let failed = 0;
function test(name, fn) {
  try { fn(); console.log('ok   ' + name); }
  catch (e) { failed++; console.log('FAIL ' + name + '\n     ' + e.message.split('\n')[0]); }
}
const names = out => (out.match(/=\[\[/g) || []).length;

// Golden files: output of the ORIGINAL PHP converter, which the JS port must match exactly.
for (const n of ['sample', 'multi-marriage']) {
  test(`matches original PHP output: ${n}`, () => {
    assert.strictEqual(gedcom2wiki(fx(n + '.ged')).output, fx(n + '.expected.txt'));
  });
}
test('CRLF line endings give the same output as LF', () => {
  const lf = fx('sample.ged');
  assert.strictEqual(gedcom2wiki(lf.replace(/\n/g, '\r\n')).output, gedcom2wiki(lf).output);
});
test('multiple marriages keep every person (regression: dropped second-marriage spouse)', () => {
  const r = gedcom2wiki(fx('multi-marriage.ged'));
  assert.strictEqual(names(r.output), 5);
  assert.ok(!/\|\d+\|/.test(r.output), 'stray numeric tile in output');
});
test('empty input throws a clear error', () => {
  assert.throws(() => gedcom2wiki(''), /No individuals/);
  assert.throws(() => gedcom2wiki('0 HEAD\n0 TRLR\n'), /No individuals/);
});
test('ancestry cycle does not overflow the stack', () => {
  const t = indi(1, '/A/', '1 FAMS @F1@\n1 FAMC @F1@\n') + indi(2, '/B/', '1 FAMS @F1@\n') +
    '0 @F1@ FAM\n1 HUSB @I1@\n1 WIFE @I2@\n1 CHIL @I1@\n0 TRLR\n';
  assert.doesNotThrow(() => gedcom2wiki(t));
});
test('lowercase tags are accepted', () => {
  assert.strictEqual(gedcom2wiki(fx('sample.ged').replace(/ INDI/g, ' indi')).individualCount, 8);
});
test('unlinked individuals produce a warning, not a silent empty tree', () => {
  const r = gedcom2wiki(indi(1, '/Solo/') + '0 TRLR\n');
  assert.match(r.warning, /No family relationships/);
});
test('wide family (25 children) keeps everyone and warns about the 80-tile limit', () => {
  let s = indi(0, '/P/', '1 FAMS @F0@\n'), ch = '';
  for (let i = 1; i <= 25; i++) { s += indi(i, '/K' + i + '/', '1 FAMC @F0@\n'); ch += `1 CHIL @I${i}@\n`; }
  const r = gedcom2wiki(s + '0 @F0@ FAM\n1 HUSB @I0@\n' + ch + '0 TRLR\n');
  assert.strictEqual(names(r.output), 26);
  assert.ok(r.warning);
});

const { spawnSync } = require('child_process');
const cli = (args, input) => spawnSync(process.execPath, [path.join(__dirname, '..', 'gedcom2wiki-cli.js'), ...args],
  { input, encoding: 'utf8' });
test('CLI output matches the original PHP golden file', () => {
  const r = cli([path.join(__dirname, 'fixtures', 'multi-marriage.ged')]);
  assert.strictEqual(r.status, 0);
  assert.strictEqual(r.stdout, fx('multi-marriage.expected.txt'));
});
test('CLI reads stdin and reports bad input with a non-zero exit', () => {
  assert.strictEqual(cli(['-'], fx('sample.ged')).stdout, fx('sample.expected.txt'));
  const bad = cli(['-'], '');
  assert.strictEqual(bad.status, 1);
  assert.match(bad.stderr, /No individuals/);
  assert.strictEqual(cli(['/nonexistent.ged']).status, 1);
});

console.log(failed ? `\n${failed} test(s) failed` : '\nAll tests passed');
process.exit(failed ? 1 : 0);
