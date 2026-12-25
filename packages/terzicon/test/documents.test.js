import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const ROOT = new URL('../../../', import.meta.url);

test('links between the documents lead somewhere', () => {
  for (const file of ['README.md', 'README.tr.md', 'CONTRIBUTING.md']) {
    const text = fs.readFileSync(new URL(file, ROOT), 'utf8');
    for (const [, link] of text.matchAll(/\]\(([^)#]+)\)/g)) {
      // ../../ addresses belong to GitHub, not to a file.
      if (/^(https?:|\.\.\/)/.test(link)) continue;
      assert.ok(fs.existsSync(new URL(link, ROOT)), `${file}: ${link}`);
    }
  }
});
