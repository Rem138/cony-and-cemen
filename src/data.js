// ============================================================================
// ДАННЫЕ ИГРЫ «СЕМЁН ✨ СОНЯ» — ИСТОРИЯ ДРУЖБЫ (2024–2026)
// ============================================================================

export const GAME_CONFIG = {
  duo: {
    partner1: {
      name: 'Семён',
      shortName: 'Семён',
      // Волосы по уши чуть растрёпанные, чёрное поло Tommy Hilfiger, чёрные джинсы, серые кроссы
      hairColor: '#4c382a',
      hairHighlight: '#6b5240',
      hairStyle: 'messy-ear-length',
      outfitStyle: 'tommy-polo',
      skinColor: '#f5d2b8',
      shirtColor: '#14151c',
      shirtAccent: '#2a2d3a',
      pantsColor: '#121319',
      shoeColor: '#9aa0ad',
      shoeSole: '#e6e9f0',
    },
    partner2: {
      name: 'Соня',
      shortName: 'Соня',
      // Светло-русые длинные волосы, белый верх, чёрный низ, объёмные мунбуты (Moon Boot)
      hairColor: '#cbb082',
      hairHighlight: '#e4cfa6',
      hairStyle: 'long-blonde',
      outfitStyle: 'white-top-moonboots',
      skinColor: '#f8d8c0',
      shirtColor: '#f5f4f8',
      shirtAccent: '#d9d8e2',
      pantsColor: '#14141a',
      shoeColor: '#f0eef5',
      shoeAccent: '#1b1b24',
    },
  },

  giftTag: {
    to: 'Для Сонечки',
    from: 'от Семёна',
  },

  titleSubtitle: 'НАША ДРУЖБА • С 01.11.2024',

  // Открытие финального подарка 01.01.2027 00:00 (без возможности подсмотреть раньше!)
  unlockDateISO: '2027-01-01T00:00:00',
  allowPreviewUnlock: false,

  // Сопровождающая песня: OG Buda, Toxi$ — Крит
  // Как только добавите MP3-файл в assets/audio/krit.mp3 — он подхватится автоматически!
  playlist: [
    {
      title: 'OG Buda, Toxi$ — Крит',
      url: 'assets/audio/krit.mp3',
    },
  ],

  easterEggs: {
    cat: [
      'Мурр~ легендарный дуэт 🐾',
      'Кот одобряет вашу дружбу!',
      'Семён и Соня — топ тима ✨',
    ],
    campfire: [
      'Греемся у костра 🔥',
      'Самый уютный вайб с братиком',
      'Искорки на крутой 2027 ✨',
    ],
    snowman: [
      'С Новым годом, браток! ☃️',
      'Мунбуты в такую погоду — кайф ❄️',
      '2027 будет ещё веселее!',
    ],
  },

  introDialogue: 'Погнали вспоминать наши 3 года? ✨',

  finale: {
    giftYearLabel: '2027',
    flyoverTitle: '3 года нашей дружбы — на одной карте',
    stats: {
      yearsCount: 3,
      yearsLabel: 'года дружбы',
      momentsLabel: 'моментов в архиве',
      chaptersLabel: 'глав воспоминаний',
      duoLabel: 'легендарный дуэт',
    },
    letterTitle: 'С Новым годом, браток! 🎄',
    letterText:
      'Дорогая Сонечка, мы с тобой общаемся уже 3 года, и за это время: мы переставали общаться, бывало и не отлипали друг от друга, но всё равно продолжили общение и делаем всё, чтобы нам было комфортно друг с другом.\n\n' +
      'Братик мой, я тебя очень сильно люблю и ценю и всегда готов поддержать тебя в любой момент, решить с тобой любую твою проблему, помочь тебе в отношениях и сделать всё, чтобы у тебя было всё хорошо.\n\n' +
      'Следующий год я хочу так же весело провести с тобой и надеюсь, ты тоже (братик мой, я всегда буду с тобой при любых обстоятельствах), ты мне правда очень сильно породнилась за это время)))\n\n' +
      'С Новым годом тебя, браток, и желаю тебе, чтобы у тебя было правда всё хорошо, чтобы с Даней у вас были идеальные отношения и чтобы ты жила так, как ты хочешь!',
    credits: [
      { role: 'В ГЛАВНЫХ РОЛЯХ', value: 'Семён и Соня' },
      { role: 'НАЧАЛО ИСТОРИИ', value: '01.11.2024 (и 3 года вместе!)' },
      { role: 'САУНДТРЕК', value: 'OG Buda, Toxi$ — Крит' },
      { role: 'СТАТУС', value: 'братики на все времена' },
      { role: 'ПРОДОЛЖЕНИЕ', value: 'в 2027 году...' },
    ],
  },
};

// ============================================================================
// 13 ГЛАВ ПО МЕСЯЦАМ (ВСЕ РЕАЛЬНЫЕ ФОТО, ВИДЕО И ГОЛОСОВОЕ)
// Воспоминания открываются сразу стопкой по месяцам — можно листать и мешать!
// ============================================================================
export const CHAPTERS = [
  {
    id: 'oct-2024',
    shortName: 'ОКТ 24',
    name: 'ОКТЯБРЬ',
    year: 2024,
    season: 'autumn',
    signLabel: '1-е фото',
    title: 'Самое первое фото и ГС',
    note: 'Октябрь 2024 — с чего всё начиналось 🎙️',
    dialogue: 'О, помнишь наше первое фото и гс?',
    voice: {
      enabled: true,
      label: 'ПЕРВОЕ ГС',
      url: 'assets/media/2024-10_voice.m4a',
      fallbackUrl: 'assets/media/2024-10_voice.ogg',
      duration: '0:08',
    },
    items: [
      {
        type: 'image',
        src: 'assets/media/2024-10_01.jpeg',
        caption: 'Наше самое первое фото! Включай голосовое сверху 🎙️',
        tag: 'Октябрь 2024',
      },
    ],
  },
  {
    id: 'nov-2024',
    shortName: 'НОЯ 24',
    name: 'НОЯБРЬ',
    year: 2024,
    season: 'autumn-late',
    signLabel: '01.11.24',
    title: 'Официальный старт истории',
    note: 'Ноябрь 2024 — 01.11.2024, погнали!',
    dialogue: 'С 1 ноября 2024 пошёл отсчёт!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2024-11_01.jpg',
        caption: 'Ноябрь 2024 — тот самый старт нашей движухи ✨',
        tag: 'Ноябрь 2024',
      },
    ],
  },
  {
    id: 'jan-2025',
    shortName: 'ЯНВ 25',
    name: 'ЯНВАРЬ',
    year: 2025,
    season: 'winter',
    signLabel: 'Зима 25',
    title: 'Январский вайб',
    note: 'Январь 2025 — зимний видосик ❄️',
    dialogue: 'Зацени видос из января 2025!',
    items: [
      {
        type: 'video',
        src: 'assets/media/2025-01_01.mp4',
        caption: 'Январь 2025 — жми плей 🎬',
        tag: 'Январь 2025',
      },
    ],
  },
  {
    id: 'feb-2025',
    shortName: 'ФЕВ 25',
    name: 'ФЕВРАЛЬ',
    year: 2025,
    season: 'winter',
    signLabel: '25 февр',
    title: 'Февральские моменты',
    note: 'Февраль 2025 — зима, но на вайбе',
    dialogue: '25 февраля 2025 — классный кадр!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2025-02_01.jpeg',
        caption: '25 февраля 2025 ✨',
        tag: 'Февраль 2025',
      },
    ],
  },
  {
    id: 'mar-2025',
    shortName: 'МАР 25',
    name: 'МАРТ',
    year: 2025,
    season: 'spring-early',
    signLabel: 'Весна 25',
    title: 'Мартовская подборка',
    note: 'Март 2025 — листай или жми «Мешать» 🔀',
    dialogue: 'В марте было сразу 3 топовых кадра!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2025-03_01.jpeg',
        caption: 'Март 2025 — весенний вайб 🌿',
        tag: 'Март 2025',
      },
      {
        type: 'image',
        src: 'assets/media/2025-03_02.jpeg',
        caption: 'Март 2025 — ещё один момент в копилку ✨',
        tag: 'Март 2025',
      },
      {
        type: 'image',
        src: 'assets/media/2025-03_03.jpeg',
        caption: 'Март 2025 — легендарная атмосфера 🔥',
        tag: 'Март 2025',
      },
    ],
  },
  {
    id: 'apr-2025',
    shortName: 'АПР 25',
    name: 'АПРЕЛЬ',
    year: 2025,
    season: 'spring',
    signLabel: 'Апрель',
    title: 'Апрельское тепло',
    note: 'Апрель 2025 — весна в разгаре',
    dialogue: 'Апрель 2025, заглянем?',
    items: [
      {
        type: 'image',
        src: 'assets/media/2025-04_01.jpeg',
        caption: 'Апрель 2025 🌷',
        tag: 'Апрель 2025',
      },
    ],
  },
  {
    id: 'may-2025',
    shortName: 'МАЙ 25',
    name: 'МАЙ',
    year: 2025,
    season: 'spring-bloom',
    signLabel: 'ДР Семёна',
    title: '31 мая — ДР Семёна!',
    note: 'Май 2025 — празднуем день рождения 🎂',
    dialogue: '31 мая — мой ДР, было круто!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2025-05_01.jpeg',
        caption: '31 мая 2025 — день рождения Семёна 🎉',
        tag: '31 мая 2025',
      },
    ],
  },
  {
    id: 'jul-2025',
    shortName: 'ИЮЛ 25',
    name: 'ИЮЛЬ',
    year: 2025,
    season: 'summer',
    signLabel: 'Лето 25',
    title: 'Жаркий июль',
    note: 'Июль 2025 — летний чилл ☀️',
    dialogue: 'А вот и лето 2025!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2025-07_01.jpeg',
        caption: 'Июль 2025 — тёплое лето ☀️',
        tag: 'Июль 2025',
      },
    ],
  },
  {
    id: 'sep-2025',
    shortName: 'СЕН 25',
    name: 'СЕНТЯБРЬ',
    year: 2025,
    season: 'autumn',
    signLabel: 'Осень 25',
    title: 'Большой сентябрьский дроп',
    note: 'Сентябрь 2025 — целых 4 момента (фото + видео)!',
    dialogue: 'В сентябре 2025 мы вообще не отлипали 😄',
    items: [
      {
        type: 'image',
        src: 'assets/media/2025-09_01.jpeg',
        caption: 'Сентябрь 2025 — золотая осень 🍂',
        tag: 'Сентябрь 2025',
      },
      {
        type: 'image',
        src: 'assets/media/2025-09_02.jpeg',
        caption: 'Сентябрь 2025 — кадр #2 ✨',
        tag: 'Сентябрь 2025',
      },
      {
        type: 'image',
        src: 'assets/media/2025-09_03.jpg',
        caption: '23 сентября 2025 🔥',
        tag: '23 сентября 2025',
      },
      {
        type: 'video',
        src: 'assets/media/2025-09_04.mp4',
        caption: 'Сентябрь 2025 — видосик в архив 🎬',
        tag: 'Сентябрь 2025',
      },
    ],
  },
  {
    id: 'nov-2025',
    shortName: 'НОЯ 25',
    name: 'НОЯБРЬ',
    year: 2025,
    season: 'autumn-late',
    signLabel: 'Год спустя',
    title: 'Ноябрь 2025',
    note: 'Ноябрь 2025 — год с того самого старта!',
    dialogue: 'Ноябрь 2025 — всё ещё на одной волне!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2025-11_01.jpeg',
        caption: 'Ноябрь 2025 ✨',
        tag: 'Ноябрь 2025',
      },
    ],
  },
  {
    id: 'apr-2026',
    shortName: 'АПР 26',
    name: 'АПРЕЛЬ',
    year: 2026,
    season: 'spring',
    signLabel: 'Весна 26',
    title: 'Апрель 2026',
    note: 'Апрель 2026 — новый сезон, те же братики',
    dialogue: 'Полетели в 2026 год!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2026-04_01.jpeg',
        caption: 'Апрель 2026 🌿',
        tag: 'Апрель 2026',
      },
    ],
  },
  {
    id: 'may-2026',
    shortName: 'МАЙ 26',
    name: 'МАЙ',
    year: 2026,
    season: 'spring-bloom',
    signLabel: '31.05.26',
    title: '31 мая 2026 — снова ДР!',
    note: 'Май 2026 — традиция отмечать вместе 🎂',
    dialogue: '31.05.2026 — уже традиция!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2026-05_01.jpeg',
        caption: '31 мая 2026 🎉',
        tag: '31 мая 2026',
      },
    ],
  },
  {
    id: 'oct-2026',
    shortName: 'ОКТ 26',
    name: 'ОКТЯБРЬ',
    year: 2026,
    season: 'winter',
    signLabel: 'Октябрь 26',
    title: 'Октябрь 2026 — фото и видео',
    note: 'Октябрь 2026 — и впереди Новый 2027 год! 🎄',
    dialogue: 'Свежие кадры из октября 2026!',
    items: [
      {
        type: 'image',
        src: 'assets/media/2026-10_01.jpg',
        caption: 'Октябрь 2026 🔥',
        tag: 'Октябрь 2026',
      },
      {
        type: 'video',
        src: 'assets/media/2026-10_02.mp4',
        caption: 'Октябрь 2026 — видос на память 🎬',
        tag: 'Октябрь 2026',
      },
    ],
  },
];
