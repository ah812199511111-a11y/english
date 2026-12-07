/* Local smoke test: renders every route in jsdom and checks the page is not empty.
   Dev-only. Not shipped to the site. Run from a dir with jsdom installed:
     cd /tmp/smoke && node /home/sandbox/english/gen/smoke.js
   (npm i jsdom in that dir once.) */
const {JSDOM, VirtualConsole} = require('jsdom');
const ROOT = process.env.APP_ROOT || '/home/sandbox/english';
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { const m = e.message || String(e); if (!/getContext|napi-rs\/canvas/.test(m)) errors.push('jsdomError: ' + m); });
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

JSDOM.fromFile(ROOT + '/index.html', {
  runScripts: 'dangerously', resources: 'usable', pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(win) {
    win.speechSynthesis = { getVoices: () => [{ name: 'Test', lang: 'en-US' }], speak() {}, cancel() {}, onvoiceschanged: null };
    win.SpeechSynthesisUtterance = function (t) { this.text = t; };
    win.scrollTo = () => {};
    win.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {} });
  }
}).then(async dom => {
  const win = dom.window, doc = win.document;
  await new Promise(r => setTimeout(r, 900));
  const routes = ['/', '/learn', '/level/a1', '/level/b1', '/level/b2', '/level/c1', '/unit/a1-u1', '/lesson/a1-u1-l1',
    '/review', '/progress', '/settings', '/alphabet', '/dict', '/mistakes', '/placement', '/stories', '/story/st-a1-1',
    '/dialogues', '/dialogue/dg-food', '/interests', '/interest/in-edit', '/podcast', '/plan', '/challenge',
    '/mywords', '/compare', '/kids', '/speak', '/cert/a2', '/test/level/b2', '/test/level/c1'];
  let bad = 0;
  for (const r of routes) {
    try {
      win.location.hash = '#' + r;
      win.dispatchEvent(new win.HashChangeEvent('hashchange'));
      await new Promise(x => setTimeout(x, 70));
      const txt = (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
      const ok = txt.length > 40;
      if (!ok) bad++;
      console.log((ok ? 'OK    ' : 'EMPTY ') + r + ' len=' + txt.length);
    } catch (e) { bad++; console.log('THROW ' + r + ' :: ' + e.message); }
  }
  // targeted checks
  win.location.hash = '#/plan'; win.dispatchEvent(new win.HashChangeEvent('hashchange'));
  await new Promise(x => setTimeout(x, 80));
  const planStarts = doc.querySelectorAll('[data-act="go"], [data-act="plan-open-lesson"]').length;
  const planDone = doc.querySelectorAll('[data-act="plan-done"]').length;
  console.log('plan: start buttons=' + planStarts + ' done toggles=' + planDone);
  win.location.hash = '#/challenge'; win.dispatchEvent(new win.HashChangeEvent('hashchange'));
  await new Promise(x => setTimeout(x, 80));
  console.log('challenge: questions=' + doc.querySelectorAll('.qbox').length + ' options=' + doc.querySelectorAll('.opt').length);
  win.location.hash = '#/compare'; win.dispatchEvent(new win.HashChangeEvent('hashchange'));
  await new Promise(x => setTimeout(x, 60));
  console.log('compare: share button=' + doc.querySelectorAll('[data-act="cmp-share"]').length);
  console.log('--- ERRORS (' + errors.length + ') ---');
  console.log(errors.slice(0, 8).join('\n'));
  console.log(bad === 0 ? 'SMOKE PASS' : 'SMOKE FAIL (' + bad + ')');
  process.exit(bad === 0 ? 0 : 1);
}).catch(e => { console.log('LOAD FAIL', e.message); process.exit(1); });
