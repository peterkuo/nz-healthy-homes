/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.nzHealthyHomesCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('nz-healthy-homes: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "nz-healthy-homes-2025-2026",
    region: "NZ",
    taxYear: 2026,
    effectiveFrom: "2025-07-01",
    effectiveTo: "2026-12-31",
    reviewDue: "2027-04-01",
    authority: "Tenancy Services (Ministry of Business, Innovation & Employment — MBIE New Zealand)",
    officialUrl: "https://www.tenancy.govt.nz/healthy-homes/",
    currency: "NZD",
    timeZone: "Pacific/Auckland"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'nz-healthy-homes-state-v2',
    mirrorV2: 'nz-healthy-homes-mirror-v2',
    optIn: 'nz-healthy-homes-optin-v2',
    optInGen: 'nz-healthy-homes-optingen-v2',
    lang: 'nz-healthy-homes-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "hasFixedHeater18C": "true",
  "climateZone": "zone1_2",
  "ceilingRValue": "3.3",
  "underfloorRValue": "1.3",
  "openableWindowPct": "5",
  "hasExtractorFans": "true",
  "hasDrainageAndMoistureBarrier": "true",
  "maxDraughtGapMm": "2"
});

  const PRESETS = Object.freeze({
  "compliantZ12": {
    "hasFixedHeater18C": "true",
    "climateZone": "zone1_2",
    "ceilingRValue": "3.3",
    "underfloorRValue": "1.3",
    "openableWindowPct": "5",
    "hasExtractorFans": "true",
    "hasDrainageAndMoistureBarrier": "true",
    "maxDraughtGapMm": "2"
  },
  "zone3R29Fail": {
    "hasFixedHeater18C": "true",
    "climateZone": "zone3",
    "ceilingRValue": "2.9",
    "underfloorRValue": "1.3",
    "openableWindowPct": "5",
    "hasExtractorFans": "true",
    "hasDrainageAndMoistureBarrier": "true",
    "maxDraughtGapMm": "2"
  },
  "window4Fail": {
    "hasFixedHeater18C": "true",
    "climateZone": "zone1_2",
    "ceilingRValue": "3.3",
    "underfloorRValue": "1.3",
    "openableWindowPct": "4",
    "hasExtractorFans": "true",
    "hasDrainageAndMoistureBarrier": "true",
    "maxDraughtGapMm": "2"
  },
  "draught5Fail": {
    "hasFixedHeater18C": "true",
    "climateZone": "zone1_2",
    "ceilingRValue": "3.3",
    "underfloorRValue": "1.3",
    "openableWindowPct": "5",
    "hasExtractorFans": "true",
    "hasDrainageAndMoistureBarrier": "true",
    "maxDraughtGapMm": "5"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeNzHealthyHomes: evaluate,
    evaluateRuntimeWithDrafts
  });
});
