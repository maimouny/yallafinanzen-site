import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import { join } from 'node:path';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

function* pages(dir = '') {
  for (const entry of readdirSync(new URL('../' + dir, import.meta.url), { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') yield* pages(path);
    else if (path.endsWith('.html')) yield path;
  }
}

test('CSP erlaubt lokale Skripte und bekannte Startskripte', () => {
  const policy = read('_headers').match(/script-src ([^;]+)/)[1];
  assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/);
  for (const file of pages()) {
    const html = read(file);
    assert.doesNotMatch(html, /<[a-z][^>]*\son\w+\s*=/i, file);
    for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (attrs.includes('application/ld+json')) continue;
      const src = attrs.match(/src="([^"]+)"/)?.[1];
      if (src) {
        assert.match(src, /^\/[\w./-]+\.js$/, file);
        assert.ok(read(src.slice(1)).length);
      } else {
        const hash = createHash('sha256').update(body).digest('base64');
        assert.ok(policy.includes("'sha256-" + hash + "'"), file + ' sha256-' + hash);
      }
    }
  }
});

test('Versand filtert die URL, sperrt doppelte Eingaben und wartet auf die Antwort', async () => {
  const window = {};
  let finish, body, count = 0;
  runInNewContext(read('lead-send.js'), {
    window, URLSearchParams, document: { getElementById: () => null },
    location: { pathname: '/termin', search: '?email=privat&utm_campaign=Mai%26Juni', hash: '#privat' },
    fetch: (_, options) => {
      count++;
      body = options.body;
      return new Promise(resolve => { finish = resolve; });
    },
  });
  const button = { disabled: false, hasAttribute: () => false, setAttribute() {}, removeAttribute() {} };
  const submit = () => window.ylSubmit(button, () => window.ylPostLead({ seite: 'privat' }));
  const first = submit();
  assert.ok(button.disabled);
  assert.equal(await submit(), false);
  assert.equal(count, 1);
  assert.equal(new URLSearchParams(body).get('seite'), '/termin?utm_campaign=Mai%26Juni');
  finish({ ok: true });
  assert.equal(await first, true);
  assert.equal(button.disabled, false);
});

test('Themenseiten reservieren den Videoplatz und laden nur das Standbild vor', () => {
  const script = read('js/topic-video.js');
  const poster = script.match(/poster: '([^']+)'/)[1];
  const topics = [...pages()].filter(file => file.endsWith('-heidelberg/index.html'));
  assert.ok(topics.length);
  for (const file of topics) {
    const html = read(file);
    assert.ok(html.includes('rel="preload" as="image" href="' + poster + '"'), file);
    assert.match(html, /<div id="tvid" class="acq-video"><\/div>/, file);
    assert.doesNotMatch(html, /<(?:link|video|source)\b[^>]*\.mp4/i, file);
  }
  assert.match(read('ratgeber.css'), /\.acq-video\{[^}]*aspect-ratio:16\/9/);
});
