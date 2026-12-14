'use strict';

/**
 * Configuração central do portfólio — Natan Rizzo
 * Para trocar prints reais ou inserir links dos projetos, edite imageSrc / liveUrl abaixo.
 */
const PORTFOLIO_CONFIG = {
  whatsappNumber: '5524998676926',
  calendarUrl: '',    // Ex.: 'https://cal.com/natanrizzo/reuniao'
  lensContent: {
    visibilidade: {
      heroHeading: 'Sites e soluções para empresas de Petrópolis serem encontradas — e escolhidas.',
      editorialHeading: 'Presença que passa confiança e faz sua empresa se destacar na região',
      editorialCopy:
        'Quando um cliente de Petrópolis pesquisa sua clínica, loja ou serviço na internet, a primeira impressão decide se ele entra em contato. Estruturo sua base visual, sua presença local no Google e, quando o momento pede, coordeno parceiros de social media e publicidade paga dentro da mesma direção.',
      editorialImage: 'assets/case-self-storage-arch.jpg',
      editorialImageAlt: 'Fachada arquitetônica de projeto atendido em Petrópolis',
      casesSub: 'Projetos de presença digital entregues para empresas de Petrópolis e região.',
      pillarsHeadingLines: [
        'Por que boas empresas',
        'perdem clientes antes do',
        { italic: 'primeiro contato' }
      ],
      pillarsSub: 'O cliente decide se confia em você antes de falar com você.',
      pillars: [
        {
          kicker: 'Primeira impressão',
          title: 'Quem não confia no que vê, fecha a aba.',
          body: 'O cliente compara sua empresa antes de chamar. O improviso esconde sua qualidade.'
        },
        {
          kicker: 'Valor percebido',
          title: 'Ser bem visto evita disputar preço.',
          body: 'Comunicação clara elimina a briga por descontos e destaca o seu valor.'
        },
        {
          kicker: 'Direção única',
          title: 'Você não precisa ser especialista.',
          body: 'Estratégia dedicada para transformar presença digital em novos negócios.'
        }
      ],
      defaultFocoValue: 'Para visibilidade'
    },
    solucoes: {
      heroHeading: 'Encontre a solução para o gargalo que você enfrenta.',
      editorialHeading: 'Você traz o gargalo do dia a dia e eu desenho a solução certa',
      editorialCopy:
        'Muitas empresas já têm clientes, mas perdem tempo e vendas por falta de organização, atendimento lento no WhatsApp ou campanhas sem direção. Sem despejar lista de ferramentas técnicas, entendemos onde sua operação trava e estruturamos a solução prática.',
      editorialImage: 'assets/case-luxbot.jpg',
      editorialImageAlt: 'Dispositivo representando solução de atendimento inteligente LuxBot',
      casesSub: 'Sistemas e soluções desenvolvidos para destravar gargalos reais de operação.',
      pillarsHeadingLines: ['O custo invisível do que ainda', 'depende de improviso'],
      pillarsSub:
        'Muitas empresas já têm demanda, mas perdem fôlego todos os dias no que acontece depois que o cliente chega.',
      pillars: [
        {
          kicker: 'Gargalos silenciosos',
          title: 'Demora e ruído custam vendas todos os dias',
          body: 'Um cliente sem retorno na hora certa ou uma rotina presa na memória da equipe vaza faturamento sem aparecer no caixa no fim do mês.'
        },
        {
          kicker: 'Clareza para decidir',
          title: 'Quem não enxerga a operação, trabalha no escuro',
          body: 'Crescer no improviso cansa quem lidera e trava o time. Quando o processo ganha método, a empresa deixa de viver apagando incêndio.'
        },
        {
          kicker: 'Na medida certa',
          title: 'Você traz a dor real. O caminho vem depois',
          body: 'Você não precisa saber o nome técnico do que falta — basta trazer o que hoje consome tempo ou faz clientes escaparem pelo caminho.'
        }
      ],
      defaultFocoValue: 'Para soluções'
    }
  },
  cases: [
    {
      id: 'self-storage',
      logoSrc: 'assets/logo-case-self-storage.png',
      title: 'Self Storage Pedro Segundo',
      lens: 'visibilidade',
      lensLabel: 'Para visibilidade',
      meta: 'Centro, Petrópolis - RJ',
      shortDesc:
        'Site completo com planta em 3D dos 29 boxes, calculadora de tamanho ideal e captação para lista de espera.',
      challenge:
        'Quem procura um box para guardar móveis ou estoque raramente sabe calcular quantos metros quadrados precisa apenas lendo uma tabela de preços.',
      solution:
        'Site completo em Petrópolis com vista em 3D dos 29 boxes, planta 2D filtrável por metragem, calculadora de espaço por uso e captação organizada para lista de espera.',
      imageSrc: 'assets/case-self-storage.png',
      imagePosition: 'center 58%',
      imageAlt: 'Interface em 3D do projeto Self Storage Pedro Segundo em Petrópolis',
      liveUrl: ''
    },
    {
      id: 'moveis-pedro-ii',
      logoSrc: 'assets/logo-case-moveis-pedro-ii.png',
      title: 'Móveis Pedro II',
      lens: 'visibilidade',
      lensLabel: 'Para visibilidade',
      meta: 'Varejo regional, Petrópolis',
      shortDesc:
        'Apresentação digital estruturada para valorizar o catálogo, passar confiança na região e facilitar o contato comercial.',
      challenge:
        'No varejo local, quem pesquisa antes de visitar a loja julga a qualidade dos produtos pelo que encontra online. Uma vitrine fraca afasta o cliente qualificado.',
      solution:
        'Apresentação digital estruturada para valorizar o catálogo, passar confiança imediata na região e direcionar o contato comercial sem atrito.',
      imageSrc: 'assets/case-moveis.jpg',
      imagePosition: 'center 78%',
      imageAlt: 'Composição editorial do case Móveis Pedro II',
      liveUrl: ''
    },
    {
      id: 'lux-salus',
      logoSrc: 'assets/logo-case-lux-salus.png',
      title: 'Lux Salus',
      lens: 'visibilidade',
      lensLabel: 'Para visibilidade',
      meta: 'Saúde e Atendimento Local',
      shortDesc:
        'Presença digital desenhada para transmitir seriedade, acolhimento e clareza na primeira impressão de novos pacientes.',
      challenge:
        'Na área da saúde, credibilidade vem antes do contato. Informações soltas e visual improvisado geram insegurança em novos pacientes.',
      solution:
        'Site no ar em luxsalus.com.br, com hierarquia clara entre serviços e caminho direto para agendamento. Perfil do Google corrigido com o site cadastrado: 53 visualizações em novembro, +35% sobre outubro.',
      imageSrc: 'assets/case-luxsalus.jpg',
      imagePosition: 'center 62%',
      imageAlt: 'Estética arquitetônica do case Lux Salus',
      liveUrl: 'https://www.luxsalus.com.br'
    },
    {
      id: 'luxbot',
      logoSrc: 'assets/logo-case-luxbot.png',
      title: 'LuxBot',
      lens: 'solucoes',
      lensLabel: 'Para soluções',
      meta: 'Atendimento e Gestão com IA',
      shortDesc:
        'Plataforma multi-unidade com recepcionista IA 24h no WhatsApp, cruzamento de agenda por equipe e salas, lembretes automáticos e copiloto para o gestor.',
      challenge:
        'Clínicas e negócios com várias salas ou profissionais perdem agendamentos quando dependem só de resposta manual no WhatsApp e sofrem com conflitos de horário.',
      solution:
        'Plataforma multi-unidade com recepcionista IA 24h no WhatsApp, cruzamento de escala de equipe e salas, lembretes automáticos e copiloto de gestão.',
      imageSrc: 'assets/case-luxbot.jpg',
      imageAlt: 'Representação minimalista do sistema LuxBot para WhatsApp e gestão',
      liveUrl: ''
    }
  ]
};

(function initPortfolio() {
  const state = {
    lens: 'visibilidade',
    userEditedFocusSelect: false,
    lastFocusedBeforeModal: null
  };

  const els = {
    body: document.body,
    tablist: document.getElementById('lens-tablist'),
    thumb: document.getElementById('lens-thumb'),
    tabBtns: Array.from(document.querySelectorAll('[data-lens-target]')),
    menuToggle: document.getElementById('menu-toggle'),
    quickNav: document.getElementById('quick-nav-menu'),
    heroRoleHeading: document.getElementById('hero-role-heading'),
    heroAmbientCanvas: document.getElementById('hero-ambient-canvas'),
    editorialHeading: document.getElementById('editorial-heading'),
    editorialCopy: document.getElementById('editorial-copy'),
    editorialImg: document.getElementById('editorial-img'),
    casesSub: document.getElementById('cases-sub'),
    worksGrid: document.getElementById('works-grid'),
    arcFan: document.getElementById('arc-fan'),
    arcDial: document.getElementById('arc-dial'),
    solutionsBento: document.getElementById('solucoes-bento'),
    pillarsHeading: document.getElementById('pillars-heading'),
    pillarsSub: document.getElementById('pillars-sub'),
    pillarsGrid: document.getElementById('pillars-grid'),
    planBtns: Array.from(document.querySelectorAll('[data-select-plan]')),
    jumpLensBtns: Array.from(document.querySelectorAll('[data-jump-lens]')),
    form: document.getElementById('briefing-form'),
    inputNome: document.getElementById('input-nome'),
    inputEmpresa: document.getElementById('input-empresa'),
    inputFoco: document.getElementById('input-foco'),
    inputPlano: document.getElementById('input-plano'),
    inputContexto: document.getElementById('input-contexto'),
    errorNome: document.getElementById('error-nome'),
    errorEmpresa: document.getElementById('error-empresa'),
    briefingSuccess: document.getElementById('briefing-success'),
    briefingOutput: document.getElementById('briefing-output'),
    btnCopyBriefing: document.getElementById('btn-copy-briefing'),
    btnWhatsappBriefing: document.getElementById('btn-whatsapp-briefing'),
    btnEditBriefing: document.getElementById('btn-edit-briefing'),
    copyFeedback: document.getElementById('copy-feedback'),
    directContactActions: document.getElementById('direct-contact-actions'),
    caseModal: document.getElementById('case-modal'),
    closeCaseModal: document.getElementById('close-case-modal'),
    modalCaseLens: document.getElementById('modal-case-lens'),
    modalCaseTitle: document.getElementById('modal-case-title'),
    modalCaseLocation: document.getElementById('modal-case-location'),
    modalCaseImg: document.getElementById('modal-case-img'),
    modalCaseChallenge: document.getElementById('modal-case-challenge'),
    modalCaseSolution: document.getElementById('modal-case-solution'),
    modalCaseExternal: document.getElementById('modal-case-external'),
    modalCaseCta: document.getElementById('modal-case-cta'),
    privacyModal: document.getElementById('privacy-modal'),
    openPrivacyModal: document.getElementById('open-privacy-modal'),
    closePrivacyModal: document.getElementById('close-privacy-modal')
  };

  function createEl(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function setMultilineText(targetEl, lines) {
    if (!targetEl) return;
    const nodes = [];
    lines.forEach((line, idx) => {
      if (idx > 0) nodes.push(document.createElement('br'));
      if (line && typeof line === 'object' && line.italic) { const em=document.createElement('em'); em.className='pillars-heading__italic'; em.textContent=line.italic; nodes.push(em); } else { nodes.push(document.createTextNode(line)); }
    });
    targetEl.replaceChildren(...nodes);
  }

  function positionPillThumb() {
    const activeBtn = els.tabBtns.find((btn) => btn.dataset.lensTarget === state.lens);
    if (!activeBtn || !els.thumb) return;
    els.thumb.style.width = `${activeBtn.offsetWidth}px`;
    els.thumb.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  }


  function appendCaseLogo(frame, item) {
    if (!item.logoSrc) return;
    const chip = createEl('span', 'work-card__logo-chip');
    const logo = document.createElement('img');
    logo.src = item.logoSrc;
    logo.alt = `Logo ${item.title}`;
    logo.loading = 'lazy';
    chip.append(logo);
    frame.append(chip);
  }

  function renderWorks(lensKey) {
    const filtered = PORTFOLIO_CONFIG.cases.filter((item) => item.lens === lensKey);
    els.worksGrid.className =
      lensKey === 'visibilidade'
        ? 'works-grid works-grid--visibilidade'
        : 'works-grid works-grid--solucoes';

    const cards = filtered.map((item) => {
      if (lensKey === 'solucoes') {
        const btn = createEl('button', 'work-card work-card--featured-solution');
        btn.type = 'button';
        btn.dataset.openCase = item.id;
        btn.setAttribute('aria-label', `Ver detalhes de ${item.title}`);

        const frame = createEl('span', 'work-card__frame');
        const img = document.createElement('img');
        img.src = item.imageSrc;
        img.alt = item.imageAlt;
        img.loading = 'lazy';
        frame.append(img);
        appendCaseLogo(frame, item);

        const caption = createEl('span', 'work-card__caption');
        caption.append(
          createEl('span', 'work-card__kicker', item.lensLabel),
          createEl('span', 'work-card__title', item.title),
          createEl('span', 'work-card__meta', item.meta),
          createEl('span', 'work-card__summary', item.shortDesc),
          createEl('span', 'work-card__cta-hint', 'Ver detalhes do case')
        );

        btn.append(frame, caption);
        return btn;
      }

      const btn = createEl('button', 'work-card work-card--wide');
      btn.type = 'button';
      btn.dataset.openCase = item.id;
      btn.setAttribute('aria-label', `Ver detalhes de ${item.title}`);

      const frame = createEl('span', 'work-card__frame');
      const img = document.createElement('img');
      img.src = item.imageSrc;
      img.alt = item.imageAlt;
      if (item.imagePosition) img.style.objectPosition = item.imagePosition;
      img.loading = 'lazy';
      frame.append(img);
      appendCaseLogo(frame, item);

      const caption = createEl('span', 'work-card__caption');
      caption.append(
        createEl('span', 'work-card__title', item.title),
        createEl('span', 'work-card__meta', item.meta)
      );

      btn.append(frame, caption);
      return btn;
    });

    els.worksGrid.replaceChildren(...cards);
  }

  function renderPillars(lensKey) {
    const config = PORTFOLIO_CONFIG.lensContent[lensKey];
    setMultilineText(els.pillarsHeading, config.pillarsHeadingLines);
    els.pillarsSub.textContent = config.pillarsSub;

    const cards = config.pillars.map((pillar) => {
      const article = createEl('article', 'pillar-card');
      const head = createEl('div');
      head.append(
        createEl('span', 'pillar-kicker', pillar.kicker),
        createEl('h3', '', pillar.title)
      );
      const body = createEl('p', '', pillar.body);
      article.append(head, body);
      return article;
    });

    els.pillarsGrid.replaceChildren(...cards);
  }

  function applyLensContent(lensKey) {
    const config = PORTFOLIO_CONFIG.lensContent[lensKey];
    els.body.dataset.lens = lensKey;

    els.tabBtns.forEach((btn) => {
      const selected = btn.dataset.lensTarget === lensKey;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
    });

    if (els.heroRoleHeading) {
      els.heroRoleHeading.textContent = config.heroHeading;
    }
    els.editorialHeading.textContent = config.editorialHeading;
    els.editorialCopy.textContent = config.editorialCopy;
    if (els.editorialImg) {
      els.editorialImg.src = config.editorialImage;
      els.editorialImg.alt = config.editorialImageAlt;
    }
    if (els.casesSub) {
      els.casesSub.textContent = config.casesSub;
    }

    if (!state.userEditedFocusSelect && els.inputFoco) {
      els.inputFoco.value = config.defaultFocoValue;
    }

    if (els.solutionsBento) {
      const showBento = lensKey === 'solucoes';
      els.solutionsBento.hidden = !showBento;
      if (showBento) {
        els.solutionsBento.querySelectorAll('.bento-head, .bento-grid').forEach((node) => {
          node.classList.add('is-visible');
        });
      }
    }

    renderWorks(lensKey);
    renderPillars(lensKey);
    positionPillThumb();
  }

  function setLens(nextLens, options = { animate: true }) {
    if (!PORTFOLIO_CONFIG.lensContent[nextLens]) return;
    if (nextLens === state.lens && options.animate) return;

    state.lens = nextLens;
    positionPillThumb();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!options.animate || reduceMotion) {
      applyLensContent(nextLens);
      return;
    }

    els.body.classList.add('is-lens-swapping');
    window.setTimeout(() => {
      applyLensContent(nextLens);
      window.requestAnimationFrame(() => {
        els.body.classList.remove('is-lens-swapping');
      });
    }, 110);
  }

  /* Arco curvo contínuo movendo da direita para a esquerda com espaçamento limpo */
  function initMovingArc() {
    if (!els.arcFan) return;
    const tiles = Array.from(els.arcFan.querySelectorAll('.arc-tile'));
    if (!tiles.length) return;

    const minDeg = -58;
    const maxDeg = 58;
    const totalSpan = maxDeg - minDeg; // 116deg
    const stepDeg = totalSpan / tiles.length;
    const speedDegPerSec = 4.6;

    const angles = tiles.map((_, idx) => minDeg + idx * stepDeg);
    let lastTime = performance.now();

    function getParams() {
      const mobile = window.innerWidth <= 780;
      return {
        radius: mobile ? 330 : 700,
        fadeStart: mobile ? 36 : 40,
        fadeEnd: mobile ? 55 : 57
      };
    }

    function computeOpacity(deg, fadeStart, fadeEnd) {
      const absDeg = Math.abs(deg);
      if (absDeg <= fadeStart) return 1;
      if (absDeg >= fadeEnd) return 0;
      const t = (absDeg - fadeStart) / (fadeEnd - fadeStart);
      return Math.max(0, 1 - t * t * (3 - 2 * t));
    }

    function layoutTiles(params) {
      tiles.forEach((tile, idx) => {
        const deg = angles[idx];
        const rad = (deg * Math.PI) / 180;
        const x = params.radius * Math.sin(rad);
        const y = params.radius * (1 - Math.cos(rad));
        const opacity = computeOpacity(deg, params.fadeStart, params.fadeEnd);

        tile.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${deg.toFixed(2)}deg)`;
        tile.style.opacity = opacity.toFixed(3);
      });
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      const staticAngles = [-36, -18, 0, 18, 36, 58, 58];
      const params = getParams();
      tiles.forEach((tile, idx) => {
        if (idx >= 5) {
          tile.style.opacity = '0';
          return;
        }
        const deg = staticAngles[idx];
        const rad = (deg * Math.PI) / 180;
        const x = params.radius * Math.sin(rad);
        const y = params.radius * (1 - Math.cos(rad));
        tile.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${deg}deg)`;
        tile.style.opacity = computeOpacity(deg, params.fadeStart, params.fadeEnd).toFixed(3);
      });
      return;
    }

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const params = getParams();
      for (let i = 0; i < angles.length; i += 1) {
        angles[i] -= speedDegPerSec * dt;
        if (angles[i] < minDeg) {
          angles[i] += totalSpan;
        }
      }

      layoutTiles(params);
      window.requestAnimationFrame(tick);
    }

    layoutTiles(getParams());
    window.requestAnimationFrame(tick);
  }

  /* Mostrador radial concêntrico com traços em arco abaixo das fotos */
  function initArcDial() {
    if (!els.arcDial) return;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 1200 620');
    svg.setAttribute('fill', 'none');

    const cx = 600;
    const cy = 620;
    const rInner = 540;
    const rOuter = 558;
    const totalTicks = 108;
    const minAngle = -76;
    const maxAngle = 76;

    for (let i = 0; i <= totalTicks; i += 1) {
      const deg = minAngle + ((maxAngle - minAngle) * i) / totalTicks;
      const rad = (deg * Math.PI) / 180;
      const x1 = cx + rInner * Math.sin(rad);
      const y1 = cy - rInner * Math.cos(rad);
      const x2 = cx + rOuter * Math.sin(rad);
      const y2 = cy - rOuter * Math.cos(rad);

      const absDeg = Math.abs(deg);
      const edgeFade = Math.max(0.06, 1 - Math.pow(absDeg / 80, 2.2));
      const apexFade = absDeg < 14 ? 0.55 + (absDeg / 14) * 0.45 : 1;
      const opacity = (0.32 * edgeFade * apexFade).toFixed(3);

      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', x1.toFixed(2));
      line.setAttribute('y1', y1.toFixed(2));
      line.setAttribute('x2', x2.toFixed(2));
      line.setAttribute('y2', y2.toFixed(2));
      line.setAttribute('stroke', `rgba(255, 255, 255, ${opacity})`);
      line.setAttribute('stroke-width', '1.35');
      line.setAttribute('stroke-linecap', 'round');
      svg.appendChild(line);
    }

    els.arcDial.replaceChildren(svg);
  }

  /* Malha articulada de pontos luminosos no Hero que reage ao mouse */
  function initHeroAmbient() {
    const canvas = els.heroAmbientCanvas;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const pointer = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
      strength: 0,
      targetStrength: 0
    };

    const sparks = Array.from({ length: 46 }, (_, i) => ({
      rx: 0.18 + ((i * 37) % 64) / 100,
      ry: 0.08 + ((i * 53) % 82) / 100,
      radius: 0.9 + (i % 3) * 0.55,
      alpha: 0.14 + (i % 4) * 0.08,
      depth: 0.4 + (i % 5) * 0.2
    }));

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      const cols = 42;
      const rows = 34;
      const startX = width * 0.14;
      const spanX = width * 0.72;
      const startY = height * 0.06;
      const spanY = height * 0.86;

      const mx = pointer.x * width;
      const my = pointer.y * height;
      const influenceRadius = Math.max(140, Math.min(width, height) * 0.48);
      const offsetX = (pointer.x - 0.5) * 16 * pointer.strength;
      const offsetY = (pointer.y - 0.5) * 14 * pointer.strength;

      for (let r = 0; r < rows; r += 1) {
        const v = r / (rows - 1);
        for (let c = 0; c < cols; c += 1) {
          const u = c / (cols - 1);
          const baseX = startX + u * spanX + Math.sin(v * 3.5) * 14;
          const baseY = startY + v * spanY;

          let x = baseX + offsetX * 0.35;
          let y = baseY + offsetY * 0.35;
          let dotRadius = 0.95;
          let alphaBoost = 0;

          if (pointer.strength > 0.005) {
            const dx = mx - baseX;
            const dy = my - baseY;
            const dist = Math.hypot(dx, dy);
            if (dist < influenceRadius && dist > 0.001) {
              const t = 1 - dist / influenceRadius;
              const falloff = t * t * (3 - 2 * t) * pointer.strength;
              const pull = falloff * 0.28;
              x += dx * pull;
              y += dy * pull;
              dotRadius += falloff * 0.85;
              alphaBoost = falloff * 0.28;
            }
          }

          const fadeX = Math.sin(u * Math.PI);
          const fadeTop = Math.max(0, Math.min(1, y / (height * 0.14)));
          const fadeBottom = Math.max(0, Math.min(1, (height - y) / (height * 0.3)));
          const alpha = fadeX * fadeTop * fadeBottom * (0.2 + alphaBoost);

          if (alpha <= 0.01) continue;
          ctx.fillStyle = `rgba(176, 198, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      sparks.forEach((s) => {
        const x = width * s.rx + offsetX * s.depth;
        const y = height * s.ry + offsetY * s.depth;
        const fadeX = Math.max(0, 1 - Math.abs(x - width * 0.5) / (width * 0.42));
        const fadeTop = Math.max(0, Math.min(1, y / (height * 0.12)));
        const fadeBottom = Math.max(0, Math.min(1, (height - y) / (height * 0.3)));
        const alpha = s.alpha * fadeX * fadeTop * fadeBottom;
        if (alpha <= 0.01) return;
        ctx.fillStyle = `rgba(220, 232, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function tick() {
      const ease = 0.1;
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;
      pointer.strength += (pointer.targetStrength - pointer.strength) * ease;

      drawFrame();

      const settled =
        Math.abs(pointer.targetX - pointer.x) < 0.0008 &&
        Math.abs(pointer.targetY - pointer.y) < 0.0008 &&
        Math.abs(pointer.targetStrength - pointer.strength) < 0.002;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function scheduleTick() {
      if (reduceMotion || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    drawFrame();

    window.addEventListener('resize', () => {
      resize();
      drawFrame();
    });

    if (reduceMotion) return;

    window.addEventListener(
      'pointermove',
      (event) => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        pointer.targetX = (event.clientX - rect.left) / rect.width;
        pointer.targetY = (event.clientY - rect.top) / rect.height;
        pointer.targetStrength = 1;
        scheduleTick();
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      pointer.targetStrength = 0;
      scheduleTick();
    });
  }

  /* Reveal suave das seções no scroll, sem esconder nada se o JS falhar */
  function initScrollReveal() {
    document.body.classList.add('js-anim');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll(
      '.editorial-content, .editorial-media, .bento-head, .bento-grid, .section-head-row, .section-head-block, .works-grid, .pillars-grid, .pricing-grid, .arc-copy-wrap, .meeting-shell'
    );
    targets.forEach((el) => el.classList.add('reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((el) => observer.observe(el));
  }

  /* Parallax leve: hero desce mais devagar, imagem editorial desliza no scroll */
  function initParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const content = document.querySelector('.hero-content');
    const wordmarkLogo = document.querySelector('.hero-wordmark-logo');
    const editorialImg = els.editorialImg;
    let ticking = false;
    function update() {
      const y = window.scrollY;
      const vh = window.innerHeight;
      if (y < vh * 1.2) {
        if (content) content.style.transform = `translateY(${(y * -0.06).toFixed(1)}px)`;
        if (wordmarkLogo) wordmarkLogo.style.setProperty('--parallax-y', `${(y * 0.16).toFixed(1)}px`);
      }
      if (editorialImg) {
        const rect = editorialImg.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          const progress = (vh - rect.top) / (vh + rect.height);
          const clamped = Math.max(0, Math.min(1, progress));
          editorialImg.style.transform = `translateY(${((clamped - 0.5) * -18).toFixed(1)}px) scale(1.04)`;
        }
      }
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  function closeQuickMenu() {
    if (!els.quickNav || els.quickNav.hidden) return;
    els.quickNav.hidden = true;
    els.menuToggle.setAttribute('aria-expanded', 'false');
  }

  function openCaseModal(caseId, triggerEl) {
    const item = PORTFOLIO_CONFIG.cases.find((c) => c.id === caseId);
    if (!item || !els.caseModal) return;

    state.lastFocusedBeforeModal = triggerEl || document.activeElement;
    els.modalCaseLens.textContent = item.lensLabel;
    els.modalCaseTitle.textContent = item.title;
    els.modalCaseLocation.textContent = item.meta;
    els.modalCaseImg.src = item.imageSrc;
    els.modalCaseImg.alt = item.imageAlt;
    els.modalCaseChallenge.textContent = item.challenge;
    els.modalCaseSolution.textContent = item.solution;

    if (item.liveUrl) {
      els.modalCaseExternal.href = item.liveUrl;
      els.modalCaseExternal.hidden = false;
    } else {
      els.modalCaseExternal.hidden = true;
    }

    els.modalCaseCta.dataset.caseReference = item.title;
    els.modalCaseCta.dataset.caseLens = item.lens;
    els.caseModal.hidden = false;
    els.closeCaseModal.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    if (state.lastFocusedBeforeModal && typeof state.lastFocusedBeforeModal.focus === 'function') {
      state.lastFocusedBeforeModal.focus();
      state.lastFocusedBeforeModal = null;
    }
  }

  function buildWhatsAppUrl(message) {
    const digits = String(PORTFOLIO_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    if (!digits) return '';
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function initDirectContactActions() {
    const waUrl = buildWhatsAppUrl('Olá Natan, gostaria de agendar uma reunião de diagnóstico.');
    const calUrl = PORTFOLIO_CONFIG.calendarUrl;
    if (!waUrl && !calUrl) return;

    const nodes = [];
    if (waUrl) {
      const a = createEl('a', 'contact-capsule', 'Chamar no WhatsApp');
      a.href = waUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      nodes.push(a);
    }
    if (calUrl) {
      const a = createEl('a', 'contact-capsule', 'Abrir agenda');
      a.href = calUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      nodes.push(a);
    }

    els.directContactActions.replaceChildren(...nodes);
    els.directContactActions.hidden = false;
  }

  function validateForm() {
    let valid = true;
    const nome = els.inputNome.value.trim();
    const empresa = els.inputEmpresa.value.trim();

    if (!nome) {
      els.inputNome.setAttribute('aria-invalid', 'true');
      els.errorNome.textContent = 'Informe seu nome.';
      valid = false;
    } else {
      els.inputNome.removeAttribute('aria-invalid');
      els.errorNome.textContent = '';
    }

    if (!empresa) {
      els.inputEmpresa.setAttribute('aria-invalid', 'true');
      els.errorEmpresa.textContent = 'Informe a empresa e a cidade.';
      valid = false;
    } else {
      els.inputEmpresa.removeAttribute('aria-invalid');
      els.errorEmpresa.textContent = '';
    }

    if (!valid) {
      const firstInvalid = els.form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
    }

    return valid;
  }

  function formatBriefingSummary() {
    const nome = els.inputNome.value.trim();
    const empresa = els.inputEmpresa.value.trim();
    const foco = els.inputFoco.value;
    const plano = els.inputPlano ? els.inputPlano.value : '';
    const contexto = els.inputContexto.value.trim();

    const lines = [
      'Solicitação de Reunião — Natan Rizzo',
      `Nome: ${nome}`,
      `Empresa / Cidade: ${empresa}`,
      `Foco inicial: ${foco}`
    ];

    if (contexto) {
      lines.push(`Contexto: ${contexto}`);
    }

    return lines.join('\n');
  }

  // Menu compacto na cápsula esquerda
  if (els.menuToggle && els.quickNav) {
    els.menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = els.quickNav.hidden;
      els.quickNav.hidden = !willOpen;
      els.menuToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    els.quickNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeQuickMenu();
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.brand-capsule')) closeQuickMenu();
    });
  }

  // Pílula persistente (clique + setas do teclado)
  els.tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setLens(btn.dataset.lensTarget, { animate: true });
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight'
          ? (idx + 1) % els.tabBtns.length
          : (idx - 1 + els.tabBtns.length) % els.tabBtns.length;
        const target = els.tabBtns[nextIdx];
        target.focus();
        setLens(target.dataset.lensTarget, { animate: true });
      } else if (e.key === 'Home') {
        e.preventDefault();
        els.tabBtns[0].focus();
        setLens(els.tabBtns[0].dataset.lensTarget, { animate: true });
      } else if (e.key === 'End') {
        e.preventDefault();
        const last = els.tabBtns[els.tabBtns.length - 1];
        last.focus();
        setLens(last.dataset.lensTarget, { animate: true });
      }
    });
  });

  // Abertura de modal dos cards de case
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-case]');
    if (trigger) {
      openCaseModal(trigger.dataset.openCase, trigger);
    }
  });

  els.modalCaseCta.addEventListener('click', () => {
    const refCase = els.modalCaseCta.dataset.caseReference || '';
    const refLens = els.modalCaseCta.dataset.caseLens || 'visibilidade';
    closeModal(els.caseModal);

    const focoConfig = PORTFOLIO_CONFIG.lensContent[refLens];
    if (focoConfig && els.inputFoco) {
      els.inputFoco.value = focoConfig.defaultFocoValue;
      state.userEditedFocusSelect = true;
    }
    if (refCase && els.inputContexto && !els.inputContexto.value.trim()) {
      els.inputContexto.value = `Tenho interesse em um projeto na linha do case ${refCase}.`;
    }
    document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => els.inputNome.focus({ preventScroll: true }), 260);
  });

  // Seleção de faixa de investimento
  els.planBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenPlan = btn.dataset.selectPlan;
      if (chosenPlan && els.inputPlano) {
        els.inputPlano.value = chosenPlan;
      }
      els.briefingSuccess.hidden = true;
      els.form.hidden = false;
      document.getElementById('agendar').scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => els.inputNome.focus({ preventScroll: true }), 260);
    });
  });

  // Rodapé alterna pílula e volta ao topo
  els.jumpLensBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setLens(btn.dataset.jumpLens, { animate: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Modais
  els.closeCaseModal.addEventListener('click', () => closeModal(els.caseModal));
  els.caseModal.addEventListener('click', (e) => {
    if (e.target === els.caseModal) closeModal(els.caseModal);
  });

  els.openPrivacyModal.addEventListener('click', () => {
    state.lastFocusedBeforeModal = els.openPrivacyModal;
    els.privacyModal.hidden = false;
    els.closePrivacyModal.focus();
  });
  els.closePrivacyModal.addEventListener('click', () => closeModal(els.privacyModal));
  els.privacyModal.addEventListener('click', (e) => {
    if (e.target === els.privacyModal) closeModal(els.privacyModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuickMenu();
      closeModal(els.caseModal);
      closeModal(els.privacyModal);
    }
  });

  // Formulário
  els.inputFoco.addEventListener('change', () => {
    state.userEditedFocusSelect = true;
  });

  els.inputNome.addEventListener('input', () => {
    if (els.inputNome.value.trim()) {
      els.inputNome.removeAttribute('aria-invalid');
      els.errorNome.textContent = '';
    }
  });

  els.inputEmpresa.addEventListener('input', () => {
    if (els.inputEmpresa.value.trim()) {
      els.inputEmpresa.removeAttribute('aria-invalid');
      els.errorEmpresa.textContent = '';
    }
  });

  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const summary = formatBriefingSummary();
    els.briefingOutput.textContent = summary;

    const waHref = buildWhatsAppUrl(summary);
    if (waHref) {
      els.btnWhatsappBriefing.href = waHref;
      els.btnWhatsappBriefing.hidden = false;
    } else {
      els.btnWhatsappBriefing.hidden = true;
    }

    els.copyFeedback.textContent = '';
    els.form.hidden = true;
    els.briefingSuccess.hidden = false;
  });

  els.btnEditBriefing.addEventListener('click', () => {
    els.briefingSuccess.hidden = true;
    els.form.hidden = false;
    els.inputNome.focus();
  });

  els.btnCopyBriefing.addEventListener('click', async () => {
    const text = els.briefingOutput.textContent;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      els.copyFeedback.textContent = 'Resumo copiado.';
    } catch {
      els.copyFeedback.textContent = 'Selecione o texto acima para copiar manualmente.';
    }
  });

  if (typeof ResizeObserver !== 'undefined' && els.tablist) {
    const ro = new ResizeObserver(() => positionPillThumb());
    ro.observe(els.tablist);
  }
  window.addEventListener('resize', positionPillThumb);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(positionPillThumb);
  }

  const params = new URLSearchParams(window.location.search);
  const initialMode = params.get('modo') === 'solucoes' ? 'solucoes' : 'visibilidade';
  initDirectContactActions();
  initHeroAmbient();
  initArcDial();
  initMovingArc();
  initScrollReveal();
  initParallax();
  setLens(initialMode, { animate: false });
})();
