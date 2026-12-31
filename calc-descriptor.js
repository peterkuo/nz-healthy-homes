'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nz-healthy-homes",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NZ",
    "jurisdiction": "New Zealand",
    "taxYear": 2026,
    "effectiveFrom": "2025-07-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-04-01",
    "authority": "Tenancy Services (Ministry of Business, Innovation & Employment — MBIE New Zealand)",
    "officialUrl": "https://www.tenancy.govt.nz/healthy-homes/",
    "checkedAt": "2026-12-31",
    "timeZone": "Pacific/Auckland",
    "sources": [
      "Tenancy Services (MBIE NZ) — Healthy Homes Standards: Heating (18°C), Insulation (R2.9/R3.3 ceiling, R1.3 underfloor), Ventilation (5% openable windows + outdoor-vented extractor fans), Moisture Ingress & Drainage, and Draught Stopping (<= 3mm gaps).",
      "Residential Tenancies (Healthy Homes Standards) Regulations 2019 — Full private rental compliance mandatory from 1 July 2025; exemplary damages up to NZD 7,200 under RTA Schedule 1A."
    ],
    "exclusions": [
      "Does not compute room-by-room kW heating capacity (use MBIE's official Heating Assessment Tool for exact kW sizing).",
      "Does not evaluate specific statutory exemptions (e.g., inaccessible subfloor, partial insulation exemptions, or planned demolition/redevelopment)."
    ],
    "assumptions": [
      "All numeric thresholds (R-values, openable window %, draught gap mm) are evaluated in exact BigInt hundredths (scale 2) with zero floating-point rounding drift.",
      "Non-compliance on one or more pillars exposes a landlord to exemplary damages of up to NZD 7,200 per Tenancy Tribunal order under RTA Schedule 1A."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nz-healthy-homes-2025-2026",
      "from": "2025-07-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "nz2026"
    }
  ],
  "format": {
    "currency": "NZD",
    "moneyDigits": 0,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "hasFixedHeater18C",
      "type": "enum",
      "options": [
        "true",
        "false"
      ],
      "default": "true",
      "privacy": "public",
      "required": true
    },
    {
      "id": "climateZone",
      "type": "enum",
      "options": [
        "zone1_2",
        "zone3"
      ],
      "default": "zone1_2",
      "privacy": "public",
      "required": true
    },
    {
      "id": "ceilingRValue",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "2000",
      "default": "3.3",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "underfloorRValue",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "2000",
      "default": "1.3",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "openableWindowPct",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "10000",
      "default": "5",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    },
    {
      "id": "hasExtractorFans",
      "type": "enum",
      "options": [
        "true",
        "false"
      ],
      "default": "true",
      "privacy": "public",
      "required": true
    },
    {
      "id": "hasDrainageAndMoistureBarrier",
      "type": "enum",
      "options": [
        "true",
        "false"
      ],
      "default": "true",
      "privacy": "public",
      "required": true
    },
    {
      "id": "maxDraughtGapMm",
      "type": "decimal",
      "scale": 2,
      "min": "0",
      "max": "10000",
      "default": "2",
      "allowGrouping": false,
      "privacy": "public",
      "required": true
    }
  ],
  "params": {
    "nz2026": {
      "zero": "0",
      "one": "1",
      "five": "5",
      "reqUnderfloorRHundredths": "130",
      "reqWindowPctHundredths": "500",
      "maxDraughtGapMmHundredths": "300",
      "maxPenaltyNzd": "7200",
      "validZoneTable": {
        "zone1_2": "1",
        "zone3": "1"
      },
      "reqCeilingRTable": {
        "zone1_2": "290",
        "zone3": "330"
      },
      "validBoolTable": {
        "true": "1",
        "false": "1"
      },
      "boolFlagTable": {
        "true": "1",
        "false": "0"
      }
    }
  },
  "nodes": [
    {
      "id": "heaterValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.hasFixedHeater18C"
      ]
    },
    {
      "id": "guardHeater",
      "op": "round.clamp",
      "args": [
        "$n.heaterValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasFixedHeater18C"
    },
    {
      "id": "zoneValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validZoneTable",
        "$in.climateZone"
      ]
    },
    {
      "id": "guardZone",
      "op": "round.clamp",
      "args": [
        "$n.zoneValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "climateZone"
    },
    {
      "id": "guardCeilingR",
      "op": "round.clamp",
      "args": [
        "$in.ceilingRValue"
      ],
      "hardMin": "0",
      "hardMax": "2000",
      "errorField": "ceilingRValue"
    },
    {
      "id": "guardUnderfloorR",
      "op": "round.clamp",
      "args": [
        "$in.underfloorRValue"
      ],
      "hardMin": "0",
      "hardMax": "2000",
      "errorField": "underfloorRValue"
    },
    {
      "id": "guardWindowPct",
      "op": "round.clamp",
      "args": [
        "$in.openableWindowPct"
      ],
      "hardMin": "0",
      "hardMax": "10000",
      "errorField": "openableWindowPct"
    },
    {
      "id": "fansValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.hasExtractorFans"
      ]
    },
    {
      "id": "guardFans",
      "op": "round.clamp",
      "args": [
        "$n.fansValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasExtractorFans"
    },
    {
      "id": "moistureValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBoolTable",
        "$in.hasDrainageAndMoistureBarrier"
      ]
    },
    {
      "id": "guardMoisture",
      "op": "round.clamp",
      "args": [
        "$n.moistureValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasDrainageAndMoistureBarrier"
    },
    {
      "id": "guardDraught",
      "op": "round.clamp",
      "args": [
        "$in.maxDraughtGapMm"
      ],
      "hardMin": "0",
      "hardMax": "10000",
      "errorField": "maxDraughtGapMm"
    },
    {
      "id": "reqCeilingRRaw",
      "op": "lookup.exact",
      "args": [
        "$p.reqCeilingRTable",
        "$in.climateZone"
      ],
      "requires": [
        "$n.guardZone"
      ]
    },
    {
      "id": "reqCeilingRHundredths",
      "op": "math.add",
      "args": [
        "$n.reqCeilingRRaw",
        "$p.zero"
      ]
    },
    {
      "id": "heaterFlagNum",
      "op": "lookup.exact",
      "args": [
        "$p.boolFlagTable",
        "$in.hasFixedHeater18C"
      ],
      "requires": [
        "$n.guardHeater"
      ]
    },
    {
      "id": "passHeating",
      "op": "logic.eq",
      "args": [
        "$n.heaterFlagNum",
        "$p.one"
      ]
    },
    {
      "id": "passCeiling",
      "op": "logic.gte",
      "args": [
        "$n.guardCeilingR",
        "$n.reqCeilingRHundredths"
      ]
    },
    {
      "id": "passUnderfloor",
      "op": "logic.gte",
      "args": [
        "$n.guardUnderfloorR",
        "$p.reqUnderfloorRHundredths"
      ]
    },
    {
      "id": "passInsulation",
      "op": "logic.and",
      "args": [
        "$n.passCeiling",
        "$n.passUnderfloor"
      ]
    },
    {
      "id": "rawCeilingShortfall",
      "op": "math.sub",
      "args": [
        "$n.reqCeilingRHundredths",
        "$n.guardCeilingR"
      ]
    },
    {
      "id": "ceilingShortfallHundredths",
      "op": "agg.max",
      "args": [
        "$p.zero",
        "$n.rawCeilingShortfall"
      ]
    },
    {
      "id": "rawUnderfloorShortfall",
      "op": "math.sub",
      "args": [
        "$p.reqUnderfloorRHundredths",
        "$n.guardUnderfloorR"
      ]
    },
    {
      "id": "underfloorShortfallHundredths",
      "op": "agg.max",
      "args": [
        "$p.zero",
        "$n.rawUnderfloorShortfall"
      ]
    },
    {
      "id": "passWindowArea",
      "op": "logic.gte",
      "args": [
        "$n.guardWindowPct",
        "$p.reqWindowPctHundredths"
      ]
    },
    {
      "id": "fansFlagNum",
      "op": "lookup.exact",
      "args": [
        "$p.boolFlagTable",
        "$in.hasExtractorFans"
      ],
      "requires": [
        "$n.guardFans"
      ]
    },
    {
      "id": "passFans",
      "op": "logic.eq",
      "args": [
        "$n.fansFlagNum",
        "$p.one"
      ]
    },
    {
      "id": "passVentilation",
      "op": "logic.and",
      "args": [
        "$n.passWindowArea",
        "$n.passFans"
      ]
    },
    {
      "id": "rawWindowShortfall",
      "op": "math.sub",
      "args": [
        "$p.reqWindowPctHundredths",
        "$n.guardWindowPct"
      ]
    },
    {
      "id": "windowShortfallHundredths",
      "op": "agg.max",
      "args": [
        "$p.zero",
        "$n.rawWindowShortfall"
      ]
    },
    {
      "id": "moistureFlagNum",
      "op": "lookup.exact",
      "args": [
        "$p.boolFlagTable",
        "$in.hasDrainageAndMoistureBarrier"
      ],
      "requires": [
        "$n.guardMoisture"
      ]
    },
    {
      "id": "passMoisture",
      "op": "logic.eq",
      "args": [
        "$n.moistureFlagNum",
        "$p.one"
      ]
    },
    {
      "id": "passDraught",
      "op": "logic.lte",
      "args": [
        "$n.guardDraught",
        "$p.maxDraughtGapMmHundredths"
      ]
    },
    {
      "id": "rawDraughtExcess",
      "op": "math.sub",
      "args": [
        "$n.guardDraught",
        "$p.maxDraughtGapMmHundredths"
      ]
    },
    {
      "id": "draughtExcessHundredths",
      "op": "agg.max",
      "args": [
        "$p.zero",
        "$n.rawDraughtExcess"
      ]
    },
    {
      "id": "zeroVal",
      "op": "math.add",
      "args": [
        "$p.zero",
        "$p.zero"
      ]
    },
    {
      "id": "scoreHeating",
      "op": "logic.if",
      "args": [
        "$n.passHeating",
        "$p.one",
        "$n.zeroVal"
      ]
    },
    {
      "id": "scoreInsulation",
      "op": "logic.if",
      "args": [
        "$n.passInsulation",
        "$p.one",
        "$n.zeroVal"
      ]
    },
    {
      "id": "scoreVentilation",
      "op": "logic.if",
      "args": [
        "$n.passVentilation",
        "$p.one",
        "$n.zeroVal"
      ]
    },
    {
      "id": "scoreMoisture",
      "op": "logic.if",
      "args": [
        "$n.passMoisture",
        "$p.one",
        "$n.zeroVal"
      ]
    },
    {
      "id": "scoreDraught",
      "op": "logic.if",
      "args": [
        "$n.passDraught",
        "$p.one",
        "$n.zeroVal"
      ]
    },
    {
      "id": "passedPillars",
      "op": "agg.sum",
      "args": [
        "$n.scoreHeating",
        "$n.scoreInsulation",
        "$n.scoreVentilation",
        "$n.scoreMoisture",
        "$n.scoreDraught"
      ]
    },
    {
      "id": "failedPillars",
      "op": "math.sub",
      "args": [
        "$p.five",
        "$n.passedPillars"
      ]
    },
    {
      "id": "overallCompliant",
      "op": "logic.eq",
      "args": [
        "$n.passedPillars",
        "$p.five"
      ]
    },
    {
      "id": "maxPenaltyExposureNzd",
      "op": "logic.if",
      "args": [
        "$n.overallCompliant",
        "$n.zeroVal",
        "$p.maxPenaltyNzd"
      ]
    }
  ],
  "outputs": [
    {
      "id": "reqCeilingRHundredths",
      "ref": "$n.reqCeilingRHundredths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "ceilingShortfallHundredths",
      "ref": "$n.ceilingShortfallHundredths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "underfloorShortfallHundredths",
      "ref": "$n.underfloorShortfallHundredths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "windowShortfallHundredths",
      "ref": "$n.windowShortfallHundredths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "draughtExcessHundredths",
      "ref": "$n.draughtExcessHundredths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "passHeating",
      "ref": "$n.passHeating",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "passInsulation",
      "ref": "$n.passInsulation",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "passVentilation",
      "ref": "$n.passVentilation",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "passMoisture",
      "ref": "$n.passMoisture",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "passDraught",
      "ref": "$n.passDraught",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "passedPillars",
      "ref": "$n.passedPillars",
      "type": "integer",
      "primary": false
    },
    {
      "id": "failedPillars",
      "ref": "$n.failedPillars",
      "type": "integer",
      "primary": false
    },
    {
      "id": "overallCompliant",
      "ref": "$n.overallCompliant",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "maxPenaltyExposureNzd",
      "ref": "$n.maxPenaltyExposureNzd",
      "type": "money",
      "primary": true
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
