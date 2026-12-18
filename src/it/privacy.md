---
title: Informativa sulla privacy del progetto open source XMCL
description: Informativa sulla privacy per il sito web XMCL e il launcher open source, conforme al GDPR UE, al Codice Privacy italiano, al UK GDPR, alle leggi statunitensi COPPA/CCPA e agli standard internazionali di protezione dei dati.
---

# Informativa sulla privacy del progetto open source XMCL

**Data di entrata in vigore: 18 dicembre 2026 · Versione: OP4-2026-12-18**

La presente informativa riguarda il sito web pubblico di XMCL ([xmcl.app](https://xmcl.app)) e il launcher XMCL gratuito e open source. Non riguarda funzionalità a pagamento, account, fatturazione, intelligenza artificiale o servizi di segnalazione/TURN multigiocatore forniti da XMCL Together, disciplinati separatamente dall'[Informativa sulla privacy di XMCL Together](./together/privacy).

---

## 1. Titolare del trattamento e contatti

XMCL è un progetto open source indipendente gestito da **CI010** e dalla comunità di collaboratori Voxelum.
- **Richieste legali e sulla privacy:** [cijhn@hotmail.com](mailto:cijhn@hotmail.com)
- **Repository del codice sorgente:** [github.com/voxelum/x-minecraft-launcher](https://github.com/voxelum/x-minecraft-launcher)
- **Segnalazione di vulnerabilità di sicurezza:** [GitHub Security Advisories](https://github.com/voxelum/x-minecraft-launcher/security)
- **Supporto della community:** [XMCL Discord](https://discord.gg/W5XVwYY7GQ)

---

## 2. Informazioni trattate e minimizzazione dei dati

XMCL applica rigorosi principi di minimizzazione dei dati (art. 5, par. 1, lett. c) GDPR):

### Sito web pubblico (xmcl.app)
- **Analisi aggregata senza cookie:** Utilizziamo Microsoft Azure Application Insights configurato in **modalità senza cookie** (`disableCookiesUsage: true`), con acquisizione ospitata in **Microsoft Azure East Asia (Hong Kong)**, per registrare visualizzazioni di pagina anonime, selezioni di download, attributi generali di rete/dispositivo e user-agent del browser. Sul dispositivo dell'utente non vengono installati cookie analitici né cookie di tracciamento cross-site.
- **Cookie strettamente necessario:** Memorizziamo esclusivamente un unico cookie tecnico locale (`nf_lang`), strettamente necessario per ricordare la preferenza di lingua dell'interfaccia. Non utilizziamo cookie di terze parti per marketing, pubblicità o profilazione comportamentale.

### Launcher open source
- **Telemetria diagnostica e di utilizzo (attiva per impostazione predefinita — disattivazione semplice / Opt-out):** Per diagnosticare gli arresti anomali, misurare la stabilità e migliorare l'affidabilità del launcher, la telemetria pseudonimizzata è **attiva per impostazione predefinita** (`disableTelemetry: false`) e trasmessa a **Microsoft Azure Application Insights (East Asia — Hong Kong)**. È possibile **disattivare la telemetria in qualsiasi momento** in **Impostazioni → Generali → Disattiva telemetria** (*Settings → General → Disable Telemetry*, Opt-out). Quando la telemetria è attiva, il launcher può trattare:
  - un identificativo UUID pseudonimo generato localmente e casualmente (`clientToken`) che **non è esplicitamente collegato al tuo account utente** né alla tua identità reale;
  - eventi del ciclo di vita dell'applicazione, esiti dell'avvio del gioco, codici di uscita e versione del launcher;
  - tipologia di provider di autenticazione (es. autenticazione Microsoft o offline — **mai** credenziali dell'account);
  - specifiche dell'ambiente di esecuzione (sistema operativo, versione del runtime Java, architettura della CPU, rilevamento GPU);
  - registri di arresto anomalo (crash log), stack trace e percorsi di navigazione dell'interfaccia / selezioni di onboarding campionati (soggetti a campionamento degli eventi, ad es. 25% delle azioni utente e 5% dei metadati in background/risorse, per minimizzare il volume dei dati).
- **Sanitizzazione rigorosa e dati mai raccolti:** Filtri di sanitizzazione rimuovono, per quanto tecnicamente possibile, URL contenenti token, percorsi di file locali sensibili e nomi utente locali. Non raccogliamo né memorizziamo **mai** password di account Microsoft/Mojang, token OAuth o di sessione, né elenchi in chiaro dei tuoi mondi personali o modpack, e non inviamo **mai** report o telemetria al momento della disinstallazione.

---

## 3. Conservazione dei dati

Evitiamo tempi di conservazione indefiniti:
- Tutti i registri di telemetria, i report di errore diagnostici e le metriche di prestazione sono conservati per un **massimo di 90 giorni**, trascorsi i quali vengono eliminati definitivamente o anonimizzati in modo irreversibile.
- Le segnalazioni pubbliche sul sistema di tracciamento problemi (issue tracker) di GitHub restano disponibili secondo le policy della piattaforma GitHub e la governance del repository fino alla risoluzione o rimozione.

---

## 4. Responsabili del trattamento e trasferimenti internazionali di dati

XMCL si avvale di fornitori di infrastrutture globali per erogare download, pagine web e diagnostica del launcher:

| Fornitore | Ruolo e dati trattati | Regioni di trattamento | Informativa privacy |
| :--- | :--- | :--- | :--- |
| **Microsoft Azure (Application Insights)** | Analisi web senza cookie, telemetria pseudonimizzata e diagnostica crash del launcher | Hong Kong (Asia orientale), Stati Uniti, UE | [Privacy Microsoft](https://privacy.microsoft.com/privacystatement) |
| **Cloudflare** | CDN, routing edge, protezione DDoS | Rete Edge globale / Stati Uniti | [Privacy Cloudflare](https://www.cloudflare.com/privacypolicy/) |
| **GitHub** | Hosting del codice sorgente, rilasci, issue tracker | Stati Uniti | [Privacy GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) |
| **Vercel** | Hosting e distribuzione del sito web | Stati Uniti / Rete Edge globale | [Privacy Vercel](https://vercel.com/legal/privacy-policy) |

- **Garanzie per i trasferimenti:** Qualora dati tecnici siano trasferiti al di fuori dello SEE, del Regno Unito o della Svizzera, ci basiamo sulle Clausole Contrattuali Tipo (SCC) approvate dalla Commissione europea (art. 46 GDPR), sull'UK International Data Transfer Agreement (IDTA) / Addendum e su garanzie legali equivalenti.
- **Diritto di opposizione alla telemetria transfrontaliera:** È possibile interrompere tutte le trasmissioni diagnostiche del launcher in qualsiasi momento abilitando **Disattiva telemetria** in **Impostazioni → Generali**.
- **Nessuna vendita di dati:** Non vendiamo mai dati personali né li condividiamo per pubblicità comportamentale cross-context.

---

## 5. Disposizioni regionali e diritti legali

### Unione Europea, SEE e Italia (GDPR e Codice Privacy)
- **Basi giuridiche:** **Legittimo interesse (art. 6, par. 1, lett. f) GDPR)** per la diagnostica crash pseudonimizzata, l'affidabilità del launcher, la sicurezza dell'infrastruttura e l'analisi web aggregata senza cookie, bilanciato da una rigorosa minimizzazione dei dati, UUID casuali non collegati, campionamento degli eventi, sanitizzazione, conservazione massima di 90 giorni e disattivazione con un clic; **Consenso (art. 6, par. 1, lett. a) GDPR)** laddove espressamente richiesto per funzionalità facoltative.
- **Diritto di opposizione / Opt-out (art. 21 GDPR):** L'utente può opporsi alla telemetria del launcher e disattivarla in qualsiasi momento senza pregiudizio tramite **Impostazioni → Generali → Disattiva telemetria**.
- **Età del consenso digitale:** In Italia l'età per il consenso digitale è pari a **14 anni** ai sensi dell'art. 2-quinquies del D.Lgs. 196/2003 (**Codice Privacy**) e dell'art. 8 del GDPR (13–16 anni negli altri Stati membri UE). I minori al di sotto di tale soglia necessitano del consenso o dell'autorizzazione di chi esercita la responsabilità genitoriale.
- **Diritti dell'interessato:** Ai sensi degli articoli 15–22 del GDPR e del Codice Privacy, l'utente ha diritto di accesso, rettifica, cancellazione («diritto all'oblio»), limitazione del trattamento, portabilità dei dati, opposizione, revoca del consenso in qualsiasi momento e di proporre reclamo al **Garante per la protezione dei dati personali** all'indirizzo [https://www.garanteprivacy.it](https://www.garanteprivacy.it) o alla propria autorità nazionale di controllo.

### Regno Unito (UK GDPR e DPA 2018)
- Disciplinato dal UK GDPR e dal Data Protection Act 2018. Età del consenso digitale: **13 anni**. Autorità di controllo: UK Information Commissioner's Office (ICO) su [ico.org.uk](https://ico.org.uk).

### Stati Uniti (COPPA, CCPA / CPRA e leggi statali)
- **COPPA:** XMCL non è rivolto a minori di 13 anni. Non raccogliamo consapevolmente dati personali di minori di 13 anni. Genitori o tutori possono contattare [cijhn@hotmail.com](mailto:cijhn@hotmail.com) per la tempestiva cancellazione.
- **CCPA / CPRA e leggi statali USA:** XMCL **non** vende né condivide dati personali per pubblicità comportamentale cross-context. I residenti di California, Virginia, Colorado, Connecticut, Utah, Texas, Oregon e altri Stati con normative applicabili hanno diritto di conoscere, accedere, rettificare, cancellare i propri dati ed esercitare tali diritti senza discriminazioni.

### Altre giurisdizioni
- Rispettiamo diritti equivalenti degli interessati ai sensi delle normative locali applicabili a livello mondiale (tra cui Brasile LGPD, Giappone APPI, Corea del Sud PIPA, Cina PIPL, Taiwan PDPA, Turchia KVKK, India DPDP Act, Indonesia UU PDP, Vietnam Decreto 13, Ucraina, Arabia Saudita/EAU PDPL).

---

## 6. Esercizio dei diritti

Per esercitare i diritti di accesso, rettifica, cancellazione o opposizione, disattivare direttamente la telemetria in **Impostazioni → Generali → Disattiva telemetria** oppure contattare **CI010** all'indirizzo **[cijhn@hotmail.com](mailto:cijhn@hotmail.com)**.

---

## 7. Lingua prevalente ed esclusione di responsabilità

- **Lingua prevalente:** Le traduzioni della presente informativa sono fornite per comodità. In caso di discrepanza tra una versione tradotta e la versione inglese, prevale la versione inglese nella misura consentita dalle norme imperative locali.
- **Esclusione di responsabilità Minecraft e Mojang:** XMCL è un progetto software open source indipendente e non è affiliato, autorizzato, sponsorizzato né approvato da Microsoft Corporation o Mojang Studios.
