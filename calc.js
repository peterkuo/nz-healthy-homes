'use strict';

(function (root) {
  const MAX_PENALTY_NZD = 7200;

  const HEALTHY_HOMES_STANDARDS = Object.freeze([
    { id: 'heating', key: 'stdHeating', metric: '≥ 18°C' },
    { id: 'insulation', key: 'stdInsulation', metric: '120mm / R1.3' },
    { id: 'ventilation', key: 'stdVentilation', metric: '5% / Fans' },
    { id: 'moisture', key: 'stdMoisture', metric: 'Drain + Barrier' },
    { id: 'draught', key: 'stdDraught', metric: 'Gaps ≤ 3mm' }
  ]);

  const NOTICE_PRESETS = Object.freeze({
    '21': { days: 21, role: 'tenant', key: 'notice21' },
    '28': { days: 28, role: 'boarding', key: 'notice28' },
    '42': { days: 42, role: 'landlord', key: 'notice42' },
    '90': { days: 90, role: 'landlord', key: 'notice90' }
  });

  const DELIVERY_METHODS = Object.freeze({
    hand: { workingDays: 0, key: 'delivHand' },
    email_late: { workingDays: 1, key: 'delivEmailLate' },
    letterbox: { workingDays: 2, key: 'delivLetterbox' },
    post: { workingDays: 4, key: 'delivPost' }
  });

  // Official NZ Matariki Friday dates (gazetted lunar calendar dates).
  const MATARIKI_DATES = Object.freeze({
    2024: '2024-06-28',
    2025: '2025-06-20',
    2026: '2026-07-10',
    2027: '2027-06-25',
    2028: '2028-07-14',
    2029: '2029-07-06',
    2030: '2030-06-21'
  });

  const DAY_MS = 86400000;

  function parseIsoDate(iso) {
    if (typeof iso !== 'string') return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
    if (!m) return null;
    const y = Number(m[1]);
    const mo = Number(m[2]);
    const d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    const ms = Date.UTC(y, mo - 1, d);
    const check = new Date(ms);
    if (check.getUTCFullYear() !== y || check.getUTCMonth() + 1 !== mo || check.getUTCDate() !== d) {
      return null;
    }
    return { y, m: mo, d, ms };
  }

  function formatIsoDate(ms) {
    const dt = new Date(ms);
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addCalendarDays(iso, days) {
    const p = parseIsoDate(iso);
    if (!p) return null;
    return formatIsoDate(p.ms + days * DAY_MS);
  }

  function diffCalendarDays(startIso, endIso) {
    const a = parseIsoDate(startIso);
    const b = parseIsoDate(endIso);
    if (!a || !b) return 0;
    return Math.round((b.ms - a.ms) / DAY_MS);
  }

  function easterSundayUtc(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(year, month - 1, day);
  }

  function mondayise(year, month, day) {
    const ms = Date.UTC(year, month - 1, day);
    const dow = new Date(ms).getUTCDay();
    if (dow === 6) return formatIsoDate(ms + 2 * DAY_MS);
    if (dow === 0) return formatIsoDate(ms + DAY_MS);
    return formatIsoDate(ms);
  }

  function nthMonday(year, month, nth) {
    const firstMs = Date.UTC(year, month - 1, 1);
    const firstDow = new Date(firstMs).getUTCDay();
    const offset = (1 - firstDow + 7) % 7;
    return formatIsoDate(firstMs + (offset + (nth - 1) * 7) * DAY_MS);
  }

  // Returns null if iso is a valid NZ statutory working day under RTA s 2,
  // or a reason code ('weekend' | 'xmas-blackout' | 'public-holiday').
  function nzNonWorkingReason(iso) {
    const p = parseIsoDate(iso);
    if (!p) return 'invalid';
    const dow = new Date(p.ms).getUTCDay();
    if (dow === 0 || dow === 6) return 'weekend';

    // RTA s 2: 24 Dec to 3 Jan inclusive are excluded from working days.
    if ((p.m === 12 && p.d >= 24) || (p.m === 1 && p.d <= 3)) {
      return 'xmas-blackout';
    }

    const easterMs = easterSundayUtc(p.y);
    const holidays = new Set([
      mondayise(p.y, 2, 6),                      // Waitangi Day
      formatIsoDate(easterMs - 2 * DAY_MS),      // Good Friday
      formatIsoDate(easterMs + DAY_MS),          // Easter Monday
      mondayise(p.y, 4, 25),                     // ANZAC Day
      nthMonday(p.y, 6, 1),                      // King's Birthday
      nthMonday(p.y, 10, 4)                      // Labour Day
    ]);
    if (MATARIKI_DATES[p.y]) holidays.add(MATARIKI_DATES[p.y]);

    if (holidays.has(iso)) return 'public-holiday';
    return null;
  }

  function isNzWorkingDay(iso) {
    return nzNonWorkingReason(iso) === null;
  }

  function addNzWorkingDays(servedIso, count) {
    const start = parseIsoDate(servedIso);
    if (!start) return null;
    if (count <= 0) {
      return { date: formatIsoDate(start.ms), skippedDays: 0, skippedReasons: [] };
    }
    let curMs = start.ms;
    let remaining = count;
    let skippedDays = 0;
    const reasonSet = new Set();
    while (remaining > 0) {
      curMs += DAY_MS;
      const curIso = formatIsoDate(curMs);
      const reason = nzNonWorkingReason(curIso);
      if (reason === null) {
        remaining--;
      } else {
        skippedDays++;
        reasonSet.add(reason);
      }
    }
    return {
      date: formatIsoDate(curMs),
      skippedDays,
      skippedReasons: [...reasonSet]
    };
  }

  function computeNoticeTimeline(options) {
    const opts = options || {};
    const parsed = parseIsoDate(opts.servedDate);
    const noticeDays = Number(opts.noticeDays);
    const deliveryKey = Object.hasOwn(DELIVERY_METHODS, opts.deliveryMethod) ? opts.deliveryMethod : 'hand';
    const method = DELIVERY_METHODS[deliveryKey];
    if (!parsed || !Number.isInteger(noticeDays) || noticeDays < 1 || noticeDays > 365) {
      return { valid: false };
    }
    const servedIso = formatIsoDate(parsed.ms);
    const service = addNzWorkingDays(servedIso, method.workingDays);
    const deemedReceivedDate = service.date;
    const noticeStartDate = addCalendarDays(deemedReceivedDate, 1);
    const earliestEndDate = addCalendarDays(deemedReceivedDate, noticeDays);
    const serviceCalendarDays = diffCalendarDays(servedIso, deemedReceivedDate);
    const totalCalendarDays = diffCalendarDays(servedIso, earliestEndDate);

    return {
      valid: true,
      servedDate: servedIso,
      noticeDays,
      deliveryMethod: deliveryKey,
      workingDaysRequired: method.workingDays,
      deemedReceivedDate,
      noticeStartDate,
      earliestEndDate,
      serviceCalendarDays,
      totalCalendarDays,
      skippedDays: service.skippedDays,
      skippedReasons: service.skippedReasons
    };
  }

  function computeFixedTermWindow(fixedEndIso) {
    const parsed = parseIsoDate(fixedEndIso);
    if (!parsed) return null;
    const endIso = formatIsoDate(parsed.ms);
    return {
      fixedEndDate: endIso,
      earliestNoticeDate: addCalendarDays(endIso, -90),
      latestNoticeDate: addCalendarDays(endIso, -21)
    };
  }

  function evaluateHealthyHomes(checks) {
    const state = checks || {};
    let passCount = 0;
    let failCount = 0;
    let unknownCount = 0;
    const missingIds = [];
    for (const std of HEALTHY_HOMES_STANDARDS) {
      const val = state[std.id];
      if (val === 'pass') passCount++;
      else if (val === 'fail') {
        failCount++;
        missingIds.push(std.id);
      } else {
        unknownCount++;
      }
    }
    const status = failCount > 0 ? 'noncompliant' : passCount === HEALTHY_HOMES_STANDARDS.length ? 'compliant' : 'inprogress';
    return {
      passCount,
      failCount,
      unknownCount,
      total: HEALTHY_HOMES_STANDARDS.length,
      status,
      maxPenaltyNzd: MAX_PENALTY_NZD,
      missingIds
    };
  }

  const api = {
    MAX_PENALTY_NZD,
    HEALTHY_HOMES_STANDARDS,
    NOTICE_PRESETS,
    DELIVERY_METHODS,
    MATARIKI_DATES,
    parseIsoDate,
    formatIsoDate,
    addCalendarDays,
    diffCalendarDays,
    nzNonWorkingReason,
    isNzWorkingDay,
    addNzWorkingDays,
    computeNoticeTimeline,
    computeFixedTermWindow,
    evaluateHealthyHomes
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.NzHomesCalc = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
