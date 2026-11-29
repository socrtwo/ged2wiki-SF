#!/usr/bin/env node
'use strict';
/*
 * gedcom2wiki command-line interface (used by the Termux bundle; works
 * anywhere Node.js 14+ runs).
 *
 *   gedcom2wiki family.ged              print wiki markup to stdout
 *   gedcom2wiki family.ged -o tree.txt  write it to a file
 *   cat family.ged | gedcom2wiki -      read from stdin
 *
 * Warnings go to stderr so stdout stays clean for redirecting.
 */
const fs = require('fs');
const path = require('path');
const gedcom2wiki = require('./gedcom2wiki.js');

const USAGE = `Usage: gedcom2wiki <file.ged | -> [-o output.txt]

Converts a GEDCOM genealogy file to Wikipedia {{familytree}} markup.
  <file.ged>   input file ('-' reads standard input)
  -o, --output write the result to a file instead of standard output
  -h, --help   show this help`;

function fail(msg) {
  process.stderr.write('gedcom2wiki: ' + msg + '\n');
  process.exit(1);
}

function main(argv) {
  let input = null;
  let output = null;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '-h' || a === '--help') { process.stdout.write(USAGE + '\n'); return; }
    if (a === '-o' || a === '--output') {
      if (i + 1 >= argv.length) fail('missing file name after ' + a);
      output = argv[++i];
    } else if (input === null) {
      input = a;
    } else {
      fail('unexpected argument: ' + a + '\n' + USAGE);
    }
  }
  if (input === null) { process.stderr.write(USAGE + '\n'); process.exit(2); }

  let text;
  try {
    text = fs.readFileSync(input === '-' ? 0 : input, 'utf8');
  } catch (e) {
    fail('cannot read ' + (input === '-' ? 'standard input' : input) + ': ' + e.message);
  }

  let result;
  try {
    result = gedcom2wiki(text);
  } catch (e) {
    fail(e.message);
  }
  if (result.warning) process.stderr.write('warning: ' + result.warning + '\n');

  if (output) {
    try {
      fs.writeFileSync(output, result.output);
    } catch (e) {
      fail('cannot write ' + output + ': ' + e.message);
    }
    process.stderr.write('Converted ' + result.individualCount + ' individuals in ' +
      result.familyCount + ' families -> ' + path.resolve(output) + '\n');
  } else {
    process.stdout.write(result.output);
  }
}

main(process.argv.slice(2));
