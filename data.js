/**
 * קובץ התוכן המרכזי של האתר האישי — יצחק גולדברג (yitsik.pages.dev)
 * כדי להוסיף תוכנה, פלייליסט, פוסט בבלוג או קישור לרשת — פשוט מוסיפים כאן.
 */

const SITE_CONFIG = {
  brandName: "יצחק גולדברג",
  title: "הכלים של יצחק",
  subtitle:
    "הבית הדיגיטלי שלי: תוכנות למידה, ערוץ יוטיוב, פלייליסטים, בלוגים והספר שבדרך — הכול במקום אחד.",
  footerNote: "נבנה באהבה על ידי יצחק גולדברג • yitsik.pages.dev",
  shareSiteText: "כדאי להציץ! האתר של יצחק — כל התוכנות, הפלייליסטים והתכנים במקום אחד:",
  // כתובת דף הפייסבוק (תעודכן ברגע שנקבל את הקישור)
  facebookUrl: "https://www.facebook.com/yitsik1",
  // מייל ליצירת קשר ציבורית
  contactEmail: "y0527626861@gmail.com",
  // מספר וואטסאפ בפורמט בינלאומי ללא + (לפנייה ישירה)
  whatsappNumber: "972527626861",
  youtubeChannelUrl: "https://www.youtube.com/channel/UCTGyY7Iz0w0XDueLyvKRhCA"
};

const ITEMS = [
  {
    id: "englishmaster",
    title: "EnglishMaster",
    category: "tools",
    categoryLabel: "תוכנות וכלים",
    badge: "אפליקציה",
    status: "live",
    url: "https://englishmaster-46u.pages.dev",
    description:
      "תוכנה אינטראקטיבית ללימוד אנגלית בכיף — אוצר מילים, משפטים, שמע ותרגול מותאם למחשב ולנייד.",
    icon: "language",
    accent: "indigo",
    shareText: "ממליץ לנסות את EnglishMaster — תוכנה כיפית ללימוד אנגלית:"
  },
  {
    id: "sifrut-bagrut",
    title: "ספרות בגרות תשפ״ז",
    category: "tools",
    categoryLabel: "תוכנות וכלים",
    badge: "פורטל למידה",
    status: "live",
    url: "https://sifrut-bagrut-8281.pages.dev/",
    description:
      "הכנה מלאה לשאלון 8281: 12 יצירות, סיכומים, סרטונים, פודקאסטים, מבחנים ושמירת התקדמות אישית.",
    icon: "book",
    accent: "amber",
    shareText: "פורטל למידה מלא לבגרות בספרות תשפ״ז (שאלון 8281) — סיכומים, פודקאסטים ומבחנים:"
  },
  {
    id: "hila-portal",
    title: "היל״ה – פורטל תלמידים",
    category: "tools",
    categoryLabel: "תוכנות וכלים",
    badge: "מערכת ניהול",
    status: "live",
    url: "https://y0527626861-bit.github.io/hila-portal/",
    description:
      "מערכת מעקב התקדמות תלמידים, לוח מורים, אזור מורה וסימון סוף שיעור מהיר ומסודר.",
    icon: "dashboard",
    accent: "emerald",
    shareText: "הקישור לפורטל היל״ה למעקב התקדמות תלמידים:"
  },
  {
    id: "youtube-channel",
    title: "ערוץ היוטיוב שלי",
    category: "channels",
    categoryLabel: "ערוצים",
    badge: "YouTube",
    status: "live",
    url: "https://www.youtube.com/channel/UCTGyY7Iz0w0XDueLyvKRhCA",
    description:
      "סרטוני עומק על נפש ותת-מודע, סקירות יצירות לבגרות ותכנים חדשים שעולים לערוץ.",
    icon: "youtube",
    accent: "rose",
    shareText: "מוזמנים לערוץ היוטיוב שלי לסרטוני לימוד, נפש והתפתחות אישית:"
  },
  {
    id: "history-soon",
    title: "היסטוריה – פורטל למידה",
    category: "soon",
    categoryLabel: "בקרוב",
    badge: "בקרוב",
    status: "soon",
    url: "",
    description:
      "ריכוז סיכומים, סרטונים וחומרי הכנה לבגרות בהיסטוריה במקום אחד נוח ונגיש.",
    icon: "history",
    accent: "violet"
  },
  {
    id: "more-soon",
    title: "עוד כלים בדרך...",
    category: "soon",
    categoryLabel: "בקרוב",
    badge: "בקרוב",
    status: "soon",
    url: "",
    description:
      "תוכנות נוספות, מנוי פרימיום לאנגלית ודברים טובים חדשים שיתווספו לכאן בקרוב.",
    icon: "sparkles",
    accent: "cyan"
  }
];

/**
 * פלייליסטים ביוטיוב לפי נושאים
 */
const PLAYLISTS = [
  {
    id: "pl-mind-growth",
    title: "נפש, תת-מודע והתפתחות אישית (8 פרקים)",
    topic: "התפתחות אישית",
    status: "live",
    url: "https://www.youtube.com/playlist?list=PLOLr9VKXNoZI",
    description:
      "סדרה מלאה בת 8 פרקים בעברית: תת-מודע וכסף, דמיון פעיל (יונג), משבר גיל 40, אורות וכלים, חלומות, לחץ וחוסן, איד/אגו/סופר-אגו וחופש אישי.",
    accent: "violet",
    shareText: "סדרה מלאה בת 8 פרקים על נפש, תת-מודע והתפתחות אישית:"
  },
  {
    id: "pl-sifrut",
    title: "בגרות בספרות תשפ״ז",
    topic: "ספרות",
    status: "live",
    url: "https://www.youtube.com/playlist?list=PLJKMmT6dt5hU",
    description: "סדרת סרטוני סיכום, סקירות והסברים לכל היצירות לבגרות בספרות.",
    accent: "amber",
    shareText: "פלייליסט סרטונים מלא לבגרות בספרות תשפ״ז:"
  },
  {
    id: "pl-more-soon",
    title: "נושאים נוספים בקרוב",
    topic: "כללי",
    status: "soon",
    url: "",
    description: "כל תיקייה חדשה ב-NotebookLM תיכנס כאן כפלייליסט מסודר לפי נושא.",
    accent: "cyan"
  }
];

/**
 * אזור הספר
 */
const BOOK_INFO = {
  title: "שוקולד 100% קקאו",
  badge: "בקרוב לדפוס",
  tagline: "הספר האוטוביוגרפי של יצחק גולדברג",
  description:
    "סיפור כן, חשוף ומעורר מחשבה — מריר ומתוק בדיוק כמו שוקולד 100% קקאו. נמצא כעת בעריכות אחרונות לקראת יציאה לאור ורכישה ישירה דרך האתר.",
  highlights: ["מהדורה ראשונה בדרך", "הזמנה ישירה מהאתר בקרוב", "אפשרות להשקה והרצאות"]
};

/**
 * פוסטים ומאמרים קצרים (בלוג)
 * להוספת פוסט חדש — פשוט להעתיק אובייקט חדש למערך למטה.
 */
const BLOG_POSTS = [
  {
    id: "post-subconscious",
    tag: "תת-מודע והגשמה",
    date: "דצמבר 2026",
    accent: "violet",
    title: "למה מחשבה חיובית לא מספיקה בלי עוגן בעולם המעשה",
    excerpt:
      "הרבה מדברים על תכנות תת-המודע — אבל בלי פעולה יומיומית קטנה, הראש נשאר בחלום והמציאות לא זזה.",
    body: [
      "כשאנחנו מדברים על תכנות תת-המודע, קל ליפול למחשבה שמספיק לדמיין או להגיד משפטים יפים בראש. בפועל, תת-המודע לומד מראיות — מהרגלים קטנים שחוזרים על עצמם ביום-יום.",
      "השילוב המנצח הוא להפוך כל תובנה עמוקה לצעד אחד קטן שאפשר לעשות היום: שיחה אחת, דף אחד, אימון של עשר דקות באנגלית, או החלטה ברורה אחת.",
      "צפו בסדרה המלאה (8 פרקים) ביוטיוב: «נפש, תת-מודע והתפתחות אישית»."
    ],
    ctaLabel: "לצפייה בכל 8 הפרקים ביוטיוב",
    ctaUrl: "https://www.youtube.com/playlist?list=PLOLr9VKXNoZI"
  },
  {
    id: "post-english",
    tag: "למידה וכלים",
    date: "דצמבר 2026",
    accent: "indigo",
    title: "איך בניתי תוכנה ללימוד אנגלית שכיף לחזור אליה",
    excerpt:
      "מה שחסר לרובנו בלימוד אנגלית הוא לא חומר — אלא מערכת קצרה, ברורה ומעודדת שמושכת לתרגל כל יום.",
    body: [
      "במקום עוד רשימת מילים משעממת, EnglishMaster נבנתה כדי להפוך תרגול אנגלית למשהו קליל, קצבי ומותאם גם לטלפון.",
      "שילבנו אוצר מילים, משפטים, שמע ותרגול מהיר — ובקרוב האתר יאפשר גם גישה מסודרת למנויים שרוצים להתקדם בצורה רציפה."
    ],
    ctaLabel: "פתיחת EnglishMaster",
    ctaUrl: "https://englishmaster-46u.pages.dev"
  },
  {
    id: "post-why-hub",
    tag: "מאחורי הקלעים",
    date: "דצמבר 2026",
    accent: "amber",
    title: "למה החלטתי לרכז את כל מה שאני יוצר תחת בית אחד",
    excerpt:
      "תוכנות, סרטונים, ספרים ופרויקטים — כשהכול מפוזר, אנשים מפספסים את הטוב ביותר. הנה הבית החדש.",
    body: [
      "לאורך הדרך נוצרו המון כלים ותכנים טובים — פורטל בגרות בספרות, תוכנת אנגלית, פורטל תלמידים, ערוץ יוטיוב וספר שלם.",
      "המטרה של yitsik.pages.dev פשוטה: מקום אחד יפה, נקי וקל לשיתוף — שדרכו אפשר להגיע לכל דבר בשנייה אחת, לקרוא, לצפות ולהישאר בקשר."
    ],
    ctaLabel: "פלייליסטים ביוטיוב",
    ctaUrl: "#playlists"
  }
];
