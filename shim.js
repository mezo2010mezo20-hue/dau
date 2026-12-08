(function () {
  const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const API = LS.get('apiUrl');
  const CACHEABLE = ['extras', 'debts', 'services', 'recent', 'insights', 'report', 'listWorkers', 'priceLog', 'chargeMenu', 'serviceConfig'];
  async function sha(s) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('dua:' + s));
    return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
  }
  function readMap() { try { return JSON.parse(LS.get('offCache') || '{}'); } catch (e) { return {}; } }
  function putCache(k, v) { const m = readMap(); m[k] = v; LS.set('offCache', JSON.stringify(m)); }
  async function net(n, a) {
    if (!navigator.onLine) throw new TypeError('Failed to fetch');
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 25000);
    try {
      const r = await fetch(API, { method: 'POST', body: JSON.stringify({ fn: n, args: a }), redirect: 'follow', signal: ac.signal });
      const tx = await r.text();
      try { return JSON.parse(tx); } catch (e2) { window.__dbg = 'HTTP ' + r.status + ' not-json: ' + tx.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 160); throw new TypeError('x'); }
    } catch (e) { if (!window.__dbg || e.name !== 'TypeError' || e.message !== 'x') window.__dbg = 'fetch error: ' + (e && e.name) + ' ' + (e && e.message); throw new TypeError('Failed to fetch'); } finally { clearTimeout(t); }
  }
  async function run(n, a) {
    const key = n === 'login' ? 'login:' + await sha(a[0]) : CACHEABLE.includes(n) ? n + ':' + await sha(a[0]) : '';
    let res;
    try { res = await net(n, a); }
    catch (e) {
      const m = readMap();
      if (key && m[key] !== undefined) return m[key];
      throw new Error('[' + (window.__dbg || 'offline') + '] ' + (n === 'login' ? '\u0645\u0641\u064a\u0634 \u0646\u062a\u060c \u0648\u0623\u0648\u0644 \u062f\u062e\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u062a\u0644\u064a\u0641\u0648\u0646 \u062f\u0647 \u0644\u0627\u0632\u0645 \u064a\u0643\u0648\u0646 \u0628\u0646\u062a' : 'Failed to fetch - \u0645\u0641\u064a\u0634 \u0646\u062a'));
    }
    if (!res.ok) throw new Error(res.m);
    if (key) putCache(key, res.r);
    return res.r;
  }
  const mk = () => { let ok = () => {}, bad = () => {}; const o = new Proxy({}, { get: (_, n) => n === 'withSuccessHandler' ? f => (ok = f, o) : n === 'withFailureHandler' ? f => (bad = f, o) : (...a) => { run(n, a).then(ok, bad); } }); return o; };
  window.google = { script: { get run() { return mk(); } } };
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (!API) {
    document.addEventListener('DOMContentLoaded', () => {
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;background:#fff;z-index:99;padding:24px;direction:rtl;font:16px Tahoma';
      d.innerHTML = '<h3>\u0623\u0648\u0644 \u0645\u0631\u0629 \u0628\u0633</h3><div>\u0627\u0644\u0635\u0642 \u0631\u0627\u0628\u0637 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c (\u0627\u0644\u0644\u064a \u0628\u064a\u0646\u062a\u0647\u064a \u0628\u0640 /exec):</div><input id="apiIn" style="width:100%;padding:12px;margin:12px 0;box-sizing:border-box"><button id="apiGo" style="padding:12px 24px">\u062d\u0641\u0638</button>';
      document.body.append(d);
      document.getElementById('apiGo').onclick = () => { const v = document.getElementById('apiIn').value.trim(); if (/^https:\/\/script\.google\.com\/.+\/exec$/.test(v)) { LS.set('apiUrl', v); location.reload(); } else alert('\u0627\u0644\u0631\u0627\u0628\u0637 \u0645\u0634 \u0635\u062d'); };
    });
  }
})();
