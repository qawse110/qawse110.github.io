(() => {
  'use strict';

  const root = document.documentElement;
  const content = window.ORBITAL_CONTENT;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  if (!content) return;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const ARROW_ICON = '<svg class="icon icon--arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 12.5 12.5 3.5M5 3.5h7.5V11"/></svg>';

  function radialPoints(values, radius, cx, cy, rotation) {
    const centerX = cx === undefined ? 250 : cx;
    const centerY = cy === undefined ? 250 : cy;
    const start = rotation === undefined ? -Math.PI / 2 : rotation;
    return values.map(function (value, index) {
      const angle = start + (index * Math.PI * 2) / values.length;
      return {
        x: centerX + Math.cos(angle) * radius * value,
        y: centerY + Math.sin(angle) * radius * value
      };
    });
  }

  function pointString(points) {
    return points.map(function (point) {
      return point.x.toFixed(1) + ',' + point.y.toFixed(1);
    }).join(' ');
  }

  function dotString(points) {
    return points.map(function (point, index) {
      return '<circle cx="' + point.x.toFixed(1) + '" cy="' + point.y.toFixed(1) + '" r="' + (index % 2 ? '3' : '4.2') + '"/>';
    }).join('');
  }

  const AGENT_POINTS = radialPoints([0.82, 0.64, 0.92, 0.72, 0.84, 0.62, 0.88, 0.70], 200);
  const LAB_POINTS = radialPoints([0.74, 0.88, 0.68, 0.82, 0.62, 0.78], 190);
  const HEX_GRID = [205, 150, 95].map(function (radius) {
    return '<polygon points="' + pointString(radialPoints([1, 1, 1, 1, 1, 1], radius)) + '"/>';
  }).join('');

  function launcherArt(project) {
    return [
      '<div class="art art--launcher">',
      '  <div class="art__chrome"><span>FIG. ' + project.index + ' / RUNTIME</span><span>ANDROID · LOCAL</span></div>',
      '  <div class="art__glow"></div>',
      '  <div class="art__orbit art__orbit--a"></div>',
      '  <div class="art__orbit art__orbit--b"></div>',
      '  <div class="launcher__device">',
      '    <span class="launcher__speaker"></span>',
      '    <div class="launcher__screen">',
      '      <div class="launcher__status"><span>LOCAL</span><span class="launcher__signal"><i></i><i></i><i></i></span></div>',
      '      <div class="launcher__word"><span>dsh</span><em>web</em></div>',
      '      <div class="launcher__terminal"><p><span>$</span> dsh web</p><p><span>→</span> 127.0.0.1:3080</p></div>',
      '      <div class="launcher__track"><i></i></div>',
      '      <div class="launcher__meta"><span>NODE.JS</span><span>AARCH64</span></div>',
      '    </div>',
      '  </div>',
      '  <div class="art__tag art__tag--a"><span class="art__tag-dot"></span>SINGLE APK</div>',
      '  <div class="art__tag art__tag--b">NO TERMUX</div>',
      '</div>'
    ].join('');
  }

  function agentArt(project) {
    return [
      '<div class="art art--agent">',
      '  <div class="art__chrome"><span>FIG. ' + project.index + ' / AGENT</span><span>TOOL CALLING · GAME SIM</span></div>',
      '  <div class="agent__aura"></div>',
      '  <svg class="agent__map" viewBox="0 0 500 500" focusable="false">',
      '    <defs><radialGradient id="agent-area-grad" cx="50%" cy="50%" r="62%"><stop offset="0" stop-color="#B5EAFF" stop-opacity=".55"/><stop offset=".58" stop-color="#8EDBFF" stop-opacity=".19"/><stop offset="1" stop-color="#8C7CFF" stop-opacity=".07"/></radialGradient></defs>',
      '    <g class="agent__grid">',
      '      <circle cx="250" cy="250" r="64"/><circle cx="250" cy="250" r="128"/><circle class="agent__grid-outer" cx="250" cy="250" r="212"/>',
      '      <path d="M250 25v450M25 250h450M91 91l318 318M409 91 91 409"/>',
      '    </g>',
      '    <circle class="agent__sweep" cx="250" cy="250" r="223" pathLength="360" stroke-dasharray="76 284"/>',
      '    <polygon class="agent__area" points="' + pointString(AGENT_POINTS) + '" pathLength="1"/>',
      '    <g class="agent__nodes">' + dotString(AGENT_POINTS) + '</g>',
      '    <circle class="agent__core" cx="250" cy="250" r="7"/>',
      '    <path class="agent__cross" d="M250 239v22M239 250h22"/>',
      '  </svg>',
      '  <span class="agent__word agent__word--n">DAMAGE</span>',
      '  <span class="agent__word agent__word--e">RELIC</span>',
      '  <span class="agent__word agent__word--s">TEAM</span>',
      '  <span class="agent__word agent__word--w">EIDOLON</span>',
      '  <div class="art__tag art__tag--a"><span class="art__tag-dot"></span>17 TOOLS</div>',
      '  <div class="art__tag art__tag--b">LLM × GAME</div>',
      '</div>'
    ].join('');
  }

  function mobileArt(project) {
    return [
      '<div class="art art--mobile">',
      '  <div class="art__chrome"><span>FIG. ' + project.index + ' / SHELL</span><span>WEB CLIENT · PLUGIN</span></div>',
      '  <div class="mobile__halo"></div>',
      '  <div class="mobile__ghost"></div>',
      '  <div class="mobile__pane mobile__pane--left">',
      '    <div class="mobile__minihead"><span>TOOLS</span><i></i></div>',
      '    <div class="mobile__swatches"><i></i><i></i><i></i></div>',
      '    <div class="mobile__bar mobile__bar--80"></div>',
      '    <div class="mobile__bar mobile__bar--55"></div>',
      '    <div class="mobile__bar mobile__bar--68"></div>',
      '    <div class="mobile__bar mobile__bar--42"></div>',
      '  </div>',
      '  <div class="mobile__pane mobile__pane--front">',
      '    <div class="mobile__minihead"><span>dsh <b>/ shell</b></span><span class="mobile__status-dot"></span></div>',
      '    <div class="mobile__big">Sessions</div>',
      '    <div class="mobile__rows">',
      '      <div class="mobile__row mobile__row--active"><i></i><span><b></b><em></em></span></div>',
      '      <div class="mobile__row"><i></i><span><b></b><em></em></span></div>',
      '      <div class="mobile__row"><i></i><span><b></b><em></em></span></div>',
      '    </div>',
      '    <div class="mobile__tabbar"><span class="is-active">Sessions</span><span>Tools</span><span>Settings</span></div>',
      '  </div>',
      '  <div class="mobile__pane mobile__pane--right">',
      '    <div class="mobile__minihead"><span>SETTINGS</span><i></i></div>',
      '    <div class="mobile__orbs"><i></i><i></i><i></i></div>',
      '    <div class="mobile__bar mobile__bar--72"></div>',
      '    <div class="mobile__bar mobile__bar--48"></div>',
      '  </div>',
      '  <div class="art__tag art__tag--a"><span class="art__tag-dot"></span>SHELL.OVERLAY</div>',
      '  <div class="art__tag art__tag--b">NARROW VIEWPORT</div>',
      '</div>'
    ].join('');
  }

  function labArt(project) {
    return [
      '<div class="art art--lab">',
      '  <div class="art__chrome"><span>FIG. ' + project.index + ' / LAB</span><span>COMPOSE · ROOM · OFFLINE</span></div>',
      '  <div class="lab__aura"></div>',
      '  <svg class="lab__radar" viewBox="0 0 500 500" focusable="false">',
      '    <defs><radialGradient id="lab-area-grad" cx="50%" cy="50%" r="64%"><stop offset="0" stop-color="#FFE6C9" stop-opacity=".5"/><stop offset=".55" stop-color="#FFBC85" stop-opacity=".2"/><stop offset="1" stop-color="#FFBC85" stop-opacity=".04"/></radialGradient></defs>',
      '    <g class="lab__grid">' + HEX_GRID + '<path class="lab__guides" d="M250 25v450M48 140l404 220M452 140 48 360"/></g>',
      '    <polygon class="lab__area" points="' + pointString(LAB_POINTS) + '" pathLength="1"/>',
      '    <g class="lab__nodes">' + dotString(LAB_POINTS) + '</g>',
      '    <circle class="lab__center" cx="250" cy="250" r="7"/>',
      '  </svg>',
      '  <span class="lab__axis lab__axis--1">VALUE</span>',
      '  <span class="lab__axis lab__axis--2">LOOP</span>',
      '  <span class="lab__axis lab__axis--3">TEAM</span>',
      '  <span class="lab__axis lab__axis--4">SCENE</span>',
      '  <span class="lab__axis lab__axis--5">MECH</span>',
      '  <span class="lab__axis lab__axis--6">UTILITY</span>',
      '  <div class="art__tag art__tag--a"><span class="art__tag-dot"></span>OFFLINE FIRST</div>',
      '  <div class="art__tag art__tag--b">6-D SCORE</div>',
      '</div>'
    ].join('');
  }

  const VISUALS = {
    launcher: launcherArt,
    agent: agentArt,
    mobile: mobileArt,
    lab: labArt
  };

  function renderProjects() {
    const list = $('[data-work-list]');
    if (!list) return;
    const fragment = document.createDocumentFragment();

    content.projects.forEach(function (project, index) {
      const isFlipped = index % 2 === 1;
      const titleId = project.id + '-title';
      const card = make('article', 'project project--' + project.accent + (isFlipped ? ' project--flip' : ''));
      card.setAttribute('aria-labelledby', titleId);
      card.setAttribute('data-reveal', '');
      card.style.setProperty('--reveal-delay', (isFlipped ? '80' : '0') + 'ms');

      const info = make('div', 'project__info');
      const topLine = make('div', 'project__topline');
      const topArrow = make('span', 'project__top-arrow', '↗');
      topArrow.setAttribute('aria-hidden', 'true');
      topLine.append(
        make('span', 'project__index', project.index),
        make('span', 'project__kicker', project.kicker),
        topArrow
      );
      const title = make('h3', 'project__title' + (project.name.length > 16 ? ' project__title--compact' : ''), project.name);
      title.id = titleId;
      const summary = make('p', 'project__summary', project.summary);
      const proof = make('p', 'project__proof', project.proof);
      const stack = make('ul', 'project__stack');
      stack.setAttribute('aria-label', project.name + ' 使用的技术');
      project.stack.forEach(function (tech) {
        stack.appendChild(make('li', 'project__tech', tech));
      });
      const link = make('a', 'project__link');
      link.href = project.repo;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', '查看仓库：' + project.name + '（在新标签页打开）');
      link.innerHTML = '<span>查看仓库</span>' + ARROW_ICON;

      info.append(topLine, title, summary, proof, stack, link);

      const visual = make('div', 'project__visual');
      visual.setAttribute('aria-hidden', 'true');
      const painter = VISUALS[project.visual];
      visual.innerHTML = painter ? painter(project) : '';

      card.append(info, visual);
      fragment.appendChild(card);
    });

    list.replaceChildren(fragment);
  }

  function renderPrinciples() {
    const list = $('[data-principles]');
    if (!list) return;
    const fragment = document.createDocumentFragment();
    content.principles.forEach(function (item, index) {
      const row = make('li', 'principle');
      row.setAttribute('data-reveal', '');
      row.style.setProperty('--reveal-delay', (index * 70) + 'ms');
      const number = make('span', 'principle__num', item.number);
      number.setAttribute('aria-hidden', 'true');
      const body = make('div', 'principle__body');
      const head = make('div', 'principle__head');
      head.append(
        make('h3', 'principle__title', item.title),
        make('p', 'principle__signal', item.signal)
      );
      body.append(head, make('p', 'principle__text', item.text));
      row.append(number, body);
      fragment.appendChild(row);
    });
    list.replaceChildren(fragment);
  }

  function renderStack() {
    const list = $('[data-stack]');
    if (!list) return;
    const fragment = document.createDocumentFragment();
    content.stack.forEach(function (item) {
      const row = make('li', 'stack__item');
      row.append(
        make('span', 'stack__num', item.number),
        make('span', 'stack__name', item.name),
        make('span', 'stack__detail', item.detail)
      );
      fragment.appendChild(row);
    });
    list.replaceChildren(fragment);
  }

  function setupMenu() {
    const dialog = document.getElementById('site-menu');
    const openButton = $('[data-menu-open]');
    if (!dialog || !openButton) return;
    if (typeof dialog.showModal !== 'function') {
      openButton.hidden = true;
      return;
    }
    const closeButton = $('[data-menu-close]', dialog);
    let lastFocused = null;

    function openMenu() {
      lastFocused = document.activeElement;
      dialog.showModal();
      openButton.setAttribute('aria-expanded', 'true');
      root.classList.add('menu-open');
      if (closeButton) closeButton.focus();
    }

    function closeMenu() {
      if (dialog.open) dialog.close();
    }

    openButton.addEventListener('click', openMenu);
    if (closeButton) closeButton.addEventListener('click', closeMenu);
    dialog.addEventListener('keydown', function (event) {
      if (event.key !== 'Tab') return;
      const focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog).filter(function (item) { return item.getClientRects().length > 0; });
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    dialog.addEventListener('close', function () {
      openButton.setAttribute('aria-expanded', 'false');
      root.classList.remove('menu-open');
      const target = lastFocused instanceof HTMLElement ? lastFocused : openButton;
      target.focus({ preventScroll: true });
    });
    $$('[data-menu-link]', dialog).forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });
  }

  function setupReveal() {
    const items = $$('[data-reveal]');
    if (!items.length) return;
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

    root.classList.add('motion-ready');

    const observer = new IntersectionObserver(function (entries, instance) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });

    items.forEach(function (item) { observer.observe(item); });

    const onChange = function (event) {
      if (!event.matches) return;
      observer.disconnect();
      root.classList.remove('motion-ready');
      items.forEach(function (item) { item.classList.add('is-visible'); });
    };
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onChange);
  }

  function initMagnetic() {
    $$('[data-magnetic]').forEach(function (element) {
      const reset = function () {
        element.style.setProperty('--mag-x', '0px');
        element.style.setProperty('--mag-y', '0px');
      };
      element.addEventListener('pointermove', function (event) {
        if (!finePointer.matches || reducedMotion.matches) return;
        const rect = element.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
        element.style.setProperty('--mag-x', x.toFixed(1) + 'px');
        element.style.setProperty('--mag-y', y.toFixed(1) + 'px');
      });
      element.addEventListener('pointerleave', reset);
      element.addEventListener('pointercancel', reset);
    });
  }

  function initProjectHover() {
    $$('.project').forEach(function (card) {
      const visual = $('.project__visual', card);
      if (!visual) return;
      const reset = function () {
        visual.style.removeProperty('--tilt-x');
        visual.style.removeProperty('--tilt-y');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
      };
      card.addEventListener('pointermove', function (event) {
        if (!finePointer.matches || reducedMotion.matches) return;
        const rect = card.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        visual.style.setProperty('--tilt-x', ((0.5 - py) * 3).toFixed(2) + 'deg');
        visual.style.setProperty('--tilt-y', ((px - 0.5) * 4).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', reset);
      card.addEventListener('pointercancel', reset);
    });
  }

  function setupScrollState() {
    const header = $('[data-header]');
    const sections = ['work', 'approach'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    const links = $$('[data-nav]');
    let raf = 0;

    function update() {
      raf = 0;
      const scrolled = window.scrollY > 24;
      let active = '';
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.38) active = section.id;
      });
      if (header) header.classList.toggle('is-scrolled', scrolled);
      links.forEach(function (link) {
        if (link.dataset.nav === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    function requestUpdate() {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    requestUpdate();
  }

  function setYear() {
    $$('[data-year]').forEach(function (node) { node.textContent = String(new Date().getFullYear()); });
  }

  function init() {
    renderProjects();
    renderPrinciples();
    renderStack();
    setupMenu();
    setupReveal();
    initMagnetic();
    initProjectHover();
    setupScrollState();
    setYear();
    root.dataset.ready = 'true';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();