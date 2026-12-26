# NZ Healthy Homes & Notice (`nz-healthy-homes`)

**Live App**: https://peterkuo.github.io/nz-healthy-homes/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable New Zealand (`NZ` region only) tenancy compliance checklist and notice date calculator. Combines the **Tenancy Services Healthy Homes 5 Standards** checklist (`heating ≥ 18°C`, `insulation 120mm / R1.3`, `ventilation ≥ 5% / fans`, `moisture & subfloor barrier`, `draught stopping ≤ 3mm`) with the **21 / 28 / 42 / 90-day termination notice & RTA s 136 service time checker**.

> **Disclaimer**: For local estimation reference only — not official legal, tenancy, or financial advice. Models 2025–2026 New Zealand Tenancy Services rules (including the Residential Tenancies Amendment Act 2024 changes effective 30 January 2025 and full Healthy Homes compliance from 1 July 2025, max penalty NZ$7,200). Regional Anniversary Days vary by province and are not auto-excluded from working-day counts.

## Features

- **Termination Notice Checker (21 / 28 / 42 / 90 days)**: Select periodic or boarding/legacy notice periods (`21d` tenant periodic, `28d` boarding house / legacy ref, `42d` landlord specific ground, `90d` landlord no-cause / fixed-term conversion window) and delivery method (`Hand / Email <5pm`, `Email ≥5pm +1wd`, `Letterbox +2wd`, `Standard Post +4wd`). Automatically computes deemed receipt, Notice Day 1, and earliest move-out date across NZ weekends, national public holidays (incl. Matariki), and the statutory **24 Dec – 3 Jan** working-day blackout.
- **Healthy Homes 5 Standards Checklist**: One-tap Pass / Issue verification across Heating (`≥ 18°C`), Insulation (`120mm / R1.3`), Ventilation (`5% / 120–150mm fans`), Moisture & Drainage (subfloor ground barrier), and Draught Stopping (`≤ 3mm` $2 coin rule).
- **100% Local & Offline**: All checklist states and dates remain in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Region & Language**: `(A)`-class New Zealand (`NZ`) tool with English (`en`) UI and automatic fallback to `en`.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/nz-healthy-homes/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
