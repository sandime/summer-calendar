// Super Duper Summer Calendar — app logic

const STORAGE_KEY = 'summerCalendarCustomEntries';
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const WEEKDAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function isoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function loadCustom() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    return {};
  }
}

function saveCustom(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let customEntries = loadCustom();

function entriesForDate(iso, dayOfWeek) {
  const recurring = RECURRING[dayOfWeek] || [];
  const events = EVENTS[iso] || [];
  const custom = (customEntries[iso] || []).map((e, idx) => ({ ...e, custom: true, idx }));
  return [...recurring, ...events, ...custom];
}

function buildMonthList(start, end) {
  const months = [];
  let cursor = new Date(start.getFullYear(), start.getMonth(), 1);
  const last = new Date(end.getFullYear(), end.getMonth(), 1);
  while (cursor <= last) {
    months.push({ year: cursor.getFullYear(), month: cursor.getMonth() });
    cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
  }
  return months;
}

function dayChip(entry, iso) {
  const chip = document.createElement('div');
  chip.className = `chip ${entry.cat}`;
  if (entry.time) {
    const t = document.createElement('div');
    t.className = 'chip-time';
    t.textContent = entry.time;
    chip.appendChild(t);
  }
  const n = document.createElement('div');
  n.className = 'chip-note';
  n.textContent = entry.note;
  chip.appendChild(n);

  if (entry.custom) {
    const remove = document.createElement('span');
    remove.className = 'chip-remove';
    remove.textContent = '×';
    remove.title = 'Remove';
    remove.addEventListener('click', (ev) => {
      ev.stopPropagation();
      removeCustomEntry(iso, entry.idx);
    });
    chip.appendChild(remove);
  }
  return chip;
}

function removeCustomEntry(iso, idx) {
  if (!customEntries[iso]) return;
  customEntries[iso].splice(idx, 1);
  if (customEntries[iso].length === 0) delete customEntries[iso];
  saveCustom(customEntries);
  render();
}

function addCustomEntry(iso, cat, time, note) {
  if (!note.trim()) return;
  if (!customEntries[iso]) customEntries[iso] = [];
  customEntries[iso].push({ cat, time: time.trim(), note: note.trim() });
  saveCustom(customEntries);
  render();
}

function buildDayCell(date, todayIso) {
  const iso = isoDate(date);
  const dow = date.getDay();
  const cell = document.createElement('div');
  cell.className = 'day';
  if (iso === todayIso) cell.classList.add('today');

  const num = document.createElement('div');
  num.className = 'day-num';
  num.textContent = date.getDate();
  cell.appendChild(num);

  entriesForDate(iso, dow).forEach(entry => cell.appendChild(dayChip(entry, iso)));

  const addBtn = document.createElement('button');
  addBtn.className = 'add-btn';
  addBtn.textContent = '+ add';
  addBtn.addEventListener('click', () => openModal(iso, date));
  cell.appendChild(addBtn);

  return cell;
}

function blankCell() {
  const cell = document.createElement('div');
  cell.className = 'day blank';
  return cell;
}

function render() {
  const main = document.getElementById('calendar-root');
  main.innerHTML = '';
  const today = new Date();
  const todayIso = isoDate(today);

  const months = buildMonthList(RANGE_START, RANGE_END);

  months.forEach(({ year, month }) => {
    const section = document.createElement('section');
    section.className = 'month';

    const title = document.createElement('h2');
    title.className = 'month-title';
    title.textContent = `${MONTH_NAMES[month]} ${year}`;
    section.appendChild(title);

    const weekdayRow = document.createElement('div');
    weekdayRow.className = 'weekday-row';
    WEEKDAYS.forEach(w => {
      const span = document.createElement('span');
      span.textContent = w;
      weekdayRow.appendChild(span);
    });
    section.appendChild(weekdayRow);

    const grid = document.createElement('div');
    grid.className = 'month-grid';

    const firstOfMonth = new Date(year, month, 1);
    const lastOfMonth = new Date(year, month + 1, 0);
    const leadingBlanks = firstOfMonth.getDay();

    for (let i = 0; i < leadingBlanks; i++) grid.appendChild(blankCell());

    for (let d = 1; d <= lastOfMonth.getDate(); d++) {
      const date = new Date(year, month, d);
      if (date < RANGE_START || date > RANGE_END) {
        grid.appendChild(blankCell());
      } else {
        grid.appendChild(buildDayCell(date, todayIso));
      }
    }

    const totalCells = leadingBlanks + lastOfMonth.getDate();
    const trailingBlanks = (7 - (totalCells % 7)) % 7;
    for (let i = 0; i < trailingBlanks; i++) grid.appendChild(blankCell());

    section.appendChild(grid);
    main.appendChild(section);
  });
}

// ---------- Modal ----------

let modalIso = null;

function openModal(iso, date) {
  modalIso = iso;
  const overlay = document.getElementById('modal-overlay');
  const dateLabel = document.getElementById('modal-date');
  dateLabel.textContent = date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  document.getElementById('entry-cat').value = 'other';
  document.getElementById('entry-time').value = '';
  document.getElementById('entry-note').value = '';
  overlay.classList.add('open');
  document.getElementById('entry-note').focus();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  modalIso = null;
}

function initModal() {
  document.getElementById('btn-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
  document.getElementById('entry-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const cat = document.getElementById('entry-cat').value;
    const time = document.getElementById('entry-time').value;
    const note = document.getElementById('entry-note').value;
    if (modalIso) addCustomEntry(modalIso, cat, time, note);
    closeModal();
  });
}

function initToolbar() {
  document.getElementById('btn-print').addEventListener('click', () => window.print());
  document.getElementById('btn-reset').addEventListener('click', () => {
    if (confirm('Remove everything you\'ve added? Your work/zumba/events schedule stays put.')) {
      customEntries = {};
      saveCustom(customEntries);
      render();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('range-start').textContent = RANGE_START.toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
  document.getElementById('range-end').textContent = RANGE_END.toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' });
  initModal();
  initToolbar();
  render();
});
