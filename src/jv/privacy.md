---
title: Wara-Wara Privasi Proyek Sumber Terbuka XMCL
description: Wara-wara privasi kanggé situs web lan launcher sumber terbuka XMCL, ingkang trep kaliyan UU PDP Indonesia (UU No. 27 Tahun 2022), EU GDPR, UK GDPR, US COPPA/CCPA, lan standar pelindungan data internasional.
---

# Wara-Wara Privasi Proyek Sumber Terbuka XMCL

**Tanggal Berlaku: 18 Desember 2026 · Versi: OP4-2026-12-18**

Wara-wara punika nyakup situs web umum XMCL ([xmcl.app](https://xmcl.app)) lan launcher XMCL sumber terbuka ingkang gratis. Wara-wara punika boten nyakup fitur bayaran, akun, tagihan, AI, utawi layanan signaling/TURN multiplayer ingkang dipunsedhiyakaken déning XMCL Together, ingkang dipunatur kanthi kapisah wonten ing [Kabijakan Privasi XMCL Together](./together/privacy).

---

## 1. Pengendali Data Pribadi lan Kontak

XMCL punika proyek sumber terbuka mandhiri ingkang dipunkelula déning **CI010** (minangka **Pengendali Data Pribadi** / *Data Controller*) sesarengan kaliyan komunitas kontributor Voxelum.
- **Pitakenan Privasi, Hukum, lan Hak Subjek Data:** [cijhn@hotmail.com](mailto:cijhn@hotmail.com)
- **Repositori Kode Sumber:** [github.com/voxelum/x-minecraft-launcher](https://github.com/voxelum/x-minecraft-launcher)
- **Pelaporan Kerentanan Keamanan:** [GitHub Security Advisories](https://github.com/voxelum/x-minecraft-launcher/security)
- **Dhukungan Komunitas:** [XMCL Discord](https://discord.gg/W5XVwYY7GQ)

---

## 2. Informasi ingkang Dipunproses lan Minimalisasi Data

XMCL ngetrapaken prinsip minimalisasi data ingkang ketat:

### Situs Web Umum (xmcl.app)
- **Analitik Agregat Tanpa Kuki (Cookieless Aggregated Analytics):** Kula lan tim ngginakaken Microsoft Azure Application Insights ingkang dipunkonfigurasi ing **mode tanpa kuki** (`disableCookiesUsage: true`) kanthi server pangolahan ing **Microsoft Azure East Asia (Hong Kong)** kanggé nyathet kunjungan kaca anonim, pilihan undhuhan, atribut jaringan/piranti umum, lan *user-agent* browser. Boten wonten kuki analitik utawi kuki pelacakan lintas-situs ingkang dipunsimpen ing piranti Panjenengan.
- **Kuki Fungsional ingkang Sanget Dipunbetahaken:** Kita namung nyimpen satunggal kuki fungsional lokal (`nf_lang`) ingkang sanget dipunbetahaken kanggé ngémut pilihan basa antarmuka Panjenengan. Kita boten ngginakaken kuki pamasaran, iklan, utawi pelacakan perilaku pihak katelu.

### Launcher Sumber Terbuka
- **Telemetri Diagnostik & Panggunaan (Aktif Kanthi Gawan — Gampil Dipunpatèni / Opt-out):** Kanggé ndhiagnosis *crash*, ngukur stabilitas, lan ningkataken kapitadosan launcher, telemetri samaran (*pseudonymized*) **aktif kanthi gawan** (`disableTelemetry: false`) lan dipunkintun dhateng **Microsoft Azure Application Insights (Asia Wétan — Hong Kong)**. Panjenengan saged **matèni telemetri kapan kémawon** wonten ing **Setelan → Umum → Patèni Telemetri** (**Settings → General → Disable Telemetry**) (Opt-out). Nalika telemetri aktif, launcher saged mroses:
  - UUID samaran acak ingkang dipundamel kanthi lokal (`clientToken`) ingkang **kanthi tegas boten kagandhèng kaliyan akun panganggo** utawi identitas sejatos Panjenengan;
  - Kadadosan siklus urip aplikasi, asil miwiti game, kode metu, lan versi launcher;
  - Jinis panyedhiya autentikasi (upaminipun jinis autentikasi Microsoft utawi offline — **boten nate** kredensial akun);
  - Spesifikasi lingkungan runtime (sistem operasi, versi Java runtime, arsitektur CPU, deteksi GPU);
  - Log *crash*, *stack trace*, lan jalur navigasi UI launcher / pilihan *onboarding* ingkang dipunsampel (tundhuk dhateng *event sampling* kanggé nyuda volume data, upaminipun 25% tumindak panganggo, 5% metadata latar wingking/sumber daya).
- **Pembersihan Data lan Ingkang Boten Nate Kita Kempalaken:** Pembersih kadadosan (*event sanitizers*) mbusak URL ingkang ngandhut token, jalur berkas sensitif, lan jeneng panganggo lokal sak-sagedipun. Kita **boten nate** ngempalaken utawi nyimpen sandhi akun Microsoft/Mojang, token OAuth/sesi, dhaptar teks biasa saking donya (*worlds*) utawi *modpack* pribadi Panjenengan, lan kita **boten nate** ngintun laporan telemetri nalika *uninstall*.

---

## 3. Watesan Wektu Panyimpenan Data (Retensi)

Kita nggadhahi jadwal panyimpenan ingkang cetha lan boten nyimpen data tanpa wates:
- Sedaya log telemetri, cathetan kalepatan diagnostik, lan metrik kinerja dipunsimpen **maksimal 90 dinten**, lajeng dipunbusak kanthi permanen utawi dipunanonimaken saéngga boten saged dipunbalèkaken malih.
- Laporan *issue tracker* umum ing GitHub tetep kasedhiya miturut kabijakan platform GitHub lan tata kelola repositori ngantos dipunrampungaken utawi dipunbusak.

---

## 4. Sub-prosesor lan Transfer Data Pribadi Lintas Wates Negara

XMCL ngginakaken panyedhiya infrastruktur global kanggé nyedhiyakaken undhuhan, kaca web, lan diagnostik launcher:

| Panyedhiya | Peran lan Data ingkang Dipunproses | Wilayah Pemrosesan | Kabijakan Privasi |
| :--- | :--- | :--- | :--- |
| **Microsoft Azure (Application Insights)** | Analitik web tanpa kuki, telemetri launcher samaran & diagnostik *crash* | Hong Kong (Asia Wétan / East Asia), Amérika Sarékat, Uni Eropa (EU) | [Microsoft Privacy](https://privacy.microsoft.com/privacystatement) |
| **Cloudflare** | CDN, *edge routing*, pelindungan DDoS | Jaringan Edge Global / Amérika Sarékat | [Cloudflare Privacy](https://www.cloudflare.com/privacypolicy/) |
| **GitHub** | Hosting kode sumber, rilis, *issue tracker* | Amérika Sarékat | [GitHub Privacy](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement) |
| **Vercel** | Hosting lan pangiriman situs web | Amérika Sarékat / Edge Global | [Vercel Privacy](https://vercel.com/legal/privacy-policy) |

- **Pangamanan Transfer Lintas Negara:** Nalika data teknis dipuntransfer dhateng njawi wilayah hukum Républik Indonésia, EEA, Inggris, utawi Swiss, kita nyandharaken dhateng perlindungan hukum ingkang setara utawi langkung inggil, *Standard Contractual Clauses* (SCCs) Uni Eropa, UK IDTA / Addendum, lan syarat transfer data pribadi lintas negara miturut **Pasal 56 UU No. 27 Tahun 2022 (UU PDP)**, kalebet enkripsi TLS nalika transmisi.
- **Hak Nolak (Opt-Out) Telemetri Lintas Negara:** Panjenengan saged mandheken sedaya pangiriman diagnostik launcher kapan kémawon kanthi ngaktifaken **Patèni Telemetri** (**Disable Telemetry**) wonten ing **Setelan → Umum** (**Settings → General**).
- **Boten Sade Data:** Kita boten nate nyadé data pribadi utawi mbagi data kanggé iklan perilaku lintas konteks.

---

## 5. Ketentuan Wilayah lan Hak Hukum Subjek Data

### Républik Indonésia (UU No. 27 Tahun 2022 babagan Pelindungan Data Pribadi — UU PDP)
- **Dasar Pemrosesan Data (Pasal 20 UU PDP):** Pemenuhan kepentingan ingkang sah (*legitimate interests*) kanggé diagnostik *crash* samaran, kapitadosan launcher, keamanan infrastruktur, saha analitik agregat tanpa kuki — ingkang dipunimbangaken kaliyan minimalisasi data ingkang ketat, UUID acak tanpa kaitan akun, *event sampling*, pembersihan data, retensi 90 dinten, lan tombol *opt-out* satunggal klik wonten ing **Setelan → Umum → Patèni Telemetri** (**Settings → General → Disable Telemetry**); saha persetujuan ingkang sah kanthi eksplisit menawi dipunsuwun kanggé fitur opsional.
- **Pelindungan Data Anak (Pasal 25 UU PDP) lan Umur Dewasa:** Kanggé panganggo ing Indonésia, pemrosesan data pribadi anak (ing sangandhapipun umur **18 taun**) kedah pikantuk persetujuan saking tiyang sepuh utawi wali anak ingkang sah. Tiyang sepuh utawi wali saged ngubungi [cijhn@hotmail.com](mailto:cijhn@hotmail.com) kanggé pambusakan data kanthi rikat.
- **Hak Subjek Data Pribadi (Pasal 5–13 UU PDP):** Panjenengan gadhah hak kanggé:
  - Pikantuk informasi babagan kajelasan identitas, dhasar kepentingan hukum, lan tujuan panggunaan data pribadi;
  - Njangkepi, nganyari, lan/utawi ndandani kalepatan utawi boten cocogipun data pribadi;
  - Pikantuk akses lan pikantuk salinan data pribadi;
  - Mungkasi pemrosesan, mbusak, lan/utawi musnahaken data pribadi;
  - Narik malih persetujuan pemrosesan data pribadi ingkang sampun dipunparingaken;
  - Nolak tindakan pangambilan keputusan otomatis;
  - Nundha utawi mbatesi pemrosesan data pribadi kanthi proporsional;
  - Ngajokaken pengaduan dhateng lembaga pelindungan data pribadi ing Indonésia.

### Uni Eropa & EEA (GDPR)
- **Dasar Hukum:** **Kepentingan ingkang Sah (Pasal 6(1)(f) GDPR)** kanggé diagnostik *crash* samaran, kapitadosan launcher, keamanan infrastruktur, lan analitik web agregat tanpa kuki, ingkang dipunimbangaken kaliyan minimalisasi data ingkang ketat, UUID acak tanpa kaitan akun, *event sampling*, pembersihan data, retensi 90 dinten, lan tombol *opt-out* satunggal klik; **Persetujuan (Pasal 6(1)(a) GDPR)** menawi dipunsuwun kanthi eksplisit kanggé fitur opsional.
- **Hak Nolak / Opt-Out (Pasal 21 GDPR):** Panjenengan saged nolak lan matèni telemetri launcher kapan kémawon tanpa karugian lumantar **Setelan → Umum → Patèni Telemetri** (**Settings → General → Disable Telemetry**).
- **Umur Persetujuan:** 16 taun (utawi umur persetujuan digital Negara Anggota ingkang berlaku, 13–15 taun).
- **Hak Panjenengan:** Miturut Pasal 15–22 GDPR, Panjenengan gadhah hak akses, pambeneran, pambusakan ("hak kanggé dipunlalekaken"), pambatesan pemrosesan, portabilitas data, kabotan, narik persetujuan kapan kémawon, lan ngajokaken keluhan dhateng Otoritas Pengawas Pelindungan Data nasional.

### Inggris (UK GDPR & DPA 2018)
- Dipunatur miturut UK GDPR lan Data Protection Act 2018. Umur persetujuan digital: **13 taun**. Otoritas pengawas: UK Information Commissioner’s Office (ICO) ing [ico.org.uk](https://ico.org.uk).

### Amérika Sarékat (COPPA, CCPA / CPRA & Hukum Negara Bagian)
- **COPPA:** XMCL boten dipuntujukaken kanggé laré ing sangandhapipun umur 13 taun. Kita boten kanthi sengaja ngempalaken informasi pribadi saking laré ing sangandhapipun 13 taun. Tiyang sepuh utawi wali saged ngubungi [cijhn@hotmail.com](mailto:cijhn@hotmail.com) kanggé pambusakan rikat.
- **CCPA / CPRA:** XMCL **boten** nyadé utawi mbagi data pribadi kanggé iklan perilaku lintas konteks. Warga California lan negara bagian AS ingkang gadhah undang-undang privasi gadhah hak mangertosi, ngakses, mbeneraken, mbusak, lan ngginakaken hak punika tanpa diskriminasi.

### Wilayah Hukum Sanèsipun
- Kita ngurmati hak subjek data ingkang setara miturut hukum lokal ing saindenging donya (kalebet Brasil LGPD, Jepang APPI, Koréa Kidul PIPA, Tiongkok PIPL, Taiwan PDPA, Turki KVKK, India DPDP Act, Vietnam Decree 13, Ukraina, Arab Saudi/UEA PDPL).

---

## 6. Cara Ngginakaken Hak Panjenengan

Kanggé ngginakaken hak akses, pambeneran, pambusakan, utawi kabotan, mangga patèni telemetri langsung wonten ing **Setelan → Umum → Patèni Telemetri** (**Settings → General → Disable Telemetry**) utawi ngubungi Pengendali Data Pribadi **CI010** wonten ing **[cijhn@hotmail.com](mailto:cijhn@hotmail.com)**.

---

## 7. Basa ingkang Berlaku lan Sangkalan

- **Basa ingkang Berlaku (Governing Language):** Terjemahan wara-wara punika dipunsedhiyakaken kanggé gampilaken pamahaman. Menawi wonten bèntenipun antawisipun versi terjemahan lan versi basa Inggris, versi basa Inggris ingkang berlaku sak-inggilipun ingkang dipunkeparengaken déning hukum wajib lokal.
- **Sangkalan Minecraft & Mojang:** XMCL punika proyek piranti lunak sumber terbuka mandhiri lan boten kagandhèng, dipunwenangaken, dipunsponsori, utawi dipundhukung déning Microsoft Corporation utawi Mojang Studios.
