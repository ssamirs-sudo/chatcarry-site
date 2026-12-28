// Theme button, language menu and the "continue in" demo.
{
  const root = document.documentElement;
  const keep = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } };
  document.getElementById('theme').addEventListener('click', () => {
    const now = root.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
    root.dataset.theme = now === 'dark' ? 'light' : 'dark';
    keep('theme', root.dataset.theme);
  });

  const lang = document.getElementById('lang');
  lang?.addEventListener('change', () => { keep('lang', lang.selectedOptions[0].lang); location.href = lang.value; });

  const pick = document.querySelector('.pick');
  if (pick) {
    const to = document.getElementById('to'); const box = to.querySelector('.box'); const arrow = document.querySelector('.arrow');
    const name = document.getElementById('toName'); const calm = matchMedia('(prefers-reduced-motion:reduce)');
    const carry = (b) => {
      for (const x of pick.querySelectorAll('button')) x.setAttribute('aria-pressed', x === b);
      to.style.setProperty('--c', b.style.getPropertyValue('--c'));
      name.textContent = b.textContent.trim();
      if (calm.matches) return;
      const t = { duration: 700, easing: 'cubic-bezier(.2,.8,.25,1)' };
      box.animate([{ transform: 'translate(-34%,-46%) scale(.82)', opacity: 0 }, { opacity: 1, offset: 0.45 }, { transform: 'none', opacity: 1 }], t);
      arrow.animate([{ transform: 'translate(-26px,-10px) scale(.9)' }, { transform: 'translate(8px,6px) scale(1.06)', offset: 0.55 }, { transform: 'none' }], t);
    };
    // Shows one AI after another until the visitor picks one. Waits while the pointer or the keyboard focus is on the buttons.
    let timer;
    const next = () => {
      if (document.hidden || pick.matches(':hover') || pick.querySelector(':focus-visible')) return;
      carry(pick.querySelector('[aria-pressed=true]').nextElementSibling || pick.querySelector('button'));
    };
    if (!calm.matches) timer = setInterval(next, 3200);
    pick.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      clearInterval(timer); name.setAttribute('aria-live', 'polite'); carry(b);
    });
  }
}
