---
title: Notă de informare privind confidențialitatea proiectului open-source XMCL
description: Notă de informare privind confidențialitatea pentru site-ul XMCL și launcher-ul open-source, în conformitate cu GDPR (UE), Legea nr. 190/2018 și standardele internaționale de protecție a datelor.
---

# Notă de informare privind confidențialitatea proiectului open-source XMCL

**Data intrării în vigoare: 18 decembrie 2026 · Versiune: OP4-2026-12-18**

Prezenta notă de informare acoperă site-ul public XMCL ([xmcl.app](https://xmcl.app)) și launcher-ul gratuit, open-source XMCL. Aceasta nu acoperă funcționalitățile plătite, conturile, facturarea, serviciile AI sau serviciile de semnalizare multiplayer / TURN furnizate prin XMCL Together, care sunt reglementate separat prin [Politica de confidențialitate XMCL Together](./together/privacy).

---

## 1. Operatorul de date și date de contact

XMCL este un proiect independent open-source operat de **CI010** și comunitatea de contributori Voxelum.
- **Solicitări privind confidențialitatea și aspecte juridice:** [cijhn@hotmail.com](mailto:cijhn@hotmail.com)
- **Depozit cod sursă:** [github.com/voxelum/x-minecraft-launcher](https://github.com/voxelum/x-minecraft-launcher)
- **Raportarea vulnerabilităților de securitate:** [GitHub Security Advisories](https://github.com/voxelum/x-minecraft-launcher/security)
- **Suport comunitar:** [XMCL Discord](https://discord.gg/W5XVwYY7GQ)

---

## 2. Informațiile prelucrate și principiul reducerii la minimum a datelor

XMCL respectă principii stricte de reducere la minimum a datelor (data minimization):

### Site-ul public (xmcl.app)
- **Analiză agregată fără cookie-uri (Cookieless Analytics):** Utilizăm Microsoft Azure Application Insights configurat în **mod fără cookie-uri** (`disableCookiesUsage: true`), cu colectarea găzduită în **Microsoft Azure East Asia (Hong Kong)**, pentru a înregistra vizualizări anonime ale paginilor, selecții de descărcare, atribute generale de rețea/dispozitiv și șirul user-agent al browserului. Nu sunt plasate pe dispozitivul dumneavoastră cookie-uri de analiză sau de urmărire cross-site.
- **Cookie strict necesar:** Stocăm un singur cookie funcțional local (`nf_lang`), strict necesar pentru a reține preferința dumneavoastră privind limba interfeței. Nu utilizăm cookie-uri terțe de marketing, publicitate sau urmărire comportamentală.

### Launcher-ul open-source
- **Telemetrie de diagnosticare și utilizare (activată implicit — dezactivare ușoară / Opt-out):** Pentru a diagnostica erorile, a măsura stabilitatea și a îmbunătăți fiabilitatea launcher-ului, telemetria pseudonimizată este **activată implicit** (`disableTelemetry: false`) și transmisă către **Microsoft Azure Application Insights (Asia de Est — Hong Kong)**. Puteți **dezactiva telemetria în orice moment** din **Setări → General → Dezactivare telemetrie** (**Settings → General → Disable Telemetry** — Opt-out). Atunci când telemetria este activă, launcher-ul poate prelucra:
  - un UUID pseudonimizat aleatoriu generat local (`clientToken`), care **nu este legat în mod explicit de contul dumneavoastră de utilizator** sau de identitatea dumneavoastră reală;
  - evenimente din ciclul de viață al aplicației, rezultate ale lansării jocului, coduri de ieșire și versiunea launcher-ului;
  - tipul furnizorului de autentificare (de ex., autentificare Microsoft sau offline — **niciodată** acreditările contului);
  - specificații ale mediului de rulare (sistem de operare, versiune Java runtime, arhitectură CPU, detectare GPU);
  - jurnale de erori (crash logs), stive de apeluri (stack traces) și rute eșantionate de navigare în interfața launcher-ului / selecții de configurare inițială (supuse eșantionării evenimentelor, de ex. 25% pentru acțiunile utilizatorului și 5% pentru metadatele de fundal/resurse, pentru a minimiza volumul de date).
- **Igienizare și date pe care nu le colectăm niciodată:** Mecanismele stricte de igienizare a evenimentelor elimină URL-urile care conțin token-uri, căile sensibile de fișiere și numele de utilizator locale acolo unde este fezabil tehnic. Nu colectăm și nu stocăm **niciodată** parolele conturilor dumneavoastră Microsoft/Mojang, token-urile OAuth/de sesiune, liste în clar ale lumilor sau pachetelor dumneavoastră personale de moduri (modpacks) și **nu** trimitem niciodată rapoarte de telemetrie la dezinstalare.

---

## 3. Durata de stocare a datelor

Evităm stocarea pe durată nedeterminată:
- Toate jurnalele de telemetrie, înregistrările de erori de diagnosticare și indicatorii de performanță sunt păstrate timp de **maximum 90 de zile**, după care sunt șterse definitiv sau anonimizate ireversibil.
- Rapoartele publice din sistemul de urmărire a problemelor (issue tracker) de pe GitHub rămân disponibile conform politicilor platformei GitHub și guvernanței depozitului până la rezolvare sau ștergere.

---

## 4. Persoane împuternicite (Sub-procesatori) și transferuri internaționale de date

XMCL utilizează furnizori globali de infrastructură pentru livrarea descărcărilor, a paginilor web și a diagnosticării launcher-ului:

| Furnizor | Rol și date prelucrate | Regiuni de prelucrare | Politica de confidențialitate |
| :--- | :--- | :--- | :--- |
| **Microsoft Azure (Application Insights)** | Analiză web fără cookie-uri, telemetrie pseudonimizată și diagnosticare erori ale launcher-ului | Hong Kong (Asia de Est), Statele Unite, UE | [Confidențialitate Microsoft](https://privacy.microsoft.com/privacystatement) |
| **Cloudflare** | CDN, rutare edge, protecție DDoS | Rețea Global Edge / Statele Unite | [Confidențialitate Cloudflare](https://www.cloudflare.com/privacypolicy/) |
| **GitHub** | Găzduire cod sursă, lansări, issue tracker | Statele Unite | [Confidențialitate GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) |
| **Vercel** | Găzduire și livrare site web | Statele Unite / Global Edge | [Confidențialitate Vercel](https://vercel.com/legal/privacy-policy) |

- **Garanții pentru transferuri:** Atunci când datele tehnice sunt transferate în afara SEE, Regatului Unit sau Elveției, ne bazăm pe Clauzele Contractuale Standard (SCC) aprobate de Comisia Europeană, Acordul / Actul adițional britanic privind transferul internațional de date (IDTA) și garanții legale echivalente.
- **Dreptul de a dezactiva telemetria transfrontalieră:** Puteți opri în orice moment toate transmisiile de diagnosticare ale launcher-ului activând **Dezactivare telemetrie** (**Disable Telemetry**) în **Setări → General** (**Settings → General**).
- **Fără vânzare de date:** Nu vindem niciodată date cu caracter personal și nu le partajăm pentru publicitate comportamentală cross-context.

---

## 5. Dispoziții specifice jurisdicției și drepturile dumneavoastră legale

### România și Uniunea Europeană / SEE (GDPR și Legea nr. 190/2018)
Prelucrarea datelor pentru utilizatorii din România este reglementată de **Regulamentul (UE) 2016/679 (GDPR)** și de **Legea nr. 190/2018** privind măsuri de punere în aplicare a GDPR.
- **Temeiuri juridice:** **Interesul legitim (art. 6 alin. (1) lit. f) GDPR)** pentru diagnosticarea pseudonimizată a erorilor, fiabilitatea launcher-ului, securitatea infrastructurii și analiza web agregată fără cookie-uri, echilibrat prin reducerea strictă la minimum a datelor, UUID-uri aleatorii nelegate de cont, eșantionarea evenimentelor, igienizare, stocare de maximum 90 de zile și opțiune de dezactivare cu un singur clic; **Consimțământul (art. 6 alin. (1) lit. a) GDPR)** acolo unde este solicitat în mod explicit pentru funcționalități opționale.
- **Dreptul la opoziție / Dezactivare (art. 21 GDPR):** Vă puteți opune și puteți dezactiva telemetria launcher-ului în orice moment, fără niciun prejudiciu, din **Setări → General → Dezactivare telemetrie** (**Settings → General → Disable Telemetry**).
- **Vârsta de consimțământ digital:** În România, vârsta minimă pentru exprimarea valabilă a consimțământului digital în legătură cu serviciile societății informaționale este de **16 ani** (conform art. 8 GDPR aplicabil în România). Minorii sub 16 ani necesită consimțământul sau autorizarea titularului răspunderii părintești.
- **Drepturile dumneavoastră:** În temeiul articolelor 15–22 din GDPR, beneficiați de dreptul de acces, dreptul la rectificare, dreptul la ștergerea datelor („dreptul de a fi uitat”), dreptul la restricționarea prelucrării, dreptul la portabilitatea datelor, dreptul la opoziție, dreptul de a vă retrage consimțământul în orice moment (fără a afecta legalitatea prelucrării anterioare) și dreptul de a depune o plângere la autoritatea de supraveghere competentă.
- **Autoritatea de supraveghere din România:** Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (**ANSPDCP**), website: [https://www.dataprotection.ro](https://www.dataprotection.ro).

### Alte jurisdicții
Respectăm drepturi echivalente ale persoanelor vizate în temeiul legislațiilor aplicabile la nivel internațional (inclusiv UK GDPR și DPA 2018 în Regatul Unit — autoritatea ICO la [ico.org.uk](https://ico.org.uk), COPPA și CCPA/CPRA în Statele Unite, LGPD în Brazilia, APPI în Japonia, PIPA în Coreea de Sud și alte reglementări naționale aplicabile). XMCL nu se adresează copiilor sub 13 ani și nu colectează cu bună știință date personale ale acestora.

---

## 6. Exercitarea drepturilor dumneavoastră

Pentru a vă exercita drepturile de acces, rectificare, ștergere sau opoziție, dezactivați telemetria direct în **Setări → General → Dezactivare telemetrie** (**Settings → General → Disable Telemetry**) sau contactați **CI010** la adresa **[cijhn@hotmail.com](mailto:cijhn@hotmail.com)**.

---

## 7. Limba de referință și declinarea responsabilității

- **Limba de referință:** Traducerile acestei note de informare sunt oferite pentru comoditate. În caz de neconcordanță între versiunea tradusă și versiunea în limba engleză, prevalează versiunea în limba engleză în măsura permisă de legislația locală imperativă.
- **Declinarea responsabilității privind Minecraft și Mojang:** XMCL este un proiect software independent, open-source, și nu este afiliat, autorizat, sponsorizat sau susținut de Microsoft Corporation sau Mojang Studios.
