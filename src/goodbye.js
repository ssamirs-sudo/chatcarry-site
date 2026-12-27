// The goodbye page: picks the language the extension used, and sends the answers to the Google Form.
{
  const query = new URLSearchParams(location.search); const menu = document.getElementById('tongue');
  let picked; try { picked = localStorage.getItem('lang'); } catch { /* private mode */ }
  const say = (code) => {
    menu.value = code; document.documentElement.lang = TAGS[code]; document.title = T[code].title;
    document.getElementById('home').setAttribute('href', code === 'en' ? './' : `${code}/`);
    for (const e of document.querySelectorAll('[data-t]')) e.textContent = T[code][e.dataset.t];
  };
  const known = (l) => { const c = (l || '').slice(0, 2).toLowerCase(); return T[c] && c; };
  say([query.get('lang'), picked, ...navigator.languages].map(known).find(Boolean) || 'en');
  menu.addEventListener('change', () => say(menu.value));

  const why = document.getElementById('why');
  if (why) {
    const more = document.getElementById('more'); const send = why.querySelector('.send'); const sent = document.getElementById('sent');
    const reasons = () => [...why.querySelectorAll('[name=r]:checked')].map((e) => e.value);
    why.addEventListener('input', () => { send.disabled = !reasons().length && !more.value.trim(); });
    why.addEventListener('submit', async (e) => {
      e.preventDefault(); send.disabled = true;
      const body = new URLSearchParams(); for (const r of reasons()) body.append(FORM.reasons, r);
      if (more.value.trim()) body.append(FORM.more, more.value.trim());
      const v = query.get('v'); if (FORM.version) body.append(FORM.version, `${/^[\d.]{1,20}$/.test(v) ? v : '?'} ${menu.value}`);
      try { await fetch(FORM.action, { method: 'POST', mode: 'no-cors', body }); } catch { sent.dataset.t = 'fail'; sent.textContent = T[menu.value].fail; send.disabled = false; return; }
      for (const x of [...why.children]) if (x !== sent) x.remove();
      sent.dataset.t = 'done'; sent.textContent = T[menu.value].done;
    });
  }
}
