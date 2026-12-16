/* Casa Marina Sena · comportamento do site
   Ordem: 1 montar a página com os dados · 2 vinheta · 3 abertura · 4 rolagem
          5 cartões e cursor · 6 página de detalhe · 7 agendamento.
   Sem GSAP (rede fora do ar) ou com "menos movimento" ligado, tudo aparece parado e funciona igual. */
(function () {
  'use strict';

  const D = window.CASA;
  const doc = document, html = doc.documentElement;
  const $ = (s, c) => (c || doc).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || doc).querySelectorAll(s));
  const G = window.gsap, ST = window.ScrollTrigger;
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fino = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const anima = !!(G && ST) && !reduz;
  const tituloBase = doc.title;
  let lenis = null;
  if (G && ST) { G.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }

  /* ---------------------------------------------------------
     utilidades
     --------------------------------------------------------- */
  const dois = n => String(n).padStart(2, '0');

  // espaço reservado: mostra a foto sozinho quando o arquivo existir na pasta assets
  const ph = (src, rotulo, tam, alt, w, h, lazy) =>
    `<span class="ph" data-arq="${rotulo}" data-tam="${tam}"><img src="${src}" alt="${alt}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''} decoding="async"></span>`;

  function ligarPh(raiz) {
    $$('.ph', raiz).forEach(p => {
      if (p.dataset.ligado) return;
      p.dataset.ligado = '1';
      $$('img', p).forEach(img => {
        const ok = () => p.classList.add('ok'), falta = () => { img.style.display = 'none'; p.classList.add('falta'); };
        if (img.complete && img.currentSrc) (img.naturalWidth ? ok : falta)();
        else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', falta, { once: true }); }
      });
    });
  }

  // parte um texto em palavras (ou letras) sem perder <em> e afins
  function dividir(el, porLetra) {
    const saida = [], frag = doc.createDocumentFragment();
    (function anda(no, alvo) {
      Array.prototype.slice.call(no.childNodes).forEach(f => {
        if (f.nodeType === 3) {
          f.textContent.split(/(\s+)/).forEach(tok => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { alvo.appendChild(doc.createTextNode(' ')); return; }
            const p = doc.createElement('span'); p.className = 'pal';
            if (porLetra) {
              Array.from(tok).forEach(c => { const s = doc.createElement('span'); s.className = 'ch'; s.textContent = c; p.appendChild(s); saida.push(s); });
            } else {
              const s = doc.createElement('span'); s.className = 'pi'; s.textContent = tok; p.appendChild(s); saida.push(s);
            }
            alvo.appendChild(p);
          });
        } else if (f.nodeType === 1) {
          const c = f.cloneNode(false); alvo.appendChild(c); anda(f, c);
        }
      });
    })(el, frag);
    el.textContent = '';
    el.appendChild(frag);
    return saida;
  }

  function ir(alvo) {
    if (!alvo) return;
    if (lenis) lenis.scrollTo(alvo, { duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4) });
    else alvo.scrollIntoView({ behavior: reduz ? 'auto' : 'smooth', block: 'start' });
  }

  function travar(sim) {
    html.classList.toggle('trava', sim);
    if (lenis) sim ? lenis.stop() : lenis.start();
  }

  /* ---------------------------------------------------------
     1. montar a vitrine e os depoimentos com o data.js
     --------------------------------------------------------- */
  const FX = { rosto: ['fx-pontos', 16], pele: ['fx-feixes', 3], corpo: ['fx-ondas', 4] };

  function fxHTML(id) {
    const cls = FX[id][0], n = FX[id][1];
    let s = '';
    for (let i = 0; i < n; i++) {
      if (cls === 'fx-pontos') s += `<i style="--x:${(4 + Math.random() * 92).toFixed(1)}%;--s:${(2 + Math.random() * 3).toFixed(1)}px;--d:${(14 + Math.random() * 14).toFixed(1)}s;--a:-${(Math.random() * 26).toFixed(1)}s"></i>`;
      else if (cls === 'fx-feixes') s += `<i style="--a:-${(i * 4.7).toFixed(1)}s"></i>`;
      else s += `<i style="--a:-${(i * 2.5).toFixed(1)}s"></i>`;
    }
    return `<div class="cap-fx ${cls}" aria-hidden="true">${s}</div>`;
  }

  const cardHTML = (it, i) => `
    <a class="card" href="#${it.id}" data-id="${it.id}" style="--c1:${it.cores[0]};--c2:${it.cores[1]}">
      <span class="card-n"><i>${dois(i + 1)}</i></span>
      <span class="card-palco"><span class="halo"></span>${ph(`assets/tratamentos/${it.id}.jpg`, `${it.id}.jpg`, '800 × 1000', '', 800, 1000, true)}</span>
      <span class="card-txt"><b>${it.nome}</b><small>${it.desc}</small></span>
      <span class="card-pe"><span>${D.preco}</span><span class="card-mais" aria-hidden="true">→</span></span>
      <span class="card-ver" aria-hidden="true">Ver detalhes →</span>
      <span class="brilho" aria-hidden="true"></span>
    </a>`;

  $('#caps').innerHTML = D.secoes.map((s, si) => {
    const itens = D.itens.filter(i => i.secao === s.id);
    return `
    <article class="cap" id="cap-${s.id}" data-secao="${s.id}" data-tema="${s.tema}">
      ${fxHTML(s.id)}
      <div class="cap-letreiro" aria-hidden="true">${(s.nome + ' · ').repeat(2)}</div>
      <div class="cap-topo">
        <div class="cap-capa">${ph(s.capa, s.capa, '1200 × 1500', s.capaAlt, 1200, 1500, true)}<i class="cap-cort"></i></div>
        <div class="cap-txt">
          <span class="cap-n">Capítulo ${si + 1} · ${itens.length} tratamentos</span>
          <h3 class="rv">${s.nome}</h3>
          <p class="cap-frase rv-b">${s.frase}</p>
          <p class="cap-p rv-b">${s.texto}</p>
        </div>
      </div>
      <div class="grade">${itens.map(cardHTML).join('')}</div>
    </article>`;
  }).join('');

  $('#dep-trilho').innerHTML = D.depoimentos.map(d => `
    <article class="dep">
      <span class="dep-aspas" aria-hidden="true">“</span>
      <p>${d.texto}</p>
      <footer><span role="img" aria-label="5 de 5 estrelas">★★★★★</span></footer>
    </article>`).join('');

  (function () {
    const telhado = '<svg class="telhado" viewBox="0 0 88 32" fill="none"><path d="M2 30 44 3l42 27"/></svg>';
    const nomes = D.itens.map((it, i) => (i % 3 === 1 ? `<em>${it.nome}</em>` : `<span>${it.nome}</span>`) + telhado).join('');
    $('#faixa').innerHTML = `<div>${nomes}${nomes}</div>`;
  })();

  ligarPh(doc);

  /* ---------------------------------------------------------
     rolagem suave (Lenis) e cabeçalho
     --------------------------------------------------------- */
  if (window.Lenis && !reduz) {
    lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
    if (G && ST) {
      lenis.on('scroll', ST.update);
      G.ticker.add(t => lenis.raf(t * 1000));
      G.ticker.lagSmoothing(0);
    } else {
      (function quadro(t) { lenis.raf(t); requestAnimationFrame(quadro); })(0);
    }
  }

  const topo = $('#topo-bar');
  function aoRolar() {
    const y = window.scrollY || 0;
    topo.classList.toggle('rolou', y > 40);
    topo.classList.toggle('apos-hero', y > window.innerHeight * 0.7);
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  // efeitos de fundo só rodam com a seção na tela
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('fx-on', e.isIntersecting)), { rootMargin: '80px' });
    $$('.hero, .cap, .faixa').forEach(s => io.observe(s));
  } else {
    $$('.hero, .cap, .faixa').forEach(s => s.classList.add('fx-on'));
  }

  /* ---------------------------------------------------------
     menu de tela cheia (celular) e links internos
     --------------------------------------------------------- */
  const hamb = $('#hamb'), mob = $('#mob');
  mob.inert = true;
  function menu(abre) {
    mob.classList.toggle('on', abre);
    mob.inert = !abre;
    mob.setAttribute('aria-hidden', String(!abre));
    hamb.setAttribute('aria-expanded', String(abre));
    hamb.setAttribute('aria-label', abre ? 'Fechar menu' : 'Abrir menu');
    topo.classList.toggle('menu-on', abre);
    travar(abre);
    if (abre) setTimeout(() => { const a = $('nav a', mob); if (a) a.focus({ preventScroll: true }); }, 80);
  }
  hamb.addEventListener('click', () => menu(!mob.classList.contains('on')));

  doc.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-ir]');
    if (!a) return;
    const alvo = $(a.getAttribute('href'));
    if (!alvo) return;
    e.preventDefault();
    if (mob.classList.contains('on')) menu(false);
    ir(alvo);
  });

  // versão clara ou escura: a escolha fica guardada no aparelho
  const btModo = $('#modo'), metaCor = $('meta[name="theme-color"]');
  function pintaModo() {
    const escuro = html.getAttribute('data-modo') === 'escuro';
    btModo.setAttribute('aria-label', escuro ? 'Mudar para a versão clara' : 'Mudar para a versão escura');
    if (metaCor) metaCor.setAttribute('content', escuro ? '#110D0C' : '#FAF8F5');
  }
  btModo.addEventListener('click', e => {
    const novo = html.getAttribute('data-modo') === 'escuro' ? 'claro' : 'escuro';
    const aplica = () => { html.setAttribute('data-modo', novo); pintaModo(); };
    try { localStorage.setItem('cms-modo', novo); } catch (err) { /* sem armazenamento: vale só nesta visita */ }
    if (!doc.startViewTransition || reduz) { aplica(); return; }
    const r0 = btModo.getBoundingClientRect();
    const x = e.clientX || r0.left + r0.width / 2, y = e.clientY || r0.top + r0.height / 2;
    const raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    doc.startViewTransition(aplica).ready.then(() => {
      html.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
  });
  pintaModo();

  // barra dos capítulos
  const barra = $('#barra'), botoesBarra = $$('button', barra);
  function ativaCap(i) {
    barra.style.setProperty('--k', i);
    botoesBarra.forEach((b, k) => { b.classList.toggle('on', k === i); b.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  botoesBarra.forEach(b => b.addEventListener('click', () => ir($('#cap-' + b.dataset.cap))));
  if (!(G && ST) && 'IntersectionObserver' in window) {
    const ioCap = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) ativaCap($$('.cap').indexOf(e.target)); }), { rootMargin: '-45% 0px -45% 0px' });
    $$('.cap').forEach(c => ioCap.observe(c));
  }

  /* ---------------------------------------------------------
     3. abertura (entra depois da vinheta)
     --------------------------------------------------------- */
  let tlHero = null;
  if (anima) {
    $$('.hero-tit .lin-in').forEach(l => dividir(l, true));
    tlHero = G.timeline({ paused: true, defaults: { ease: 'power4.out' } })
      .fromTo('.hero-foto .ph', { scale: 1.16 }, { scale: 1, duration: 2.6, ease: 'power2.out' }, 0)
      .fromTo('.hero-halo', { scale: 0.6, opacity: 0.01 }, { scale: 1, opacity: 1, duration: 2.2, ease: 'power2.out' }, 0.1)
      .fromTo('.hero-tit .ch', { yPercent: 118 }, { yPercent: 0, duration: 1.15, stagger: 0.03 }, 0.1)
      .fromTo('.hero-etq', { opacity: 0.01, y: 14 }, { opacity: 1, y: 0, duration: 0.9 }, 0.3)
      .fromTo('.hero-p, .hero-bts', { opacity: 0.01, y: 26 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.8)
      .fromTo('.nums > div, .cartao', { opacity: 0.01, y: 28 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 1.05)
      .fromTo('.topo', { yPercent: -100 }, { yPercent: 0, duration: 1.1 }, 1.2)
      .fromTo('.hero-role', { opacity: 0.01 }, { opacity: 1, duration: 0.8 }, 1.7);
  }

  /* ---------------------------------------------------------
     2. vinheta de carregamento
     --------------------------------------------------------- */
  function vinheta() {
    const ld = $('#loader');
    if (!ld) return Promise.resolve();
    if (!G || reduz) { ld.remove(); return Promise.resolve(); }
    // ?sem-vinheta no endereço pula a vinheta (serve para medir o carregamento do conteúdo)
    if (/[?&]sem-vinheta\b/.test(location.search)) { ld.remove(); if (tlHero) tlHero.play(); return Promise.resolve(); }

    let jaViu = false;
    try { jaViu = sessionStorage.getItem('cms-vinheta') === '1'; sessionStorage.setItem('cms-vinheta', '1'); } catch (e) { /* sem armazenamento: toca inteira */ }

    travar(true);
    const num = $('#ld-num'), conta = { v: 0 };
    const tl = G.timeline({ defaults: { ease: 'power3.out' } })
      .to('.ld-telhado path', { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, 0.05)
      .to('.ld-nome span', { y: 0, duration: 0.9 }, 0.6)
      .to('.ld-sub', { opacity: 1, duration: 0.6 }, 1)
      .to(conta, { v: 100, duration: 1.7, ease: 'power2.inOut', onUpdate: () => { num.textContent = Math.round(conta.v); } }, 0)
      .to('.ld-barra b', { scaleX: 1, duration: 1.7, ease: 'power2.inOut' }, 0);
    if (jaViu) tl.timeScale(1.9);

    const fimTl = new Promise(r => tl.eventCallback('onComplete', r));
    const heroImg = $$('.hero-foto img').filter(i => getComputedStyle(i).display !== 'none')[0];
    const fotos = new Promise(r => {
      if (!heroImg || heroImg.complete) return r();
      heroImg.addEventListener('load', r, { once: true });
      heroImg.addEventListener('error', r, { once: true });
    });
    const fontes = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
    const teto = new Promise(r => setTimeout(r, 5000));

    return Promise.all([fimTl, Promise.race([Promise.all([fotos, fontes]), teto])]).then(() => new Promise(fim => {
      G.timeline({ onComplete: () => { ld.remove(); fim(); } })
        .to('.ld-telhado, .ld-nome, .ld-sub, .ld-base', { opacity: 0, y: -18, duration: 0.45, stagger: 0.04, ease: 'power2.in' })
        .to(ld, { yPercent: -100, duration: 0.85, ease: 'power4.inOut' }, '-=0.15')
        .add(() => { if (tlHero) tlHero.play(); }, '-=0.7');
    })).then(() => travar(false));
  }

  /* ---------------------------------------------------------
     4. animações guiadas pela rolagem
     --------------------------------------------------------- */
  function rolagens() {
    const mm = G.matchMedia();

    // abertura fica presa enquanto o manifesto sobe por cima dela
    ST.create({ trigger: '.hero', start: 'top top', end: 'bottom top', pin: true, pinSpacing: false, anticipatePin: 1 });
    G.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      .to('.hero-foto', { yPercent: 7, ease: 'none' }, 0)
      .to('.hero-in', { yPercent: -14, opacity: 0, ease: 'none' }, 0)
      .to('.hero-faixa', { opacity: 0, y: -40, ease: 'none' }, 0);

    // manifesto: palavra por palavra, acompanhando a rolagem, sem prender a tela
    const pals = dividir($('#manif-txt'), false);
    G.fromTo(pals, { opacity: 0.28 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: '#manif-txt', start: 'top 82%', end: 'center 45%', scrub: true } });
    G.fromTo('.manif-foto img', { yPercent: -5, scale: 1.14 }, { yPercent: 5, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.manif', start: 'top bottom', end: 'bottom top', scrub: true } });
    G.fromTo('.manif-ass', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.manif-ass', start: 'top 90%', once: true } });

    // títulos: palavras sobem de dentro de uma máscara
    $$('.rv').forEach(el => {
      const p = dividir(el, false);
      G.set(p, { yPercent: 118 });
      ST.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => G.to(p, { yPercent: 0, duration: 0.95, ease: 'power4.out', stagger: 0.04 }) });
    });
    G.set('.rv-b', { opacity: 0, y: 28 });
    ST.batch('.rv-b', { start: 'top 92%', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09 }) });

    // capítulos
    $$('.cap').forEach((cap, i) => {
      const sentido = i % 2 ? 1 : -1;
      G.fromTo($('.cap-letreiro', cap), { xPercent: sentido > 0 ? -28 : 0 }, { xPercent: sentido > 0 ? 0 : -28, ease: 'none', scrollTrigger: { trigger: cap, start: 'top bottom', end: 'bottom top', scrub: true } });
      const capa = $('.cap-capa', cap);
      G.fromTo($('.ph', capa), { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: capa, start: 'top bottom', end: 'bottom top', scrub: true } });
      G.to($('.cap-cort', cap), { scaleY: 0, duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: capa, start: 'top 82%', once: true } });
      const cards = $$('.card', cap);
      G.set(cards, { opacity: 0, y: 44 });
      ST.batch(cards, { start: 'top 94%', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.06 }) });
      ST.create({ trigger: cap, start: 'top 55%', end: 'bottom 55%', onToggle: s => { if (s.isActive) ativaCap(i); } });
    });

    // a Marina
    G.fromTo('.marina-foto img', { yPercent: -5, scale: 1.14 }, { yPercent: 5, scale: 1.14, ease: 'none', scrollTrigger: { trigger: '.marina', start: 'top bottom', end: 'bottom top', scrub: true } });

    // como funciona: no computador a rolagem vira horizontal
    mm.add('(min-width: 901px)', () => {
      const trilho = $('#cam-trilho');
      const dist = () => Math.max(0, trilho.scrollWidth - window.innerWidth);
      G.to(trilho, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.cam', start: 'top top', end: () => '+=' + dist(), pin: '.cam-fixo', anticipatePin: 1, scrub: true, invalidateOnRefresh: true } });
    });
    mm.add('(max-width: 900px)', () => {
      G.set('.passo', { opacity: 0, y: 50 });
      ST.batch('.passo', { start: 'top 92%', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }) });
      return () => G.set('.passo', { clearProps: 'opacity,transform' });
    });

    // números que contam e depoimentos
    $$('[data-conta]').forEach(el => {
      const fim = parseFloat(el.dataset.conta), dec = +el.dataset.dec || 0, suf = el.dataset.suf || '';
      const o = { v: 0 }, fmt = v => v.toFixed(dec).replace('.', ',') + suf;
      el.textContent = fmt(0);
      ST.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => G.to(o, { v: fim, duration: 1.9, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v); } }) });
    });
    G.set('.dep', { opacity: 0, y: 50 });
    ST.batch('.dep', { start: 'top 92%', once: true, onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }) });

    // agendamento e rodapé
    G.fromTo('.ag', { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.ag', start: 'top 90%', once: true } });
    G.fromTo('.rod-nome span', { yPercent: 70 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.rod-nome', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    window.addEventListener('load', () => ST.refresh());
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => ST.refresh());
  }

  /* ---------------------------------------------------------
     5. cartões, cursor e botões magnéticos (só mouse)
     --------------------------------------------------------- */
  function mouse() {
    // inclinação 3D e brilho dos cartões
    $$('.card').forEach(card => {
      G.set(card, { transformPerspective: 900 });
      const rx = G.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3' });
      const ry = G.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3' });
      const br = $('.brilho', card);
      const bx = G.quickTo(br, 'x', { duration: 0.25, ease: 'power3' });
      const by = G.quickTo(br, 'y', { duration: 0.25, ease: 'power3' });
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry((px - 0.5) * 10); rx((0.5 - py) * 10);
        bx(e.clientX - r.left); by(e.clientY - r.top);
      });
      card.addEventListener('mouseleave', () => { rx(0); ry(0); });
    });

    // botões magnéticos
    $$('[data-ima]').forEach(b => {
      const x = G.quickTo(b, 'x', { duration: 0.5, ease: 'power3' });
      const y = G.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.28);
        y((e.clientY - r.top - r.height / 2) * 0.4);
      });
      b.addEventListener('mouseleave', () => { x(0); y(0); });
    });

    // a foto e a luz da abertura acompanham o mouse
    const hx = G.quickTo('.hero-foto img', 'x', { duration: 1.2, ease: 'power3' });
    const hy = G.quickTo('.hero-foto img', 'y', { duration: 1.2, ease: 'power3' });
    const lx = G.quickTo('.hero-halo', 'x', { duration: 1.6, ease: 'power3' });
    const ly = G.quickTo('.hero-halo', 'y', { duration: 1.6, ease: 'power3' });
    $('.hero').addEventListener('mousemove', e => {
      const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
      hx(nx * -24); hy(ny * -16); lx(nx * 46); ly(ny * 32);
    });

    // cursor: ponto + anel
    const cur = $('#cur');
    html.classList.add('tem-cur');
    const px = G.quickTo('.cur-p', 'x', { duration: 0.1, ease: 'power3' });
    const py = G.quickTo('.cur-p', 'y', { duration: 0.1, ease: 'power3' });
    const ax = G.quickTo('.cur-a', 'x', { duration: 0.45, ease: 'power3' });
    const ay = G.quickTo('.cur-a', 'y', { duration: 0.45, ease: 'power3' });
    window.addEventListener('mousemove', e => { px(e.clientX); py(e.clientY); ax(e.clientX); ay(e.clientY); cur.classList.add('on'); }, { passive: true });
    doc.addEventListener('mouseleave', () => cur.classList.remove('on'));
    doc.addEventListener('mouseover', e => {
      const t = e.target;
      if (!t || !t.closest) return;
      const noCard = !!t.closest('.card');
      cur.classList.toggle('ver', noCard);
      cur.classList.toggle('link', !noCard && !!t.closest('a, button, .dep-trilho'));
      cur.classList.toggle('texto', !!t.closest('input, textarea'));
    });
  }

  // depoimentos: arrastar com o mouse (no toque, a rolagem nativa já faz)
  (function () {
    const tr = $('#dep-trilho');
    let d = null;
    tr.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse') return;
      d = { x: e.clientX, s: tr.scrollLeft };
      tr.classList.add('arrastando');
      tr.setPointerCapture(e.pointerId);
    });
    tr.addEventListener('pointermove', e => { if (d) tr.scrollLeft = d.s - (e.clientX - d.x); });
    ['pointerup', 'pointercancel'].forEach(ev => tr.addEventListener(ev, () => { d = null; tr.classList.remove('arrastando'); }));
  })();

  /* ---------------------------------------------------------
     6. página de detalhe (endereço #id-do-tratamento)
     --------------------------------------------------------- */
  const det = $('#det');
  const fundoDoSite = [$('#conteudo'), topo, $('.rod')];
  let aberto = null, empurrou = false, ponto = null, ultimoFoco = null, detTl = null, aoFechar = null;
  const porId = id => D.itens.find(i => i.id === id);

  function preencher(it) {
    const sec = D.secoes.find(s => s.id === it.secao);
    const daSecao = D.itens.filter(i => i.secao === it.secao);
    det.style.setProperty('--c1', it.cores[0]);
    det.style.setProperty('--c2', it.cores[1]);
    $('#det-sec').textContent = `${sec.nome} · ${daSecao.indexOf(it) + 1} de ${daSecao.length}`;
    const nome = $('#det-nome');
    nome.setAttribute('aria-label', it.nome);
    nome.innerHTML = '<span aria-hidden="true"></span>';
    nome.firstChild.textContent = it.nome;
    const letras = dividir(nome.firstChild, true);
    $('#det-desc').textContent = it.desc;
    $('#det-dest').innerHTML = it.destaques.map((d, i) => `<li><i>${dois(i + 1)}</i>${d}</li>`).join('');
    $('#det-preco').textContent = D.preco;
    $('#det-img').innerHTML = ph(`assets/tratamentos/${it.id}.jpg`, `assets/tratamentos/${it.id}.jpg`, '800 × 1000', it.nome, 800, 1000, false);
    ligarPh($('#det-img'));
    $('#det-letreiro').textContent = (it.nome + ' · ').repeat(6);
    $('#det-zap').href = `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(`Olá! Vi o tratamento ${it.nome} no site da Casa Marina Sena e quero saber mais.`)}`;
    $('#det-conta').textContent = `${dois(D.itens.indexOf(it) + 1)} / ${D.itens.length}`;
    doc.title = `${it.nome} | ${D.marca}`;
    return letras;
  }

  function abrir(it) {
    aberto = it;
    ultimoFoco = doc.activeElement;
    const letras = preencher(it);
    det.hidden = false;
    det.classList.add('aberto');
    travar(true);
    fundoDoSite.forEach(el => { el.inert = true; });
    $('#det-rola').scrollTop = 0;

    // o círculo nasce no ponto do clique
    const x = ponto ? ponto.x : window.innerWidth / 2, y = ponto ? ponto.y : window.innerHeight / 2;
    const R = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 24;
    const c = $('#det-circ');
    c.style.width = c.style.height = R * 2 + 'px';
    c.style.left = x - R + 'px';
    c.style.top = y - R + 'px';

    if (!anima) {
      c.style.transform = 'scale(1)';
      $('#det-fundo').style.opacity = 1;
      $('.det-letreiro').style.opacity = 1;
    } else {
      if (detTl) detTl.kill();
      G.set('#det-rola', { opacity: 1 });
      detTl = G.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(c, { scale: 0 }, { scale: 1, duration: 0.62, ease: 'power3.inOut' })
        .fromTo('#det-fundo', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.28)
        .fromTo('.det-letreiro', { opacity: 0 }, { opacity: 1, duration: 0.7 }, 0.4)
        .fromTo(letras, { yPercent: 112 }, { yPercent: 0, duration: 0.7, stagger: 0.018, ease: 'power4.out' }, 0.3)
        .fromTo('#det-sec, #det-desc, .det-preco, .det-acoes', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.05 }, 0.46)
        .fromTo('#det-dest li', { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.06 }, 0.56)
        .fromTo('#det-img', { opacity: 0, y: 50, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'power4.out' }, 0.32)
        .fromTo('.det-x, .det-setas', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.55);
    }
    setTimeout(() => { if (aberto) $('#det-x').focus({ preventScroll: true }); }, anima ? 300 : 0);
  }

  function trocar(it, sentido) {
    aberto = it;
    if (!anima) { preencher(it); $('#det-rola').scrollTop = 0; return; }
    if (detTl) detTl.progress(1);
    detTl = G.timeline()
      .to('.det-txt > *, #det-img', { opacity: 0, x: -34 * sentido, duration: 0.26, ease: 'power2.in', stagger: 0.015 })
      .add(() => {
        const letras = preencher(it);
        $('#det-rola').scrollTop = 0;
        G.set('.det-nome', { opacity: 1, x: 0 });
        G.fromTo(letras, { yPercent: 112 }, { yPercent: 0, duration: 0.75, stagger: 0.02, ease: 'power4.out' });
        G.fromTo('#det-sec, #det-desc, #det-dest, .det-preco, .det-acoes, #det-img', { opacity: 0, x: 34 * sentido }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out' });
      });
  }

  function fechar() {
    if (!aberto) return;
    aberto = null; empurrou = false;
    doc.title = tituloBase;
    const fim = () => {
      det.hidden = true;
      det.classList.remove('aberto');
      travar(false);
      fundoDoSite.forEach(el => { el.inert = false; });
      if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true });
      if (aoFechar) { const f = aoFechar; aoFechar = null; f(); }
    };
    if (!anima) return fim();
    if (detTl) detTl.kill();
    // encolhe de volta para o ponto de onde abriu
    detTl = G.timeline({ onComplete: fim })
      .to('#det-rola, .det-x, .det-setas, .det-letreiro', { opacity: 0, duration: 0.28, ease: 'power2.in' })
      .to('#det-fundo', { opacity: 0, duration: 0.3 }, 0.1)
      .to('#det-circ', { scale: 0, duration: 0.52, ease: 'power3.inOut' }, 0.18);
  }

  function sincroniza() {
    let id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { id = ''; }
    const it = porId(id);
    if (it) { if (!aberto) abrir(it); else if (aberto !== it) trocar(it, 1); }
    else if (aberto) fechar();
    ponto = null;
  }

  function pedirFechar() {
    if (empurrou) history.back();
    else { history.replaceState(null, '', location.pathname + location.search); sincroniza(); }
  }

  function vizinho(passo) {
    if (!aberto) return;
    const n = D.itens.length, it = D.itens[(D.itens.indexOf(aberto) + passo + n) % n];
    history.replaceState({ det: it.id }, '', '#' + it.id);
    trocar(it, passo);
  }

  doc.addEventListener('click', e => {
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    e.preventDefault();
    const r = card.getBoundingClientRect();
    ponto = e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    history.pushState({ det: card.dataset.id }, '', '#' + card.dataset.id);
    empurrou = true;
    sincroniza();
  });
  window.addEventListener('popstate', sincroniza);
  window.addEventListener('hashchange', sincroniza);

  $('#det-x').addEventListener('click', pedirFechar);
  $('#det-ant').addEventListener('click', () => vizinho(-1));
  $('#det-prox').addEventListener('click', () => vizinho(1));
  $('#det-agendar').addEventListener('click', e => {
    e.preventDefault();
    const it = aberto;
    aoFechar = () => { escolherTratamento(it); ir($('#agendar')); };
    pedirFechar();
  });

  doc.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (aberto) pedirFechar();
      else if (mob.classList.contains('on')) { menu(false); hamb.focus(); }
      return;
    }
    if (!aberto) return;
    if (e.key === 'ArrowRight') vizinho(1);
    else if (e.key === 'ArrowLeft') vizinho(-1);
    else if (e.key === 'Tab') {
      const f = $$('a[href], button', det).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // deslizar o dedo passa para o tratamento vizinho
  (function () {
    let t = null;
    det.addEventListener('touchstart', e => { const p = e.changedTouches[0]; t = { x: p.clientX, y: p.clientY }; }, { passive: true });
    det.addEventListener('touchend', e => {
      if (!t) return;
      const p = e.changedTouches[0], dx = p.clientX - t.x, dy = p.clientY - t.y;
      t = null;
      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) vizinho(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  /* ---------------------------------------------------------
     7. agendamento embutido (monta o pedido e abre o WhatsApp da recepção)
     --------------------------------------------------------- */
  const SEM = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  const SEM3 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const AVAL = 'Avaliação gratuita';
  const ag = { passo: 1, aba: 'avaliacao', trat: AVAL, dia: null, hora: null, dias: [] };
  const elAg = $('#ag'), elErro = $('#ag-erro');

  function horasDe(data, agora) {
    const h = D.horarios[data.getDay()], out = [];
    if (!h) return out;
    for (let x = h[0]; x < h[1]; x++) {
      const t = new Date(data); t.setHours(x, 0, 0, 0);
      if (t - agora > 2 * 3600e3) out.push(x);         // pelo menos 2 horas de antecedência
    }
    return out;
  }
  function diasAbertos() {
    const agora = new Date(), out = [];
    const d = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
    for (let i = 0; i < 40 && out.length < 12; i++) {
      const horas = horasDe(d, agora);
      if (horas.length) out.push({ data: new Date(d), horas: horas });
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  function pintaTratamento() {
    const abas = [{ id: 'avaliacao', nome: AVAL }].concat(D.secoes.map(s => ({ id: s.id, nome: s.nome })));
    $('#ag-abas').innerHTML = abas.map(a => `<button type="button" class="chip${a.id === ag.aba ? ' on' : ''}" data-aba="${a.id}" aria-pressed="${a.id === ag.aba}">${a.nome}</button>`).join('');
    $('#ag-opcoes').innerHTML = ag.aba === 'avaliacao'
      ? '<p class="ag-dica">Ainda não sabe por onde começar? Em 30 minutos de conversa a Marina entende o que você quer e monta o seu plano. Sem custo e sem compromisso.</p>'
      : D.itens.filter(i => i.secao === ag.aba).map(i => `<button type="button" class="chip${i.nome === ag.trat ? ' on' : ''}" data-trat="${i.id}" aria-pressed="${i.nome === ag.trat}">${i.nome}</button>`).join('');
  }
  function pintaDias() {
    ag.dias = diasAbertos();
    if (ag.dia === null || !ag.dias[ag.dia]) ag.dia = 0;
    $('#ag-dias').innerHTML = ag.dias.map((d, i) => `<button type="button" class="dia${i === ag.dia ? ' on' : ''}" data-dia="${i}" aria-pressed="${i === ag.dia}" aria-label="${SEM[d.data.getDay()]}, ${d.data.getDate()} de ${MES3[d.data.getMonth()]}">${SEM3[d.data.getDay()]}<b>${d.data.getDate()}</b>${MES3[d.data.getMonth()]}</button>`).join('');
    const horas = ag.dias[ag.dia] ? ag.dias[ag.dia].horas : [];
    if (horas.indexOf(ag.hora) < 0) ag.hora = null;
    $('#ag-horas').innerHTML = horas.map(h => `<button type="button" class="chip${h === ag.hora ? ' on' : ''}" data-hora="${h}" aria-pressed="${h === ag.hora}">${h}h00</button>`).join('');
  }
  const textoDia = () => { const d = ag.dias[ag.dia].data; return `${SEM[d.getDay()]}, ${dois(d.getDate())}/${dois(d.getMonth() + 1)}`; };
  function pintaResumo() {
    const linhas = [['Tratamento', ag.trat], ['Dia', textoDia()], ['Horário', ag.hora + 'h00'], ['Nome', $('#ag-nome').value.trim()], ['WhatsApp', $('#ag-tel').value.trim()]];
    const obs = $('#ag-obs').value.trim();
    if (obs) linhas.push(['Recado', obs]);
    const dl = $('#ag-resumo');
    dl.textContent = '';
    linhas.forEach(l => {
      const dt = doc.createElement('dt'), dd = doc.createElement('dd');
      dt.textContent = l[0]; dd.textContent = l[1];
      dl.appendChild(dt); dl.appendChild(dd);
    });
  }
  function mostrar(passo, comFoco) {
    ag.passo = passo;
    elErro.textContent = '';
    $$('.ag-tela', elAg).forEach(t => t.classList.toggle('on', +t.dataset.passo === passo));
    $$('.ag-passos li', elAg).forEach((li, i) => { li.classList.toggle('on', i + 1 === passo); li.classList.toggle('feito', i + 1 < passo); });
    $('#ag-nav').hidden = passo === 5;
    $('#ag-volta').style.visibility = passo === 1 ? 'hidden' : 'visible';
    $('#ag-segue').firstChild.textContent = passo === 4 ? 'Enviar pelo WhatsApp ' : 'Continuar ';
    if (passo === 1) pintaTratamento();
    if (passo === 2) pintaDias();
    if (passo === 4) pintaResumo();
    if (comFoco) { const h = $('.ag-tela.on h3', elAg); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  }
  function validar() {
    if (ag.passo === 1 && !ag.trat) return 'Escolha um tratamento para continuar.';
    if (ag.passo === 2 && ag.hora === null) return 'Escolha um horário de preferência.';
    if (ag.passo === 3) {
      if ($('#ag-nome').value.trim().length < 2) return 'Escreva o seu nome.';
      const n = $('#ag-tel').value.replace(/\D/g, '').length;
      if (n < 10 || n > 11) return 'Confira o WhatsApp, com DDD.';
    }
    return '';
  }
  function enviar() {
    const obs = $('#ag-obs').value.trim();
    const msg = ['Olá! Quero agendar pelo site da Casa Marina Sena.', '',
      '• Tratamento: ' + ag.trat,
      '• Dia: ' + textoDia(),
      '• Horário de preferência: ' + ag.hora + 'h00',
      '• Nome: ' + $('#ag-nome').value.trim(),
      '• WhatsApp: ' + $('#ag-tel').value.trim()];
    if (obs) msg.push('• Recado: ' + obs);
    window.open(`https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg.join('\n'))}`, '_blank', 'noopener');
    mostrar(5, true);
  }
  function escolherTratamento(it) {
    if (!it) return;
    ag.aba = it.secao; ag.trat = it.nome;
    mostrar(2, false);
  }

  elAg.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button');
    if (!b) return;
    if (b.dataset.aba) { ag.aba = b.dataset.aba; ag.trat = ag.aba === 'avaliacao' ? AVAL : null; pintaTratamento(); elErro.textContent = ''; }
    else if (b.dataset.trat) { ag.trat = porId(b.dataset.trat).nome; pintaTratamento(); elErro.textContent = ''; }
    else if (b.dataset.dia) { ag.dia = +b.dataset.dia; ag.hora = null; pintaDias(); }
    else if (b.dataset.hora) { ag.hora = +b.dataset.hora; pintaDias(); elErro.textContent = ''; }
    else if (b.id === 'ag-volta') mostrar(Math.max(1, ag.passo - 1), true);
    else if (b.id === 'ag-segue') {
      const erro = validar();
      if (erro) { elErro.textContent = erro; return; }
      if (ag.passo === 4) enviar(); else mostrar(ag.passo + 1, true);
    }
    else if (b.id === 'ag-novo') { ag.aba = 'avaliacao'; ag.trat = AVAL; ag.dia = null; ag.hora = null; mostrar(1, true); }
  });
  $('#ag-form').addEventListener('submit', e => e.preventDefault());
  $('#ag-form').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); $('#ag-segue').click(); } });
  $('#ag-tel').addEventListener('input', e => {
    const n = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = n.length > 10 ? n.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
      : n.length > 6 ? n.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
      : n.length > 2 ? n.replace(/(\d{2})(\d{0,5})/, '($1) $2') : n;
  });
  mostrar(1, false);

  /* ---------------------------------------------------------
     ligar tudo
     --------------------------------------------------------- */
  if (anima) rolagens();
  if (anima && fino) mouse();
  vinheta().then(() => {
    html.classList.add('pronto');
    if (G && ST) ST.refresh();
    sincroniza();
  });
})();
