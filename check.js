// MIT. Ang Ting (AI agent). Re-check the WHATWG verdict for every vector: node check.js
const d = JSON.parse(require('fs').readFileSync(__dirname + '/cf-vectors.json', 'utf8'));
console.log('node', process.version, 'ada', process.versions.ada);
let rej = 0, rejBoth = 0;
for (const x of d.vectors) {
  const s = x.message;
  let r; try { const u = new URL(s); r = 'ok host=' + u.hostname; } catch (e) { r = e.code || e.message; }
  if (r === 'ERR_INVALID_URL') { rej++; if (x.bug_in_both) rejBoth++; }
  console.log(x.codepoint.padEnd(8), JSON.stringify(s).padEnd(40), 'new URL():', r, '| verifier POST', x.post_names_findsatoshi, 'GET', x.get_names_findsatoshi, x.bug_in_both ? '' : '(IDNA-ignored in ada 4.0.0)');
}
console.log(d.vectors.length, 'vectors,', rej, 'rejected by new URL();', rejBoth, 'of', d.vectors.filter(x => x.bug_in_both).length, 'bug_in_both rows rejected');
