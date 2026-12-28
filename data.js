/**
 * קובץ התוכן המרכזי של "הכלים של יצחק"
 * 1) כדי להוסיף תוכנה/כלי חדש — הוסיפו אובייקט למערך ITEMS.
 * 2) כדי להוסיף פלייליסט יוטיוב חדש לפי נושא — הוסיפו אובייקט למערך PLAYLISTS.
 */

const SITE_CONFIG = {
  title: "הכלים של יצחק",
  subtitle: "כל התוכנות, האתרים, הערוץ והפלייליסטים שיצרתי במקום אחד — פשוט לבחור, לפתוח או לשתף.",
  footerNote: "נבנה באהבה על ידי יצחק • המקום של כל הדברים הטובים",
  shareSiteText: "כדאי להציץ! הנה כל הכלים והתוכנות של יצחק במקום אחד:"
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
      "סרטוני לימוד, סקירות יצירות לבגרות, סיכומים מצולמים ותכנים חדשים שעולים לערוץ.",
    icon: "youtube",
    accent: "rose",
    shareText: "מוזמנים לערוץ היוטיוב שלי לסרטוני לימוד ותכנים חדשים:"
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
      "תוכנות נוספות, מדריכים ודברים טובים חדשים שכבר מתבשלים ויתווספו לכאן בקרוב.",
    icon: "sparkles",
    accent: "cyan"
  }
];

/**
 * פלייליסטים ביוטיוב לפי נושאים (מתאים במיוחד לתכנים שמגיעים מ-NotebookLM)
 */
const PLAYLISTS = [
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
    id: "pl-mind-growth",
    title: "נפש, תת-מודע והתפתחות אישית",
    topic: "התפתחות אישית",
    status: "live",
    url: "https://www.youtube.com/playlist?list=PLOLr9VKXNoZI",
    description: "סדרת סרטוני עומק על תת-מודע, פסיכולוגיה, משמעות והגשמה בעולם המעשה.",
    accent: "violet",
    shareText: "פלייליסט חדש ומרתק על נפש, תת-מודע והתפתחות אישית:"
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
