import type { WaffoOrder, WaffoOrderStatus } from './billing'

const SUPPORTED_LEGAL_LOCALES = new Set([
  'en', 'uk', 'ru', 'zh', 'zh-TW', 'de', 'fr', 'fr-CA', 'es', 'es-MX',
  'it', 'pl', 'pt', 'ro', 'hu', 'sl', 'hr', 'el', 'jp', 'ko',
  'ar', 'be', 'kk', 'tr', 'vi', 'hi', 'bn', 'jv', 'lol',
])

export function isWaffoCheckoutUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && (
      url.hostname === 'checkout.waffo.ai' ||
      url.hostname === 'pancake.waffo.ai'
    )
  } catch {
    return false
  }
}

export type WaffoCashierLanguage =
  | 'en'
  | 'pt-BR'
  | 'es-MX'
  | 'id-ID'
  | 'vi-VN'
  | 'ru-RU'
  | 'en-KE'
  | 'es-PE'
  | 'es-CO'
  | 'es-CL'
  | 'zh-Hant-TW'
  | 'zh-Hant-HK'
  | 'th-TH'
  | 'ja-JP'
  | 'en-NG'
  | 'ko-KR'
  | 'en-HK'
  | 'zh-Hans-HK'
  | 'pl-PL'
  | 'tr-TR'
  | 'zh-Hans'
  | 'ms-MY'

export function mapLocaleToWaffoLanguage(locale?: string): WaffoCashierLanguage {
  const normalized = (locale || '').trim().replace(/_/g, '-').toLowerCase()
  if (!normalized) return 'en'
  if (normalized === 'zh' || normalized === 'zh-cn' || normalized === 'zh-hans' || normalized === 'zh-sg') {
    return 'zh-Hans'
  }
  if (normalized === 'zh-hk' || normalized === 'zh-mo' || normalized === 'zh-hant-hk') {
    return 'zh-Hant-HK'
  }
  if (normalized === 'zh-tw' || normalized === 'zh-hant' || normalized === 'zh-hant-tw') {
    return 'zh-Hant-TW'
  }
  if (normalized === 'jp' || normalized.startsWith('ja')) return 'ja-JP'
  if (normalized.startsWith('ko')) return 'ko-KR'
  if (normalized.startsWith('pt')) return 'pt-BR'
  if (normalized.startsWith('es')) return 'es-MX'
  if (normalized.startsWith('ru')) return 'ru-RU'
  if (normalized.startsWith('pl')) return 'pl-PL'
  if (normalized.startsWith('tr')) return 'tr-TR'
  if (normalized.startsWith('vi')) return 'vi-VN'
  if (normalized.startsWith('id')) return 'id-ID'
  if (normalized.startsWith('th')) return 'th-TH'
  if (normalized.startsWith('ms')) return 'ms-MY'
  return 'en'
}

export function getCurrentCheckoutSuccessUrl(): string | undefined {
  if (typeof window === 'undefined') return undefined
  return window.location.href
}

export function isOrderTerminalStatus(status: WaffoOrderStatus): boolean {
  return status === 'completed'
    || status === 'cancelled'
    || status === 'refunded'
    || status === 'disputed'
    || status === 'failed'
}

export function isOrderSettled(order: WaffoOrder): boolean {
  if (order.fulfillment?.status === 'fulfilled' || order.fulfillment?.status === 'failed') {
    return true
  }
  if (order.status === 'cancelled' || order.status === 'failed' || order.status === 'refunded' || order.status === 'disputed') {
    return true
  }
  if (order.status === 'completed' && !order.intent) {
    return true
  }
  return false
}

export function estimateRuntimeHours(amountMinor: number, hourlyMinor: number): number {
  if (!Number.isFinite(amountMinor) || !Number.isFinite(hourlyMinor) || amountMinor <= 0 || hourlyMinor <= 0) {
    return 0
  }
  return Math.round((amountMinor / hourlyMinor) * 10) / 10
}

export function getLegalUrls(locale: string): { termsUrl: string; privacyUrl: string } {
  const legalLocale = SUPPORTED_LEGAL_LOCALES.has(locale) ? locale : 'en'
  return {
    termsUrl: `https://www.xmcl.app/${legalLocale}/together/terms`,
    privacyUrl: `https://www.xmcl.app/${legalLocale}/together/privacy`,
  }
}

export function getWithdrawalConsentNote(locale: string): string {
  switch (locale) {
    case 'uk': return 'Я також підтверджую досягнення 18 років (або наявність згоди батьків/опікунів) і прошу розпочати надання цифрової послуги негайно, усвідомлюючи втрату 14-денного права на відмову після початку використання.'
    case 'de': return 'Ich bestätige zudem, dass ich mindestens 18 Jahre alt bin (oder eine Zustimmung der Erziehungsberechtigten vorliegt), und verlange ausdrücklich die sofortige Bereitstellung der digitalen Dienste bei Verlust des 14-tägigen Widerrufsrechts nach Beginn der Nutzung.'
    case 'fr':
    case 'fr-CA': return 'Je confirme également avoir au moins 18 ans (ou disposer de l’accord parental) et demande l’exécution immédiate du service numérique, en reconnaissant les règles applicables au droit de rétractation dès le début de l’utilisation.'
    case 'es':
    case 'es-MX': return 'También confirmo tener al menos 18 años (o consentimiento parental) y solicito la prestación inmediata del servicio digital, reconociendo las reglas aplicables al desistimiento una vez iniciado el uso.'
    case 'it': return 'Confermo inoltre di avere almeno 18 anni (o il consenso dei genitori) e richiedo l’esecuzione immediata del servizio digitale, accettando la perdita del diritto di recesso di 14 giorni all’inizio dell’utilizzo.'
    case 'pl': return 'Potwierdzam również ukończenie 18 lat (lub posiadanie zgody opiekuna) i żądam natychmiastowego rozpoczęcia świadczenia usługi cyfrowej, przyjmując do wiadomości utratę 14-dniowego prawa odstąpienia po rozpoczęciu korzystania.'
    case 'ro': return 'Confirm, de asemenea, că am cel puțin 18 ani (sau consimțământul părinților/tutorilor) și solicit furnizarea imediată a serviciului digital, recunoscând pierderea dreptului de retragere de 14 zile odată cu începerea utilizării.'
    case 'hu': return 'Kijelentem továbbá, hogy elmúltam 18 éves (vagy szülői/törvényes képviselői hozzájárulással rendelkezem), és kifejezetten kérem a digitális szolgáltatás azonnali megkezdését, tudomásul véve a 14 napos elállási jog elvesztését a teljesítés megkezdésével.'
    case 'sl': return 'Potrjujem tudi, da sem star najmanj 18 let (ali imam soglasje staršev/skrbnikov) in izrecno zahtevam takojšen začetek izvajanja digitalne storitve ter se zavedam izgube 14-dnevne pravice do odstopa ob začetku uporabe.'
    case 'hr': return 'Također potvrđujem da imam najmanje 18 godina (ili suglasnost roditelja/skrbnika) te izričito zahtijevam trenutni početak pružanja digitalne usluge, prihvaćajući gubitak 14-dnevnog prava na raskid početkom korištenja.'
    case 'el': return 'Επιβεβαιώνω επίσης ότι είμαι τουλάχιστον 18 ετών (ή έχω γονική συναίνεση) και ζητώ ρητά την άμεση παροχή της ψηφιακής υπηρεσίας, αναγνωρίζοντας την απώλεια του 14ήμερου δικαιώματος υπαναχώσης μόλις ξεκινήσει η εκτέλεση.'
    case 'pt': return 'Também confirmo ter pelo menos 18 anos (ou consentimento dos pais/responsáveis) e solicito o fornecimento imediato do serviço digital, ciente das regras de desistência aplicáveis após o início do uso.'
    case 'zh': return '我同时确认已年满 18 周岁（或已获得监护人同意），并明确要求立即提供数字服务，知悉一旦开始使用将适用相应的退款限制。'
    case 'zh-TW': return '我同時確認已年滿 18 歲（或已獲得監護人同意），並明確要求立即提供數位服務，知悉一旦開始使用即適用相應的退款限制。'
    case 'jp': return 'また、18歳以上（または法定代理人の同意あり）であることを確認し、デジタルサービスの即時提供を明示的に希望します。'
    case 'ko': return '또한 만 18세 이상(또는 법정대리인 동의)임을 확인하며 디지털 서비스의 즉시 제공에 명시적으로 동의합니다.'
    case 'ru': return 'Я также подтверждаю достижение 18 лет (или наличие согласия законных представителей) и прошу начать оказание цифровой услуги немедленно с учетом правил возврата после начала использования.'
    case 'tr': return 'Ayrıca 18 yaşından büyük olduğumu (veya yasal veli onayına sahip olduğumu) onaylıyor ve dijital hizmetin derhal başlatılmasını talep ediyorum.'
    case 'ar': return 'أؤكد أيضًا أن عمري لا يقل عن 18 عامًا (أو لدي موافقة ولي الأمر) وأطلب البدء الفوري في تقديم الخدمة الرقمية.'
    default: return 'I also confirm I am at least 18 years old (or have verifiable parental/guardian consent) and explicitly request immediate provision of the digital service, acknowledging that where EU/UK/local statutory withdrawal rights apply, the 14-day right of withdrawal is lost once performance begins.'
  }
}

export function createCheckoutIntentKey(prefix = 'waffo'): string {
  return globalThis.crypto?.randomUUID?.() ?? `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}`
}
