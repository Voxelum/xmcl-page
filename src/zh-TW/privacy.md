---
title: XMCL 開源專案隱私權聲明
description: 適用於 XMCL 官方網站與免費開源啟動器之隱私權聲明，符合中華民國（臺灣）《個人資料保護法》（PDPA）、歐盟 GDPR、英國 GDPR、美國 COPPA/CCPA 及國際資料保護標準。
---

# XMCL 開源專案隱私權聲明

**生效日期：2026 年 12 月 18 日 · 版本：OP4-2026-12-18**

本聲明適用於公開的 XMCL 官方網站（[xmcl.app](https://xmcl.app)）及免費、開源的 XMCL 啟動器。本聲明不涵蓋由 XMCL Together 提供的付費功能、帳號、帳單、AI 或多人連線信令／TURN 服務，該等服務另受 [XMCL Together 隱私權政策](./together/privacy) 規範。

---

## 1. 資料控制者（非公務機關名稱）與聯絡方式

XMCL 是由個人營運者 **CI010** 與 Voxelum 貢獻者社群營運的獨立開源專案。
- **隱私與法律諮詢信箱：** [cijhn@hotmail.com](mailto:cijhn@hotmail.com)
- **原始碼儲存庫：** [github.com/voxelum/x-minecraft-launcher](https://github.com/voxelum/x-minecraft-launcher)
- **安全漏洞回報：** [GitHub Security Advisories](https://github.com/voxelum/x-minecraft-launcher/security)
- **社群支援：** [XMCL Discord](https://discord.gg/W5XVwYY7GQ)

---

## 2. 蒐集與處理之資訊及最小化原則

XMCL 嚴格遵循資料最小化與透明原則：

### 公開網站（xmcl.app）
- **無 Cookie 聚合分析：** 本站使用設定為**無 Cookie 模式**（`disableCookiesUsage: true`）且資料接收端位於 **Microsoft Azure 東亞（香港）** 之 Microsoft Azure Application Insights，用以記錄匿名頁面瀏覽次數、下載選項、一般網路／裝置屬性及瀏覽器 User-Agent。本站不會在您的裝置上放置任何分析或跨站追蹤 Cookie。
- **絕對必要 Cookie：** 本站僅儲存一個絕對必要之本地功能性 Cookie（`nf_lang`），以記住您的介面語言偏好。本站不使用任何第三方行銷、廣告或行為追蹤 Cookie。

### 開源啟動器
- **診斷與使用遙測（預設開啟 — 可隨時一鍵關閉）：** 為診斷崩潰、衡量穩定性並改進啟動器可靠性，假名化遙測功能**預設開啟**（`disableTelemetry: false`），並傳送至 **Microsoft Azure Application Insights（東亞 — 香港）**。您可隨時於 **設定 → 一般 → 停用遙測（Settings → General → Disable Telemetry）** 中關閉遙測（選擇退出／Opt-out）。當遙測啟用時，啟動器可能處理以下資訊：
  - 本地產生的隨機假名化 UUID（`clientToken`），明確**不與您的使用者帳號或真實身分連結**；
  - 應用程式生命週期事件、遊戲啟動結果、正常／錯誤結束代碼及啟動器版本號；
  - 驗證提供者類型（例如 Microsoft 或離線驗證類型 — **絕不**包含帳號憑證）；
  - 執行環境規格（作業系統、Java 執行環境版本、CPU 架構、GPU 偵測資訊）；
  - 崩潰錯誤日誌、堆疊追蹤（Stack Trace），以及經抽樣的啟動器介面導覽路由與引導設定選項（透過事件抽樣最小化資料量，例如使用者操作事件 25%、背景／資源中繼資料 5%）。
- **去識別化與絕不蒐集之內容：** 事件淨化機制會於技術可行範圍內移除包含權杖的 URL、敏感本地檔案路徑與本地使用者名稱。我們**絕不**蒐集或儲存您的 Microsoft／Mojang 帳號密碼、OAuth／工作階段權杖、個人存檔世界或模組包的明文清單，且**絕不**於解除安裝時傳送任何遙測報告。

---

## 3. 資料保存期間

我們不採行無限期保存政策：
- 所有遙測日誌、診斷錯誤紀錄與效能指標最長保存 **90 天**，期滿後即永久刪除或進行不可逆之匿名化處理。
- 於 GitHub 公開問題追蹤器（Issue Tracker）提交之回報，將依 GitHub 平台政策及儲存庫治理規範保存，直至解決或刪除為止。

---

## 4. 受託處理者（子處理者）與跨境資料傳輸

XMCL 使用全球基礎設施服務商提供檔案下載、網頁託管與啟動器診斷服務：

| 服務提供者（利用對象） | 角色與處理之資料類別 | 利用地區 | 隱私權政策 |
| :--- | :--- | :--- | :--- |
| **Microsoft Azure (Application Insights)** | 無 Cookie 網站分析、假名化啟動器遙測與崩潰診斷 | 香港（東亞）、美國、歐盟 | [Microsoft 隱私權聲明](https://privacy.microsoft.com/privacystatement) |
| **Cloudflare** | CDN、邊緣路由、DDoS 防護 | 全球邊緣網路／美國 | [Cloudflare 隱私權政策](https://www.cloudflare.com/privacypolicy/) |
| **GitHub** | 原始碼託管、版本釋出、公開 Issue 追蹤 | 美國 | [GitHub 隱私權聲明](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) |
| **Vercel** | 網站託管與內容傳遞 | 美國／全球邊緣節點 | [Vercel 隱私權政策](https://vercel.com/legal/privacy-policy) |

- **傳輸保護措施：** 當技術資料傳輸至歐洲經濟區（EEA）、英國或瑞士以外地區時，我們採用歐盟執委會核准之標準契約條款（SCCs）、英國國際資料傳輸協議（IDTA）／附錄、TLS 傳輸加密及同等法定保護措施。
- **拒絕跨境遙測之權利：** 您可隨時於 **設定 → 一般 → 停用遙測（Settings → General → Disable Telemetry）** 中停用遙測，立即停止所有啟動器診斷資料之跨境傳輸。
- **絕不販售資料：** 我們絕不販售個人資料，亦不將其用於跨情境行為廣告。

---

## 5. 臺灣《個人資料保護法》第 8 條告知事項與各國法定權利

### 中華民國（臺灣）《個人資料保護法》（PDPA）第 8 條法定告知
依據臺灣《個人資料保護法》第 8 條規定，向您明確告知以下事項：
1. **非公務機關名稱（資料控制者）：** CI010（以 XMCL／Voxelum 名義營運之獨立開源專案）。
2. **蒐集之目的：** 網站運作與安全維護、匿名流量統計分析、開源軟體下載傳遞及假名化軟體除錯、穩定性評估與診斷（法定特定目的代號如 135 資（通）訊服務、136 資（通）訊與資料庫管理、137 資通安全與管理、157 調查統計與研究分析）。
3. **個人資料之類別：** 網路技術識別資訊（IP 位址、User-Agent、語言 Cookie `nf_lang`）及假名化啟動器診斷資料（未連結帳號之隨機 UUID `clientToken`、執行環境規格、經抽樣之介面導覽及去識別化錯誤日誌，可隨時關閉）。
4. **個人資料利用之期間：** 遙測與診斷資料最長 **90 天**；GitHub 公開回報依該平台政策保存。
5. **個人資料利用之地區：** 香港（東亞）、美國、歐盟及 Cloudflare／Vercel 全球邊緣節點所在地。
6. **個人資料利用之對象：** CI010、本聲明第 4 條所列之基礎設施受託處理者（Microsoft Azure、Cloudflare、GitHub、Vercel）及依法有權調閱之主管機關。
7. **個人資料利用之方式：** 透過自動化機器（TLS 加密網路傳輸、伺服器日誌與無 Cookie 聚合統計）或非自動化方式（人工客服與漏洞處理）於特定目的範圍內利用。
8. **當事人依《個人資料保護法》第 3 條得行使之權利及方式：** 您得隨時來信 [cijhn@hotmail.com](mailto:cijhn@hotmail.com) 行使以下權利：(1) 查詢或請求閱覽；(2) 請求製給複製本；(3) 請求補充或更正；(4) 請求停止蒐集、處理或利用；(5) 請求刪除。
9. **得自由選擇提供個人資料時，不提供將對其權益之影響：** 您可隨時於 **設定 → 一般 → 停用遙測（Settings → General → Disable Telemetry）** 中自由關閉啟動器診斷遙測，關閉遙測**不會對您免費使用 XMCL 開源啟動器之任何功能造成任何不利影響**。若您透過瀏覽器阻擋連線或拒絕網站基本網路傳輸，可能導致無法正常瀏覽網站、保存語言偏好或下載檔案。

### 歐盟與歐洲經濟區（GDPR）
- **法律依據：** 假名化崩潰診斷、啟動器可靠性保障、基礎設施安全與無 Cookie 聚合網站分析基於**合法利益（GDPR 第 6(1)(f) 條）**，並輔以嚴格資料最小化、未連結帳號之隨機 UUID、事件抽樣、去識別化淨化、90 天保存期間及一鍵退出開關作為平衡保障；如特定選擇性功能明確請求同意，則基於**當事人同意（GDPR 第 6(1)(a) 條）**。
- **反對與退出權（GDPR 第 21 條）：** 您可隨時於 **設定 → 一般 → 停用遙測（Settings → General → Disable Telemetry）** 中提出反對並停用啟動器遙測，且不會受到任何不利影響。
- **同意年齡：** 16 歲（或各會員國規定之 13–15 歲數位同意年齡）；未滿該年齡者須經法定代理人同意。
- **您的權利：** 依 GDPR 第 15–22 條，您享有存取、更正、刪除（「被遺忘權」）、限制處理、資料可攜、反對、隨時撤回同意，以及向本國資料保護主管機關申訴之權利。

### 英國（UK GDPR & DPA 2018）
- 受英國 GDPR 及《2018 年資料保護法》規範。數位同意年齡為 **13 歲**。主管機關為英國資訊專員辦公室（ICO：[ico.org.uk](https://ico.org.uk)）。

### 美國（COPPA、CCPA / CPRA 及州隱私法）
- **COPPA：** XMCL 並非針對未滿 13 歲兒童設計，我們不會明知而蒐集未滿 13 歲兒童之個人資料。父母或監護人得聯繫 [cijhn@hotmail.com](mailto:cijhn@hotmail.com) 請求立即刪除。
- **CCPA / CPRA 及美國各州法律：** XMCL **不**販售個人資料，亦不分享用於跨情境行為廣告。加州、維吉尼亞州、科羅拉多州、康乃狄克州、猶他州、德州、奧勒岡州及其他適用州居民享有知情、存取、更正、刪除及不受歧視之權利。

### 其他司法管轄區
- 我們尊重全球適用當地法律所賦予之同等當事人權利（包括巴西 LGPD、日本 APPI、韓國 PIPA、中國大陸 PIPL、土耳其 KVKK、印度 DPDP 法案、印尼 UU PDP、越南第 13 號法令、烏克蘭、沙烏地阿拉伯／阿聯 PDPL 等）。

---

## 6. 行使您的權利

如需行使查詢、閱覽、複製、更正、刪除、反對或停止處理等權利，您可直接於 **設定 → 一般 → 停用遙測（Settings → General → Disable Telemetry）** 中關閉遙測，或聯繫 **CI010**：**[cijhn@hotmail.com](mailto:cijhn@hotmail.com)**。

---

## 7. 準據語言與免責聲明

- **準據語言：** 本聲明之翻譯版本僅供閱讀便利之用。於強制性當地法律允許之範圍內，若翻譯版本與英文版本有任何歧異，概以英文版本為準。
- **Minecraft 與 Mojang 免責聲明：** XMCL 為獨立開源軟體專案，與 Microsoft Corporation 或 Mojang Studios 無任何隸屬、授權、贊助或背書關係。
