# nz-healthy-homes 接手紀錄

## 專案定位與地區標記
- **產品名稱**：NZ Healthy Homes & Notice（中文：紐西蘭租屋合規與通知期）
- **Slug / Repo**：`nz-healthy-homes` / `peterkuo/nz-healthy-homes`（**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 directory-queue**）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`NZ`**（公開清單 `webApps` 標記 `data-region="NZ"`）。
- **語系政策**：產品內文 UI 支援英文（`en`），其餘首選語系自動回退至 `en`；`tools/directory-names.json` 已填齊全部 18 語系簡短在地名稱並註明適用紐西蘭（NZ）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號、離線單檔與雙導流按鈕
- 已執行 `node tools/icons.mjs` 產生極簡房屋勾選圖示（`icons/app-180.png`、`192.png`、`512.png`）。
- 已執行 `node tools/prepare-preview.mjs` 確認 `v001` 並產出零外部 CDN 單檔 `offline.html`。
- 雙導流按鈕配置：`#moreApps`（`https://peterkuo.github.io/webApps/`）放於「？」彈窗底部 `#feedback` 旁並保留於 `offline.html` 白名單；依 R053 純個人安靜工具二分原則，`#share` 分享按鈕放於「？」彈窗頂端，主頁維持極簡。

## 本機預覽、測試與驗收指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-healthy-homes --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-healthy-homes
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機儲存庫**：`C:\projects\webApp\nz-healthy-homes`（獨立 Git，主分支 `main`，已完成首版 `v001 · Beta` 乾淨提交）。
- **遠端與發布狀態**：依 GH 單線發布解耦規範，本對話**未**執行 `gh repo create`、`git push` 或 Pages 設定；**待 GH 發布員統一建倉、推送 `main`、啟用 GitHub Pages（`https://peterkuo.github.io/nz-healthy-homes/`）並投遞 `directory-queue`（標註 `data-region="NZ"` 與 `Beta` 標籤）**。
- **Local 測試清單**：已透過 `node C:\projects\webApp\webapp-kit\tools\catalog.mjs --add nz-healthy-homes "NZ Healthy Homes & Notice"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 180/192/512 PNG 圖示）。
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步建置 `offline.html`）。
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 21/28/42/90 天通知期、RTA s 136 送達工作日、12/24–1/3 停算期、Matariki 與 Mondayised 國定假日、Healthy Homes 5 大標準、`(A)` 類 `en` 回退、18 語系 `directory-names.json`、離線單檔雙導流白名單與 SW 一致性）。
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-healthy-homes --strict`：PASS（0 error, 0 warn）。
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-healthy-homes --no-slot`（外層持有 `concurrency-gate` 槽位保護並立即釋放）：PASS（5/5 gates：clean-load、corrupt-storage、viewports-overflow、offline-mode、rapid-clicks）。
- 無頭 Edge 深度 DOM Hit-Test 與互動驗收（`1280x800` 與 `390x844`、`file://offline.html`、42 天＋信箱送達跨過 12/24–1/3 停算期計算、`Healthy Homes` 勾選切換、`?` 彈窗 `#share` 與 `#moreApps` 檢查）：ALL PASS（0 水平溢位、0 遮擋、手機按鈕全數 ≥ 44×44px、0 console/page error）。

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「Local estimation reference only — not official legal, tenancy, or financial advice.」。
- 法規常數依據：紐西蘭 Tenancy Services Healthy Homes 5 Standards（2025-07-01 起全面強制合規，違規最高罰款 NZ$7,200）與 Residential Tenancies Amendment Act 2024（2025-01-30 生效：21 天房客終止、42 天房東特定理由、90 天房東無故終止、定期轉不定期 90–21 天通知窗、RTA s 136 送達工作日與 12/24–1/3 停算期）。

## 已知限制與下一步
- 紐西蘭各省週年紀念日（Regional Anniversary Days）因地區而異未自動排除，已於畫面提示與「？」說明頁標註。
- 下一步由 GH 發布員統一建倉推送與啟用 Pages；日後轉正移除 `Beta` 標記前，需依 `PERSONA-QA.md` 執行 5 角色黑盒假人驗貨並補齊全 18 語系 UI（若轉正規則維持全 18 語系）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T00:01:10.551Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nz-healthy-homes（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nz-healthy-homes/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nz-healthy-homes --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
