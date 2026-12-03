{
const $ = id => document.getElementById(id);
const tick = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
const ic = p => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;

const feats = [
  [ic('<rect x="2" y="4" width="14" height="10" rx="1"/><rect x="17" y="8" width="5" height="10" rx="1"/><path d="M6 18h8"/>'), 'Works on every screen', 'Your site looks sharp on phones, tablets and laptops, so customers can find you wherever they are.'],
  [ic('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/>'), 'WhatsApp and call buttons', 'One tap and customers are chatting with you or calling. No hunting for your number.'],
  [ic('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'), 'Google Maps location', 'Your address on a live map, so new customers can walk straight in.'],
  [ic('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'), 'Search friendly', 'Proper titles, descriptions and Google Business setup to help people find you.'],
  [ic('<polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'), 'Fast delivery', 'Simple sites go live within days. We keep you updated at every step.'],
  [ic('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>'), 'Affordable yearly upkeep', 'Text changes, new photos and updates handled for you with a small yearly plan.']
];
if ($('feats')) $('feats').innerHTML = feats.map(f => `<div class="feat"><div class="ic">${f[0]}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('');

const plans = [
  ['p1', 'Basic', '₹5,000', '₹2,000', ['1 to 3 pages', 'WhatsApp and call button', 'Google Maps location', 'Works on phone, tablet and laptop'], 'Basic'],
  ['p2', 'Standard · Popular', '₹9,000', '₹4,000', ['5 to 8 pages', 'Contact form', 'SEO basics', 'Google Business setup'], 'Standard'],
  ['p3', 'Premium', '₹15,000', '₹7,000', ['10+ pages', 'Blog', 'Booking system', 'Everything in Standard'], 'Premium']
];
if ($('plans')) {
  $('plans').innerHTML = plans.map(p => `<div class="plan ${p[0]}"><div class="nm">${p[1]}</div><div><s>${p[2]}</s><div class="pr">${p[3]}</div></div><ul>${p[4].map(x => `<li>${tick}<span>${x}</span></li>`).join('')}</ul><a class="btn" href="contact.html?pk=${p[5]}" data-pk="${p[5]}">Choose ${p[5]}</a></div>`).join('');
  document.querySelectorAll('[data-pk]').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('pk', a.dataset.pk); } catch (e) {} }));
}

const steps = [
  ['Step 1', 'Tell us about your business', 'Share your services, timings, photos and logo on WhatsApp or a quick call.'],
  ['Step 2', 'We design your site', 'You get a first version to review, usually within a few days.'],
  ['Step 3', 'You review and approve', 'Ask for changes. Two rounds of edits are included.'],
  ['Step 4', 'Go live', 'We connect your domain, launch the site and set up Google Business.']
];
if ($('steps')) $('steps').innerHTML = steps.map(s => `<div class="step"><small>${s[0]}</small><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');

const faqs = [
  ['Is the domain and hosting included?', 'No. The domain name (like yourbusiness.com) and hosting are charged separately at actual cost. Many simple sites can be hosted free, and we will guide you on the cheapest option.'],
  ['How long does it take?', 'A Basic site can go live within a few days once we have your details. Standard and Premium sites usually take one to two weeks.'],
  ['Will my website work on laptops and phones?', 'Yes. Every website we build works on phones, tablets and laptops.'],
  ['What do I need to provide?', 'Your business name, services, contact details, timings, and any photos or logo you have. We can help write the text.'],
  ['Can I make changes later?', 'Yes. Two rounds of changes are included before launch. After that, our yearly upkeep plan covers updates, or we can quote for one-off changes.'],
  ['How do I pay?', '50% advance to start and the rest before the site goes live. UPI and bank transfer are accepted.']
];
if ($('faqs')) $('faqs').innerHTML = faqs.map(q => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

const f = $('f');
if (f) {
  let want = new URLSearchParams(location.search).get('pk');
  if (!want) { try { want = sessionStorage.getItem('pk'); } catch (e) {} }
  if (want) { const s = $('pk'); for (const o of s.options) if (o.text.startsWith(want)) s.value = o.value; }
  const sent = $('sent');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => $(id).value.trim();
    sent.className = 'on'; sent.textContent = '';
    if (!v('nm')) { $('nm').focus(); sent.textContent = 'Please add your name first.'; return; }
    const text = `Hi Dhrub, I'm ${v('nm')}${v('biz') ? ' from ' + v('biz') : ''}. I run a ${v('kind').toLowerCase()} and I'm interested in the ${v('pk')} package.${v('msg') ? ' ' + v('msg') : ''}`;
    const p = document.createElement('p'); p.style.margin = '0 0 10px'; p.textContent = 'Your message is ready. Tap below to open WhatsApp and send it.';
    const a = document.createElement('a'); a.className = 'btn wa'; a.href = 'https://wa.me/917002855009?text=' + encodeURIComponent(text); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open WhatsApp';
    sent.append(p, a); a.focus();
  });
}
}
