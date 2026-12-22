// Keep the selected documentation section when a shared article links to another.
(() => {
  const english = () => location.pathname.startsWith('/en/');
  const localized = (zh, en) => english() ? en : zh;
  const prefix = () => localized('', '/en');
  const slug = path => path.replace(/^\/en(?=\/)/, '');
  const labels = {
    '/templates': ['模板', 'Templates'], '/blog': ['博客', 'Blog'],
    '/faq': ['帮助中心', 'Help Center'], '/changelog': ['更新日志', 'Changelog'],
  };
  function localizeNav() {
    for (const a of document.querySelectorAll('.navbar-link a')) {
      if (a.hostname !== 'browser.lexmount.cn' || !labels[a.pathname]) continue;
      const label = a.querySelector('span') || a;
      if (label.childElementCount === 0) label.textContent = localized(...labels[a.pathname]);
    }
    const entry = document.querySelector('#search-bar-entry [data-search-item="trigger-label"]');
    if (entry) entry.textContent = localized('搜索文档', 'Search docs');
  }

  // The mobile actions dialog mounts its own links when opened.
  document.addEventListener('click', event => {
    if (event.target.closest('#navbar button[aria-label="更多操作"]')) requestAnimationFrame(localizeNav);
  }, true);

  // The built-in language menu selects the corresponding article but omits
  // the chapter fragment. Preserve it only for an explicit language change.
  const pending = 'lex-docs-chapter';
  function rememberChapter(event) {
    const item = event.target.closest('[data-component-part="localization-select-item"]');
    if (!item || !location.hash || item.getAttribute('aria-selected') === 'true') return;
    const path = (english() ? '' : '/en') + slug(location.pathname);
    try {
      sessionStorage.setItem(pending, JSON.stringify({path, hash: location.hash, time: Date.now()}));
    } catch {}
  }
  document.addEventListener('click', rememberChapter, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') rememberChapter(event);
  }, true);
  // A bookmark can be positioned before the sticky picker and tables mount.
  // Only realign the initial entry, leaving browser history restoration intact.
  let incoming = performance.getEntriesByType('navigation')[0]?.type === 'navigate' && location.hash;
  function restoreChapter(path) {
    const initial = incoming;
    incoming = null;
    if (initial && initial === location.hash) {
      const target = document.getElementById(initial.slice(1));
      if (!target) return;
      requestAnimationFrame(() => {
        if (!target.isConnected || location.hash !== initial) return;
        const top = target.getBoundingClientRect().top;
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
        if (top > -margin && top < 2 * margin) target.scrollIntoView({behavior: 'instant'});
      });
      return;
    }
    try {
      const entry = JSON.parse(sessionStorage.getItem(pending));
      if (!entry || entry.path !== path) return;
      sessionStorage.removeItem(pending);
      if (Date.now() - entry.time > 10000 || location.hash || !entry.hash.startsWith('#')) return;
      const target = document.getElementById(entry.hash.slice(1));
      if (!target) return;
      history.replaceState(history.state, '', location.pathname + location.search + entry.hash);
      requestAnimationFrame(() => {
        if (target.isConnected && location.hash === entry.hash) target.scrollIntoView({behavior: 'instant'});
      });
    } catch {}
  }

  const shared = /^\/(?:runtime\/capabilities(?:\/.*)?|web(?:fetch|extract)\/reference\/.+|(?:nodejs|python)-sdk(?:\/(?:quickstart|capabilities|examples))?|agent\/(?:integration|reference)|usage)$/;
  const primaryOnly = new Set(['/runtime/quickstart', '/guides/session-lifecycle',
    '/guides/browser-agent-takeover', '/guides/extract-content']);
  const supplemental = {
    '/plans': ['#web-fetch-request-packs', '#official-proxy-traffic'],
    '/guides/browser-modes': ['#bound-concurrency', '#playground'],
  };

  function showTrail(path, api) {
    const crumb = document.querySelector('#header .eyebrow');
    const selected = document.querySelector('#sidebar a[aria-current="page"]');
    if (!crumb || !selected || selected.pathname !== path) return;
    const trail = [];
    for (let node = selected; node && node.id !== 'navigation-items'; node = node.parentElement) {
      if (node.dataset.title) trail.unshift(node.dataset.title);
      const group = node.querySelector(':scope > .sidebar-group-header .sidebar-title');
      if (group) trail.unshift(group.textContent.trim());
    }
    if (!trail.length) return;
    if (api) {
      if (['Browser reference', 'Browser 接口'].includes(trail[0])) trail[0] = 'Browser';
      else trail.shift();
      if (trail.at(-1) === trail.at(-2)) trail.pop();
      trail.unshift('API & SDK');
    } else if (trail.length > 1 && trail.at(-1) === trail.at(-2)) {
      trail[trail.length - 1] = localized('概览', 'Overview');
    } else if (slug(path) === '/agent/instructions') {
      trail[trail.length - 1] = document.querySelector('#page-title').textContent;
    }
    const text = trail.join(' / ');
    if (crumb.textContent !== text) crumb.textContent = text;
  }

  function linkSharedArticles(content) {
    for (const a of content.querySelectorAll('a[href^="/"]')) {
      if (a.origin === location.origin && shared.test(slug(a.pathname))) {
        a.pathname = prefix() + '/api' + slug(a.pathname);
      }
    }
  }

  function formatOrganization(article) {
    const matrix = article.querySelector('#matrix ~ [data-table-wrapper] table');
    if (matrix && !matrix.classList.contains('permissions-matrix')) {
      matrix.classList.add('permissions-matrix');
      for (const row of matrix.tBodies[0].rows) {
        const cells = [...row.cells];
        if (cells.length > 1 && cells.slice(1).every(c => !c.textContent.trim())) {
          cells[0].colSpan = cells.length;
          cells.slice(1).forEach(c => { c.hidden = true; });
        }
      }
    }
    // Consecutive rows in the resource table share a scope.
    const table = article.querySelector('table');
    if (!table || table.classList.contains('scope-table')) return;
    table.classList.add('scope-table');
    let scope;
    for (const row of table.tBodies[0].rows) {
      const cell = row.cells[0];
      if (cell.textContent.trim()) scope = cell;
      else if (scope) {
        scope.rowSpan++;
        cell.hidden = true;
      }
    }
  }

  function copyButton(label, getText, signal) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'lex-copy';
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
      '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a1 1 0 0 0 1 1h1"/></svg>' +
      '<span aria-live="polite"></span>';
    const caption = button.querySelector('span');
    caption.textContent = label;
    button.title = label;
    let reset;
    button.addEventListener('click', async () => {
      if (button.getAttribute('aria-busy') === 'true') return;
      clearTimeout(reset);
      button.setAttribute('aria-busy', 'true');
      caption.textContent = localized('复制中…', 'Copying…');
      try {
        if (!navigator.clipboard) throw new Error('Clipboard unavailable');
        const text = getText();
        if (typeof text === 'string') {
          await navigator.clipboard.writeText(text);
        } else if (window.ClipboardItem && navigator.clipboard.write) {
          // Start the clipboard write during the click, even on a slow network.
          const data = text.then(value => new Blob([value], {type: 'text/plain'}));
          const item = new ClipboardItem({'text/plain': data});
          await Promise.all([data, navigator.clipboard.write([item])]);
        } else {
          await navigator.clipboard.writeText(await text);
        }
        caption.textContent = localized('已复制', 'Copied');
      } catch {
        caption.textContent = localized('复制失败', 'Copy failed');
      } finally {
        button.removeAttribute('aria-busy');
        reset = setTimeout(() => { caption.textContent = label; }, 1500);
      }
    });
    signal.addEventListener('abort', () => {
      clearTimeout(reset);
      button.remove();
    });
    return button;
  }

  async function readMarkdown(path, signal) {
    const response = await fetch(path + '.md', {signal, headers: {Accept: 'text/markdown'}});
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
      throw new Error('Markdown unavailable');
    }
    // Exclude Mintlify's site-wide discovery instructions from the article.
    const text = (await response.text()).replace(/^> ## Documentation Index\r?\n(?:> .*\r?\n)+\r?\n/, '');
    if (!text.trim()) throw new Error('Empty article');
    return text;
  }

  function pageActions(title, path, signal) {
    const tools = document.createElement('div');
    tools.className = 'lex-page-actions';
    const menu = document.createElement('details');
    menu.innerHTML = '<summary>' + localized('打开', 'Open') + '<svg viewBox="0 0 16 16" aria-hidden="true">' +
      '<path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></summary>' +
      '<div></div>';
    // AI services cannot fetch loopback URLs. Shared pages have a single public source.
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const canonical = slug(path).replace(/^\/api(?=\/)/, '');
    const article = shared.test(canonical) ? prefix() + canonical : path;
    const url = local
      ? new URL('https://raw.githubusercontent.com/lexmount/lex-home-docs/c8b2480c9be28feb081ad3dffc557cb41a0c5255/cn' + article + '.mdx')
      : new URL(path + '.md', location.origin);
    const q = localized('请阅读 ' + url.href + '，以便我就这篇文档提问。',
      'Read ' + url.href + ' so I can ask questions about it.');
    const links = [
      ['ChatGPT', 'https://chatgpt.com/?' + new URLSearchParams({hints: 'search', q})],
      ['Claude', 'https://claude.ai/new?' + new URLSearchParams({q})],
    ];
    for (const [name, href] of links) {
      const link = document.createElement('a');
      link.textContent = name;
      link.setAttribute('aria-label', localized('在 ' + name + ' 中打开', 'Open in ' + name));
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.addEventListener('click', () => { menu.open = false; });
      menu.lastChild.append(link);
    }
    document.addEventListener('click', e => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    }, {signal});
    menu.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.firstChild.focus();
      }
    });
    menu.addEventListener('focusout', e => {
      if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
    });
    tools.append(copyButton(localized('复制 Markdown', 'Copy Markdown'), () => readMarkdown(path, signal), signal), menu);
    title.parentElement.before(tools);
    signal.addEventListener('abort', () => tools.remove());
  }

  function setupPrompts(title, article, signal) {
    const tags = document.createElement('div');
    tags.className = 'docs-products';
    tags.innerHTML = '<span>Cloud Browser</span><span>Web Fetch</span>';
    title.after(tags);
    signal.addEventListener('abort', () => tags.remove());
    for (const card of article.querySelectorAll('.setup-prompt')) {
      const row = card.querySelector('.prompt-heading');
      const code = card.querySelector('pre code');
      if (!row || !code) continue;
      const button = copyButton(localized('复制提示词', 'Copy prompt'), () => code.textContent.replace(/\n$/, ''), signal);
      button.title = localized('复制提示词：', 'Copy prompt for ') + row.textContent;
      row.append(button);
    }
  }

  // Cross-page navigation may apply the fragment before the article mounts.
  // Retry only for Project ID and stop on user input or history restoration.
  function alignProjectId() {
    if (slug(location.pathname) !== '/dashboard/keys' || location.hash !== '#project-id') return;
    const controller = new AbortController();
    const stop = () => controller.abort();
    const {signal} = controller;
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown', 'popstate', 'pagehide']) {
      window.addEventListener(type, stop, {signal, passive: true});
    }
    const started = performance.now();
    function align() {
      if (signal.aborted) return;
      if (slug(location.pathname) !== '/dashboard/keys' || location.hash !== '#project-id' ||
          performance.now() - started > 2000) return stop();
      const heading = document.getElementById('project-id');
      if (heading && heading.getClientRects().length) {
        const top = heading.getBoundingClientRect().top;
        if (window.scrollY === 0 && top > 120) heading.scrollIntoView({behavior: 'instant'});
        return stop();
      }
      requestAnimationFrame(align);
    }
    requestAnimationFrame(align);
  }
  if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') alignProjectId();
  window.addEventListener('mintlify:navigate', alignProjectId);

  let events;
  function init() {
    const url = new URL(location.href);
    if (url.searchParams.get('section') === 'api' && shared.test(slug(url.pathname))) {
      url.pathname = prefix() + '/api' + slug(url.pathname);
      url.searchParams.delete('section');
      location.replace(url);
      return;
    }
    events?.abort();
    events = new AbortController();
    const article = document.querySelector('#content[data-page-href]');
    if (!article) return;
    const fullPath = article.dataset.pageHref;
    const path = slug(fullPath);
    localizeNav();
    restoreChapter(fullPath);
    const api = path === '/api' || path.startsWith('/api/');
    showTrail(fullPath, api);
    const title = document.querySelector('#header #page-title');
    if (title) {
      pageActions(title, fullPath, events.signal);
      if (path === '/cli-mcp') setupPrompts(title, article, events.signal);
    }
    if (api) linkSharedArticles(article);
    if (path === '/organization') formatOrganization(article);

  }
  init();
  window.addEventListener('mintlify:navigate', init);
})();
