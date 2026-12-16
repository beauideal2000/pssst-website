// The bag: a drawer with quantities, kept in localStorage. No checkout yet.
const KEY = 'pssst-bag-v1';

export function initBag({ flavors, box, product, lenis }) {
  const catalog = Object.fromEntries([
    ...flavors.map((f) => [f.id, { id: f.id, name: f.name, meta: `${product.name}, ${product.size}`, color: f.color, price: f.price }]),
    [box.id, { id: box.id, name: box.name, meta: box.detail, color: box.color, price: box.price }],
  ]);
  const order = Object.keys(catalog);

  const el = {
    bag: document.getElementById('bag'),
    scrim: document.getElementById('scrim'),
    body: document.getElementById('bagBody'),
    foot: document.getElementById('bagFoot'),
    count: document.getElementById('bagCount'),
    open: document.getElementById('bagButton'),
    close: document.getElementById('bagClose'),
  };

  let lines = {};
  try { lines = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { lines = {}; }
  for (const id of Object.keys(lines)) if (!catalog[id] || !(lines[id] > 0)) delete lines[id];

  let lastFocus = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* private mode */ } };
  const total = () => Object.values(lines).reduce((a, b) => a + b, 0);

  function render() {
    const ids = order.filter((id) => lines[id]);
    el.count.textContent = total();
    if (!ids.length) {
      el.body.innerHTML = `<div class="bag__empty"><p>Your bag is empty. Pick a flavour to start.</p><a class="btn btn--primary" href="#collection" data-close>Shop the collection</a></div>`;
      el.foot.innerHTML = '';
      return;
    }
    el.body.innerHTML = ids.map((id) => {
      const p = catalog[id];
      return `<div class="line" style="--bg-c:${p.color}">
        <span class="line__chip" aria-hidden="true"></span>
        <div><p class="line__name">${p.name}</p><p class="line__meta">${p.meta}${p.price != null ? ` · €${p.price}` : ''}</p>
          <button class="line__remove" type="button" data-remove="${id}" aria-label="Remove ${p.name}">Remove</button></div>
        <div class="qty"><button type="button" data-step="-1" data-id="${id}" aria-label="One less ${p.name}">−</button><output aria-label="Quantity">${lines[id]}</output><button type="button" data-step="1" data-id="${id}" aria-label="One more ${p.name}">+</button></div>
      </div>`;
    }).join('');
    const priced = ids.every((id) => catalog[id].price != null);
    const sum = ids.reduce((s, id) => s + (catalog[id].price || 0) * lines[id], 0);
    el.foot.innerHTML = `${priced ? `<p class="bag__total"><span>Total</span><span>€${sum.toFixed(2)}</span></p>` : ''}
      <button class="btn btn--primary" type="button" disabled>Checkout</button>
      <p class="bag__note">Checkout isn’t open yet. Your bag is saved on this device.</p>`;
  }

  function open() {
    lastFocus = document.activeElement;
    el.scrim.hidden = false;
    requestAnimationFrame(() => el.scrim.classList.add('is-open'));
    el.bag.classList.add('is-open');
    el.bag.inert = false;
    lenis?.stop();
    el.close.focus({ preventScroll: true });
  }
  function close() {
    el.scrim.classList.remove('is-open');
    el.bag.classList.remove('is-open');
    el.bag.inert = true;
    lenis?.start();
    setTimeout(() => { el.scrim.hidden = true; }, 300);
    lastFocus?.focus?.({ preventScroll: true });
  }

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const id = add.dataset.add;
      lines[id] = (lines[id] || 0) + 1;
      save(); render(); open();
      return;
    }
    const step = e.target.closest('[data-step]');
    if (step) {
      const id = step.dataset.id;
      lines[id] = (lines[id] || 0) + Number(step.dataset.step);
      if (lines[id] <= 0) delete lines[id];
      save(); render();
      return;
    }
    const rm = e.target.closest('[data-remove]');
    if (rm) { delete lines[rm.dataset.remove]; save(); render(); el.close.focus(); return; }
    if (e.target.closest('[data-close]')) close();
  });
  el.open.addEventListener('click', open);
  el.close.addEventListener('click', close);
  el.scrim.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.bag.classList.contains('is-open')) close(); });

  render();
}
