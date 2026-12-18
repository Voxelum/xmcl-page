---
title: XMCL nyílt forráskódú projekt adatvédelmi tájékoztatója
description: Adatvédelmi tájékoztató az XMCL weboldalához és nyílt forráskódú indítójához, összhangban az EU GDPR-ral, a magyar Infotv.-vel (2011. évi CXII. törvény) és a nemzetközi adatvédelmi előírásokkal.
---

# XMCL nyílt forráskódú projekt adatvédelmi tájékoztatója

**Hatálybalépés dátuma: 2026. december 18. · Verzió: OP4-2026-12-18**

Jelen tájékoztató a nyilvános XMCL weboldalra ([xmcl.app](https://xmcl.app)) és az ingyenes, nyílt forráskódú XMCL indítóra vonatkozik. Nem terjed ki az XMCL Together által nyújtott fizetős funkciókra, fiókokra, számlázásra, AI-szolgáltatásokra vagy többjátékos jelző-/TURN-szolgáltatásokra, amelyekre külön az [XMCL Together adatvédelmi tájékoztatója](./together/privacy) irányadó.

---

## 1. Adatkezelő és elérhetőségek

Az XMCL egy független nyílt forráskódú projekt, amelyet a **CI010** és a Voxelum közreműködői közösség üzemeltet.
- **Adatvédelmi és jogi megkeresések:** [cijhn@hotmail.com](mailto:cijhn@hotmail.com)
- **Forráskód-tárhely:** [github.com/voxelum/x-minecraft-launcher](https://github.com/voxelum/x-minecraft-launcher)
- **Biztonsági sérülékenységek bejelentése:** [GitHub Security Advisories](https://github.com/voxelum/x-minecraft-launcher/security)
- **Közösségi támogatás:** [XMCL Discord](https://discord.gg/W5XVwYY7GQ)

---

## 2. Kezelt adatok és adattakarékosság

Az XMCL szigorúan alkalmazza az adattakarékosság elvét:

### Nyilvános weboldal (xmcl.app)
- **Süti nélküli, aggregált analitika:** A Microsoft Azure Application Insights szolgáltatást **süti nélküli módban** (`disableCookiesUsage: true`) használjuk, a **Microsoft Azure East Asia (Hongkong)** régióban történő adatbefogadással, anonim oldalmegtekintések, letöltési választások, általános hálózati/eszközjellemzők és böngésző User-Agent adatok rögzítésére. Eszközödön nem helyezünk el analitikai vagy webhelyközi követősütiket.
- **Feltétlenül szükséges süti:** Kizárólag egyetlen helyi, működéshez elengedhetetlen sütit (`nf_lang`) tárolunk a választott felületi nyelv megjegyzéséhez. Nem használunk harmadik féltől származó marketing-, hirdetési vagy viselkedéskövető sütiket.

### Nyílt forráskódú indító
- **Diagnosztikai és használati telemetria (alapértelmezés szerint bekapcsolva — egyszerű leiratkozás / Opt-out):** Az összeomlások diagnosztizálása, a stabilitás mérése és az indító megbízhatóságának javítása érdekében az álnevesített telemetria **alapértelmezés szerint be van kapcsolva** (`disableTelemetry: false`), és a **Microsoft Azure Application Insights (Kelet-Ázsia — Hongkong)** régióba kerül továbbításra. A telemetriát **bármikor kikapcsolhatod** a **Beállítások → Általános → Telemetria letiltása** (**Settings → General → Disable Telemetry**, Opt-out) menüpontban. Amikor a telemetria aktív, az indító az alábbi adatokat kezelheti:
  - helyileg, véletlenszerűen generált álnevesített UUID-t (`clientToken`), amely **kifejezetten nincs összekapcsolva a felhasználói fiókoddal** vagy a valós személyazonosságoddal;
  - alkalmazás-életciklus eseményeket, a játék indításának kimenetelét, kilépési kódokat és az indító verzióját;
  - a hitelesítési szolgáltató típusát (pl. Microsoft vagy offline hitelesítés típusa — **soha nem** fiók-hitelesítő adatokat);
  - futtatókörnyezeti jellemzőket (operációs rendszer, Java futtatókörnyezet verziója, CPU-architektúra, GPU-észlelés);
  - összeomlási naplókat, veremkivonatokat (stack trace), valamint mintavételezett indítófelületi navigációs útvonalakat / kezdeti beállítási választásokat (az adatmennyiség minimalizálása érdekében eseménymintavételezéssel, pl. a felhasználói műveletek 25%-a, a háttér-/erőforrás-metaadatok 5%-a).
- **Adattisztítás és soha nem gyűjtött adatok:** A szigorú eseménytisztítók a lehetőségekhez mérten eltávolítják a tokeneket tartalmazó URL-eket, az érzékeny fájlelérési utakat és a helyi felhasználóneveket. Soha **nem** gyűjtjük és nem tároljuk a Microsoft-/Mojang-fiókod jelszavait, OAuth-/munkamenet-tokenjeit, személyes világaid vagy modpackjeid nyílt szövegű listáját, és eltávolításkor **soha** nem küldünk telemetriai jelentést.

---

## 3. Adatmegőrzési időtartam

Kerüljük a határozatlan idejű adatmegőrzést:
- Minden telemetriai naplót, diagnosztikai hibarekordot és teljesítménymutatót **legfeljebb 90 napig** őrzünk meg, ezt követően véglegesen töröljük vagy visszafordíthatatlanul anonimizáljuk.
- A GitHub nyilvános hibakövetőjében tett bejelentések a GitHub platformszabályzatának és a tárhely kezelési elveinek megfelelően maradnak elérhetők lezárásukig vagy törlésükig.

---

## 4. Adatfeldolgozók és nemzetközi adattovábbítás

Az XMCL globális infrastruktúra-szolgáltatókat vesz igénybe a letöltések, a weboldal és az indító diagnosztikájának biztosításához:

| Szolgáltató | Szerepkör és kezelt adatok | Adatfeldolgozási régiók | Adatvédelmi tájékoztató |
| :--- | :--- | :--- | :--- |
| **Microsoft Azure (Application Insights)** | Süti nélküli webanalitika, álnevesített indító-telemetria és összeomlási diagnosztika | Hongkong (Kelet-Ázsia), Egyesült Államok, EU | [Microsoft adatvédelem](https://privacy.microsoft.com/privacystatement) |
| **Cloudflare** | CDN, peremhálózati irányítás, DDoS-védelem | Globális peremhálózat / Egyesült Államok | [Cloudflare adatvédelem](https://www.cloudflare.com/privacypolicy/) |
| **GitHub** | Forráskód-tárhely, kiadások, hibakövető | Egyesült Államok | [GitHub adatvédelem](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) |
| **Vercel** | Weboldal hosztolása és kiszolgálása | Egyesült Államok / Globális peremhálózat | [Vercel adatvédelem](https://vercel.com/legal/privacy-policy) |

- **Adattovábbítási garanciák:** Amikor technikai adatok az EGT-n, az Egyesült Királyságon vagy Svájcon kívülre kerülnek továbbításra, az Európai Bizottság által jóváhagyott általános szerződési feltételekre (SCC), a brit IDTA/Addendumra és az ezekkel egyenértékű jogszabályi garanciákra támaszkodunk.
- **Határokon átnyúló telemetria kikapcsolásának joga:** Bármikor leállíthatod az indító minden diagnosztikai adattovábbítását a **Telemetria letiltása** (**Disable Telemetry**) opció bekapcsolásával a **Beállítások → Általános** (**Settings → General**) menüpontban.
- **Adatok értékesítésének tilalma:** Soha nem értékesítünk személyes adatokat, és nem osztjuk meg azokat kontextusokon átívelő viselkedésalapú hirdetés céljából.

---

## 5. Régióspecifikus rendelkezések és jogi garanciák

### Magyarország és Európai Unió / EGT (GDPR és Infotv.)
- **Alkalmazandó jogszabályok:** Az Európai Parlament és a Tanács (EU) 2016/679 rendelete (**GDPR**), valamint az információs önrendelkezési jogról és az információszabadságról szóló **2011. évi CXII. törvény (Infotv.)**.
- **Jogalapok:** **Jogos érdek (GDPR 6. cikk (1) bekezdés f) pont)** az álnevesített összeomlási diagnosztika, az indító megbízhatósága, az infrastruktúra biztonsága és a süti nélküli aggregált webanalitika érdekében, amelyet szigorú adattakarékosság, fiókhoz nem kapcsolt véletlenszerű UUID-k, eseménymintavételezés, adattisztítás, legfeljebb 90 napos megőrzési idő és egykattintásos kikapcsolási lehetőség ellensúlyoz; **Hozzájárulás (GDPR 6. cikk (1) bekezdés a) pont)**, ahol opcionális funkciókhoz kifejezetten kérjük.
- **Tiltakozáshoz / leiratkozáshoz való jog (GDPR 21. cikk):** Bármikor, hátrányos következmények nélkül tiltakozhatsz az indító telemetriája ellen, és kikapcsolhatod azt a **Beállítások → Általános → Telemetria letiltása** (**Settings → General → Disable Telemetry**) menüpontban.
- **Digitális beleegyezési korhatár:** Magyarországon a GDPR 8. cikke és az Infotv. alapján a digitális hozzájárulás korhatára **16 év** (más EU-tagállamokban a helyi jogszabály szerint 13–16 év). A 16. életévüket be nem töltött kiskorúak esetén a törvényes képviselő hozzájárulása szükséges.
- **Érintetti jogok:** A GDPR 15–22. cikkei és az Infotv. alapján jogosult vagy tájékoztatást és hozzáférést kérni, az adatok helyesbítését, törlését („elfeledtetéshez való jog”), az adatkezelés korlátozását kérni, adathordozhatósággal élni, tiltakozni az adatkezelés ellen, valamint hozzájárulásodat bármikor visszavonni.
- **Felügyeleti hatóság (Magyarország):** Panasszal élhetsz a **Nemzeti Adatvédelmi és Információszabadság Hatóságnál (NAIH)** a [https://www.naih.hu](https://www.naih.hu) weboldalon, illetve bírósághoz fordulhatsz az Infotv. rendelkezései szerint.

### Egyesült Királyság (UK GDPR és DPA 2018)
- A UK GDPR és a Data Protection Act 2018 hatálya alá tartozik. Digitális beleegyezési korhatár: **13 év**. Felügyeleti hatóság: UK Information Commissioner’s Office (ICO), [ico.org.uk](https://ico.org.uk).

### Egyesült Államok (COPPA, CCPA / CPRA és állami törvények)
- **COPPA:** Az XMCL nem 13 év alatti gyermekeknek szól, és tudatosan nem gyűjtünk személyes adatokat 13 év alatti gyermekektől. Szülők vagy gyámok a [cijhn@hotmail.com](mailto:cijhn@hotmail.com) címen kérhetik a haladéktalan törlést.
- **CCPA / CPRA és amerikai állami törvények:** Az XMCL **nem** értékesít személyes adatokat, és nem osztja meg azokat viselkedésalapú hirdetés céljából. Kalifornia és más érintett államok lakosai jogosultak megismerni, lekérni, helyesbíteni és töröltetni adataikat hátrányos megkülönböztetés nélkül.

### Egyéb joghatóságok
- Világszerte tiszteletben tartjuk az alkalmazandó helyi adatvédelmi jogszabályok (pl. Brazília LGPD, Japán APPI, Dél-Korea PIPA, Kína PIPL, Tajvan PDPA, Törökország KVKK, India DPDP Act, Indonézia UU PDP, Vietnám 13. rendelet, Ukrajna, Szaúd-Arábia/EAE PDPL) szerinti egyenértékű érintetti jogokat.

---

## 6. Jogok gyakorlása

Hozzáférési, helyesbítési, törlési vagy tiltakozási jogod gyakorlásához kapcsold ki a telemetriát közvetlenül a **Beállítások → Általános → Telemetria letiltása** (**Settings → General → Disable Telemetry**) menüpontban, vagy fordulj a **CI010**-hez a **[cijhn@hotmail.com](mailto:cijhn@hotmail.com)** e-mail-címen.

---

## 7. Irányadó nyelv és jogi nyilatkozat

- **Irányadó nyelv:** A jelen tájékoztató fordításai a kényelmesebb tájékozódást szolgálják. A fordított változat és az angol nyelvű változat közötti bármilyen eltérés esetén – a kötelező érvényű helyi jogszabályok által megengedett mértékben – az angol nyelvű változat az irányadó.
- **Minecraft és Mojang jogi nyilatkozat:** Az XMCL egy független nyílt forráskódú szoftverprojekt, amely nem áll kapcsolatban a Microsoft Corporationnel vagy a Mojang Studios-szal, és nem élvezi azok jóváhagyását vagy támogatását.
