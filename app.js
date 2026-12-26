'use strict';

const el = id => document.getElementById(id);
const langStorageKey = 'nz-healthy-homes.language';
const stateStorageKey = 'nz-healthy-homes.state';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const calcApi = typeof NzHomesCalc !== 'undefined' ? NzHomesCalc : null;

function todayLocalIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function defaultState() {
  return {
    noticeDays: '21',
    deliveryMethod: 'hand',
    servedDate: todayLocalIso(),
    checks: {
      heating: 'unknown',
      insulation: 'unknown',
      ventilation: 'unknown',
      moisture: 'unknown',
      draught: 'unknown'
    }
  };
}

let state = loadState();
let lastUndoState = null;
let toastTimer = 0;

function sanitizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  if (['21', '28', '42', '90'].includes(String(raw.noticeDays))) {
    base.noticeDays = String(raw.noticeDays);
  }
  if (['hand', 'email_late', 'letterbox', 'post'].includes(raw.deliveryMethod)) {
    base.deliveryMethod = raw.deliveryMethod;
  }
  if (calcApi && calcApi.parseIsoDate(raw.servedDate)) {
    base.servedDate = raw.servedDate;
  }
  if (raw.checks && typeof raw.checks === 'object') {
    for (const key of Object.keys(base.checks)) {
      if (['pass', 'fail', 'unknown'].includes(raw.checks[key])) {
        base.checks[key] = raw.checks[key];
      }
    }
  }
  return base;
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateStorageKey);
    if (!raw) return defaultState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(stateStorageKey, JSON.stringify(state));
  } catch { /* ignore private mode or quota errors */ }
}

function showToast(message, options) {
  const opts = options || {};
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (typeof opts.onUndo === 'function') {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
    undoBtn.onclick = () => {
      opts.onUndo();
      hideToast();
    };
  } else {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
    undoBtn.onclick = null;
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, opts.durationMs || 2200);
}

function hideToast() {
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(langStorageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function weekdayShort(iso) {
  const p = calcApi ? calcApi.parseIsoDate(iso) : null;
  if (!p) return '';
  const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return names[new Date(p.ms).getUTCDay()];
}

function formatDateWithDay(iso) {
  if (!iso) return '—';
  const dow = weekdayShort(iso);
  return dow ? `${iso} (${dow})` : iso;
}

function render() {
  const code = currentLang();
  const t = messages[code];

  for (const btn of document.querySelectorAll('[data-notice]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.notice === state.noticeDays));
  }
  for (const btn of document.querySelectorAll('[data-delivery]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.delivery === state.deliveryMethod));
  }
  el('servedDate').value = state.servedDate;
  el('noticeRuleHint').textContent = t['hint' + state.noticeDays] || '';

  const noticeBadge = el('noticeBadge');
  noticeBadge.textContent = t['noticeBadge' + state.noticeDays] || `${state.noticeDays}d`;

  const timeline = calcApi
    ? calcApi.computeNoticeTimeline({
        servedDate: state.servedDate,
        noticeDays: Number(state.noticeDays),
        deliveryMethod: state.deliveryMethod
      })
    : { valid: false };

  if (timeline.valid) {
    el('endDateValue').textContent = formatDateWithDay(timeline.earliestEndDate);
    el('noticeSub').textContent = t.heroNoticeSub
      .replace('{days}', String(timeline.noticeDays))
      .replace('{service}', String(timeline.serviceCalendarDays))
      .replace('{total}', String(timeline.totalCalendarDays));
    el('deemedDateVal').textContent = formatDateWithDay(timeline.deemedReceivedDate);
    el('startDateVal').textContent = formatDateWithDay(timeline.noticeStartDate);
    el('serviceDelayVal').textContent = timeline.serviceCalendarDays === 0
      ? t.bdServiceZero
      : t.bdServiceDays.replace('{n}', String(timeline.serviceCalendarDays));
    el('totalDaysVal').textContent = t.bdTotalDays.replace('{n}', String(timeline.totalCalendarDays));
    el('blackoutNote').hidden = timeline.skippedDays === 0;
  } else {
    el('endDateValue').textContent = '—';
    el('noticeSub').textContent = '';
    el('deemedDateVal').textContent = '—';
    el('startDateVal').textContent = '—';
    el('serviceDelayVal').textContent = '—';
    el('totalDaysVal').textContent = '—';
    el('blackoutNote').hidden = true;
  }

  for (const row of document.querySelectorAll('[data-std-row]')) {
    const std = row.dataset.stdRow;
    const val = state.checks[std] || 'unknown';
    row.dataset.state = val;
    for (const btn of row.querySelectorAll('[data-std]')) {
      btn.setAttribute('aria-pressed', String(btn.dataset.val === val));
    }
  }

  const hh = calcApi ? calcApi.evaluateHealthyHomes(state.checks) : {
    passCount: 0, failCount: 0, unknownCount: 5, total: 5, status: 'inprogress', missingIds: []
  };
  el('hhScoreValue').textContent = `${hh.passCount} / ${hh.total}`;
  el('hhSub').textContent = t.heroHhSub
    .replace('{pass}', String(hh.passCount))
    .replace('{fail}', String(hh.failCount));
  el('hhProgressText').textContent = t.hhProgress
    .replace('{pass}', String(hh.passCount))
    .replace('{fail}', String(hh.failCount))
    .replace('{unknown}', String(hh.unknownCount));

  const hhBadge = el('hhBadge');
  if (hh.status === 'compliant') {
    hhBadge.dataset.status = 'compliant';
    hhBadge.textContent = t.hhStatusCompliant;
  } else if (hh.status === 'noncompliant') {
    hhBadge.dataset.status = 'issue';
    hhBadge.textContent = t.hhStatusIssue.replace('{fail}', String(hh.failCount));
  } else {
    hhBadge.dataset.status = 'progress';
    hhBadge.textContent = t.hhStatusProgress.replace('{done}', String(hh.passCount + hh.failCount));
  }
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    node.textContent = t[node.dataset.text];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nz-healthy-homes', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(langStorageKey, choice);
    else localStorage.removeItem(langStorageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

el('help').onclick = () => dialog.showModal();

for (const btn of document.querySelectorAll('[data-notice]')) {
  btn.onclick = () => {
    state.noticeDays = btn.dataset.notice;
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-delivery]')) {
  btn.onclick = () => {
    state.deliveryMethod = btn.dataset.delivery;
    saveState();
    render();
  };
}

el('servedDate').onchange = () => {
  const val = el('servedDate').value;
  if (calcApi && calcApi.parseIsoDate(val)) {
    state.servedDate = val;
    saveState();
    render();
  }
};

el('todayBtn').onclick = () => {
  state.servedDate = todayLocalIso();
  saveState();
  render();
};

for (const btn of document.querySelectorAll('[data-std]')) {
  btn.onclick = () => {
    const std = btn.dataset.std;
    const val = btn.dataset.val;
    state.checks[std] = state.checks[std] === val ? 'unknown' : val;
    saveState();
    render();
  };
}

async function copyText(text, successMsg, failMsg) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? successMsg : failMsg);
  } catch {
    showToast(failMsg);
  }
}

el('copySummary').onclick = () => {
  const t = messages[currentLang()];
  const timeline = calcApi
    ? calcApi.computeNoticeTimeline({
        servedDate: state.servedDate,
        noticeDays: Number(state.noticeDays),
        deliveryMethod: state.deliveryMethod
      })
    : { valid: false };
  const hh = calcApi ? calcApi.evaluateHealthyHomes(state.checks) : { passCount: 0, failCount: 0, missingIds: [] };
  const delivText = t['deliv' + state.deliveryMethod[0].toUpperCase() + state.deliveryMethod.slice(1).replace('_l', 'L')] || state.deliveryMethod;
  const details = hh.missingIds.length ? hh.missingIds.join(', ') : 'none flagged';
  const summary = t.summaryTemplate
    .replace('{preset}', state.noticeDays)
    .replace('{delivery}', delivText)
    .replace('{served}', timeline.valid ? timeline.servedDate : state.servedDate)
    .replace('{deemed}', timeline.valid ? timeline.deemedReceivedDate : '—')
    .replace('{end}', timeline.valid ? timeline.earliestEndDate : '—')
    .replace('{pass}', String(hh.passCount))
    .replace('{fail}', String(hh.failCount))
    .replace('{details}', details);
  copyText(summary, t.copied, t.copyFallback);
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  lastUndoState = JSON.parse(JSON.stringify(state));
  state = defaultState();
  saveState();
  render();
  showToast(t.resetDone, {
    durationMs: 4000,
    onUndo: () => {
      if (!lastUndoState) return;
      state = sanitizeState(lastUndoState);
      lastUndoState = null;
      saveState();
      render();
    }
  });
};

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    await copyText(summary, t.shareCopied, t.shareFailed);
  };
}

translate();
