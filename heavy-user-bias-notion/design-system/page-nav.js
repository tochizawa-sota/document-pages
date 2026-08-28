(function () {
  function config() {
    return window.MB_PAGE_NAV && Array.isArray(window.MB_PAGE_NAV.items)
      ? window.MB_PAGE_NAV
      : null;
  }

  function currentId() {
    return (document.body && document.body.getAttribute('data-page-id')) || '';
  }

  function currentHash() {
    return window.location.hash ? window.location.hash.slice(1) : '';
  }

  function isRealPage(item) {
    return Boolean(item && item.href && item.href.indexOf('#') === -1);
  }

  function flattenPages(items, out) {
    items.forEach(function (item) {
      if (isRealPage(item)) out.push(item);
      if (Array.isArray(item.children)) flattenPages(item.children, out);
    });
    return out;
  }

  function makeLink(item, current, hash) {
    var link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.label || item.id || item.href;

    if (item.id === current) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }

    if (hash && item.href && item.href.endsWith('#' + hash)) {
      link.classList.add('is-section-active');
      link.setAttribute('aria-current', 'location');
    }

    return link;
  }

  function buildItems(items, current, hash, depth) {
    var list = document.createElement('ol');
    list.className = depth === 0 ? 'mb-page-nav-list' : 'mb-page-nav-sublist';

    items.forEach(function (item, index) {
      var li = document.createElement('li');
      li.className = 'mb-page-nav-item';

      var hasChildren = Array.isArray(item.children) && item.children.length > 0;
      var row = document.createElement('div');
      row.className = 'mb-page-nav-row';

      if (item.href) {
        row.appendChild(makeLink(item, current, hash));
      } else {
        var label = document.createElement('span');
        label.className = 'mb-page-nav-label';
        label.textContent = item.label || '';
        row.appendChild(label);
      }

      if (hasChildren) {
        var childId = 'mb-nav-children-' + (item.id || depth + '-' + index);
        var toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'mb-page-nav-toggle';
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', childId);
        toggle.setAttribute('aria-label', (item.label || '章') + 'の節を表示');
        row.appendChild(toggle);

        var childList = buildItems(item.children, current, hash, depth + 1);
        childList.id = childId;
        childList.hidden = true;

        toggle.addEventListener('click', function () {
          var expanded = toggle.getAttribute('aria-expanded') === 'true';
          toggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
          toggle.setAttribute('aria-label', (item.label || '章') + (expanded ? 'の節を表示' : 'の節を閉じる'));
          toggle.classList.toggle('is-open', !expanded);
          childList.hidden = expanded;
        });

        li.appendChild(row);
        li.appendChild(childList);
      } else {
        li.appendChild(row);
      }

      list.appendChild(li);
    });

    return list;
  }

  function buildNav(nav) {
    var cfg = config();
    if (!cfg) {
      var sidebar = nav.closest('.mb-sidebar');
      if (sidebar) sidebar.hidden = true;
      return;
    }

    var title = document.createElement('div');
    title.className = 'mb-page-nav-title';
    title.textContent = cfg.title || '目次';
    nav.appendChild(title);
    nav.appendChild(buildItems(cfg.items, currentId(), currentHash(), 0));
  }

  function buildPager(pager) {
    var cfg = config();
    if (!cfg) return;

    var pages = flattenPages(cfg.items, []);
    var current = currentId();
    var index = pages.findIndex(function (item) { return item.id === current; });
    if (index < 0) return;

    var prev = pages[index - 1];
    var next = pages[index + 1];

    if (prev) {
      var prevLink = document.createElement('a');
      prevLink.className = 'mb-page-pager-prev';
      prevLink.href = prev.href;
      prevLink.innerHTML = '<span>前へ</span><strong></strong>';
      prevLink.querySelector('strong').textContent = prev.label || prev.id;
      pager.appendChild(prevLink);
    }

    if (next) {
      var nextLink = document.createElement('a');
      nextLink.className = 'mb-page-pager-next';
      nextLink.href = next.href;
      nextLink.innerHTML = '<span>次へ</span><strong></strong>';
      nextLink.querySelector('strong').textContent = next.label || next.id;
      pager.appendChild(nextLink);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.mb-page-nav[data-auto-page-nav]').forEach(buildNav);
    document.querySelectorAll('.mb-page-pager[data-auto-pager]').forEach(buildPager);
  });
})();
