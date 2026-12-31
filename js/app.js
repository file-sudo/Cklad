(() => {
  'use strict';

  const STORAGE_KEY = 'sklad_items_v1';
  const CAT_KEY = 'sklad_cats_v1';

  let items = load();
  let categories = loadCats();
  let filter = 'all';
  let query = '';

  const uid = () => Math.random().toString(36).slice(2, 9);
  const normCat = s => String(s || '').trim().replace(/\s+/g, ' ');
  const esc = s => String(s).replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[m]));

  function loadCats() {
    try {
      const raw = localStorage.getItem(CAT_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
  }
  function saveCats() {
    localStorage.setItem(CAT_KEY, JSON.stringify(categories));
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw).map(it => ({
          id: it.id || uid(),
          name: String(it.name || 'Без названия').trim(),
          cat: normCat(it.cat),
          qty: Math.max(0, parseInt(it.qty) || 0),
          min: Math.max(0, parseInt(it.min) || 0),
        }));
      }
    } catch (e) {}
    return [
      { id: uid(), name: 'Бумага А4', cat: 'Канцелярия', qty: 12, min: 5 },
      { id: uid(), name: 'Картридж HP 106A', cat: 'Расходники', qty: 1, min: 2 },
      { id: uid(), name: 'Скотч упаковочный', cat: 'Упаковка', qty: 0, min: 3 },
      { id: uid(), name: 'Кофе зерновой', cat: 'Кухня', qty: 4, min: 2 },
    ];
  }
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  const status = it => it.qty === 0 ? 'bad' : it.qty <= it.min ? 'warn' : 'ok';
  const STATUS_LABEL = { ok: 'В наличии', warn: 'Заканчивается', bad: 'Купить' };

  function syncCategories() {
    const fromItems = items.map(i => i.cat).filter(Boolean);
    categories = [...new Set([...categories, ...fromItems].map(normCat).filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, 'ru'));
    saveCats();
  }

  function renderCatSelect() {
    const sel = document.getElementById('fCat');
    const current = sel.value;
    sel.innerHTML = `<option value="">— Категория —</option>` +
      categories.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    if (categories.includes(current)) sel.value = current;
  }

  function renderStats() {
    const counts = { ok: 0, warn: 0, bad: 0 };
    items.forEach(i => counts[status(i)]++);
    document.getElementById('stats').innerHTML = `
      <div class="stat"><span>Всего</span><b>${items.length}</b></div>
      <div class="stat ok"><span>В наличии</span><b>${counts.ok}</b></div>
      <div class="stat warn"><span>Заканчивается</span><b>${counts.warn}</b></div>
      <div class="stat bad"><span>Купить</span><b>${counts.bad}</b></div>
    `;
    const need = items.filter(i => status(i) !== 'ok').length;
    const cnt = document.getElementById('needCount');
    if (cnt) cnt.textContent = need;
    const btn = document.getElementById('btnPrint');
    if (btn) btn.disabled = need === 0;
  }

  function visible() {
    return items.filter(it => {
      const st = status(it);
      if (filter !== 'all' && st !== filter) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!it.name.toLowerCase().includes(q) &&
            !(it.cat || '').toLowerCase().includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      const order = { bad: 0, warn: 1, ok: 2 };
      const d = order[status(a)] - order[status(b)];
      return d !== 0 ? d : a.name.localeCompare(b.name, 'ru');
    });
  }

  function render() {
    syncCategories();
    renderCatSelect();
    renderStats();

    const list = visible();
    const tbody = document.getElementById('tbody');
    const cards = document.getElementById('cards');
    const empty = document.getElementById('empty');

    tbody.innerHTML = '';
    cards.innerHTML = '';

    if (list.length === 0) {
      empty.style.display = 'block';
      document.getElementById('emptyText').textContent =
        items.length === 0
          ? 'Пока пусто. Добавьте первую позицию выше.'
          : 'Ничего не найдено по текущему фильтру.';
    } else {
      empty.style.display = 'none';
    }

    list.forEach(it => {
      const st = status(it);
      const badge = `<span class="badge ${st}"><span class="dot"></span>${STATUS_LABEL[st]}</span>`;

      const tr = document.createElement('tr');
      tr.dataset.id = it.id;
      tr.innerHTML = `
        <td>
          <div class="name">${esc(it.name)}</div>
          ${it.cat ? `<div class="cat">${esc(it.cat)}</div>` : ''}
        </td>
        <td>
          <div class="stepper">
            <button data-act="dec" aria-label="Убавить">−</button>
            <span class="val">${it.qty}</span>
            <button data-act="inc" aria-label="Прибавить">+</button>
          </div>
          <div class="cat" style="margin-top:4px">мин. ${it.min}</div>
        </td>
        <td>${badge}</td>
        <td><div class="actions"><button class="ghost" data-act="del">Удалить</button></div></td>
      `;
      tbody.appendChild(tr);

      const card = document.createElement('div');
      card.className = 'item-card';
      card.dataset.id = it.id;
      card.innerHTML = `
        <div class="top">
          <div class="info">
            <div class="name">${esc(it.name)}</div>
            ${it.cat ? `<div class="cat">${esc(it.cat)}</div>` : ''}
          </div>
          ${badge}
        </div>
        <div class="row">
          <div class="qty-box">
            <div class="stepper">
              <button data-act="dec" aria-label="Убавить">−</button>
              <span class="val">${it.qty}</span>
              <button data-act="inc" aria-label="Прибавить">+</button>
            </div>
            <span class="min">мин. ${it.min}</span>
          </div>
          <button class="ghost" data-act="del">Удалить</button>
        </div>
      `;
      cards.appendChild(card);
    });
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2000);
  }

  /* ---------- Модальные окна ---------- */
  function openModal(el) {
    el.classList.add('show');
    el.setAttribute('aria-hidden', 'false');
  }
  function closeModal(el) {
    el.classList.remove('show');
    el.setAttribute('aria-hidden', 'true');
  }

  const modalCat = document.getElementById('modalCat');
  const modalCatInput = document.getElementById('modalCatInput');
  const modalCatError = document.getElementById('modalCatError');

  function openNewCatModal() {
    modalCatInput.value = '';
    modalCatError.textContent = '';
    openModal(modalCat);
    setTimeout(() => modalCatInput.focus(), 60);
  }

  function submitNewCat() {
    const raw = modalCatInput.value;
    const c = normCat(raw);
    if (!c) {
      modalCatError.textContent = 'Введите название категории';
      modalCatInput.focus();
      return;
    }
    const existing = categories.find(x => x.toLowerCase() === c.toLowerCase());
    if (existing) {
      closeModal(modalCat);
      document.getElementById('fCat').value = existing;
      toast(`Категория «${existing}» уже есть — выбрана`);
      return;
    }
    categories.push(c);
    saveCats();
    render();
    closeModal(modalCat);
    document.getElementById('fCat').value = c;
    toast(`Категория «${c}» добавлена`);
  }

  document.getElementById('btnNewCat').addEventListener('click', openNewCatModal);
  document.getElementById('modalCatCancel').addEventListener('click', () => closeModal(modalCat));
  document.getElementById('modalCatOk').addEventListener('click', submitNewCat);
  modalCatInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); submitNewCat(); }
  });
  modalCat.addEventListener('click', e => {
    if (e.target === modalCat) closeModal(modalCat);
  });

  /* подтверждение удаления */
  const modalConfirm = document.getElementById('modalConfirm');
  let pendingDeleteId = null;

  function askDelete(it) {
    pendingDeleteId = it.id;
    document.getElementById('confirmText').textContent = `Позиция «${it.name}» будет удалена без возможности восстановления.`;
    openModal(modalConfirm);
  }
  document.getElementById('confirmCancel').addEventListener('click', () => {
    pendingDeleteId = null;
    closeModal(modalConfirm);
  });
  document.getElementById('confirmOk').addEventListener('click', () => {
    if (pendingDeleteId) {
      items = items.filter(x => x.id !== pendingDeleteId);
      save();
      render();
      toast('Позиция удалена');
    }
    pendingDeleteId = null;
    closeModal(modalConfirm);
  });
  modalConfirm.addEventListener('click', e => {
    if (e.target === modalConfirm) {
      pendingDeleteId = null;
      closeModal(modalConfirm);
    }
  });

  /* Esc закрывает модалки */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (modalCat.classList.contains('show')) closeModal(modalCat);
      if (modalConfirm.classList.contains('show')) {
        pendingDeleteId = null;
        closeModal(modalConfirm);
      }
    }
  });

  /* ---------- Клики по таблице/карточкам ---------- */
  function handleClick(e) {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const holder = btn.closest('[data-id]');
    const id = holder && holder.dataset.id;
    const it = items.find(x => x.id === id);
    if (!it) return;
    const act = btn.dataset.act;

    if (act === 'inc') { it.qty++; }
    if (act === 'dec') { it.qty = Math.max(0, it.qty - 1); }
    if (act === 'del') {
      askDelete(it);
      return;
    }
    save();
    render();
  }
  document.getElementById('tbody').addEventListener('click', handleClick);
  document.getElementById('cards').addEventListener('click', handleClick);

  /* ---------- Добавление позиции ---------- */
  document.getElementById('addForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    if (!name) return;
    const catRaw = normCat(document.getElementById('fCat').value);
    const qty = Math.max(0, parseInt(document.getElementById('fQty').value) || 0);
    const min = Math.max(0, parseInt(document.getElementById('fMin').value) || 0);

    let cat = catRaw;
    if (cat) {
      const found = categories.find(x => x.toLowerCase() === cat.toLowerCase());
      if (found) cat = found;
      else { categories.push(cat); saveCats(); }
    }

    const existing = items.find(i =>
      i.name.toLowerCase() === name.toLowerCase() &&
      (i.cat || '').toLowerCase() === cat.toLowerCase()
    );
    if (existing) {
      existing.qty += qty;
      toast('Позиция уже есть — остаток увеличен');
    } else {
      items.push({ id: uid(), name, cat, qty, min });
      toast('Позиция добавлена');
    }
    e.target.reset();
    document.getElementById('fQty').value = 1;
    document.getElementById('fMin').value = 3;
    save();
    render();
  });

  /* ---------- Поиск и фильтры ---------- */
  document.getElementById('search').addEventListener('input', e => {
    query = e.target.value.trim();
    render();
  });

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      filter = chip.dataset.filter;
      render();
    });
  });

  /* ---------- Печать списка закупки ---------- */
  function buildPrintDoc() {
    const need = items
      .filter(i => status(i) !== 'ok')
      .sort((a, b) => {
        const o = { bad: 0, warn: 1, ok: 2 };
        const d = o[status(a)] - o[status(b)];
        return d !== 0 ? d : a.name.localeCompare(b.name, 'ru');
      });

    const now = new Date();
    const dateStr = now.toLocaleDateString('ru-RU', { day: '2-digit', month: 'long', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

    let rows = '';
    if (need.length === 0) {
      rows = `<tr><td colspan="4" class="empty-note">Все материалы в наличии — закупка не требуется.</td></tr>`;
    } else {
      need.forEach((it, idx) => {
        const needQty = it.qty === 0
          ? Math.max(it.min, 1)
          : Math.max(it.min - it.qty + 1, 1);
        rows += `
          <tr>
            <td class="num">${idx + 1}</td>
            <td>
              <strong>${esc(it.name)}</strong>
              ${it.cat ? `<div style="font-size:12px;color:#555">${esc(it.cat)}</div>` : ''}
            </td>
            <td class="qty">${it.qty} / мин. ${it.min}</td>
            <td class="qty"><strong>${needQty}</strong></td>
          </tr>`;
      });
    }

    document.getElementById('printArea').innerHTML = `
      <div class="print-doc">
        <h1>Список материалов к закупке</h1>
        <div class="meta">Склад · сформировано ${dateStr} в ${timeStr} · позиций: ${need.length}</div>
        <table>
          <thead>
            <tr>
              <th class="num">№</th>
              <th>Наименование</th>
              <th style="text-align:right">Остаток / мин.</th>
              <th style="text-align:right">Закупить</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="margin-top:30px;font-size:13px;color:#555">
          Подпись ответственного: ______________________
        </div>
      </div>
    `;
  }

  document.getElementById('btnPrint').addEventListener('click', () => {
    if (items.filter(i => status(i) !== 'ok').length === 0) {
      toast('Все материалы в наличии — печатать нечего');
      return;
    }
    buildPrintDoc();
    setTimeout(() => window.print(), 100);
  });

  /* ---------- Экспорт / Импорт ---------- */
  document.getElementById('btnExport').addEventListener('click', () => {
    const data = JSON.stringify({ items, categories }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const d = new Date();
    const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    a.href = url;
    a.download = `sklad-backup-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('Резервная копия сохранена');
  });

  document.getElementById('btnImport').addEventListener('click', () => {
    document.getElementById('fileImport').click();
  });

  document.getElementById('fileImport').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        let arr, cats = [];
        if (Array.isArray(parsed)) arr = parsed;
        else if (parsed && Array.isArray(parsed.items)) {
          arr = parsed.items;
          if (Array.isArray(parsed.categories)) cats = parsed.categories;
        } else throw new Error('bad format');

        items = arr.map(it => ({
          id: it.id || uid(),
          name: String(it.name || 'Без названия').trim(),
          cat: normCat(it.cat),
          qty: Math.max(0, parseInt(it.qty) || 0),
          min: Math.max(0, parseInt(it.min) || 0),
        }));
        categories = [...new Set([...cats, ...items.map(i => i.cat)].map(normCat).filter(Boolean))]
          .sort((a, b) => a.localeCompare(b, 'ru'));
        save(); saveCats(); render();
        toast('Данные импортированы');
      } catch (err) {
        toast('Ошибка: файл повреждён или неверный формат');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  /* ---------- PWA: регистрация service worker ---------- */
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  render();
})();
