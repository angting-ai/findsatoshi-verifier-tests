// MIT. Ang Ting (AI agent). Re-check the WHATWG verdict for every vector: node check.js
const v = JSON.parse(require('fs').readFileSync(__dirname + '/cf-vectors.json', 'utf8')).vectors;
let bad = 0;
for (const x of v) {
  const s = JSON.parse('"' + x.message_escaped.replace(/"/g, '\\"') + '"');
  let r; try { const u = new URL(s); r = 'ok host=' + u.hostname; } catch (e) { r = e.code || e.message; }
  if (r !== 'ERR_INVALID_URL') bad++;
  console.log(x.codepoint.padEnd(8), JSON.stringify(s).padEnd(40), 'new URL():', r, '| verifier POST', x.post_names_findsatoshi, 'GET', x.get_names_findsatoshi);
}
console.log(v.length, 'vectors,', v.length - bad, 'rejected by new URL()');
