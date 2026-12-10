'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
function filters(attr, items, count) { const buttons = $$(`[${attr}]`); buttons.forEach(button => button.addEventListener('click', () => { const selected = button.getAttribute(attr); buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button))); let n = 0; $$(items).forEach(item => { item.hidden = selected !== 'All' && item.dataset.category !== selected; if (!item.hidden)
    n++; }); if (count)
    $(count).textContent = `${n} ${n === 1 ? 'object' : 'objects'}`; })); }
filters('data-project-filter', '.project-card');
filters('data-shop-filter', '.product', '#product-count');
$$('[data-menu]').forEach(b => { const nav = document.getElementById(b.dataset.menu); b.addEventListener('click', () => { const open = nav.classList.toggle('open'); b.setAttribute('aria-expanded', String(open)); }); $$('a', nav).forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); })); });
$$('[data-demo-form]').forEach(form => form.addEventListener('submit', e => { e.preventDefault(); form.reset(); $('.form-status', form).textContent = 'Demo enquiry validated. No message was sent.'; }));
const period = $('#period');
if (period) {
    const sample = { month: { metrics: ['$24,860', '1,284', '386', '$64.40'], bars: [2400, 3200, 2900, 4200, 3500, 4800, 3860], max: 8000, labels: ['1–4', '5–8', '9–12', '13–16', '17–20', '21–24', '25–31'] }, week: { metrics: ['$6,240', '342', '96', '$65.00'], bars: [450, 730, 650, 900, 1000, 1280, 1230], max: 2000, labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] } };
    function update() { const d = sample[period.value]; $$('.chart-axis span').forEach((e, i) => e.textContent = '$' + (d.max * (4 - i) / 4).toLocaleString('en-US')); $$('[data-metric]').forEach((e, i) => e.textContent = d.metrics[i]); $$('#chart-bars>div').forEach((e, i) => { $('i', e).style.height = (d.bars[i] / d.max * 100) + '%'; $('i', e).title = '$' + d.bars[i].toLocaleString('en-US'); $('small', e).textContent = d.labels[i]; }); }
    period.addEventListener('change', update);
    update();
}
const status = $('#status-filter');
if (status)
    status.addEventListener('change', () => { let n = 0; $$('tr[data-status]').forEach(r => { r.hidden = status.value !== 'All statuses' && r.dataset.status !== status.value; if (!r.hidden)
        n++; }); $('#record-count').textContent = `${n} ${n === 1 ? 'transaction' : 'transactions'}`; });
$$('[data-open]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal()));
$$('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
const cartItems = $('#cart-items');
if (cartItems) {
    const cart = new Map();
    const money = n => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
    let timer;
    function render(focus) { cartItems.replaceChildren(); let count = 0, total = 0; for (const [id, item] of cart) {
        count += item.qty;
        total += item.qty * item.price;
        const row = document.createElement('div');
        row.className = 'cart-row';
        const info = document.createElement('div'), name = document.createElement('b'), price = document.createElement('small');
        name.textContent = item.name;
        price.textContent = money(item.price);
        info.append(name, price);
        const qty = document.createElement('div');
        qty.className = 'qty';
        for (const delta of [-1, 1]) {
            const b = document.createElement('button');
            b.type = 'button';
            b.textContent = delta === -1 ? '−' : '+';
            b.dataset.key = id + ':' + delta;
            b.setAttribute('aria-label', (delta === -1 ? 'Decrease ' : 'Increase ') + item.name + ' quantity');
            b.addEventListener('click', () => { item.qty += delta; if (item.qty === 0)
                cart.delete(id); render(b.dataset.key); });
            if (delta === 1) {
                const num = document.createElement('span');
                num.textContent = item.qty;
                qty.append(num);
            }
            qty.append(b);
        }
        row.append(info, qty);
        cartItems.append(row);
    } if (!count) {
        const empty = document.createElement('p');
        empty.textContent = 'Your bag is empty.';
        cartItems.append(empty);
    } $('#cart-count').textContent = count; $('#cart-total').textContent = money(total); if (focus) {
        const next = $$('[data-key]', cartItems).find(b => b.dataset.key === focus) || $('[data-close]', $('#cart-dialog'));
        next?.focus();
    } }
    $$('.add-cart').forEach(b => b.addEventListener('click', () => { const { id, name, price } = b.dataset; if (cart.has(id))
        cart.get(id).qty++;
    else
        cart.set(id, { name, price: Number(price), qty: 1 }); render(); const toast = $('#toast'); toast.textContent = name + ' added to your bag.'; toast.hidden = false; clearTimeout(timer); timer = setTimeout(() => toast.hidden = true, 2200); }));
    render();
}
function tabKeyboard(buttons) { buttons.forEach((b, i) => b.addEventListener('keydown', e => { let next; if (e.key === 'ArrowRight')
    next = (i + 1) % buttons.length;
else if (e.key === 'ArrowLeft')
    next = (i + buttons.length - 1) % buttons.length;
else if (e.key === 'Home')
    next = 0;
else if (e.key === 'End')
    next = buttons.length - 1;
else
    return; e.preventDefault(); buttons[next].click(); buttons[next].focus(); })); }
function selectTab(buttons, active) { buttons.forEach(b => { b.setAttribute('aria-selected', String(b === active)); b.tabIndex = b === active ? 0 : -1; }); }
const auth = $('#auth-form');
if (auth) {
    const buttons = $$('[data-auth]'), password = $('#auth-password'), toggle = $('#password-toggle');
    let mode = 'signin';
    buttons.forEach(b => b.addEventListener('click', () => { mode = b.dataset.auth; const signup = mode === 'signup'; selectTab(buttons, b); auth.setAttribute('aria-labelledby', b.id); $('#name-field').hidden = !signup; $('#auth-name').required = signup; $('#auth-title').textContent = signup ? 'Create your account.' : 'Welcome back.'; $('#auth-description').textContent = signup ? 'Set up a sample workspace account.' : 'Sign in to your demo workspace.'; $('#auth-submit').textContent = signup ? 'Create account' : 'Sign in'; password.autocomplete = signup ? 'new-password' : 'current-password'; password.value = ''; password.type = 'password'; toggle.textContent = 'Show'; toggle.setAttribute('aria-pressed', 'false'); $('.form-status', auth).textContent = ''; }));
    tabKeyboard(buttons);
    toggle.addEventListener('click', () => { const show = password.type === 'password'; password.type = show ? 'text' : 'password'; toggle.textContent = show ? 'Hide' : 'Show'; toggle.setAttribute('aria-pressed', String(show)); });
    auth.addEventListener('submit', e => { e.preventDefault(); auth.reset(); password.type = 'password'; toggle.textContent = 'Show'; toggle.setAttribute('aria-pressed', 'false'); $('.form-status', auth).textContent = (mode === 'signup' ? 'Registration' : 'Sign-in') + ' form validated. No account action was performed.'; });
}
const tabs = $$('[data-tab]');
tabs.forEach(b => b.addEventListener('click', () => { selectTab(tabs, b); tabs.forEach(t => document.getElementById(t.dataset.tab).hidden = t !== b); }));
tabKeyboard(tabs);
$('#notify')?.addEventListener('click', () => { $('#notice').hidden = false; });
$('#theme-toggle')?.addEventListener('click', e => { const dark = document.body.classList.toggle('dark'); e.currentTarget.setAttribute('aria-pressed', String(dark)); e.currentTarget.setAttribute('aria-label', dark ? 'Toggle light theme' : 'Toggle dark theme'); });
$$('[role=switch]').forEach(s => s.addEventListener('change', () => { $('#switch-status').textContent = 'Demo preference ' + (s.checked ? 'enabled.' : 'disabled.'); }));

// Optional typography enhancement; never delay the initial document load.
if (location.protocol === 'http:' || location.protocol === 'https:') {
  const enhanceFonts = () => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.media = 'print';
    link.href = 'https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Noto+Serif+Display:wght@400;500;600&display=swap';
    link.onload = () => { link.media = 'all'; };
    link.onerror = () => link.remove();
    document.head.append(link);
    setTimeout(() => { if (link.media === 'print') link.remove(); }, 4500);
  };
  const scheduleFonts = () => setTimeout(enhanceFonts, 300);
  if (document.readyState === 'complete') scheduleFonts();
  else window.addEventListener('load', scheduleFonts, {once:true});
}
