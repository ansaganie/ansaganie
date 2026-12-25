import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';

export const LOCALES = ['en', 'ru', 'kk'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  ru: 'RU',
  kk: 'ҚАЗ',
};

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  kk: 'Қазақша',
};

export const UI_TRANSLATIONS: Record<Locale, Record<string, string>> = {
  en: {
    'site.title': 'Angsagan Islyamgaliyev — Senior Full-Stack .NET & React Engineer',
    'site.description': 'Live CV and engineering portfolio for Angsagan Islyamgaliyev. Specialized in ASP.NET Core, .NET 8, React, and Azure enterprise systems.',
    'nav.intro': 'Intro',
    'nav.summary': 'Summary',
    'name.everyday': 'Also known as Ansagan Islamgaliev',
    'intro.semey.title': 'Semey',
    'intro.semey.text': 'It all began here, by the Irtysh. I studied geology at the Semey Geological Prospecting College and picked up most of my fundamental skills.',
    'intro.steppe.title': 'The steppe',
    'intro.steppe.text': 'My first jobs were in the west of the country, reading rocks. Then I started writing code and never went back.',
    'intro.almaty.title': 'Almaty',
    'intro.almaty.text': 'Here, at the foot of the mountains, code became my profession. My career in software development started in this city.',
    'intro.astana.title': 'Astana',
    'intro.astana.text': 'The capital of Kazakhstan, and my home today. From here I build software for Chevron and Tengizchevroil. Keep scrolling to see what goes into it.',
    'intro.layer.interface': 'Interface',
    'intro.layer.services': 'Services and APIs',
    'intro.layer.data': 'Data and queues',
    'intro.layer.cloud': 'Cloud and CI/CD',
    'intro.layer.agents': 'AI agents',
    'intro.stops': 'Places and layers',
    'nav.cv': 'CV',
    'theme.toggle': 'Toggle dark/light theme',
    'theme.darkMode': 'Dark theme',
    'a11y.skipToContent': 'Skip to content',
    'a11y.mainNav': 'Main navigation',
    'a11y.langSelector': 'Language selector',
    'a11y.pauseMotion': 'Pause motion',
    'a11y.playMotion': 'Play motion',
    'theme.dark': 'Dark',
    'theme.light': 'Light',
    'cta.downloadPdf': 'Download PDF CV',
    'cta.contact': 'Email me',
    'cta.backToTop': 'Back to top',
    'footer.rights': 'All rights reserved.',
    'footer.updated': 'Updated',
    'site.name': 'Angsagan Islyamgaliyev',
    'contact.title': 'Contact',
    'contact.location': 'Location:',
    'contact.email': 'Email:',
    'contact.phone': 'Phone:',
    'contact.website': 'Website:',
    'contact.copy': 'Copy',
    'contact.copied': 'Copied',
    'metrics.title': 'Highlights',
    'skills.title': 'Tech stack',
    'projects.title': 'Projects',
    'projects.github': 'GitHub',
    'projects.live': 'Live site',
    'cv.summary': 'Summary',
    'cv.skills': 'Technical skills',
    'cv.skillsPrimary': 'Languages & frameworks:',
    'cv.skillsFrontend': 'Frontend & visualization:',
    'cv.skillsBackend': 'Backend & cloud:',
    'cv.skillsArchitecture': 'Architecture & practices:',
    'cv.skillsAi': 'AI:',
    'cv.experience': 'Work experience',
    'cv.honors': 'Honors & recognition',
    'cv.certs': 'Certifications',
    'cv.verify': 'Verify',
    'cv.education': 'Education',
    'cv.languages': 'Languages',
    'notFound.title': 'Page not found',
    'notFound.body': 'This page does not exist or has moved.',
  },
  ru: {
    'site.title': 'Аңсаған Ислямғалиев — Ведущий Full-Stack разработчик (.NET / React)',
    'site.description': 'Аңсаған Ислямғалиев: интерактивное резюме и инженерное портфолио. Специализация: ASP.NET Core, .NET 8, React и корпоративные системы Azure.',
    'nav.intro': 'Главная',
    'nav.summary': 'Обзор',
    'name.everyday': 'Другое написание имени: Ансаган Исламгалиев',
    'intro.semey.title': 'Семей',
    'intro.semey.text': 'Всё началось здесь, у Иртыша. В Семипалатинском геологоразведочном колледже (СГРК) я изучал геологию и получил большую часть базовых навыков.',
    'intro.steppe.title': 'Степь',
    'intro.steppe.text': 'Сначала я работал на западе страны и читал горные породы. Потом начал писать код и назад уже не вернулся.',
    'intro.almaty.title': 'Алматы',
    'intro.almaty.text': 'Здесь, у подножия гор, код стал моей профессией. В этом городе началась моя карьера в разработке.',
    'intro.astana.title': 'Астана',
    'intro.astana.text': 'Столица Казахстана и мой нынешний дом. Отсюда я разрабатываю ПО для Chevron и Тенгизшевройл. Листайте дальше, чтобы увидеть, из чего оно состоит.',
    'intro.layer.interface': 'Интерфейс',
    'intro.layer.services': 'Сервисы и API',
    'intro.layer.data': 'Данные и очереди',
    'intro.layer.cloud': 'Облако и CI/CD',
    'intro.layer.agents': 'AI-агенты',
    'intro.stops': 'Места и слои',
    'nav.cv': 'CV',
    'theme.toggle': 'Переключить тему оформления',
    'theme.darkMode': 'Тёмная тема',
    'a11y.skipToContent': 'Перейти к содержанию',
    'a11y.mainNav': 'Основная навигация',
    'a11y.langSelector': 'Выбор языка',
    'a11y.pauseMotion': 'Остановить анимацию',
    'a11y.playMotion': 'Включить анимацию',
    'theme.dark': 'Темная',
    'theme.light': 'Светлая',
    'cta.downloadPdf': 'Скачать резюме в PDF',
    'cta.contact': 'Написать мне',
    'cta.backToTop': 'Наверх',
    'footer.rights': 'Все права защищены.',
    'footer.updated': 'Обновлено',
    'site.name': 'Аңсаған Ислямғалиев',
    'contact.title': 'Контакты',
    'contact.location': 'Город:',
    'contact.email': 'Email:',
    'contact.phone': 'Телефон:',
    'contact.website': 'Сайт:',
    'contact.copy': 'Скопировать',
    'contact.copied': 'Скопировано',
    'metrics.title': 'Ключевые результаты',
    'skills.title': 'Технологический стек',
    'projects.title': 'Проекты',
    'projects.github': 'GitHub',
    'projects.live': 'Живой проект',
    'cv.summary': 'Профессиональное резюме',
    'cv.skills': 'Технические компетенции',
    'cv.skillsPrimary': 'Языки и фреймворки:',
    'cv.skillsFrontend': 'Frontend и визуализация:',
    'cv.skillsBackend': 'Backend и облако:',
    'cv.skillsArchitecture': 'Архитектура и практики:',
    'cv.skillsAi': 'AI:',
    'cv.experience': 'Опыт работы',
    'cv.honors': 'Корпоративные награды и признание',
    'cv.certs': 'Сертификаты и квалификации',
    'cv.verify': 'Проверить',
    'cv.education': 'Образование и квалификации',
    'cv.languages': 'Языки',
    'notFound.title': 'Страница не найдена',
    'notFound.body': 'Такой страницы нет, или она была перемещена.',
  },
  kk: {
    'site.title': 'Аңсаған Ислямғалиев — Жоғары санатты Full-Stack әзірлеуші (.NET / React)',
    'site.description': 'Аңсаған Ислямғалиевтің интерактивті өмірбаяны және инженерлік портфолиосы. ASP.NET Core, .NET 8, React және Azure кәсіпорындық жүйелері.',
    'nav.intro': 'Басты бет',
    'nav.summary': 'Шолу',
    'name.everyday': 'Есімнің басқа жазылуы: Аңсаған Исламғалиев',
    'intro.semey.title': 'Семей',
    'intro.semey.text': 'Бәрі осы жерден, Ертіс жағасынан басталды. Семей геологоразведкалық колледжінде геологияны оқып, негізгі дағдыларымның көбін меңгердім.',
    'intro.steppe.title': 'Дала',
    'intro.steppe.text': 'Алғашқы жұмысым елдің батысында болды: тау жыныстарын зерттедім. Кейін код жаза бастадым да, қайтып оралмадым.',
    'intro.almaty.title': 'Алматы',
    'intro.almaty.text': 'Осында, таудың етегінде, код менің кәсібіме айналды. Бағдарламалаудағы мансабым осы қалада басталды.',
    'intro.astana.title': 'Астана',
    'intro.astana.text': 'Қазақстан астанасы әрі менің қазіргі үйім. Осы жерден Chevron мен Теңізшевройл үшін бағдарламалар әзірлеймін. Олардың неден тұратынын көру үшін әрі қарай айналдырыңыз.',
    'intro.layer.interface': 'Интерфейс',
    'intro.layer.services': 'Сервистер мен API',
    'intro.layer.data': 'Деректер мен кезектер',
    'intro.layer.cloud': 'Бұлт және CI/CD',
    'intro.layer.agents': 'AI-агенттер',
    'intro.stops': 'Орындар мен қабаттар',
    'nav.cv': 'CV',
    'theme.toggle': 'Көрініс тақырыбын ауыстыру',
    'theme.darkMode': 'Күңгірт тақырып',
    'a11y.skipToContent': 'Мазмұнға өту',
    'a11y.mainNav': 'Негізгі навигация',
    'a11y.langSelector': 'Тілді таңдау',
    'a11y.pauseMotion': 'Анимацияны тоқтату',
    'a11y.playMotion': 'Анимацияны қосу',
    'theme.dark': 'Күңгірт',
    'theme.light': 'Жарық',
    'cta.downloadPdf': 'PDF нұсқасын жүктеу',
    'cta.contact': 'Маған жазу',
    'cta.backToTop': 'Жоғарыға',
    'footer.rights': 'Барлық құқықтар қорғалған.',
    'footer.updated': 'Жаңартылған',
    'site.name': 'Аңсаған Ислямғалиев',
    'contact.title': 'Байланыс',
    'contact.location': 'Қала:',
    'contact.email': 'Email:',
    'contact.phone': 'Телефон:',
    'contact.website': 'Сайт:',
    'contact.copy': 'Көшіру',
    'contact.copied': 'Көшірілді',
    'metrics.title': 'Негізгі нәтижелер',
    'skills.title': 'Технологиялық стек',
    'projects.title': 'Жобалар',
    'projects.github': 'GitHub',
    'projects.live': 'Жұмыс істеп тұрған жоба',
    'cv.summary': 'Кәсіби түйіндеме',
    'cv.skills': 'Техникалық құзыреттер',
    'cv.skillsPrimary': 'Тілдер мен фреймворктер:',
    'cv.skillsFrontend': 'Frontend және визуализация:',
    'cv.skillsBackend': 'Backend және бұлт:',
    'cv.skillsArchitecture': 'Архитектура және тәжірибелер:',
    'cv.skillsAi': 'AI:',
    'cv.experience': 'Жұмыс тәжірибесі',
    'cv.honors': 'Кәсіпорындық марапаттар мен мойындау',
    'cv.certs': 'Сертификаттар мен біліктіліктер',
    'cv.verify': 'Тексеру',
    'cv.education': 'Білім және біліктіліктер',
    'cv.languages': 'Тілдер',
    'notFound.title': 'Бет табылмады',
    'notFound.body': 'Мұндай бет жоқ немесе басқа мекенжайға көшірілген.',
  },
};

/**
 * Extracts current locale from a URL pathname
 */
export function getLocaleFromUrl(url: URL | string): Locale {
  const pathname = typeof url === 'string' ? url : url.pathname;
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && (LOCALES as readonly string[]).includes(segments[0])) {
    return segments[0] as Locale;
  }
  return DEFAULT_LOCALE;
}

/**
 * Strips the base and locale prefix from a pathname, leaving the page path
 * e.g., "/ru/cv/" -> "cv", "/kk/" -> "", "/cv/" -> "cv"
 */
function getPagePath(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const withoutBase = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const segments = withoutBase.split('/').filter(Boolean);
  if (segments.length > 0 && (LOCALES as readonly string[]).includes(segments[0])) {
    segments.shift();
  }
  return segments.join('/');
}

/**
 * Route-preserving root-relative URL of the same page in another locale.
 * Astro's i18n helper applies `base` and `trailingSlash`, so links match the canonical URL exactly.
 * e.g., getLocalizedPath("/cv/", "ru") -> "/ru/cv/"
 * getLocalizedPath("/ru/cv/", "en") -> "/cv/"
 * getLocalizedPath("/kk/", "en") -> "/"
 */
export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  return getRelativeLocaleUrl(targetLocale, getPagePath(pathname));
}

/**
 * Absolute form of getLocalizedPath on `site`, for canonical, hreflang and og:url.
 */
export function getLocalizedUrl(pathname: string, targetLocale: Locale): string {
  return getAbsoluteLocaleUrl(targetLocale, getPagePath(pathname));
}

/**
 * Translation helper
 */
export function useTranslations(locale: Locale) {
  const dict = UI_TRANSLATIONS[locale] || UI_TRANSLATIONS[DEFAULT_LOCALE];
  return function t(key: string): string {
    return dict[key] || UI_TRANSLATIONS[DEFAULT_LOCALE][key] || key;
  };
}

/**
 * Returns canonical PDF CV filename per locale
 */
export function getPdfCvFilename(locale: Locale): string {
  if (locale === 'ru') return 'Angsagan_Islyamgaliyev_CV_RU.pdf';
  if (locale === 'kk') return 'Angsagan_Islyamgaliyev_CV_KK.pdf';
  return 'Angsagan_Islyamgaliyev_CV.pdf';
}

/**
 * Returns the public root-relative URL to the prebuilt PDF CV
 */
export function getPdfCvPath(locale: Locale): string {
  return `/cv/${getPdfCvFilename(locale)}`;
}

/**
 * Truncates text to maxLen characters at the last sentence or word boundary.
 */
export function truncateDescription(text: string, maxLen = 160): string {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen);
  const lastSentenceEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('.\n'));
  if (lastSentenceEnd >= 80) {
    return slice.slice(0, lastSentenceEnd + 1);
  }
  const safeSlice = text.slice(0, maxLen - 1);
  const lastSpace = safeSlice.lastIndexOf(' ');
  return (lastSpace > 0 ? safeSlice.slice(0, lastSpace) : safeSlice).replace(/[,;:–—-]+$/, '') + '…';
}

