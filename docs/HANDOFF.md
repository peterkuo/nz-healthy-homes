# HANDOFF — nz-healthy-homes

- **Status**: `PUBLISHED_LEGACY_UPGRADE` (`v003` — T1-URGENT #39 statutory fix + `calculator-kit v1.2` upgrade)
- **Updated**: `2026-12-31`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: `docs/LAW-SPEC.md` — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: `tools/test-profile.json` (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs nz-healthy-homes`
- **Independent Jury 2.2 Audit**: PASS — 98/100 (Round 1, 0 P0 / 0 P1)

## Notes for GH Publisher
- Run standard single-line repo creation, push to `main`, enable GitHub Pages, and enqueue `directory-queue` using `tools/directory-names.json`.
