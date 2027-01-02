'use strict';

const messages = {
  en: {
    title: 'NZ Healthy Homes Standards Checker (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'NZ Healthy Homes 2026',
    appSub: 'Tenancy Services (MBIE) · 18°C · R2.9/R3.3 & R1.3 · 5% + Fans · ≤ 3mm',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'NZ Healthy Homes Regs 2019 (Full Compliance 2025–2026) · 5 Mandatory Pillars · Max Penalty NZ$7,200',
    msStatus: 'Status',
    msPillars: 'Pillars',
    msPenalty: 'Max Penalty',
    inputsHeading: 'Property Measurements & Checks (2026)',
    resetBtn: 'Reset',
    presetCompliant: 'Compliant Z1–2',
    presetZone3Fail: 'Zone 3 R2.9 Fail',
    presetWindowFail: '4% Window Fail',
    presetDraughtFail: '5mm Draught Fail',
    lblClimateZone: 'NZ Climate Zone (Ceiling R-Value)',
    optZone12: 'Zones 1–2 (Req R2.9)',
    optZone3: 'Zone 3 (Req R3.3)',
    hintClimateZone: 'Zones 1–2 (most North Island) require ≥ R2.9; Zone 3 (South Island & Central Plateau) requires ≥ R3.3.',
    lblCeilingR: 'Ceiling Insulation (R-Value)',
    hintCeilingR: 'Min R2.9 (Z1–2) or R3.3 (Z3).',
    lblUnderfloorR: 'Underfloor Insulation (R-Value)',
    hintUnderfloorR: 'Min R1.3 across all zones.',
    lblWindowPct: 'Openable Window Area (%)',
    hintWindowPct: 'Min 5% of room floor area.',
    lblDraughtMm: 'Max Draught Gap (mm)',
    hintDraughtMm: 'Must be ≤ 3.00 mm.',
    lblHeating: '1. Heating — Fixed Heater ≥ 18°C',
    optHeaterYes: 'Yes (Fixed ≥ 18°C)',
    optHeaterNo: 'No (Portable / None)',
    hintHeating: 'Main living room must have a fixed, non-portable heater sized to heat to at least 18°C.',
    lblFans: '3b. Ventilation — Extractor Fans',
    optFansYes: 'Yes (Outdoor-vented)',
    optFansNo: 'No (Missing / Recirc.)',
    hintFans: 'Kitchens and bathrooms require outdoor-vented extractor fans meeting minimum airflow.',
    lblMoisture: '4. Moisture Ingress & Drainage',
    optMoistureYes: 'Yes (Drain + Barrier)',
    optMoistureNo: 'No (Missing / Issue)',
    hintMoisture: 'Efficient stormwater drainage plus ground moisture barrier where an enclosed subfloor exists.',
    saveToggle: 'Save settings in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Statutory Compliance Assessment',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiOverall: 'Overall Status',
    kpiReqCeiling: 'Required Ceiling R',
    kpiFailed: 'Failed Pillars',
    kpiPenalty: 'Max Penalty Exposure',
    breakdownHeading: '5 Mandatory Healthy Homes Pillars',
    rowHeating: '1. Heating (≥ 18°C Fixed)',
    rowCeiling: '2a. Ceiling Insulation',
    rowUnderfloor: '2b. Underfloor Insulation',
    rowWindow: '3a. Openable Windows (≥ 5%)',
    rowFans: '3b. Extractor Fans',
    rowMoisture: '4. Moisture & Drainage',
    rowDraught: '5. Draught Stopping (≤ 3mm)',
    rowPenalty: 'Exemplary Damages Cap',
    valCompliant: 'Compliant',
    valNonCompliant: 'Non-Compliant',
    valPass: 'Pass',
    valFail: 'Fail',
    valShort: 'short',
    valOver: 'over',
    valReq: 'req',
    valMax: 'max',
    valPenaltyZero: 'NZ$0 (Compliant)',
    valPenaltyCap: 'Up to NZ$7,200 (RTA Sch 1A)',
    stCompliant: 'All 5 Healthy Homes pillars met: property meets core 2025–2026 statutory thresholds (NZ$0 penalty exposure).',
    stNonCompliant: 'Non-compliant: {n} pillar(s) below statutory threshold. Unlawful act under RTA Schedule 1A (up to NZ$7,200 exemplary damages).',
    errInvalidInput: 'Check the highlighted input (use non-negative numbers with at most 2 decimals).',
    sourcesHeading: '2025–2026 NZ Statutory Basis & Scope',
    caveatText: 'Indicative offline compliance tool based on the Residential Tenancies (Healthy Homes Standards) Regulations 2019 (mandatory for all private rentals from 1 July 2025). Does not replace MBIE’s official Heating Assessment Tool or formal statutory exemption assessments.',
    aboutBody: '100% client-side offline checker for New Zealand Healthy Homes 5 mandatory standards: 18°C fixed heating, Zone 1–2 R2.9 vs Zone 3 R3.3 ceiling and R1.3 underfloor insulation, 5% openable windows + outdoor-vented extractor fans, moisture/drainage, and ≤ 3mm draught gaps. Zero data leaves your device.',
    manualCopyLabel: 'Clipboard blocked — select and copy text below:',
    copied: 'Summary copied.',
    shared: 'Link copied.',
    copyFailed: 'Manual copy box opened.',
    csvDone: 'CSV exported.',
    undoNotice: 'Change can be undone.',
    undoBtn: 'Undo',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Up to date',
    updated: 'New version ready',
    updateFailed: 'Update check failed',
    conflictNotice: 'Saved data changed in another tab.',
    reloadLatest: 'Reload',
    overwriteSaved: 'Overwrite',
    corruptNotice: 'Corrupt local data detected.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear storage',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Could not clear browser storage.',
    retryClear: 'Retry',
    shareApp: "Share this app"
  },
  'zh-TW': {
    title: '紐西蘭健康住宅標準合規檢查器 (2026)',
    skipToMain: '跳至試算表',
    appName: '紐西蘭健康住宅 2026',
    appSub: '租賃服務局 (MBIE) · 18°C · R2.9/R3.3 與 R1.3 · 5% 開窗+抽風 · ≤ 3mm',
    langLabel: '語言',
    offlineSave: '離線單檔版',
    offlineTitle: '下載獨立離線 HTML 檔案',
    about: '關於',
    close: '關閉',
    lawBadge: '紐西蘭健康住宅法規 2019 (2025–2026 全面強制) · 五大標準 · 最高罰則 NZ$7,200',
    msStatus: '合規狀態',
    msPillars: '通過標準',
    msPenalty: '最高罰則',
    inputsHeading: '房屋實測數值與檢核項目 (2026)',
    resetBtn: '重設',
    presetCompliant: 'Z1–2 全數合規',
    presetZone3Fail: 'Zone 3 R2.9 不合規',
    presetWindowFail: '4% 開窗不合規',
    presetDraughtFail: '5mm 縫隙不合規',
    lblClimateZone: '紐西蘭氣候分區（天花板 R 值）',
    optZone12: 'Zone 1–2（需 ≥ R2.9）',
    optZone3: 'Zone 3（需 ≥ R3.3）',
    hintClimateZone: 'Zone 1–2（北島多數地區）天花板需 ≥ R2.9；Zone 3（南島與中部高原）需 ≥ R3.3。',
    lblCeilingR: '天花板隔熱值 (R-Value)',
    hintCeilingR: 'Z1–2 需 ≥ R2.9；Z3 需 ≥ R3.3。',
    lblUnderfloorR: '地板下隔熱值 (R-Value)',
    hintUnderfloorR: '全區皆需 ≥ R1.3。',
    lblWindowPct: '可開窗面積比例 (%)',
    hintWindowPct: '需 ≥ 房間地板面積 5%。',
    lblDraughtMm: '最大擋風縫隙 (mm)',
    hintDraughtMm: '須 ≤ 3.00 mm。',
    lblHeating: '1. 暖氣 — 固定式 ≥ 18°C 暖氣',
    optHeaterYes: '是（固定式 ≥ 18°C）',
    optHeaterNo: '否（移動式／無）',
    hintHeating: '主客廳須配有固定式（非移動式）暖氣，能力足以加熱至 18°C 以上。',
    lblFans: '3b. 通風 — 廚房與衛浴外排抽風機',
    optFansYes: '是（室外排氣）',
    optFansNo: '否（缺漏／內循環）',
    hintFans: '廚房與衛浴須安裝符合法定排風量之室外排氣抽風機。',
    lblMoisture: '4. 防潮與排水系統',
    optMoistureYes: '是（排水＋防潮層）',
    optMoistureNo: '否（缺漏／異常）',
    hintMoisture: '須具備有效雨水排水系統，且封閉式架空地板下方須鋪設地面防潮層。',
    saveToggle: '在此瀏覽器儲存設定',
    clearSaved: '清除已儲存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '法定合規檢核結果',
    copyBtn: '複製',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiOverall: '整體合規狀態',
    kpiReqCeiling: '法定天花板 R 值',
    kpiFailed: '未通過項數',
    kpiPenalty: '最高懲罰性賠償',
    breakdownHeading: '健康住宅五大強制標準明細',
    rowHeating: '1. 暖氣（固定式 ≥ 18°C）',
    rowCeiling: '2a. 天花板隔熱',
    rowUnderfloor: '2b. 地板下隔熱',
    rowWindow: '3a. 可開窗面積（≥ 5%）',
    rowFans: '3b. 廚房／衛浴抽風機',
    rowMoisture: '4. 防潮與排水',
    rowDraught: '5. 擋風縫隙（≤ 3mm）',
    rowPenalty: '懲罰性賠償上限',
    valCompliant: '合規',
    valNonCompliant: '未合規',
    valPass: '通過',
    valFail: '未通過',
    valShort: '不足',
    valOver: '超出',
    valReq: '門檻',
    valMax: '上限',
    valPenaltyZero: 'NZ$0（合規）',
    valPenaltyCap: '最高 NZ$7,200（RTA 附表 1A）',
    stCompliant: '五大健康住宅標準全數通過：符合 2025–2026 法定數值門檻（無罰則風險）。',
    stNonCompliant: '未合規：有 {n} 項標準未達法定門檻。依 RTA 附表 1A 屬違法行為，最高可裁罰 NZ$7,200 懲罰性賠償。',
    errInvalidInput: '請檢查標示欄位（請輸入非負數值，最多小數點後兩位）。',
    sourcesHeading: '2025–2026 紐西蘭法源與適用範圍',
    caveatText: '本離線工具依據《2019 年住宅租賃（健康住宅標準）規例》（2025 年 7 月 1 日起全面適用於私人出租屋）建立，供快速數值檢核參考，不取代 MBIE 官方暖氣瓦數試算工具或法定豁免認定。',
    aboutBody: '100% 本機離線運作的紐西蘭健康住宅五大標準檢核器：18°C 固定暖氣、Zone 1–2 R2.9／Zone 3 R3.3 天花板與 R1.3 地板下隔熱、5% 可開窗面積與外排抽風機、防潮排水、以及 ≤ 3mm 擋風縫隙。資料完全不離開您的裝置。',
    manualCopyLabel: '剪貼簿被阻擋 — 請手動選取下方文字複製：',
    copied: '已複製摘要。',
    shared: '已複製連結。',
    copyFailed: '已開啟手動複製框。',
    csvDone: '已匯出 CSV。',
    undoNotice: '可復原剛才的變更。',
    undoBtn: '復原',
    browserUpdates: '連線時自動更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新',
    updated: '新版本就緒',
    updateFailed: '檢查更新失敗',
    conflictNotice: '其他分頁已變更儲存資料。',
    reloadLatest: '重新載入',
    overwriteSaved: '覆蓋儲存',
    corruptNotice: '偵測到損毀的本機資料。',
    recoverDefaults: '復原',
    clearCorruptOnly: '清除儲存',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存空間。',
    retryClear: '重試',
    shareApp: "分享這個 App"
  }
};


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module === 'object' && module.exports) {
  module.exports = { messages };
}
