(function () {
  'use strict';
  var CFG = window.NEOFLIP || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // contatos a partir do config.js
  document.querySelectorAll('[data-cfg]').forEach(function (el) {
    var v = CFG[el.dataset.cfg] || '';
    if (!v || v.charAt(0) === '[') { el.textContent = v ? v.replace(/^\[|\]$/g, '') + ' (a definir)' : 'a definir'; el.classList.add('pl'); }
    else el.textContent = v;
  });
  document.getElementById('yr').textContent = new Date().getFullYear();

  // navegacao
  var nav = document.getElementById('nav'), burger = document.getElementById('burger'), menu = document.getElementById('menu');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 24); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });

  // contadores
  function count(el) {
    var to = +el.dataset.count; if (reduce || to === 0) { el.textContent = to; return; }
    var t0 = null; el.textContent = '0';
    (function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1100, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now());
  }
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { count(e.target); cio.unobserve(e.target); } }); }, { threshold: 0.6 }) : null;
  document.querySelectorAll('[data-count]').forEach(function (el) { cio ? cio.observe(el) : (el.textContent = el.dataset.count); });

  // abas das plataformas: cada bloco .prod tem o seu grupo independente
  document.querySelectorAll('.prod').forEach(function (prod) {
    var tabs = prod.querySelectorAll('.tabs [role=tab]'), panels = prod.querySelectorAll('.panel');
    function select(name) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t.dataset.tab === name); });
      panels.forEach(function (p) { p.classList.toggle('on', p.id === 'p-' + name); });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t.dataset.tab); });
      t.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (n === null) return; n = (n + tabs.length) % tabs.length; tabs[n].focus(); select(tabs[n].dataset.tab);
      });
    });
  });

  // rede animada (canvas)
  function network(canvas, density) {
    if (!canvas || reduce) return;
    var ctx = canvas.getContext('2d'), pts = [], W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), raf, vis = true;
    function size() {
      var r = canvas.getBoundingClientRect(); W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(W * H / density); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22, r: 1 + Math.random() * 2 });
    }
    function draw() {
      if (vis) {
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < pts.length; i++) {
          var a = pts[i]; a.x += a.vx; a.y += a.vy;
          if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
          for (var j = i + 1; j < pts.length; j++) {
            var b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
            if (d < 150) { ctx.strokeStyle = 'rgba(160,210,255,' + (0.22 * (1 - d / 150)).toFixed(3) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
          }
          ctx.fillStyle = 'rgba(200,235,255,.55)'; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    }
    size(); draw();
    window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(canvas);
  }
  network(document.getElementById('net'), 16000);
  network(document.getElementById('net2'), 20000);


  // Estado global compartilhado de cenários e recomendações com persistência
  var AppState = (function () {
    var STORAGE_KEY = 'neoflip_selected_scenario_v1';
    var state = {
      scenarios: [],     // array de textos descritivos das opções marcadas
      recommendations: [] // array de nomes das soluções recomendadas
    };

    function load() {
      try {
        var saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) {
          var parsed = JSON.parse(saved);
          if (parsed && Array.isArray(parsed.scenarios)) state.scenarios = parsed.scenarios;
          if (parsed && Array.isArray(parsed.recommendations)) state.recommendations = parsed.recommendations;
        }
      } catch (e) { /* sessionStorage indisponível */ }
      return state;
    }

    function save(scenarios, recommendations) {
      state.scenarios = scenarios || [];
      state.recommendations = recommendations || [];
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function get() {
      return state;
    }

    return {
      load: load,
      save: save,
      get: get
    };
  })();

  // seletor de necessidade
  (function () {
    var names = {
      finops: ['FinOps Performance', 'Gestão de FinOps em empresas', 'finops'],
      strategy: ['Cloud Strategy', 'Plano estratégico de cloud corporativa', 'strategy'],
      cyber: ['Cyber Defense & AppSec', 'Segurança corporativa e aplicacional', 'lock'],
      ccoe: ['CCoE & Governança Ágil', 'Estruturação de CCoE e gestão por OKRs', 'ccoe'],
      resilience: ['Resilience by Design', 'Continuidade e resiliência cibernética', 'resilience'],
      okr: ['CCoE & Governança Ágil', 'Gestão ágil por indicadores', 'okr'],
      platform: ['FlipOps & FlipGuard', 'Plataformas SaaS de FinOps e GRC (demo)', 'platform']
    };
    var boxes = document.querySelectorAll('.opts input'), list = document.getElementById('resList'), empty = document.getElementById('resEmpty'), cta = document.getElementById('resCta');
    if (!boxes.length) return;

    function update() {
      var score = {};
      var selectedScenarios = [];
      boxes.forEach(function (b) {
        if (b.checked) {
          var labelEl = b.parentElement ? b.parentElement.querySelector('span') : null;
          var text = labelEl ? labelEl.textContent.trim() : b.value;
          if (text) selectedScenarios.push(text);
          b.value.split(',').forEach(function (k) { score[k] = (score[k] || 0) + 1; });
        }
      });
      var keys = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; });
      list.innerHTML = '';
      var recommendedNames = [];
      var seenNames = {};

      keys.forEach(function (k) {
        var n = names[k];
        if (!n) return;
        var solName = n[0];
        if (!seenNames[solName]) {
          seenNames[solName] = true;
          recommendedNames.push(solName);
        }
        var li = document.createElement('li');
        li.innerHTML = '<img src="img/ic-' + n[2] + '-w.png" alt="" width="38" height="38"><span>' + n[0] + '<small>' + n[1] + '</small></span>';
        list.appendChild(li);
      });

      empty.hidden = keys.length > 0;
      cta.hidden = keys.length === 0;
      document.querySelectorAll('.svc[data-s]').forEach(function (c) { c.classList.toggle('rec', !!score[c.dataset.s]); });

      // Persiste no estado global compartilhado
      AppState.save(selectedScenarios, recommendedNames);
    }

    // Restaura estado inicial se houver no sessionStorage
    var initial = AppState.load();
    if (initial.scenarios && initial.scenarios.length > 0) {
      boxes.forEach(function (b) {
        var labelEl = b.parentElement ? b.parentElement.querySelector('span') : null;
        var text = labelEl ? labelEl.textContent.trim() : b.value;
        if (text && initial.scenarios.indexOf(text) !== -1) {
          b.checked = true;
        }
      });
      update();
    }

    boxes.forEach(function (b) { b.addEventListener('change', update); });

    // Ação do botão "Conversar sobre o meu cenário"
    if (cta) {
      cta.addEventListener('click', function () {
        var inputNome = document.querySelector('#form input[name=nome]');
        if (inputNome) {
          setTimeout(function () { inputNome.focus(); }, 400);
        }
      });
    }
  })();

  // formulario: abre o e-mail do cliente (sem back-end)
  var form = document.getElementById('form'), msg = document.getElementById('fmsg');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault(); msg.className = 'fmsg';
    var f = new FormData(form), nome = (f.get('nome') || '').trim(), email = (f.get('email') || '').trim();
    if (!nome || !/^\S+@\S+\.\S+$/.test(email)) { msg.textContent = 'Informe seu nome e um e-mail válido.'; msg.className = 'fmsg err'; return; }
    var to = CFG.email || '';
    if (!to || to.charAt(0) === '[') { msg.textContent = 'Obrigado! O canal de e-mail da NeoFlip ainda está sendo configurado; tente novamente em breve.'; return; }

    var empresa = (f.get('empresa') || '').trim();
    var userMsg = (f.get('msg') || '').trim();
    var state = AppState.get();

    // Composição estruturada do corpo do e-mail
    var parts = [];
    parts.push('Nome: ' + nome);
    if (empresa) parts.push('Empresa: ' + empresa);
    parts.push('E-mail: ' + email);

    // Se houver cenários marcados pelo cliente, insere o bloco estruturado
    if (state.scenarios && state.scenarios.length > 0) {
      parts.push('');
      parts.push('--------------------------------------------------');
      parts.push('Cenário selecionado pelo cliente:');
      parts.push('');
      state.scenarios.forEach(function (sc) {
        parts.push('✅ ' + sc);
      });
      parts.push('--------------------------------------------------');
      if (state.recommendations && state.recommendations.length > 0) {
        parts.push('Recomendações apresentadas:');
        parts.push('');
        state.recommendations.forEach(function (rec) {
          parts.push('- ' + rec);
        });
        parts.push('--------------------------------------------------');
      }
    }

    parts.push('');
    parts.push('Mensagem:');
    parts.push(userMsg || '(Solicitação de demonstração e conversa de escopo enviada pelo site)');

    var body = parts.join('\n');
    var subject = 'Demonstração NeoFlip' + (empresa ? ' - ' + empresa : '');
    window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    msg.textContent = 'Abrindo o seu aplicativo de e-mail com os dados e cenários selecionados para concluir o envio.';
  });
})();
