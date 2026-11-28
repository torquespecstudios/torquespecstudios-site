// Scrambles (obfuscates) a game page in place for the public website.
// The readable source lives only in the game's private repo; never commit a readable copy here.
//   node _tools/scramble.mjs tug/index.html [more pages...]
// Game-safe settings: names are renamed and strings hidden, but nothing that slows the 60 fps loop
// (no control-flow flattening, no dead code, no number tricks).
import fs from 'node:fs';
import JO from 'javascript-obfuscator';

const MARK = '<meta name="build" content="scrambled">';
for (const file of process.argv.slice(2)) {
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes(MARK)) { console.log(`${file}: already scrambled, skipped (copy a fresh build from the private repo first)`); continue; }

  // Drop HTML comments (design notes) but keep the copyright notice.
  html = html.replace(/<!--([\s\S]*?)-->/g, (m, c) => /©|copyright/i.test(c) ? m : '');

  let n = 0;
  html = html.replace(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g, (m, attrs = '', code) => {
    if (/\bsrc=|type="application\/(ld\+)?json"|type="module"/.test(attrs) || !code.trim()) return m;
    n++;
    const out = JO.obfuscate(`(function(){${code}\n})();`, {
      compact: true, target: 'browser', seed: 20261128,
      identifierNamesGenerator: 'hexadecimal', renameGlobals: false, renameProperties: false,
      stringArray: true, stringArrayEncoding: [], stringArrayThreshold: 0.5,
      stringArrayRotate: true, stringArrayShuffle: true, stringArrayWrappersCount: 1,
      controlFlowFlattening: false, deadCodeInjection: false, numbersToExpressions: false,
      splitStrings: false, transformObjectKeys: false, selfDefending: false, debugProtection: false,
      simplify: true, unicodeEscapeSequence: false,
    }).getObfuscatedCode();
    return `<script${attrs}>/* © 2026 Torque Spec Studios LLC. All rights reserved. */${out}</script>`;
  });
  html = html.replace(/<head>/i, '<head>' + MARK);
  fs.writeFileSync(file, html);
  console.log(`${file}: scrambled ${n} script(s), ${(html.length / 1024).toFixed(0)} KB`);
}
