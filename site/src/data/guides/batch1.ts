import type { LocaleGuidesBundle } from './types';

export const GUIDES_BATCH1: Record<string, LocaleGuidesBundle> = {
  uk: {
    ui: {
      homeBreadcrumb: 'Soundpad для Mac',
      downloadCtaPrefix: 'Завантажити Soundpad',
      updatedLabel: 'Оновлено',
      discordMetaSuffix: 'Безкоштовно й відкритий код MIT · Apple silicon та Intel',
      virtualMicMetaSuffix: 'Нативний аудіорушій Rust · Відкритий драйвер CoreAudio HAL',
      alternativeMetaSuffix: 'Відкритий код MIT · Нативні SwiftUI + Rust',
      relatedHeading: 'Пов’язані гайди',
      homeCardTitle: 'Головна Soundpad для Mac',
      homeCardDesc: 'Повний список функцій, скриншоти, 40 мов і пряме завантаження.',
    },
    cards: {
      discord: {
        title: 'Саундборд для Discord на Mac',
        description: 'Покрокове налаштування Discord, вимкнення фільтра Krisp і захист від відлуння голосу.',
      },
      virtualMic: {
        title: 'Вбудований віртуальний мікрофон vs BlackHole',
        description: 'Як Soundpad Virtual Mic працює нативно на macOS і без конфліктів співіснує з BlackHole чи Loopback.',
      },
      alternative: {
        title: 'Альтернатива Soundpad для Mac',
        description: 'Нативна альтернатива Windows Soundpad для macOS із глобальними гарячими клавішами, плейлистами й без оплат.',
      },
    },
    discord: {
      metaTitle: 'Саундборд для Discord на Mac — безкоштовно, без Nitro',
      metaDescription:
        'Як налаштувати безкоштовний саундборд для Discord на Mac із Soundpad. Віртуальний мікрофон, вимкнення Krisp, глобальні гарячі клавіші та захист від луни.',
      keywords:
        'саундборд discord mac, soundboard для discord macos, звук через мікрофон discord mac, безкоштовний саундборд mac, krisp discord саундборд',
      breadcrumb: 'Саундборд для Discord на Mac',
      h1: 'Як налаштувати безкоштовний саундборд для Discord на Mac',
      lead: 'Відтворюйте необмежену кількість власних звуків MP3, WAV, FLAC, M4A та OGG у будь-якому голосовому каналі Discord на macOS — із глобальними гарячими клавішами, без підписки Nitro та без окремого налаштування BlackHole.',
      stepsHeading: 'Покрокове налаштування Discord',
      steps: [
        {
          title: 'Встановіть Soundpad і вбудований віртуальний мікрофон',
          body: 'Завантажте останній реліз Soundpad, перетягніть Soundpad.app до папки «Програми», запустіть застосунок і натисніть «Встановити» на банері віртуального мікрофона. macOS одноразово запросить пароль для реєстрації Soundpad Virtual Mic.',
        },
        {
          title: 'Оберіть ваш фізичний мікрофон у Soundpad',
          body: 'Відкрийте налаштування Soundpad, переконайтеся, що для передачі голосу вибрано ваш фізичний мікрофон (вбудований мікрофон MacBook, USB-мікрофон або гарнітура), і вкажіть навушники чи динаміки для локального відтворення.',
        },
        {
          title: 'Змініть пристрій введення в Discord',
          body: 'У Discord відкрийте «Налаштування користувача» → «Голос і відео» та встановіть «Пристрій введення» на Soundpad Virtual Mic. «Пристрій виведення» залиште на ваших звичайних навушниках або динаміках.',
        },
        {
          title: 'Вимкніть шумопоглинання Krisp',
          body: 'Прокрутіть до розділу «Обробка голосу» та перемкніть «Шумопоглинання» з Krisp на «Немає». Krisp навчений пропускати лише людську мову, тому агресивно обрізає музику, меми та звукові ефекти.',
        },
        {
          title: 'За потреби підлаштуйте чутливість введення',
          body: 'Якщо тихі кліпи не активують передачу голосу, вимкніть «Автоматично визначати чутливість введення» в Discord і трохи знизьте повзунок або користуйтеся режимом рації (Push-to-Talk).',
        },
      ],
      tipLabel: 'Порада для користувачів навушників:',
      tipBody:
        'Soundpad автоматично розділяє гучність динаміків і гучність віртуального мікрофона, тож кліпи звучатимуть комфортно у ваших вухах і водночас чітко та рівно передаватимуться в Discord.',
      clipsHeading: 'Використання аудіокліпів із YouTube та локальних файлів',
      clipsBody:
        'У Soundpad можна перетягувати локальні файли, імпортувати цілі папки або вставляти посилання з YouTube, SoundCloud, TikTok та інших сайтів, які підтримує yt-dlp, щоб зберігати кліпи одразу в бібліотеку. Вбудований редактор обрізання дозволяє без втрати оригіналу прибрати вступ чи тишу перед призначенням гарячої клавіші.',
      troubleHeading: 'Усунення проблем із саундбордом у Discord',
      troubleHeaders: ['Проблема', 'Ймовірна причина', 'Рішення'],
      troubleRows: [
        [
          'Звуки заглушаються або перериваються для друзів',
          'Фільтр Krisp у Discord вирізає немовний звук',
          'Перейдіть у «Голос і відео» → «Шумопоглинання» та оберіть «Немає»',
        ],
        [
          'Друзі чують звуки, але не чують ваш голос',
          'Мікшування мікрофона вимкнено або обрано не той фізичний мікрофон',
          'Перевірте значок мікрофона на панелі плеєра Soundpad і виберіть фізичний мікрофон у налаштуваннях',
        ],
        [
          'Гарячі клавіші не спрацьовують в іграх',
          'Не надано дозвіл «Доступність» у macOS',
          'Увімкніть Soundpad у «Системні параметри» → «Приватність і безпека» → «Доступність»',
        ],
        [
          'Віртуальний мікрофон не відображається в Discord',
          'CoreAudio не оновився або драйвер не встановлено',
          'Встановіть драйвер у налаштуваннях Soundpad, а потім перезапустіть Discord',
        ],
      ],
      faqHeading: 'Часті запитання',
      faqs: [
        {
          q: 'Чому Discord обрізає звук із мого саундборду?',
          a: 'За замовчуванням у Discord увімкнено шумопоглинання Krisp, яке сприймає музику, меми та звукові ефекти як фоновий шум і фільтрує їх. Відкрийте Discord → «Налаштування користувача» → «Голос і відео» та перемкніть «Шумопоглинання» на «Немає».',
        },
        {
          q: 'Чи чутимуть друзі мій голос двічі під час використання Soundpad у Discord?',
          a: 'Ні. Soundpad змішує ваш реальний мікрофон і звукові ефекти в один потік Soundpad Virtual Mic, але не подає віртуальний пристрій у ваші навушники — це повністю виключає відлуння й подвійний голос.',
        },
        {
          q: 'Чи працюють глобальні гарячі клавіші в повноекранних іграх на Mac?',
          a: 'Так. Щойно ви надасте дозвіл у «Системні параметри» → «Приватність і безпека» → «Доступність», ваші комбінації клавіш запускатимуть звуки навіть коли у фокусі Discord або гра.',
        },
        {
          q: 'Чи можна користуватися Soundpad у Discord без підписки Nitro?',
          a: 'Так. Soundpad передає звуки напряму через віртуальний мікрофон, тому ви можете відтворювати необмежену кількість кліпів MP3, WAV, FLAC, M4A та OGG у будь-якому голосовому каналі чи особистому дзвінку без обмежень Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Віртуальний мікрофон на Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Передавайте звуки через мікрофон на macOS без Audio MIDI Setup і платного Loopback. Дізнайтеся, як Soundpad Virtual Mic працює поруч із BlackHole.',
      keywords:
        'віртуальний мікрофон mac, передати звук через мікрофон macos, soundpad virtual mic, альтернатива blackhole mac, віртуальний мікрофон discord zoom mac',
      breadcrumb: 'Віртуальний мікрофон на Mac',
      h1: 'Віртуальний мікрофон на Mac: вбудована маршрутизація vs BlackHole',
      lead: 'У macOS немає вбудованого віртуального мікрофона для передачі звукових ефектів у голосовий чат. Вбудований драйвер CoreAudio у Soundpad вирішує це в один клік — не ламаючи апаратні клавіші гучності macOS і не конфліктуючи з BlackHole.',
      articleHeadline: 'Віртуальний мікрофон на Mac для саундбордів: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Як Soundpad маршрутизує аудіо на macOS',
      howIntro:
        'Коли ви запускаєте звуковий кліп у Soundpad, аудіорушій на Rust декодує файл у реальному часі та формує два незалежні потоки:',
      howBullets: [
        {
          label: 'Потік локального моніторингу:',
          body: 'відтворюється на вибрані вами навушники чи динаміки (ви чуєте лише сам кліп і ніколи — власний голос).',
        },
        {
          label: 'Потік віртуального мікрофона:',
          body: 'змішує сигнал із вашого фізичного мікрофона з активними кліпами саундборду й передає об’єднаний звук у Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Усі голосові застосунки — Discord, Zoom, Microsoft Teams, аудіочати Slack, FaceTime, OBS чи ігри на macOS — бачать Soundpad Virtual Mic як звичайний системний мікрофон.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Можливість', 'Soundpad Virtual Mic', 'BlackHole (вручну)', 'Loopback'],
      compareRows: [
        ['Ціна', 'Безкоштовно (MIT)', 'Безкоштовно (GPL)', 'Платно ($99+)'],
        ['Потрібен Audio MIDI Setup', 'Ні — встановлення в 1 клік', 'Так (Multi-Output + Aggregate)', 'Ні'],
        ['Клавіші гучності macOS працюють', 'Так', 'Вимкнені на Multi-Output', 'Так'],
        ['Вбудований саундборд + гарячі клавіші', 'Так', 'Ні (лише драйвер маршрутизації)', 'Ні (лише застосунок маршрутизації)'],
        ['Співіснує з наявним BlackHole', 'Так', '—', 'Так'],
      ],
      ossHeading: 'Побудовано на відкритій основі',
      ossBody:
        'Soundpad Virtual Mic створено на базі BlackHole від Existential Audio та скомпільовано з власним ідентифікатором драйвера, тому він ніколи не конфліктує з уже встановленим BlackHole. Усе працює локально на вашому Mac без хмарних сервісів, телеметрії та з мінімальним навантаженням на процесор.',
      faqHeading: 'Часті запитання',
      faqs: [
        {
          q: 'Чи потрібно окремо встановлювати BlackHole, щоб користуватися Soundpad на Mac?',
          a: 'Ні. Soundpad містить власний спеціалізований драйвер CoreAudio під назвою Soundpad Virtual Mic, який встановлюється в один клік прямо із застосунку.',
        },
        {
          q: 'Чи конфліктує Soundpad Virtual Mic із BlackHole 2ch або Loopback?',
          a: 'Ні. Soundpad Virtual Mic використовує унікальний ідентифікатор пакета драйвера та окрему назву пристрою, тому спокійно працює поруч із BlackHole, Loopback та іншими пристроями Rogue Amoeba.',
        },
        {
          q: 'Чому спеціалізований віртуальний мікрофон зручніший за Multi-Output пристрої?',
          a: 'Із чистим BlackHole зазвичай доводиться налаштовувати об’єднані пристрої та пристрої з кількома виходами в Audio MIDI Setup, через що перестають працювати клавіші гучності macOS і легко виникає петля зворотного зв’язку. Soundpad мікшує ваш реальний мікрофон і кліпи напряму на Rust з окремими регуляторами гучності для вас і співрозмовників.',
        },
        {
          q: 'Як видалити Soundpad Virtual Mic?',
          a: 'Ви можете видалити драйвер безпосередньо в налаштуваннях Soundpad або видалити /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver і перезапустити coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Альтернатива Soundpad для Mac — безкоштовно, відкритий код',
      metaDescription:
        'Шукаєте Soundpad для Mac? Безкоштовний нативний саундборд із відкритим кодом для macOS: віртуальний мікрофон, гарячі клавіші, плейлисти й імпорт з YouTube.',
      keywords:
        'альтернатива soundpad mac, soundpad для mac, soundpad macos безкоштовно, найкращий саундборд mac, аналог windows soundpad на mac',
      breadcrumb: 'Альтернатива Soundpad для Mac',
      h1: 'Нативна безкоштовна альтернатива Soundpad для Mac',
      lead: 'Користувачі Windows давно використовують Soundpad для запуску звукових ефектів у голосовому чаті, але версія зі Steam так і не вийшла на macOS. Soundpad для Mac переносить той самий миттєвий робочий процес нативно на Mac з Apple silicon та Intel — абсолютно безкоштовно.',
      articleHeadline: 'Найкраща безкоштовна альтернатива Soundpad для Mac (нативний саундборд macOS)',
      whyHeading: 'Чому користувачі Windows Soundpad почуваються як вдома',
      whyBullets: [
        {
          label: 'Жодних сторонніх програм для маршрутизації аудіо:',
          body: 'драйвер віртуального мікрофона встановлюється в один клік прямо із Soundpad.',
        },
        {
          label: 'Глобальні гарячі клавіші скрізь:',
          body: 'натискайте комбінацію клавіш прямо в іграх, Discord, Zoom чи Microsoft Teams для миттєвого запуску будь-якого кліпу.',
        },
        {
          label: 'Звук чуєте і ви, і ваші друзі:',
          body: 'окремі регулятори гучності динаміків і віртуального мікрофона дозволяють налаштувати відтворення комфортно для всіх.',
        },
        {
          label: 'Плейлисти, перегляд плиткою чи списком і миттєвий пошук:',
          body: 'організовуйте набори мемів, ефекти для настільних RPG чи стрімерські відбивки, як у нативній програмі для Mac.',
        },
        {
          label: 'Недеструктивне обрізання та гучність для кожного звуку:',
          body: 'обрізайте вступи або вирівнюйте гучні кліпи, не змінюючи оригінальні аудіофайли.',
        },
        {
          label: 'Імпорт із файлів або за посиланням:',
          body: 'підтримує MP3, WAV, FLAC, M4A, OGG, AIFF, Opus та прямі посилання через yt-dlp.',
        },
      ],
      compareHeading: 'Порівняння Soundpad для Mac з іншими рішеннями',
      compareHeaders: ['Можливість', 'Soundpad для Mac', 'Windows Soundpad (Steam)', 'Веб- / Nitro-саундборди'],
      compareRows: [
        ['Нативна робота на macOS', 'Так (Apple silicon та Intel)', 'Ні (лише Windows)', 'Лише браузер / Discord'],
        ['Ціна та ліміт кліпів', 'Безкоштовно, без обмежень', 'Платно (демо — до 10 звуків)', 'Підписка / ліміт слотів'],
        ['Працює в Zoom, Microsoft Teams, Slack та іграх', 'Так (системний віртуальний мікрофон)', 'Так (Windows)', 'Ні (лише один застосунок)'],
        ['Відкритий код та офлайн-робота', 'Так (MIT)', 'Закритий код', 'Хмарні сервіси'],
        ['Мови інтерфейсу', '40 мов', '~20 мов', 'Залежить від сервісу'],
      ],
      faqHeading: 'Часті запитання',
      faqs: [
        {
          q: 'Чи доступний Steam Soundpad для Mac?',
          a: 'Ні. Leppsoft Soundpad у Steam працює лише на Windows, оскільки покладається на аудіохуки Windows WASAPI. Soundpad для Mac — це незалежний безкоштовний застосунок із відкритим кодом, створений спеціально для macOS на базі CoreAudio.',
        },
        {
          q: 'Чи є в Soundpad для Mac ліміт на кількість звуків або пробний період?',
          a: 'Ні. Soundpad для Mac повністю безкоштовний за ліцензією MIT — без обмеження у 10 звуків, без підписок, облікових записів і реклами.',
        },
        {
          q: 'Чи можна відтворювати кілька звуків одночасно з накладанням?',
          a: 'Так. У налаштуваннях можна перемикатися між заміною поточного кліпу та одночасним накладанням кількох звуків.',
        },
        {
          q: 'Які застосунки macOS сумісні із Soundpad для Mac?',
          a: 'Будь-яка програма, де можна вибрати мікрофон: Discord, Zoom, Microsoft Teams, Slack, Google Meet (у Safari, Chrome чи Firefox), FaceTime, OBS та ігри на macOS.',
        },
      ],
    },
  },

  cs: {
    ui: {
      homeBreadcrumb: 'Soundpad pro Mac',
      downloadCtaPrefix: 'Stáhnout Soundpad',
      updatedLabel: 'Aktualizováno',
      discordMetaSuffix: 'Zdarma a open source pod MIT · Apple silicon i Intel',
      virtualMicMetaSuffix: 'Nativní audio engine v Rust · Open-source ovladač CoreAudio HAL',
      alternativeMetaSuffix: 'Open source pod MIT · Nativní SwiftUI + Rust',
      relatedHeading: 'Související návody',
      homeCardTitle: 'Domovská stránka Soundpad pro Mac',
      homeCardDesc: 'Kompletní přehled funkcí, snímky obrazovky, 40 jazyků a přímé stažení.',
    },
    cards: {
      discord: {
        title: 'Discord soundboard na Macu',
        description: 'Návod krok za krokem pro Discord, vypnutí filtru Krisp a odstranění ozvěny vlastního hlasu.',
      },
      virtualMic: {
        title: 'Vestavěný virtuální mikrofon vs. BlackHole',
        description: 'Jak Soundpad Virtual Mic funguje nativně na macOS a bez potíží koexistuje s BlackHole nebo Loopback.',
      },
      alternative: {
        title: 'Alternativa Soundpad pro Mac',
        description: 'Nativní alternativa Windows Soundpad pro macOS s globálními klávesovými zkratkami, playlisty a zdarma.',
      },
    },
    discord: {
      metaTitle: 'Discord Soundboard pro Mac — návod zdarma bez Nitro',
      metaDescription:
        'Jak nastavit bezplatný Discord soundboard na Macu se Soundpad. Virtuální mikrofon krok za krokem, vypnutí Krisp, globální zkratky a prevence ozvěny.',
      keywords:
        'discord soundboard mac, soundboard pro discord macos, pouštění zvuků do mikrofonu discord mac, soundboard zdarma mac, krisp soundboard oprava',
      breadcrumb: 'Discord soundboard na Macu',
      h1: 'Jak nastavit bezplatný Discord soundboard na Macu',
      lead: 'Přehrávejte neomezené množství vlastních souborů MP3, WAV, FLAC, M4A a OGG v jakémkoli hlasovém kanálu Discord na macOS — s globálními zkratkami, bez Nitro paywallu a bez ručního nastavování BlackHole.',
      stepsHeading: 'Nastavení Discordu krok za krokem',
      steps: [
        {
          title: 'Nainstalujte Soundpad a vestavěný virtuální mikrofon',
          body: 'Stáhněte nejnovější verzi Soundpad, přesuňte Soundpad.app do složky Aplikace, spusťte aplikaci a na banneru virtuálního mikrofonu klikněte na Nainstalovat. macOS si jednou vyžádá heslo pro registraci Soundpad Virtual Mic.',
        },
        {
          title: 'Vyberte svůj fyzický mikrofon v aplikaci Soundpad',
          body: 'Otevřete nastavení Soundpad, ověřte, že je pro průchod hlasu vybraný váš skutečný mikrofon (mikrofon MacBooku, USB mikrofon nebo headset), a nastavte sluchátka či reproduktory pro lokální poslech.',
        },
        {
          title: 'Přepněte vstupní zařízení v Discordu',
          body: 'V Discordu otevřete Uživatelská nastavení → Hlas a video a nastavte Vstupní zařízení na Soundpad Virtual Mic. Výstupní zařízení ponechte na běžných sluchátkách nebo reproduktorech.',
        },
        {
          title: 'Vypněte potlačení šumu Krisp',
          body: 'Sjeďte k části Zpracování hlasu a přepněte Potlačení šumu z Krisp na Žádné. Krisp je trénovaný pouze na lidskou řeč a agresivně ořezává hudbu, fanfáry i meme klipy.',
        },
        {
          title: 'Podle potřeby upravte vstupní citlivost',
          body: 'Pokud tiché klipy neotevřou hlasovou bránu, vypněte v Discordu volbu Automaticky určit vstupní citlivost a posuvník lehce snižte, případně použijte Push-to-Talk.',
        },
      ],
      tipLabel: 'Tip pro uživatele se sluchátky:',
      tipBody:
        'Soundpad automaticky odděluje hlasitost reproduktorů a hlasitost virtuálního mikrofonu, takže si klipy pustíte příjemně potichu do vlastních uší, zatímco do Discordu půjde čistý a vyrovnaný zvuk.',
      clipsHeading: 'Používání klipů z YouTube a lokálních souborů',
      clipsBody:
        'Do Soundpad můžete přetáhnout lokální soubory, importovat celé složky nebo vložit odkaz z YouTube, SoundCloud, TikTok či dalších webů podporovaných yt-dlp a uložit klipy rovnou do knihovny. Vestavěný editor ořezu vám umožní nedestruktivně zkrátit úvody či ticho ještě před přiřazením zkratky.',
      troubleHeading: 'Řešení potíží se soundboardem v Discordu',
      troubleHeaders: ['Problém', 'Pravděpodobná příčina', 'Řešení'],
      troubleRows: [
        [
          'Zvuky jsou pro přátele ztlumené nebo trhané',
          'Discord filtr Krisp potlačuje nehlasový zvuk',
          'Přejděte do Hlas a video → Potlačení šumu a nastavte Žádné',
        ],
        [
          'Přátelé slyší zvuky, ale ne váš hlas',
          'Mix mikrofonu je ztlumený nebo je vybrán špatný fyzický mikrofon',
          'Zkontrolujte ikonu mikrofonu na přehrávací liště Soundpad a vyberte správný mikrofon v nastavení',
        ],
        [
          'Klávesové zkratky nefungují ve hrách',
          'Chybí oprávnění Zpřístupnění v macOS',
          'Povolte Soundpad v Nastavení systému → Soukromí a zabezpečení → Zpřístupnění',
        ],
        [
          'Virtuální mikrofon chybí v Discordu',
          'CoreAudio se neobnovilo nebo není nainstalovaný ovladač',
          'Nainstalujte ovladač v nastavení Soundpad a poté restartujte Discord',
        ],
      ],
      faqHeading: 'Často kladené otázky',
      faqs: [
        {
          q: 'Proč Discord ořezává zvuk z mého soundboardu?',
          a: 'Discord má ve výchozím nastavení zapnuté potlačení šumu Krisp, které považuje hudbu, memy a zvukové efekty za okolní hluk a odfiltruje je. Otevřete Discord → Uživatelská nastavení → Hlas a video a nastavte Potlačení šumu na Žádné.',
        },
        {
          q: 'Slyší přátelé můj hlas dvakrát, když používám Soundpad na Discordu?',
          a: 'Ne. Soundpad smíchá váš skutečný mikrofon a zvukové efekty do jediného proudu Soundpad Virtual Mic a virtuální zařízení neposílá zpět do vašich sluchátek, čímž zabrání ozvěně i zdvojenému hlasu.',
        },
        {
          q: 'Fungují globální klávesové zkratky i v celoobrazovkových hrách na Macu?',
          a: 'Ano. Jakmile udělíte oprávnění v Nastavení systému → Soukromí a zabezpečení → Zpřístupnění, zkratky spouštějí zvuky i tehdy, když má fokus Discord nebo hra.',
        },
        {
          q: 'Můžu používat Soundpad na Discordu bez předplatného Nitro?',
          a: 'Ano. Soundpad posílá zvuky přímo přes váš virtuální mikrofon, takže můžete přehrávat neomezené množství vlastních klipů MP3, WAV, FLAC, M4A a OGG v libovolném hlasovém kanálu nebo soukromém hovoru bez limitů Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuální mikrofon na Macu: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Pouštějte zvuky přes mikrofon na macOS bez Audio MIDI Setup a placeného Loopback. Zjistěte, jak Soundpad Virtual Mic funguje vedle BlackHole.',
      keywords:
        'virtuální mikrofon mac, přehrávání zvuku přes mikrofon macos, soundpad virtual mic, alternativa blackhole mac, virtuální mikrofon discord zoom',
      breadcrumb: 'Virtuální mikrofon na Macu',
      h1: 'Virtuální mikrofon na Macu: vestavěné směrování vs. BlackHole',
      lead: 'macOS nemá z výroby žádný virtuální mikrofon pro vkládání zvukových efektů do hlasového chatu. Integrovaný ovladač CoreAudio v aplikaci Soundpad to vyřeší jedním kliknutím — aniž by rozbil klávesy hlasitosti macOS nebo kolidoval s BlackHole.',
      articleHeadline: 'Virtuální mikrofon na Macu pro soundboardy: Soundpad Virtual Mic vs. BlackHole',
      howHeading: 'Jak Soundpad směruje zvuk v macOS',
      howIntro:
        'Když v Soundpad spustíte zvukový klip, audio engine napsaný v Rust dekóduje soubor v reálném čase a vysílá dva nezávislé proudy:',
      howBullets: [
        {
          label: 'Proud pro lokální poslech:',
          body: 'přehrává se do vybraných sluchátek nebo reproduktorů (slyšíte pouze samotný klip, nikdy vlastní hlas).',
        },
        {
          label: 'Proud virtuálního mikrofonu:',
          body: 'smíchá váš fyzický mikrofon s aktivními klipy soundboardu a zapisuje výsledný signál do Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Každá hlasová aplikace — Discord, Zoom, Microsoft Teams, Slack, FaceTime, OBS nebo hry pro macOS — vidí Soundpad Virtual Mic jako běžný systémový mikrofon.',
      compareHeading: 'Soundpad Virtual Mic vs. BlackHole vs. Loopback',
      compareHeaders: ['Funkce', 'Soundpad Virtual Mic', 'BlackHole (ručně)', 'Loopback'],
      compareRows: [
        ['Cena', 'Zdarma (MIT)', 'Zdarma (GPL)', 'Placený ($99+)'],
        ['Vyžaduje Audio MIDI Setup', 'Ne — instalace na 1 kliknutí', 'Ano (Multi-Output + Aggregate)', 'Ne'],
        ['Hardwarové klávesy hlasitosti macOS', 'Fungují', 'Vypnuté u Multi-Output zařízení', 'Fungují'],
        ['Vestavěný soundboard + globální zkratky', 'Ano', 'Ne (pouze směrovací ovladač)', 'Ne (pouze směrovací aplikace)'],
        ['Koexistuje se stávajícím BlackHole', 'Ano', '—', 'Ano'],
      ],
      ossHeading: 'Postaveno na open-source základech',
      ossBody:
        'Soundpad Virtual Mic vychází z projektu BlackHole od Existential Audio a je zkompilovaný pod vlastním identifikátorem ovladače, takže nikdy nekoliduje s již nainstalovaným BlackHole. Vše běží lokálně na vašem Macu bez cloudových služeb, bez telemetrie a s minimální zátěží CPU.',
      faqHeading: 'Často kladené otázky',
      faqs: [
        {
          q: 'Musím si na Macu zvlášť instalovat BlackHole, abych mohl používat Soundpad?',
          a: 'Ne. Soundpad obsahuje vlastní vyhrazený ovladač CoreAudio nazvaný Soundpad Virtual Mic, který nainstalujete jedním kliknutím přímo z aplikace.',
        },
        {
          q: 'Koliduje Soundpad Virtual Mic s BlackHole 2ch nebo Loopback?',
          a: 'Ne. Soundpad Virtual Mic používá jedinečný identifikátor balíčku ovladače i název zařízení, takže bez problému funguje vedle BlackHole, Loopback i zařízení Rogue Amoeba.',
        },
        {
          q: 'Proč je vyhrazený virtuální mikrofon snazší než Multi-Output zařízení?',
          a: 'Se samotným BlackHole musíte v Audio MIDI Setup ručně skládat agregovaná a vícevýstupová zařízení, což vypne klávesy hlasitosti macOS a snadno způsobí zpětnou vazbu. Soundpad směruje váš fyzický mikrofon a klipy přímo v Rust s odděleným ovládáním hlasitosti.',
        },
        {
          q: 'Jak Soundpad Virtual Mic odinstalovat?',
          a: 'Ovladač můžete odebrat přímo v nastavení Soundpad, nebo smazat /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver a restartovat coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternativa Soundpad pro Mac — zdarma, nativní a open source',
      metaDescription:
        'Hledáte Soundpad pro Mac? Bezplatný open-source nativní soundboard pro macOS s virtuálním mikrofonem, globálními zkratkami, playlisty a importem z YouTube.',
      keywords:
        'alternativa soundpad mac, soundpad pro mac, soundpad macos zdarma, nejlepší soundboard pro mac, windows soundpad na mac',
      breadcrumb: 'Alternativa Soundpad pro Mac',
      h1: 'Nativní bezplatná alternativa Soundpad pro Mac',
      lead: 'Uživatelé Windows se na Soundpad při pouštění zvukových efektů v hlasovém chatu spoléhají už roky, ale verze na Steamu pro macOS nikdy nevyšla. Soundpad pro Mac přináší stejný okamžitý workflow nativně na Mac s Apple silicon i Intel — zcela zdarma.',
      articleHeadline: 'Nejlepší bezplatná alternativa Soundpad pro Mac (nativní macOS soundboard)',
      whyHeading: 'Proč se uživatelé z Windows Soundpad cítí jako doma',
      whyBullets: [
        {
          label: 'Žádné externí aplikace pro směrování zvuku:',
          body: 'ovladač virtuálního mikrofonu se nainstaluje na jedno kliknutí přímo v Soundpad.',
        },
        {
          label: 'Globální klávesové zkratky všude:',
          body: 'stiskněte zkratku přímo ve hře, Discordu, Zoomu nebo Microsoft Teams a okamžitě přehrajte jakýkoli klip.',
        },
        {
          label: 'Zvuk slyšíte vy i vaši přátelé:',
          body: 'oddělená hlasitost reproduktorů a virtuálního mikrofonu umožňuje doladit přehrávání, aniž by někomu trhalo uši.',
        },
        {
          label: 'Playlisty, mřížka i seznam a okamžité vyhledávání:',
          body: 'uspořádejte si meme balíčky, efekty pro stolní RPG nebo streamovací znělky jako v nativní Mac aplikaci.',
        },
        {
          label: 'Nedestruktivní ořez a hlasitost pro každý zvuk:',
          body: 'odstřihněte úvody nebo srovnejte hlasité klipy bez úpravy původních audio souborů.',
        },
        {
          label: 'Import ze souborů i z URL:',
          body: 'podporuje MP3, WAV, FLAC, M4A, OGG, AIFF, Opus i přímé odkazy přes yt-dlp.',
        },
      ],
      compareHeading: 'Jak si Soundpad pro Mac stojí ve srovnání',
      compareHeaders: ['Schopnost', 'Soundpad pro Mac', 'Windows Soundpad (Steam)', 'Web / Nitro soundboardy'],
      compareRows: [
        ['Běží nativně na macOS', 'Ano (Apple silicon i Intel)', 'Ne (pouze Windows)', 'Pouze prohlížeč / Discord'],
        ['Cena a limit klipů', 'Zdarma, neomezeně klipů', 'Placený (demo limit 10 zvuků)', 'Předplatné / limity slotů'],
        ['Funguje v Zoom, Microsoft Teams, Slack a hrách', 'Ano (systémový virtuální mikrofon)', 'Ano (Windows)', 'Ne (pouze jedna aplikace)'],
        ['Open source a offline', 'Ano (MIT)', 'Uzavřený kód', 'V cloudu'],
        ['Jazyky rozhraní', '40 jazyků', '~20 jazyků', 'Různé'],
      ],
      faqHeading: 'Často kladené otázky',
      faqs: [
        {
          q: 'Je Steam Soundpad dostupný pro Mac?',
          a: 'Ne. Leppsoft Soundpad na Steamu je určen pouze pro Windows, protože využívá Windows WASAPI audio hooky. Soundpad pro Mac je nezávislá, bezplatná a open-source aplikace pro macOS postavená přímo kolem CoreAudio.',
        },
        {
          q: 'Má Soundpad pro Mac omezení počtu zvuků nebo zkušební verzi?',
          a: 'Ne. Soundpad pro Mac je zcela zdarma pod licencí MIT — žádný limit 10 zvuků, žádné předplatné, žádný účet a žádné reklamy.',
        },
        {
          q: 'Můžu přehrávat více zvuků najednou přes sebe?',
          a: 'Ano. V nastavení si můžete přepnout mezi nahrazením aktuálního klipu a současným vrstvením více zvuků najednou.',
        },
        {
          q: 'Které aplikace pro macOS fungují se Soundpad pro Mac?',
          a: 'Jakákoli aplikace, která umožňuje zvolit vstupní mikrofon: Discord, Zoom, Microsoft Teams, Slack, Google Meet (v Safari, Chrome i Firefoxu), FaceTime, OBS a hry pro macOS.',
        },
      ],
    },
  },

  sk: {
    ui: {
      homeBreadcrumb: 'Soundpad pre Mac',
      downloadCtaPrefix: 'Stiahnuť Soundpad',
      updatedLabel: 'Aktualizované',
      discordMetaSuffix: 'Zadarmo a open source pod MIT · Apple silicon aj Intel',
      virtualMicMetaSuffix: 'Natívny audio engine v Rust · Open-source ovládač CoreAudio HAL',
      alternativeMetaSuffix: 'Open source pod MIT · Natívne SwiftUI + Rust',
      relatedHeading: 'Súvisiace návody',
      homeCardTitle: 'Domovská stránka Soundpad pre Mac',
      homeCardDesc: 'Kompletný zoznam funkcií, snímky obrazovky, 40 jazykov a priame stiahnutie.',
    },
    cards: {
      discord: {
        title: 'Discord soundboard na Macu',
        description: 'Postup krok za krokom pre Discord, vypnutie filtra Krisp a zabránenie ozvene vlastného hlasu.',
      },
      virtualMic: {
        title: 'Vstavaný virtuálny mikrofón vs. BlackHole',
        description: 'Ako Soundpad Virtual Mic funguje natívne v macOS a čisto koexistuje s BlackHole alebo Loopback.',
      },
      alternative: {
        title: 'Alternatíva Soundpad pre Mac',
        description: 'Natívna alternatíva Windows Soundpad pre macOS s globálnymi skratkami, playlistami a bez poplatkov.',
      },
    },
    discord: {
      metaTitle: 'Discord Soundboard pre Mac — návod zadarmo bez Nitro',
      metaDescription:
        'Ako nastaviť bezplatný Discord soundboard na Macu so Soundpad. Virtuálny mikrofón krok za krokom, vypnutie Krisp, globálne skratky a ochrana pred ozvenou.',
      keywords:
        'discord soundboard mac, soundboard pre discord macos, púšťanie zvukov cez mikrofón discord mac, bezplatný soundboard mac, krisp soundboard oprava',
      breadcrumb: 'Discord soundboard na Macu',
      h1: 'Ako nastaviť bezplatný Discord soundboard na Macu',
      lead: 'Prehrávajte neobmedzené množstvo vlastných súborov MP3, WAV, FLAC, M4A a OGG v ľubovoľnom hlasovom kanáli Discord na macOS — s globálnymi skratkami, bez Nitro paywallu a bez samostatného nastavovania BlackHole.',
      stepsHeading: 'Nastavenie Discordu krok za krokom',
      steps: [
        {
          title: 'Nainštalujte Soundpad a vstavaný virtuálny mikrofón',
          body: 'Stiahnite najnovšiu verziu Soundpad, presuňte Soundpad.app do priečinka Aplikácie, spustite aplikáciu a kliknite na Inštalovať na banneri virtuálneho mikrofónu. macOS raz požiada o heslo na registráciu Soundpad Virtual Mic.',
        },
        {
          title: 'Vyberte svoj skutočný mikrofón v Soundpad',
          body: 'Otvorte nastavenia Soundpad, skontrolujte, že je pre priechod hlasu zvolený váš fyzický mikrofón (mikrofón MacBooku, USB mikrofón alebo headset), a vyberte slúchadlá alebo reproduktory pre lokálne prehrávanie.',
        },
        {
          title: 'Zmeňte vstupné zariadenie v Discorde',
          body: 'V Discorde otvorte Používateľské nastavenia → Hlas a video a nastavte Vstupné zariadenie na Soundpad Virtual Mic. Výstupné zariadenie ponechajte na svojich bežných slúchadlách alebo reproduktoroch.',
        },
        {
          title: 'Vypnite potlačenie šumu Krisp',
          body: 'Prejdite nižšie na Spracovanie hlasu a prepnite Potlačenie šumu z Krisp na Žiadne. Krisp je trénovaný iba na ľudskú reč a agresívne odstriháva hudbu, sirény aj meme klipy.',
        },
        {
          title: 'Podľa potreby dolaďte citlivosť vstupu',
          body: 'Ak tichšie klipy neotvoria hlasovú bránu, vypnite v Discorde voľbu Automaticky určiť citlivosť vstupu a posuvník mierne znížte, alebo používajte Push-to-Talk.',
        },
      ],
      tipLabel: 'Tip pre používateľov so slúchadlami:',
      tipBody:
        'Soundpad automaticky oddeľuje hlasitosť reproduktorov a hlasitosť virtuálneho mikrofónu, takže klipy môžete mať v ušiach príjemne ticho, zatiaľ čo do Discordu pôjde čistý a vyrovnaný zvuk.',
      clipsHeading: 'Používanie klipov z YouTube a lokálnych súborov',
      clipsBody:
        'Do Soundpad môžete pretiahnuť lokálne súbory, importovať celé priečinky alebo vložiť odkaz z YouTube, SoundCloud, TikTok či ďalších stránok podporovaných cez yt-dlp a uložiť klipy priamo do knižnice. Vstavaný editor orezu umožňuje nedeštruktívne skrátiť úvody či ticho pred priradením skratky.',
      troubleHeading: 'Riešenie problémov so soundboardom v Discorde',
      troubleHeaders: ['Príznak', 'Pravdepodobná príčina', 'Riešenie'],
      troubleRows: [
        [
          'Zvuky sú pre priateľov stíšené alebo sekané',
          'Discord filter Krisp odstraňuje nehlasový zvuk',
          'Otvorte Hlas a video → Potlačenie šumu a nastavte Žiadne',
        ],
        [
          'Priatelia počujú zvuky, ale nie váš hlas',
          'Mix mikrofónu je stíšený alebo je zvolený nesprávny fyzický mikrofón',
          'Skontrolujte ikonu mikrofónu na lište prehrávača Soundpad a vyberte svoj fyzický mikrofón v nastaveniach',
        ],
        [
          'Klávesové skratky nereagujú v hrách',
          'Nie je udelené povolenie Prístupnosť v macOS',
          'Povoľte Soundpad v Systémové nastavenia → Súkromie a bezpečnosť → Prístupnosť',
        ],
        [
          'Virtuálny mikrofón sa v Discorde nezobrazuje',
          'CoreAudio sa neobnovilo alebo ovládač nie je nainštalovaný',
          'Nainštalujte ovládač v nastaveniach Soundpad a následne reštartujte Discord',
        ],
      ],
      faqHeading: 'Často kladené otázky',
      faqs: [
        {
          q: 'Prečo Discord orezáva zvuk z môjho soundboardu?',
          a: 'Discord štandardne zapína potlačenie šumu Krisp, ktoré považuje hudbu, memy a zvukové efekty za hluk pozadia a filtruje ich preč. Otvorte Discord → Používateľské nastavenia → Hlas a video a nastavte Potlačenie šumu na Žiadne.',
        },
        {
          q: 'Počujú priatelia môj hlas dvakrát pri používaní Soundpad v Discorde?',
          a: 'Nie. Soundpad zmieša váš fyzický mikrofón a zvukové efekty do jedného prúdu Soundpad Virtual Mic a virtuálne zariadenie neposiela do vašich lokálnych slúchadiel, čím bráni ozvene aj zdvojenému hlasu.',
        },
        {
          q: 'Fungujú globálne klávesové skratky aj v celoobrazovkových hrách na Macu?',
          a: 'Áno. Po udelení oprávnenia v Systémové nastavenia → Súkromie a bezpečnosť → Prístupnosť budú vaše skratky spúšťať zvuky aj vtedy, keď má fokus Discord alebo hra.',
        },
        {
          q: 'Môžem používať Soundpad v Discorde bez predplatného Nitro?',
          a: 'Áno. Soundpad posiela zvuky priamo cez virtuálny mikrofón, takže môžete prehrávať neobmedzené množstvo vlastných klipov MP3, WAV, FLAC, M4A a OGG v akomkoľvek hlasovom kanáli alebo súkromnom hovore bez obmedzení Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuálny mikrofón na Macu: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Prehrávajte zvuky cez mikrofón na macOS bez Audio MIDI Setup a plateného Loopback. Zistite, ako Soundpad Virtual Mic funguje vedľa BlackHole.',
      keywords:
        'virtuálny mikrofón mac, prehrávanie zvuku cez mikrofón macos, soundpad virtual mic, alternatíva blackhole mac, virtuálny mikrofón discord zoom',
      breadcrumb: 'Virtuálny mikrofón na Macu',
      h1: 'Virtuálny mikrofón na Macu: vstavané smerovanie vs. BlackHole',
      lead: 'macOS neobsahuje vstavaný virtuálny mikrofón na vkladanie zvukových efektov do hlasového chatu. Pribalený ovládač CoreAudio v aplikácii Soundpad to rieši jedným kliknutím — bez rozbitia klávesov hlasitosti macOS a bez konfliktu s BlackHole.',
      articleHeadline: 'Virtuálny mikrofón na Macu pre soundboardy: Soundpad Virtual Mic vs. BlackHole',
      howHeading: 'Ako Soundpad smeruje zvuk v macOS',
      howIntro:
        'Keď v Soundpad prehráte zvukový klip, audio engine v Rust dekóduje súbor v reálnom čase a odosiela dva nezávislé prúdy:',
      howBullets: [
        {
          label: 'Prúd lokálneho monitorovania:',
          body: 'prehráva sa do vybraných slúchadiel alebo reproduktorov (počujete iba samotný klip, nikdy vlastný hlas).',
        },
        {
          label: 'Prúd virtuálneho mikrofónu:',
          body: 'zmieša váš fyzický mikrofón s aktívnymi klipmi soundboardu a zapisuje zlúčený signál do Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Každá hlasová aplikácia — Discord, Zoom, Microsoft Teams, Slack, FaceTime, OBS či hry na macOS — vidí Soundpad Virtual Mic ako štandardný systémový mikrofón.',
      compareHeading: 'Soundpad Virtual Mic vs. BlackHole vs. Loopback',
      compareHeaders: ['Funkcia', 'Soundpad Virtual Mic', 'BlackHole (manuálne)', 'Loopback'],
      compareRows: [
        ['Cena', 'Zadarmo (MIT)', 'Zadarmo (GPL)', 'Platený ($99+)'],
        ['Vyžaduje Audio MIDI Setup', 'Nie — inštalácia na 1 klik', 'Áno (Multi-Output + Aggregate)', 'Nie'],
        ['Hardvérové klávesy hlasitosti macOS', 'Fungujú', 'Vypnuté pri Multi-Output zariadení', 'Fungujú'],
        ['Vstavaný soundboard + globálne skratky', 'Áno', 'Nie (len smerovací ovládač)', 'Nie (len smerovacia aplikácia)'],
        ['Koexistuje s existujúcim BlackHole', 'Áno', '—', 'Áno'],
      ],
      ossHeading: 'Postavené na open-source základoch',
      ossBody:
        'Soundpad Virtual Mic vychádza z projektu BlackHole od Existential Audio a je skompilovaný pod vlastným identifikátorom ovládača, takže nikdy nekoliduje s existujúcou inštaláciou BlackHole. Všetko beží lokálne na vašom Macu bez cloudových služieb, bez telemetrie a s minimálnou záťažou CPU.',
      faqHeading: 'Často kladené otázky',
      faqs: [
        {
          q: 'Musím na Macu osobitne inštalovať BlackHole, aby som mohol používať Soundpad?',
          a: 'Nie. Soundpad obsahuje vlastný špecializovaný ovládač CoreAudio s názvom Soundpad Virtual Mic, ktorý sa nainštaluje jedným kliknutím priamo z aplikácie.',
        },
        {
          q: 'Koliduje Soundpad Virtual Mic s BlackHole 2ch alebo Loopback?',
          a: 'Nie. Soundpad Virtual Mic používa vlastný jedinečný identifikátor balíka ovládača aj názov zariadenia, takže bez problémov funguje popri BlackHole, Loopback a zariadeniach Rogue Amoeba.',
        },
        {
          q: 'Prečo je vyhradený virtuálny mikrofón jednoduchší než Multi-Output zariadenia?',
          a: 'Pri čistom BlackHole musíte zvyčajne v Audio MIDI Setup nastavovať agregované a viacvýstupové zariadenia, čo vypína klávesy hlasitosti macOS a ľahko vytvára spätnú väzbu. Soundpad smeruje váš fyzický mikrofón a klipy priamo v Rust s oddeleným ovládaním hlasitosti.',
        },
        {
          q: 'Ako odinštalovať Soundpad Virtual Mic?',
          a: 'Ovládač môžete odstrániť priamo v nastaveniach Soundpad, alebo vymazať /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver a reštartovať coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternatíva Soundpad pre Mac — zadarmo, natívna a open source',
      metaDescription:
        'Hľadáte Soundpad na Mac? Bezplatný open-source natívny soundboard pre macOS s virtuálnym mikrofónom, globálnymi skratkami, playlistami a importom z YouTube.',
      keywords:
        'alternatíva soundpad mac, soundpad pre mac, soundpad macos zadarmo, najlepší soundboard pre mac, windows soundpad na mac',
      breadcrumb: 'Alternatíva Soundpad pre Mac',
      h1: 'Natívna bezplatná alternatíva Soundpad pre Mac',
      lead: 'Používatelia Windows sa na Soundpad pri spúšťaní zvukových efektov v hlasovom chate spoliehajú dlhé roky, no verzia na Steame pre macOS nikdy nevyšla. Soundpad pre Mac prináša rovnaký okamžitý postup práce natívne na Mac s Apple silicon aj Intel — úplne zadarmo.',
      articleHeadline: 'Najlepšia bezplatná alternatíva Soundpad pre Mac (natívny macOS soundboard)',
      whyHeading: 'Prečo sa používatelia Windows Soundpad cítia ako doma',
      whyBullets: [
        {
          label: 'Žiadne externé aplikácie na smerovanie zvuku:',
          body: 'ovládač virtuálneho mikrofónu sa nainštaluje jedným kliknutím priamo v Soundpad.',
        },
        {
          label: 'Globálne klávesové skratky všade:',
          body: 'stlačte skratku priamo v hrách, Discorde, Zoome či Microsoft Teams a okamžite prehrajte akýkoľvek klip.',
        },
        {
          label: 'Zvuk počujete vy aj vaši priatelia:',
          body: 'oddelená hlasitosť reproduktorov a virtuálneho mikrofónu vám umožní nastaviť prehrávanie pohodlne pre každého.',
        },
        {
          label: 'Playlisty, zobrazenie ikon aj zoznamu a okamžité vyhľadávanie:',
          body: 'usporiadajte meme balíky, efekty pre stolové RPG alebo streamovacie zvučky ako v natívnej Mac aplikácii.',
        },
        {
          label: 'Nedeštruktívne orezanie a hlasitosť pre každý zvuk:',
          body: 'odrežte úvody alebo vyvážte hlasné klipy bez úpravy pôvodných audio súborov.',
        },
        {
          label: 'Import zo súborov alebo z URL:',
          body: 'podporuje MP3, WAV, FLAC, M4A, OGG, AIFF, Opus a priame odkazy cez yt-dlp.',
        },
      ],
      compareHeading: 'Porovnanie Soundpad pre Mac s inými riešeniami',
      compareHeaders: ['Funkcia', 'Soundpad pre Mac', 'Windows Soundpad (Steam)', 'Web / Nitro soundboardy'],
      compareRows: [
        ['Beží natívne na macOS', 'Áno (Apple silicon aj Intel)', 'Nie (iba Windows)', 'Iba prehliadač / Discord'],
        ['Cena a limit klipov', 'Zadarmo, neobmedzené klipy', 'Platený (demo limit 10 zvukov)', 'Predplatné / limity slotov'],
        ['Funguje v Zoom, Microsoft Teams, Slack a hrách', 'Áno (systémový virtuálny mikrofón)', 'Áno (Windows)', 'Nie (iba jedna aplikácia)'],
        ['Open source a offline', 'Áno (MIT)', 'Uzavretý kód', 'V cloude'],
        ['Jazyky rozhrania', '40 jazykov', '~20 jazykov', 'Rôzne'],
      ],
      faqHeading: 'Často kladené otázky',
      faqs: [
        {
          q: 'Je Steam Soundpad dostupný pre Mac?',
          a: 'Nie. Leppsoft Soundpad na Steame funguje iba na Windows, pretože využíva audio hooky Windows WASAPI. Soundpad pre Mac je nezávislá, bezplatná a open-source aplikácia pre macOS vytvorená priamo pre CoreAudio.',
        },
        {
          q: 'Má Soundpad pre Mac limit počtu zvukov alebo skúšobnú verziu?',
          a: 'Nie. Soundpad pre Mac je úplne zadarmo pod licenciou MIT — žiadny 10-zvukový limit, žiadne predplatné, žiadny účet a žiadne reklamy.',
        },
        {
          q: 'Môžem prehrávať viacero zvukov naraz s prekrývaním?',
          a: 'Áno. V nastaveniach môžete prepínať medzi nahradením aktuálneho klipu a súčasným vrstvením viacerých zvukov naraz.',
        },
        {
          q: 'Ktoré aplikácie pre macOS fungujú so Soundpad pre Mac?',
          a: 'Akákoľvek aplikácia, ktorá umožňuje zvoliť vstup mikrofónu: Discord, Zoom, Microsoft Teams, Slack, Google Meet (v Safari, Chrome či Firefoxe), FaceTime, OBS a hry na macOS.',
        },
      ],
    },
  },

  pl: {
    ui: {
      homeBreadcrumb: 'Soundpad dla Mac',
      downloadCtaPrefix: 'Pobierz Soundpad',
      updatedLabel: 'Zaktualizowano',
      discordMetaSuffix: 'Darmowy i open source MIT · Apple silicon i Intel',
      virtualMicMetaSuffix: 'Natywny silnik audio w Rust · Otwarty sterownik CoreAudio HAL',
      alternativeMetaSuffix: 'Open source MIT · Natywne SwiftUI + Rust',
      relatedHeading: 'Powiązane poradniki',
      homeCardTitle: 'Strona główna Soundpad dla Mac',
      homeCardDesc: 'Pełna lista funkcji, zrzuty ekranu, 40 języków i bezpośrednie pobieranie.',
    },
    cards: {
      discord: {
        title: 'Soundboard do Discord na Mac',
        description: 'Konfiguracja Discord krok po kroku, wyłączenie filtra Krisp i eliminacja podwójnego głosu.',
      },
      virtualMic: {
        title: 'Wbudowany wirtualny mikrofon vs BlackHole',
        description: 'Jak Soundpad Virtual Mic działa natywnie w macOS i bez konfliktów współistnieje z BlackHole czy Loopback.',
      },
      alternative: {
        title: 'Alternatywa dla Soundpad na Mac',
        description: 'Natywna alternatywa Windows Soundpad dla macOS z globalnymi skrótami, playlistami i bez opłat.',
      },
    },
    discord: {
      metaTitle: 'Soundboard do Discord na Mac — darmowy poradnik bez Nitro',
      metaDescription:
        'Jak skonfigurować darmowy soundboard do Discord na Mac z Soundpad. Wirtualny mikrofon krok po kroku, wyłączenie Krisp, globalne skróty i brak echa.',
      keywords:
        'soundboard discord mac, soundboard na maca discord, puszczanie dźwięków przez mikrofon discord mac, darmowy soundboard macos, krisp soundboard problem',
      breadcrumb: 'Soundboard do Discord na Mac',
      h1: 'Jak skonfigurować darmowy soundboard do Discord na Mac',
      lead: 'Odtwarzaj nieograniczoną liczbę własnych plików MP3, WAV, FLAC, M4A i OGG na dowolnym kanale głosowym Discord w macOS — z globalnymi skrótami klawiszowymi, bez subskrypcji Nitro i bez osobnej konfiguracji BlackHole.',
      stepsHeading: 'Konfiguracja Discord krok po kroku',
      steps: [
        {
          title: 'Zainstaluj Soundpad i wbudowany wirtualny mikrofon',
          body: 'Pobierz najnowsze wydanie Soundpad, przenieś Soundpad.app do folderu Aplikacje, uruchom program i kliknij Zainstaluj na banerze wirtualnego mikrofonu. macOS poprosi raz o hasło, aby zarejestrować Soundpad Virtual Mic.',
        },
        {
          title: 'Wybierz swój fizyczny mikrofon w Soundpad',
          body: 'Otwórz ustawienia Soundpad, upewnij się, że dla przesyłania głosu wybrany jest twój prawdziwy mikrofon (mikrofon MacBooka, mikrofon USB lub zestaw słuchawkowy), oraz wskaż słuchawki albo głośniki do lokalnego odsłuchu.',
        },
        {
          title: 'Zmień urządzenie wejścia w Discord',
          body: 'W Discord otwórz Ustawienia użytkownika → Głos i wideo i ustaw Urządzenie wejścia na Soundpad Virtual Mic. Urządzenie wyjścia pozostaw na swoich zwykłych słuchawkach lub głośnikach.',
        },
        {
          title: 'Wyłącz tłumienie hałasu Krisp',
          body: 'Przewiń do sekcji Przetwarzanie głosu i zmień Tłumienie hałasu z Krisp na Brak. Krisp jest trenowany do przepuszczania wyłącznie ludzkiej mowy i agresywnie wycina muzykę, trąbki oraz memy.',
        },
        {
          title: 'W razie potrzeby dostosuj czułość mikrofonu',
          body: 'Jeśli ciche klipy nie otwierają bramki głosowej, wyłącz w Discord opcję Automatycznie określ czułość mikrofonu i lekko obniż suwak albo użyj trybu Naciśnij i mów (Push-to-Talk).',
        },
      ],
      tipLabel: 'Wskazówka dla użytkowników słuchawek:',
      tipBody:
        'Soundpad automatycznie rozdziela głośność głośników i głośność wirtualnego mikrofonu, dzięki czemu klipy mogą grać komfortowo w twoich uszach, a jednocześnie trafiać do Discord czysto i równo.',
      clipsHeading: 'Korzystanie z klipów z YouTube i plików lokalnych',
      clipsBody:
        'Do Soundpad możesz przeciągać pliki lokalne, importować całe foldery lub wklejać linki z YouTube, SoundCloud, TikTok i innych serwisów obsługiwanych przez yt-dlp, aby zapisywać klipy prosto do biblioteki. Wbudowany edytor przycinania pozwala bezstratnie usunąć wstępy lub ciszę przed przypisaniem skrótu.',
      troubleHeading: 'Rozwiązywanie problemów z soundboardem w Discord',
      troubleHeaders: ['Objaw', 'Prawdopodobna przyczyna', 'Rozwiązanie'],
      troubleRows: [
        [
          'Dźwięki są wyciszone lub przerywane dla znajomych',
          'Filtr Krisp w Discord wycina dźwięki inne niż mowa',
          'Przejdź do Głos i wideo → Tłumienie hałasu i ustaw Brak',
        ],
        [
          'Znajomi słyszą dźwięki, ale nie twój głos',
          'Mikrofon w miksie jest wyciszony lub wybrano zły mikrofon fizyczny',
          'Sprawdź ikonę mikrofonu na pasku odtwarzacza Soundpad i wybierz właściwy mikrofon w ustawieniach',
        ],
        [
          'Skróty klawiszowe nie działają w grach',
          'Nie przyznano uprawnienia Dostępność w macOS',
          'Włącz Soundpad w Ustawienia systemowe → Prywatność i ochrona → Dostępność',
        ],
        [
          'Brak wirtualnego mikrofonu na liście w Discord',
          'CoreAudio nie odświeżyło urządzeń lub sterownik nie został zainstalowany',
          'Zainstaluj sterownik w ustawieniach Soundpad, a następnie uruchom ponownie Discord',
        ],
      ],
      faqHeading: 'Najczęściej zadawane pytania',
      faqs: [
        {
          q: 'Dlaczego Discord ucina dźwięki z mojego soundboardu?',
          a: 'Discord domyślnie włącza tłumienie hałasu Krisp, które traktuje muzykę, memy i efekty dźwiękowe jak szum tła i je filtruje. Otwórz Discord → Ustawienia użytkownika → Głos i wideo i ustaw Tłumienie hałasu na Brak.',
        },
        {
          q: 'Czy znajomi słyszą mój głos podwójnie podczas używania Soundpad w Discord?',
          a: 'Nie. Soundpad miksuje twój prawdziwy mikrofon i efekty dźwiękowe w jeden strumień Soundpad Virtual Mic i nie kieruje urządzenia wirtualnego do twoich słuchawek, co zapobiega echu i podwójnemu głosowi.',
        },
        {
          q: 'Czy globalne skróty klawiszowe działają podczas gier pełnoekranowych na Macu?',
          a: 'Tak. Po przyznaniu uprawnienia w Ustawienia systemowe → Prywatność i ochrona → Dostępność skróty wyzwalają dźwięki nawet wtedy, gdy aktywne okno to Discord lub gra.',
        },
        {
          q: 'Czy mogę używać Soundpad w Discord bez kupowania Nitro?',
          a: 'Tak. Soundpad przesyła dźwięki bezpośrednio przez wirtualny mikrofon, więc możesz odtwarzać nieograniczoną liczbę własnych klipów MP3, WAV, FLAC, M4A i OGG na każdym kanale głosowym i w rozmowach prywatnych bez limitów Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Wirtualny mikrofon na Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Odtwarzaj dźwięki przez mikrofon w macOS bez Audio MIDI Setup i płatnego Loopback. Zobacz, jak Soundpad Virtual Mic działa obok BlackHole.',
      keywords:
        'wirtualny mikrofon mac, puszczanie dźwięku przez mikrofon macos, soundpad virtual mic, alternatywa blackhole mac, wirtualny mikrofon discord zoom',
      breadcrumb: 'Wirtualny mikrofon na Mac',
      h1: 'Wirtualny mikrofon na Mac: wbudowany routing vs BlackHole',
      lead: 'macOS nie ma wbudowanego wirtualnego mikrofonu do puszczania efektów dźwiękowych na czacie głosowym. Dołączony sterownik CoreAudio w Soundpad rozwiązuje to jednym kliknięciem — bez blokowania klawiszy głośności macOS i bez konfliktów z BlackHole.',
      articleHeadline: 'Wirtualny mikrofon na Mac do soundboardów: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Jak Soundpad kieruje dźwięk w macOS',
      howIntro:
        'Gdy uruchamiasz klip w Soundpad, silnik audio napisany w Rust dekoduje plik w czasie rzeczywistym i wysyła dwa niezależne strumienie:',
      howBullets: [
        {
          label: 'Strumień lokalnego odsłuchu:',
          body: 'odtwarzany na wybranych słuchawkach lub głośnikach (słyszysz wyłącznie sam klip, nigdy własnego głosu).',
        },
        {
          label: 'Strumień wirtualnego mikrofonu:',
          body: 'miksuje twój fizyczny mikrofon z aktywnymi klipami soundboardu i przesyła połączony sygnał do Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Każda aplikacja głosowa — Discord, Zoom, Microsoft Teams, Slack, FaceTime, OBS czy gry na macOS — widzi Soundpad Virtual Mic jako standardowy mikrofon systemowy.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Funkcja', 'Soundpad Virtual Mic', 'BlackHole (ręcznie)', 'Loopback'],
      compareRows: [
        ['Cena', 'Darmowy (MIT)', 'Darmowy (GPL)', 'Płatny ($99+)'],
        ['Wymaga Audio MIDI Setup', 'Nie — instalacja 1 kliknięciem', 'Tak (Multi-Output + Aggregate)', 'Nie'],
        ['Klawisze głośności macOS nadal działają', 'Tak', 'Wyłączone na urządzeniu Multi-Output', 'Tak'],
        ['Wbudowany soundboard + globalne skróty', 'Tak', 'Nie (tylko sterownik routingu)', 'Nie (tylko aplikacja routingu)'],
        ['Współistnieje z istniejącym BlackHole', 'Tak', '—', 'Tak'],
      ],
      ossHeading: 'Zbudowany na otwartych fundamentach',
      ossBody:
        'Soundpad Virtual Mic wywodzi się z BlackHole stworzonego przez Existential Audio i jest skompilowany pod własnym identyfikatorem sterownika, dzięki czemu nigdy nie koliduje z istniejącą instalacją BlackHole. Wszystko działa lokalnie na twoim Macu bez chmury, bez telemetrii i z minimalnym obciążeniem CPU.',
      faqHeading: 'Najczęściej zadawane pytania',
      faqs: [
        {
          q: 'Czy muszę osobno instalować BlackHole, aby używać Soundpad na Macu?',
          a: 'Nie. Soundpad zawiera własny dedykowany sterownik CoreAudio o nazwie Soundpad Virtual Mic, instalowany jednym kliknięciem prosto z aplikacji.',
        },
        {
          q: 'Czy Soundpad Virtual Mic koliduje z BlackHole 2ch lub Loopback?',
          a: 'Nie. Soundpad Virtual Mic używa własnego unikalnego identyfikatora pakietu sterownika i nazwy urządzenia, więc bez problemu działa równolegle z BlackHole, Loopback i narzędziami Rogue Amoeba.',
        },
        {
          q: 'Dlaczego dedykowany wirtualny mikrofon jest prostszy niż urządzenia Multi-Output?',
          a: 'Z surowym BlackHole trzeba zazwyczaj tworzyć urządzenia zagregowane i wielowyjściowe w Audio MIDI Setup, co blokuje klawisze głośności macOS i łatwo prowadzi do sprzężeń zwrotnych. Soundpad miksuje fizyczny mikrofon i klipy bezpośrednio w Rust z oddzielną regulacją głośności.',
        },
        {
          q: 'Jak odinstalować Soundpad Virtual Mic?',
          a: 'Możesz usunąć sterownik bezpośrednio z ustawień Soundpad albo usunąć /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver i zrestartować coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternatywa Soundpad na Mac — darmowy natywny soundboard',
      metaDescription:
        'Szukasz Soundpad na Mac? Darmowy, otwartoźródłowy i natywny soundboard dla macOS z wirtualnym mikrofonem, skrótami, playlistami i importem z YouTube.',
      keywords:
        'alternatywa soundpad mac, soundpad na maca, soundpad macos za darmo, najlepszy soundboard mac, zamiennik windows soundpad mac',
      breadcrumb: 'Alternatywa dla Soundpad na Mac',
      h1: 'Natywna darmowa alternatywa Soundpad dla Mac',
      lead: 'Użytkownicy Windows od lat polegają na Soundpad, by puszczać efekty dźwiękowe na czacie głosowym, ale wersja ze Steam nigdy nie ukazała się na macOS. Soundpad dla Mac przenosi ten sam błyskawiczny styl pracy natywnie na komputery Mac z Apple silicon i Intel — całkowicie za darmo.',
      articleHeadline: 'Najlepsza darmowa alternatywa Soundpad dla Mac (natywny soundboard macOS)',
      whyHeading: 'Dlaczego osoby przesiadające się z Windows Soundpad czują się jak u siebie',
      whyBullets: [
        {
          label: 'Zero zewnętrznych aplikacji do routingu audio:',
          body: 'sterownik wirtualnego mikrofonu instaluje się jednym kliknięciem bezpośrednio z Soundpad.',
        },
        {
          label: 'Globalne skróty klawiszowe wszędzie:',
          body: 'naciśnij skrót w grze, Discord, Zoom lub Microsoft Teams, aby natychmiast odtworzyć dowolny klip.',
        },
        {
          label: 'Dźwięk słyszysz i ty, i znajomi:',
          body: 'oddzielna głośność głośników i wirtualnego mikrofonu pozwala dostroić odsłuch bez ogłuszania kogokolwiek.',
        },
        {
          label: 'Playlisty, widoki ikon i listy oraz natychmiastowe wyszukiwanie:',
          body: 'porządkuj paczki memów, efekty do sesji RPG czy dżingle na stream tak wygodnie jak w natywnej aplikacji na Mac.',
        },
        {
          label: 'Bezstratne przycinanie i głośność dla każdego dźwięku:',
          body: 'skracaj wstępy i wyrównuj głośne klipy bez modyfikowania oryginalnych plików audio.',
        },
        {
          label: 'Import z plików i adresów URL:',
          body: 'obsługuje MP3, WAV, FLAC, M4A, OGG, AIFF, Opus oraz bezpośrednie linki przez yt-dlp.',
        },
      ],
      compareHeading: 'Jak Soundpad dla Mac wypada w porównaniu',
      compareHeaders: ['Możliwość', 'Soundpad dla Mac', 'Windows Soundpad (Steam)', 'Soundboardy Web / Nitro'],
      compareRows: [
        ['Działa natywnie na macOS', 'Tak (Apple silicon i Intel)', 'Nie (tylko Windows)', 'Tylko przeglądarka / Discord'],
        ['Cena i limit klipów', 'Darmowy, bez limitu klipów', 'Płatny (demo ma limit 10 dźwięków)', 'Subskrypcja / limity slotów'],
        ['Działa w Zoom, Microsoft Teams, Slack i grach', 'Tak (systemowy wirtualny mikrofon)', 'Tak (Windows)', 'Nie (tylko jedna aplikacja)'],
        ['Open source i praca offline', 'Tak (MIT)', 'Zamknięty kod', 'W chmurze'],
        ['Języki interfejsu', '40 języków', '~20 języków', 'Różnie'],
      ],
      faqHeading: 'Najczęściej zadawane pytania',
      faqs: [
        {
          q: 'Czy Steam Soundpad jest dostępny na Mac?',
          a: 'Nie. Leppsoft Soundpad ze Steam działa wyłącznie na Windows, ponieważ opiera się na mechanizmach audio Windows WASAPI. Soundpad dla Mac to niezależna, darmowa aplikacja open source zaprojektowana specjalnie dla macOS w oparciu o CoreAudio.',
        },
        {
          q: 'Czy Soundpad dla Mac ma limit dźwięków lub znak wodny wersji próbnej?',
          a: 'Nie. Soundpad dla Mac jest całkowicie darmowy na licencji MIT — bez limitu 10 dźwięków, bez subskrypcji, bez konta i bez reklam.',
        },
        {
          q: 'Czy mogę odtwarzać kilka nakładających się dźwięków jednocześnie?',
          a: 'Tak. W ustawieniach możesz przełączać się między zastępowaniem bieżącego klipu a równoczesnym nakładaniem wielu klipów.',
        },
        {
          q: 'Które aplikacje macOS działają z Soundpad dla Mac?',
          a: 'Każda aplikacja pozwalająca wybrać wejście mikrofonowe: Discord, Zoom, Microsoft Teams, Slack, Google Meet (w Safari, Chrome lub Firefox), FaceTime, OBS i gry na macOS.',
        },
      ],
    },
  },

  de: {
    ui: {
      homeBreadcrumb: 'Soundpad für Mac',
      downloadCtaPrefix: 'Soundpad laden',
      updatedLabel: 'Aktualisiert',
      discordMetaSuffix: 'Kostenlos & MIT Open Source · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Native Rust-Audio-Engine · Open-Source-CoreAudio-HAL-Treiber',
      alternativeMetaSuffix: 'MIT Open Source · Nativ in SwiftUI + Rust',
      relatedHeading: 'Weitere Anleitungen',
      homeCardTitle: 'Soundpad für Mac – Startseite',
      homeCardDesc: 'Alle Funktionen, Screenshots, 40 Sprachen und direkter Download.',
    },
    cards: {
      discord: {
        title: 'Discord Soundboard auf dem Mac',
        description: 'Schritt-für-Schritt-Einrichtung für Discord, Krisp-Fix und Schutz vor doppelter Stimme.',
      },
      virtualMic: {
        title: 'Integriertes virtuelles Mikrofon vs. BlackHole',
        description: 'Wie Soundpad Virtual Mic nativ unter macOS funktioniert und sauber neben BlackHole oder Loopback läuft.',
      },
      alternative: {
        title: 'Soundpad-Alternative für Mac',
        description: 'Native macOS-Alternative zu Windows Soundpad mit globalen Hotkeys, Playlists und ohne Kosten.',
      },
    },
    discord: {
      metaTitle: 'Discord Soundboard für Mac — Kostenlos ohne Nitro & BlackHole',
      metaDescription:
        'Kostenloses Discord Soundboard auf dem Mac mit Soundpad einrichten: virtuelles Mikrofon, Krisp-Rauschunterdrückung deaktivieren, Hotkeys und Echo vermeiden.',
      keywords:
        'discord soundboard mac, soundboard für discord macos, sounds über mikrofon abspielen discord mac, kostenloses soundboard mac, krisp soundboard problem',
      breadcrumb: 'Discord Soundboard auf dem Mac',
      h1: 'So richtest du ein kostenloses Discord Soundboard auf dem Mac ein',
      lead: 'Spiele unbegrenzt eigene MP3-, WAV-, FLAC-, M4A- und OGG-Sounds in jedem Discord-Sprachkanal auf macOS ab — mit globalen Hotkeys, ohne Nitro-Paywall und ohne separates BlackHole-Setup.',
      stepsHeading: 'Discord Schritt für Schritt einrichten',
      steps: [
        {
          title: 'Soundpad und das integrierte virtuelle Mikrofon installieren',
          body: 'Lade die neueste Soundpad-Version herunter, ziehe Soundpad.app in den Ordner „Programme“, starte die App und klicke im Banner für das virtuelle Mikrofon auf „Installieren“. macOS fragt einmalig nach deinem Passwort, um Soundpad Virtual Mic zu registrieren.',
        },
        {
          title: 'Dein physisches Mikrofon in Soundpad auswählen',
          body: 'Öffne die Soundpad-Einstellungen, prüfe, ob dein echtes Mikrofon (MacBook-Mikrofon, USB-Mikrofon oder Headset) für das Durchschleifen gewählt ist, und wähle Kopfhörer oder Lautsprecher für die lokale Wiedergabe.',
        },
        {
          title: 'Das Eingabegerät in Discord umstellen',
          body: 'Öffne in Discord Benutzereinstellungen → Sprach- & Videochat und stelle „Eingabegerät“ auf Soundpad Virtual Mic. Lass das „Ausgabegerät“ auf deinen normalen Kopfhörern oder Lautsprechern.',
        },
        {
          title: 'Krisp-Geräuschunterdrückung deaktivieren',
          body: 'Scrolle zu „Sprachverarbeitung“ und stelle „Geräuschunterdrückung“ von Krisp auf „Keine“. Krisp ist darauf trainiert, nur menschliche Sprache durchzulassen, und schneidet Musik, Airhorns und Meme-Clips aggressiv weg.',
        },
        {
          title: 'Bei Bedarf die Eingangsempfindlichkeit anpassen',
          body: 'Wenn leise Clips die Sprachaktivierung nicht auslösen, deaktiviere in Discord „Eingangsempfindlichkeit automatisch bestimmen“ und senke den Regler leicht ab — oder nutze Push-to-Talk.',
        },
      ],
      tipLabel: 'Tipp für Kopfhörer-Nutzer:',
      tipBody:
        'Soundpad trennt Lautsprecher- und virtuellen Mikrofonpegel automatisch, sodass Clips in deinen eigenen Ohren angenehm bleiben, während in Discord klarer, gleichmäßiger Sound ankommt.',
      clipsHeading: 'YouTube-Clips und lokale Audiodateien nutzen',
      clipsBody:
        'Ziehe lokale Dateien in Soundpad, importiere ganze Ordner oder füge einen Link von YouTube, SoundCloud, TikTok oder anderen von yt-dlp unterstützten Seiten ein, um Clips direkt in deiner Mediathek zu speichern. Mit dem integrierten Trimm-Editor kürzt du Intros oder Stille verlustfrei, bevor du einen Hotkey vergibst.',
      troubleHeading: 'Fehlerbehebung für Discord Soundboards',
      troubleHeaders: ['Problem', 'Wahrscheinliche Ursache', 'Lösung'],
      troubleRows: [
        [
          'Sounds sind für Freunde stumm oder abgehackt',
          'Discord Krisp filtert alles außer Sprache heraus',
          'Unter Sprach- & Videochat → Geräuschunterdrückung auf „Keine“ stellen',
        ],
        [
          'Freunde hören Sounds, aber nicht deine Stimme',
          'Mikrofon-Mix stummgeschaltet oder falsches physisches Mikrofon gewählt',
          'Mikrofon-Symbol in der Soundpad-Playerleiste prüfen und dein echtes Mikrofon in den Einstellungen wählen',
        ],
        [
          'Hotkeys funktionieren in Spielen nicht',
          'Berechtigung für Bedienungshilfen fehlt',
          'Soundpad in Systemeinstellungen → Datenschutz & Sicherheit → Bedienungshilfen aktivieren',
        ],
        [
          'Virtuelles Mikrofon fehlt in Discord',
          'CoreAudio nicht neu geladen oder Treiber nicht installiert',
          'Treiber in den Soundpad-Einstellungen installieren und Discord neu starten',
        ],
      ],
      faqHeading: 'Häufig gestellte Fragen',
      faqs: [
        {
          q: 'Warum schneidet Discord meine Soundboard-Audios ab?',
          a: 'Discord aktiviert standardmäßig die Krisp-Geräuschunterdrückung, die Musik, Memes und Soundeffekte als Hintergrundgeräusch einstuft und herausfiltert. Öffne Discord → Benutzereinstellungen → Sprach- & Videochat und stelle „Geräuschunterdrückung“ auf „Keine“.',
        },
        {
          q: 'Hören meine Freunde meine Stimme doppelt, wenn ich Soundpad in Discord nutze?',
          a: 'Nein. Soundpad mischt dein echtes Mikrofon und Soundeffekte in einen einzigen Soundpad Virtual Mic-Stream und hält das virtuelle Gerät von deinem Kopfhörerausgang fern — so entstehen weder Echo noch doppelte Stimmen.',
        },
        {
          q: 'Funktionieren globale Hotkeys auch in Vollbildspielen auf dem Mac?',
          a: 'Ja. Sobald du unter Systemeinstellungen → Datenschutz & Sicherheit → Bedienungshilfen die Freigabe erteilst, lösen deine Tastenkürzel Sounds auch dann aus, wenn Discord oder ein Spiel im Fokus ist.',
        },
        {
          q: 'Kann ich Soundpad in Discord ohne Nitro nutzen?',
          a: 'Ja. Soundpad sendet Sounds direkt über dein virtuelles Mikrofon, sodass du unbegrenzt eigene MP3-, WAV-, FLAC-, M4A- und OGG-Clips in jedem Sprachkanal oder Direktanruf ohne Nitro-Limits abspielen kannst.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuelles Mikrofon am Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Sounds über das Mikrofon auf macOS abspielen ohne Audio MIDI Setup oder kostenpflichtiges Loopback. So arbeitet Soundpad Virtual Mic neben BlackHole.',
      keywords:
        'virtuelles mikrofon mac, audio über mikrofon abspielen macos, soundpad virtual mic, blackhole alternative soundboard mac, macos virtuelles mikrofon discord zoom',
      breadcrumb: 'Virtuelles Mikrofon auf dem Mac',
      h1: 'Virtuelles Mikrofon auf dem Mac: Integriertes Routing vs. BlackHole',
      lead: 'macOS bringt von Haus aus kein virtuelles Mikrofon mit, um Soundeffekte in den Sprachchat einzuspeisen. Der integrierte CoreAudio-Treiber von Soundpad löst das mit einem Klick — ohne die macOS-Lautstärketasten zu deaktivieren oder mit BlackHole zu kollidieren.',
      articleHeadline: 'Virtuelles Mikrofon für Soundboards auf dem Mac: Soundpad Virtual Mic vs. BlackHole',
      howHeading: 'Wie Soundpad Audio unter macOS routet',
      howIntro:
        'Wenn du einen Soundclip in Soundpad abspielst, dekodiert die Rust-Audio-Engine die Datei in Echtzeit und erzeugt zwei unabhängige Streams:',
      howBullets: [
        {
          label: 'Lokaler Monitoring-Stream:',
          body: 'wird an deine ausgewählten Kopfhörer oder Lautsprecher ausgegeben (du hörst nur den Clip, niemals deine eigene Stimme).',
        },
        {
          label: 'Virtueller Mikrofon-Stream:',
          body: 'mischt dein physisches Mikrofon mit den aktiven Soundboard-Clips und schreibt das kombinierte Signal in Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Jede Sprach-App — Discord, Zoom, Microsoft Teams, Slack-Huddles, FaceTime, OBS oder macOS-Spiele — erkennt Soundpad Virtual Mic als reguläres Systemmikrofon.',
      compareHeading: 'Soundpad Virtual Mic vs. BlackHole vs. Loopback',
      compareHeaders: ['Funktion', 'Soundpad Virtual Mic', 'BlackHole (manuell)', 'Loopback'],
      compareRows: [
        ['Preis', 'Kostenlos (MIT)', 'Kostenlos (GPL)', 'Kostenpflichtig ($99+)'],
        ['Audio MIDI Setup erforderlich', 'Nein — 1-Klick-Installation', 'Ja (Gerät mit mehreren Ausgängen + Hauptgerät)', 'Nein'],
        ['macOS-Lautstärketasten funktionieren', 'Ja', 'Bei Multi-Output-Geräten deaktiviert', 'Ja'],
        ['Integriertes Soundboard + globale Hotkeys', 'Ja', 'Nein (nur Routing-Treiber)', 'Nein (nur Routing-App)'],
        ['Koexistiert mit vorhandenem BlackHole', 'Ja', '—', 'Ja'],
      ],
      ossHeading: 'Auf Open-Source-Grundlagen gebaut',
      ossBody:
        'Soundpad Virtual Mic basiert auf BlackHole von Existential Audio und wird mit eigener Treiber-Kennung kompiliert, sodass es niemals mit einer bestehenden BlackHole-Installation kollidiert. Alles läuft lokal auf deinem Mac ohne Cloud-Dienste, ohne Telemetrie und mit minimaler CPU-Last.',
      faqHeading: 'Häufig gestellte Fragen',
      faqs: [
        {
          q: 'Muss ich BlackHole separat installieren, um Soundpad auf dem Mac zu nutzen?',
          a: 'Nein. Soundpad bringt einen eigenen dedizierten CoreAudio-Treiber namens Soundpad Virtual Mic mit, der per Klick direkt aus der App installiert wird.',
        },
        {
          q: 'Kollidiert Soundpad Virtual Mic mit BlackHole 2ch oder Loopback?',
          a: 'Nein. Soundpad Virtual Mic verwendet eine eigene Bundle-ID und einen eigenen Gerätenamen, sodass es sauber neben BlackHole, Loopback oder Rogue-Amoeba-Geräten funktioniert.',
        },
        {
          q: 'Warum ist ein dediziertes virtuelles Soundboard-Mikrofon einfacher als Multi-Output-Geräte?',
          a: 'Mit reinem BlackHole musst du normalerweise Hauptgeräte und Geräte mit mehreren Ausgängen in Audio MIDI Setup anlegen, was die macOS-Lautstärketasten sperrt und schnell Rückkopplungen verursacht. Soundpad mischt echtes Mikrofon und Clips direkt in Rust mit getrennter Lautstärkeregelung.',
        },
        {
          q: 'Wie deinstalliere ich Soundpad Virtual Mic?',
          a: 'Du kannst den Treiber direkt in den Soundpad-Einstellungen entfernen oder /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver löschen und coreaudiod neu starten.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad-Alternative für Mac — Kostenlos, nativ & Open Source',
      metaDescription:
        'Suchst du Soundpad für Mac? Das kostenlose, native Open-Source-Soundboard für macOS mit virtuellem Mikrofon, Hotkeys, Playlists & YouTube-Import.',
      keywords:
        'soundpad alternative mac, soundpad für mac, soundpad macos kostenlos, bestes soundboard für mac, windows soundpad mac alternative',
      breadcrumb: 'Soundpad-Alternative für Mac',
      h1: 'Die native kostenlose Soundpad-Alternative für Mac',
      lead: 'Windows-Nutzer setzen seit Jahren auf Soundpad für Soundeffekte im Sprachchat, doch das Steam-Soundpad erschien nie für macOS. Soundpad für Mac bringt denselben sofortigen Workflow nativ auf Apple silicon- und Intel-Macs — komplett kostenlos.',
      articleHeadline: 'Beste kostenlose Soundpad-Alternative für Mac (natives macOS-Soundboard)',
      whyHeading: 'Warum Umsteiger von Windows Soundpad sich sofort zu Hause fühlen',
      whyBullets: [
        {
          label: 'Keine externen Audio-Routing-Apps:',
          body: 'Der Treiber für das virtuelle Mikrofon lässt sich mit einem Klick direkt in Soundpad installieren.',
        },
        {
          label: 'Globale Hotkeys überall:',
          body: 'Löse per Tastenkürzel direkt aus Spielen, Discord, Zoom oder Microsoft Teams sofort jeden beliebigen Clip aus.',
        },
        {
          label: 'Du und deine Freunde hört den Ton:',
          body: 'Getrennte Regler für Lautsprecher und virtuelles Mikrofon sorgen für angenehme Wiedergabe, ohne jemandem die Ohren wegzublasen.',
        },
        {
          label: 'Playlists, Symbol- & Listenansicht und Sofortsuche:',
          body: 'Sortiere Meme-Packs, Tabletop-RPG-Effekte oder Stream-Jingles so übersichtlich wie in einer nativen Mac-App.',
        },
        {
          label: 'Verlustfreies Trimmen & Lautstärke pro Sound:',
          body: 'Schneide Intros ab oder gleiche laute Clips an, ohne die Originaldateien zu verändern.',
        },
        {
          label: 'Import aus Dateien oder URLs:',
          body: 'Unterstützt MP3, WAV, FLAC, M4A, OGG, AIFF, Opus sowie direkte Links über yt-dlp.',
        },
      ],
      compareHeading: 'Soundpad für Mac im Vergleich',
      compareHeaders: ['Funktion', 'Soundpad für Mac', 'Windows Soundpad (Steam)', 'Web- / Nitro-Soundboards'],
      compareRows: [
        ['Läuft nativ auf macOS', 'Ja (Apple silicon & Intel)', 'Nein (nur Windows)', 'Nur Browser / Discord'],
        ['Preis & Clip-Limit', 'Kostenlos, unbegrenzte Clips', 'Kostenpflichtig (Demo: max. 10 Sounds)', 'Abo / Slot-Limits'],
        ['Funktioniert in Zoom, Microsoft Teams, Slack & Spielen', 'Ja (systemweites virtuelles Mikrofon)', 'Ja (Windows)', 'Nein (nur eine App)'],
        ['Open Source & offline', 'Ja (MIT)', 'Closed Source', 'Cloud-basiert'],
        ['Oberflächensprachen', '40 Sprachen', '~20 Sprachen', 'Variiert'],
      ],
      faqHeading: 'Häufig gestellte Fragen',
      faqs: [
        {
          q: 'Gibt es Steam Soundpad für den Mac?',
          a: 'Nein. Leppsoft Soundpad auf Steam läuft nur unter Windows, weil es auf Windows-WASAPI-Audio-Hooks basiert. Soundpad für Mac ist eine eigenständige, kostenlose Open-Source-App speziell für macOS auf Basis von CoreAudio.',
        },
        {
          q: 'Hat Soundpad für Mac ein Sound-Limit oder eine Testversion?',
          a: 'Nein. Soundpad für Mac ist unter der MIT-Lizenz vollständig kostenlos — kein 10-Sounds-Demo-Limit, kein Abo, kein Konto und keine Werbung.',
        },
        {
          q: 'Kann ich mehrere Sounds gleichzeitig überlappend abspielen?',
          a: 'Ja. In den Einstellungen kannst du zwischen dem Ersetzen des aktuellen Clips und dem gleichzeitigen Überlagern mehrerer Clips umschalten.',
        },
        {
          q: 'Welche macOS-Apps funktionieren mit Soundpad für Mac?',
          a: 'Jede App, in der du ein Mikrofon auswählen kannst: Discord, Zoom, Microsoft Teams, Slack, Google Meet (in Safari, Chrome oder Firefox), FaceTime, OBS und macOS-Spiele.',
        },
      ],
    },
  },

  fr: {
    ui: {
      homeBreadcrumb: 'Soundpad pour Mac',
      downloadCtaPrefix: 'Télécharger Soundpad',
      updatedLabel: 'Mis à jour',
      discordMetaSuffix: 'Gratuit & open source MIT · Apple silicon et Intel',
      virtualMicMetaSuffix: 'Moteur audio natif Rust · Pilote CoreAudio HAL open source',
      alternativeMetaSuffix: 'Open source MIT · Natif SwiftUI + Rust',
      relatedHeading: 'Guides associés',
      homeCardTitle: 'Accueil Soundpad pour Mac',
      homeCardDesc: 'Liste complète des fonctionnalités, captures d’écran, 40 langues et téléchargement direct.',
    },
    cards: {
      discord: {
        title: 'Soundboard Discord sur Mac',
        description: 'Configuration Discord pas à pas, désactivation de Krisp et prévention de la double voix.',
      },
      virtualMic: {
        title: 'Micro virtuel intégré vs BlackHole',
        description: 'Comment Soundpad Virtual Mic fonctionne nativement sur macOS et cohabite sans conflit avec BlackHole ou Loopback.',
      },
      alternative: {
        title: 'Alternative à Soundpad pour Mac',
        description: 'Alternative native macOS à Windows Soundpad avec raccourcis globaux, playlists et zéro frais.',
      },
    },
    discord: {
      metaTitle: 'Soundboard Discord sur Mac — Guide gratuit sans Nitro',
      metaDescription:
        'Installer un soundboard Discord gratuit sur Mac avec Soundpad : micro virtuel étape par étape, réglage Krisp, raccourcis globaux et prévention de l’écho.',
      keywords:
        'soundboard discord mac, soundboard gratuit discord macos, jouer son micro discord mac, configurer soundpad discord mac, krisp soundboard discord',
      breadcrumb: 'Soundboard Discord sur Mac',
      h1: 'Comment configurer un soundboard Discord gratuit sur Mac',
      lead: 'Jouez un nombre illimité de sons MP3, WAV, FLAC, M4A et OGG dans n’importe quel salon vocal Discord sur macOS — avec raccourcis globaux, sans abonnement Nitro et sans configuration séparée de BlackHole.',
      stepsHeading: 'Configuration de Discord étape par étape',
      steps: [
        {
          title: 'Installez Soundpad et le micro virtuel intégré',
          body: 'Téléchargez la dernière version de Soundpad, glissez Soundpad.app dans le dossier Applications, lancez l’app puis cliquez sur Installer dans la bannière du micro virtuel. macOS demande votre mot de passe une seule fois pour enregistrer Soundpad Virtual Mic.',
        },
        {
          title: 'Choisissez votre vrai micro dans Soundpad',
          body: 'Ouvrez les réglages de Soundpad, vérifiez que votre microphone physique (micro du MacBook, micro USB ou casque) est sélectionné pour le passage vocal, et choisissez votre casque ou vos haut-parleurs pour l’écoute locale.',
        },
        {
          title: 'Changez le périphérique d’entrée dans Discord',
          body: 'Dans Discord, ouvrez Paramètres utilisateur → Voix et vidéo et définissez Périphérique d’entrée sur Soundpad Virtual Mic. Laissez Périphérique de sortie sur votre casque ou vos haut-parleurs habituels.',
        },
        {
          title: 'Désactivez la suppression du bruit Krisp',
          body: 'Descendez jusqu’à Traitement de la voix et passez Suppression du bruit de Krisp à Aucune. Krisp est conçu pour ne garder que la voix humaine et coupe agressivement la musique, les klaxons et les mèmes.',
        },
        {
          title: 'Ajustez la sensibilité d’entrée si nécessaire',
          body: 'Si des clips discrets n’ouvrent pas la détection vocale, désactivez Déterminer automatiquement la sensibilité d’entrée dans Discord et baissez légèrement le curseur, ou utilisez le mode Appuyer-pour-parler.',
        },
      ],
      tipLabel: 'Astuce pour les utilisateurs de casque :',
      tipBody:
        'Soundpad sépare automatiquement le volume des haut-parleurs et celui du micro virtuel afin que les clips restent agréables dans vos oreilles tout en arrivant nets et équilibrés sur Discord.',
      clipsHeading: 'Utiliser des clips YouTube et des fichiers locaux',
      clipsBody:
        'Soundpad permet de glisser des fichiers locaux, d’importer des dossiers entiers ou de coller un lien YouTube, SoundCloud, TikTok ou d’autres sites pris en charge par yt-dlp pour enregistrer les clips directement dans votre bibliothèque. L’éditeur de découpe intégré retire intros et silences de façon non destructive avant d’assigner un raccourci.',
      troubleHeading: 'Dépannage du soundboard Discord',
      troubleHeaders: ['Symptôme', 'Cause probable', 'Solution'],
      troubleRows: [
        [
          'Les sons sont coupés ou hachés pour vos amis',
          'Krisp sur Discord filtre tout ce qui n’est pas de la voix',
          'Réglez Voix et vidéo → Suppression du bruit sur Aucune',
        ],
        [
          'Vos amis entendent les sons, mais pas votre voix',
          'Le mix micro est coupé ou le mauvais micro physique est sélectionné',
          'Vérifiez l’icône micro sur la barre de lecture Soundpad et choisissez votre micro physique dans les réglages',
        ],
        [
          'Les raccourcis ne se déclenchent pas en jeu',
          'Autorisation Accessibilité non accordée',
          'Activez Soundpad dans Réglages Système → Confidentialité et sécurité → Accessibilité',
        ],
        [
          'Le micro virtuel n’apparaît pas dans Discord',
          'CoreAudio non actualisé ou pilote non installé',
          'Installez le pilote depuis les réglages de Soundpad puis redémarrez Discord',
        ],
      ],
      faqHeading: 'Questions fréquentes',
      faqs: [
        {
          q: 'Pourquoi Discord coupe-t-il les sons de mon soundboard ?',
          a: 'Discord active par défaut la suppression du bruit Krisp, qui considère la musique, les mèmes et les bruitages comme du bruit ambiant et les filtre. Ouvrez Discord → Paramètres utilisateur → Voix et vidéo et mettez Suppression du bruit sur Aucune.',
        },
        {
          q: 'Mes amis entendent-ils ma voix en double avec Soundpad sur Discord ?',
          a: 'Non. Soundpad mixe votre vrai micro et vos effets sonores dans un seul flux Soundpad Virtual Mic et n’envoie pas ce périphérique virtuel dans votre casque, ce qui évite tout écho ou double voix.',
        },
        {
          q: 'Les raccourcis globaux fonctionnent-ils dans les jeux en plein écran sur Mac ?',
          a: 'Oui. Une fois l’autorisation accordée dans Réglages Système → Confidentialité et sécurité → Accessibilité, vos raccourcis déclenchent les sons même lorsque Discord ou un jeu est au premier plan.',
        },
        {
          q: 'Puis-je utiliser Soundpad sur Discord sans abonnement Nitro ?',
          a: 'Oui. Soundpad envoie les sons directement par votre micro virtuel, ce qui permet de jouer un nombre illimité de clips MP3, WAV, FLAC, M4A et OGG dans n’importe quel salon vocal ou appel privé sans limite Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Micro virtuel sur Mac : Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Diffusez des sons via votre micro sur macOS sans Audio MIDI Setup ni Loopback payant. Découvrez comment Soundpad Virtual Mic fonctionne avec BlackHole.',
      keywords:
        'micro virtuel mac, diffuser audio micro macos, soundpad virtual mic, alternative blackhole soundboard mac, micro virtuel discord zoom mac',
      breadcrumb: 'Micro virtuel sur Mac',
      h1: 'Micro virtuel sur Mac : routage intégré vs BlackHole',
      lead: 'macOS n’inclut aucun micro virtuel natif pour injecter des effets sonores dans un chat vocal. Le pilote CoreAudio intégré à Soundpad règle ce problème en un clic — sans bloquer les touches de volume macOS ni entrer en conflit avec BlackHole.',
      articleHeadline: 'Micro virtuel sur Mac pour soundboards : Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Comment Soundpad route l’audio sur macOS',
      howIntro:
        'Lorsque vous lancez un clip dans Soundpad, le moteur audio en Rust décode le fichier en temps réel et génère deux flux indépendants :',
      howBullets: [
        {
          label: 'Flux de retour local :',
          body: 'envoyé vers votre casque ou vos haut-parleurs (vous entendez uniquement le clip, jamais votre propre voix).',
        },
        {
          label: 'Flux du micro virtuel :',
          body: 'mixe votre microphone physique avec les clips actifs du soundboard et écrit le signal combiné dans Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Chaque application vocale — Discord, Zoom, Microsoft Teams, appels d’équipe Slack, FaceTime, OBS ou jeux macOS — voit Soundpad Virtual Mic comme un micro système standard.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Fonctionnalité', 'Soundpad Virtual Mic', 'BlackHole (manuel)', 'Loopback'],
      compareRows: [
        ['Prix', 'Gratuit (MIT)', 'Gratuit (GPL)', 'Payant ($99+)'],
        ['Nécessite Audio MIDI Setup', 'Non — installation en 1 clic', 'Oui (Périphérique à sorties multiples + agrégé)', 'Non'],
        ['Touches de volume macOS actives', 'Oui', 'Désactivées sur sortie multiple', 'Oui'],
        ['Soundboard intégré + raccourcis globaux', 'Oui', 'Non (pilote de routage uniquement)', 'Non (app de routage uniquement)'],
        ['Cohabite avec un BlackHole existant', 'Oui', '—', 'Oui'],
      ],
      ossHeading: 'Construit sur des bases open source',
      ossBody:
        'Soundpad Virtual Mic est dérivé de BlackHole par Existential Audio et compilé sous son propre identifiant de pilote afin de ne jamais entrer en conflit avec une installation existante de BlackHole. Tout tourne en local sur votre Mac sans cloud, sans télémétrie et avec une charge CPU minimale.',
      faqHeading: 'Questions fréquentes',
      faqs: [
        {
          q: 'Dois-je installer BlackHole séparément pour utiliser Soundpad sur Mac ?',
          a: 'Non. Soundpad intègre son propre pilote CoreAudio dédié, Soundpad Virtual Mic, qui s’installe en un clic directement depuis l’application.',
        },
        {
          q: 'Soundpad Virtual Mic entre-t-il en conflit avec BlackHole 2ch ou Loopback ?',
          a: 'Non. Soundpad Virtual Mic possède son propre identifiant de bundle et son propre nom de périphérique, lui permettant de coexister proprement avec BlackHole, Loopback et les outils Rogue Amoeba.',
        },
        {
          q: 'Pourquoi un micro virtuel dédié est-il plus simple que les sorties multiples ?',
          a: 'Avec BlackHole seul, il faut généralement configurer des périphériques agrégés et à sorties multiples dans Audio MIDI Setup, ce qui bloque les touches de volume macOS et crée facilement des boucles de larsen. Soundpad mixe votre vrai micro et vos clips directement en Rust avec des volumes séparés.',
        },
        {
          q: 'Comment désinstaller Soundpad Virtual Mic ?',
          a: 'Vous pouvez supprimer le pilote directement depuis les réglages de Soundpad ou effacer /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver puis redémarrer coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternative Soundpad pour Mac — Gratuit, natif & open source',
      metaDescription:
        'Vous cherchez Soundpad sur Mac ? Un soundboard macOS natif, gratuit et open source avec micro virtuel intégré, raccourcis globaux, playlists et YouTube.',
      keywords:
        'alternative soundpad mac, soundpad pour mac, soundpad macos gratuit, meilleur soundboard mac, equivalent windows soundpad mac',
      breadcrumb: 'Alternative à Soundpad pour Mac',
      h1: 'L’alternative native et gratuite à Soundpad pour Mac',
      lead: 'Les utilisateurs Windows comptent depuis longtemps sur Soundpad pour lancer des bruitages en vocal, mais la version Steam n’est jamais sortie sur macOS. Soundpad pour Mac apporte le même flux de travail instantané en natif sur Mac Apple silicon et Intel — gratuitement.',
      articleHeadline: 'Meilleure alternative gratuite à Soundpad pour Mac (soundboard macOS natif)',
      whyHeading: 'Pourquoi les habitués de Windows Soundpad s’y retrouvent immédiatement',
      whyBullets: [
        {
          label: 'Aucune application de routage audio externe :',
          body: 'le pilote de micro virtuel s’installe en un clic directement depuis Soundpad.',
        },
        {
          label: 'Raccourcis globaux partout :',
          body: 'appuyez sur un raccourci depuis un jeu, Discord, Zoom ou Microsoft Teams pour lancer n’importe quel clip instantanément.',
        },
        {
          label: 'Vous et vos amis entendez le son :',
          body: 'des volumes distincts pour vos haut-parleurs et le micro virtuel permettent d’ajuster l’écoute sans saturer les oreilles de personne.',
        },
        {
          label: 'Playlists, vues icônes ou liste et recherche instantanée :',
          body: 'organisez packs de mèmes, effets de jeu de rôle ou jingles de stream comme dans une véritable app Mac.',
        },
        {
          label: 'Découpe non destructive et volume par son :',
          body: 'coupez les intros ou équilibrez les clips trop forts sans modifier les fichiers audio d’origine.',
        },
        {
          label: 'Import depuis des fichiers ou des URL :',
          body: 'prend en charge MP3, WAV, FLAC, M4A, OGG, AIFF, Opus et les liens directs via yt-dlp.',
        },
      ],
      compareHeading: 'Comparatif de Soundpad pour Mac',
      compareHeaders: ['Capacité', 'Soundpad pour Mac', 'Windows Soundpad (Steam)', 'Soundboards Web / Nitro'],
      compareRows: [
        ['Fonctionne nativement sur macOS', 'Oui (Apple silicon et Intel)', 'Non (Windows uniquement)', 'Navigateur / Discord uniquement'],
        ['Prix et limite de clips', 'Gratuit, clips illimités', 'Payant (démo limitée à 10 sons)', 'Abonnement / slots limités'],
        ['Fonctionne dans Zoom, Microsoft Teams, Slack et les jeux', 'Oui (micro virtuel système)', 'Oui (Windows)', 'Non (une seule app)'],
        ['Open source et hors ligne', 'Oui (MIT)', 'Code fermé', 'Hébergé dans le cloud'],
        ['Langues de l’interface', '40 langues', '~20 langues', 'Variable'],
      ],
      faqHeading: 'Questions fréquentes',
      faqs: [
        {
          q: 'Soundpad sur Steam est-il disponible sur Mac ?',
          a: 'Non. Leppsoft Soundpad sur Steam fonctionne uniquement sur Windows car il repose sur les hooks audio Windows WASAPI. Soundpad pour Mac est une application macOS indépendante, gratuite et open source bâtie spécifiquement autour de CoreAudio.',
        },
        {
          q: 'Soundpad pour Mac impose-t-il une limite de sons ou une version d’essai ?',
          a: 'Non. Soundpad pour Mac est entièrement gratuit sous licence MIT — aucune limite de 10 sons, aucun abonnement, aucun compte et aucune publicité.',
        },
        {
          q: 'Puis-je jouer plusieurs sons en même temps en les superposant ?',
          a: 'Oui. Vous pouvez choisir dans les réglages de remplacer le clip en cours ou de superposer plusieurs clips simultanément.',
        },
        {
          q: 'Quelles apps macOS fonctionnent avec Soundpad pour Mac ?',
          a: 'Toute application qui permet de choisir un microphone : Discord, Zoom, Microsoft Teams, Slack, Google Meet (dans Safari, Chrome ou Firefox), FaceTime, OBS et les jeux macOS.',
        },
      ],
    },
  },

  es: {
    ui: {
      homeBreadcrumb: 'Soundpad para Mac',
      downloadCtaPrefix: 'Descargar Soundpad',
      updatedLabel: 'Actualizado',
      discordMetaSuffix: 'Gratis y código abierto MIT · Apple silicon e Intel',
      virtualMicMetaSuffix: 'Motor de audio nativo en Rust · Driver CoreAudio HAL abierto',
      alternativeMetaSuffix: 'Código abierto MIT · Nativo en SwiftUI + Rust',
      relatedHeading: 'Guías relacionadas',
      homeCardTitle: 'Inicio de Soundpad para Mac',
      homeCardDesc: 'Lista completa de funciones, capturas, 40 idiomas y descarga directa.',
    },
    cards: {
      discord: {
        title: 'Soundboard para Discord en Mac',
        description: 'Configuración paso a paso en Discord, ajuste de supresión Krisp y cómo evitar el eco de voz.',
      },
      virtualMic: {
        title: 'Micrófono virtual integrado vs BlackHole',
        description: 'Cómo funciona Soundpad Virtual Mic de forma nativa en macOS y convive sin conflictos con BlackHole o Loopback.',
      },
      alternative: {
        title: 'Alternativa a Soundpad para Mac',
        description: 'Alternativa nativa en macOS a Windows Soundpad con atajos globales, listas y sin coste.',
      },
    },
    discord: {
      metaTitle: 'Soundboard para Discord en Mac — Guía gratis sin Nitro',
      metaDescription:
        'Configura un soundboard gratis para Discord en Mac con Soundpad: micrófono virtual paso a paso, desactivar Krisp, atajos globales y evitar eco.',
      keywords:
        'soundboard discord mac, soundboard gratis macos discord, reproducir sonido microfono discord mac, configurar soundpad discord mac, krisp soundboard discord',
      breadcrumb: 'Soundboard para Discord en Mac',
      h1: 'Cómo configurar un soundboard gratis para Discord en Mac',
      lead: 'Reproduce audios MP3, WAV, FLAC, M4A y OGG sin límite en cualquier canal de voz de Discord en macOS — con atajos globales, sin pagar Nitro y sin configurar BlackHole aparte.',
      stepsHeading: 'Configuración paso a paso en Discord',
      steps: [
        {
          title: 'Instala Soundpad y el micrófono virtual integrado',
          body: 'Descarga la última versión de Soundpad, arrastra Soundpad.app a la carpeta Aplicaciones, ábrela y haz clic en Instalar en el aviso del micrófono virtual. macOS pedirá tu contraseña una sola vez para registrar Soundpad Virtual Mic.',
        },
        {
          title: 'Elige tu micrófono real dentro de Soundpad',
          body: 'Abre los ajustes de Soundpad, confirma que tu micrófono físico (micrófono del MacBook, micro USB o auriculares) esté seleccionado para pasar tu voz, y elige tus auriculares o altavoces para la escucha local.',
        },
        {
          title: 'Cambia el dispositivo de entrada en Discord',
          body: 'En Discord, abre Ajustes de usuario → Voz y vídeo y selecciona Soundpad Virtual Mic como Dispositivo de entrada. Mantén tu Dispositivo de salida habitual en tus auriculares o altavoces.',
        },
        {
          title: 'Desactiva la supresión de ruido Krisp',
          body: 'Baja hasta Procesamiento de voz y cambia Supresión de ruido de Krisp a Ninguno. Krisp está entrenado para dejar pasar solo voz humana y recorta de forma agresiva música, bocinas y memes.',
        },
        {
          title: 'Ajusta la sensibilidad de entrada si hace falta',
          body: 'Si los clips suaves no abren la puerta de voz, desactiva Determinar automáticamente la sensibilidad de entrada en Discord y baja ligeramente el deslizador, o usa Pulsar para hablar.',
        },
      ],
      tipLabel: 'Consejo para usuarios con auriculares:',
      tipBody:
        'Soundpad separa automáticamente el volumen de tus altavoces y el del micrófono virtual, así que puedes oír los clips a un nivel cómodo mientras envías un audio nítido y constante a Discord.',
      clipsHeading: 'Usar clips de YouTube y archivos locales',
      clipsBody:
        'En Soundpad puedes arrastrar archivos locales, importar carpetas enteras o pegar un enlace de YouTube, SoundCloud, TikTok u otros sitios compatibles con yt-dlp para guardar clips directo en tu biblioteca. El editor de recorte integrado elimina intros o silencios sin modificar el archivo original antes de asignar un atajo.',
      troubleHeading: 'Solución de problemas del soundboard en Discord',
      troubleHeaders: ['Síntoma', 'Causa probable', 'Solución'],
      troubleRows: [
        [
          'Tus amigos oyen los sonidos cortados o silenciados',
          'Krisp en Discord está filtrando el audio que no es voz',
          'Ve a Voz y vídeo → Supresión de ruido y selecciona Ninguno',
        ],
        [
          'Tus amigos oyen los sonidos, pero no tu voz',
          'La mezcla del micrófono está silenciada o elegiste otro micro físico',
          'Revisa el icono del micrófono en la barra de Soundpad y elige tu micrófono físico en Ajustes',
        ],
        [
          'Los atajos no funcionan dentro de juegos',
          'Falta el permiso de Accesibilidad en macOS',
          'Activa Soundpad en Ajustes del Sistema → Privacidad y seguridad → Accesibilidad',
        ],
        [
          'El micrófono virtual no aparece en Discord',
          'CoreAudio no se actualizó o falta instalar el controlador',
          'Instala el controlador desde los ajustes de Soundpad y reinicia Discord',
        ],
      ],
      faqHeading: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Por qué Discord corta el audio de mi soundboard?',
          a: 'Discord activa por defecto la supresión de ruido Krisp, que interpreta la música, los memes y los efectos como ruido de fondo y los elimina. Abre Discord → Ajustes de usuario → Voz y vídeo y cambia Supresión de ruido a Ninguno.',
        },
        {
          q: '¿Mis amigos escuchan mi voz duplicada al usar Soundpad en Discord?',
          a: 'No. Soundpad mezcla tu micrófono real y los efectos en una única señal Soundpad Virtual Mic y mantiene el dispositivo virtual fuera de tus auriculares locales, evitando eco y voz doble.',
        },
        {
          q: '¿Funcionan los atajos globales en juegos a pantalla completa en Mac?',
          a: 'Sí. Una vez concedido el permiso en Ajustes del Sistema → Privacidad y seguridad → Accesibilidad, tus atajos disparan sonidos incluso cuando Discord o un juego tiene el foco.',
        },
        {
          q: '¿Puedo usar Soundpad en Discord sin comprar Nitro?',
          a: 'Sí. Soundpad envía el sonido directamente por tu micrófono virtual, así que puedes reproducir clips ilimitados MP3, WAV, FLAC, M4A y OGG en cualquier canal de voz o llamada privada sin límites de Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Micrófono virtual en Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Reproduce sonidos por tu micrófono en macOS sin Audio MIDI Setup ni Loopback de pago. Descubre cómo Soundpad Virtual Mic convive con BlackHole.',
      keywords:
        'microfono virtual mac, reproducir audio por microfono macos, soundpad virtual mic, alternativa blackhole soundboard mac, microfono virtual discord zoom mac',
      breadcrumb: 'Micrófono virtual en Mac',
      h1: 'Micrófono virtual en Mac: enrutado integrado vs BlackHole',
      lead: 'macOS no incluye un micrófono virtual de serie para inyectar efectos de sonido en llamadas de voz. El controlador CoreAudio integrado en Soundpad lo resuelve con un clic — sin desactivar las teclas de volumen de macOS ni chocar con BlackHole.',
      articleHeadline: 'Micrófono virtual en Mac para soundboards: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Cómo enruta el audio Soundpad en macOS',
      howIntro:
        'Cuando reproduces un clip en Soundpad, el motor de audio en Rust decodifica el archivo en tiempo real y genera dos flujos independientes:',
      howBullets: [
        {
          label: 'Flujo de monitorización local:',
          body: 'se reproduce en tus auriculares o altavoces elegidos (solo escuchas el clip, nunca tu propia voz).',
        },
        {
          label: 'Flujo del micrófono virtual:',
          body: 'mezcla tu micrófono físico con los clips activos del soundboard y escribe la señal combinada en Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Cualquier app de voz —Discord, Zoom, Microsoft Teams, juntas de Slack, FaceTime, OBS o juegos de macOS— detecta Soundpad Virtual Mic como un micrófono del sistema estándar.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Característica', 'Soundpad Virtual Mic', 'BlackHole (manual)', 'Loopback'],
      compareRows: [
        ['Precio', 'Gratis (MIT)', 'Gratis (GPL)', 'De pago ($99+)'],
        ['Requiere Audio MIDI Setup', 'No — instalación en 1 clic', 'Sí (Salida múltiple + Dispositivo agregado)', 'No'],
        ['Teclas de volumen de macOS activas', 'Sí', 'Desactivadas en salida múltiple', 'Sí'],
        ['Soundboard integrado + atajos globales', 'Sí', 'No (solo driver de enrutado)', 'No (solo app de enrutado)'],
        ['Convive con un BlackHole existente', 'Sí', '—', 'Sí'],
      ],
      ossHeading: 'Construido sobre bases de código abierto',
      ossBody:
        'Soundpad Virtual Mic deriva de BlackHole de Existential Audio y está compilado con su propio identificador de controlador para no colisionar nunca con una instalación previa de BlackHole. Todo corre en local en tu Mac, sin servicios en la nube, sin telemetría y con un uso mínimo de CPU.',
      faqHeading: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Necesito instalar BlackHole aparte para usar Soundpad en Mac?',
          a: 'No. Soundpad incluye su propio controlador CoreAudio dedicado llamado Soundpad Virtual Mic, que se instala en un clic desde dentro de la app.',
        },
        {
          q: '¿Soundpad Virtual Mic entra en conflicto con BlackHole 2ch o Loopback?',
          a: 'No. Soundpad Virtual Mic usa su propio identificador de paquete y nombre de dispositivo, por lo que convive sin problemas junto a BlackHole, Loopback o dispositivos de Rogue Amoeba.',
        },
        {
          q: '¿Por qué es más sencillo un micrófono virtual dedicado que los dispositivos de salida múltiple?',
          a: 'Con BlackHole puro suele tocar crear dispositivos agregados y de salida múltiple en Audio MIDI Setup, lo que desactiva las teclas de volumen de macOS y facilita bucles de retroalimentación. Soundpad mezcla tu micro real y tus clips directamente en Rust con volúmenes independientes.',
        },
        {
          q: '¿Cómo desinstalo Soundpad Virtual Mic?',
          a: 'Puedes eliminar el controlador desde los ajustes de Soundpad o borrar /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver y reiniciar coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternativa a Soundpad para Mac — Gratis, nativo y abierto',
      metaDescription:
        '¿Buscas Soundpad para Mac? Un soundboard nativo, gratis y open source para macOS con micrófono virtual integrado, atajos, listas e importación de YouTube.',
      keywords:
        'alternativa soundpad mac, soundpad para mac, soundpad macos gratis, mejor soundboard para mac, equivalente windows soundpad mac',
      breadcrumb: 'Alternativa a Soundpad para Mac',
      h1: 'La alternativa nativa y gratis a Soundpad para Mac',
      lead: 'Quienes usan Windows llevan años usando Soundpad para lanzar efectos en el chat de voz, pero la versión de Steam nunca llegó a macOS. Soundpad para Mac trae ese mismo flujo instantáneo de forma nativa a Macs con Apple silicon e Intel — completamente gratis.',
      articleHeadline: 'Mejor alternativa gratis a Soundpad para Mac (soundboard nativo para macOS)',
      whyHeading: 'Por qué quienes vienen de Windows Soundpad se sienten como en casa',
      whyBullets: [
        {
          label: 'Cero apps externas de enrutado de audio:',
          body: 'el controlador de micrófono virtual se instala en un clic directamente desde Soundpad.',
        },
        {
          label: 'Atajos globales en cualquier app:',
          body: 'pulsa un atajo desde juegos, Discord, Zoom o Microsoft Teams para disparar cualquier clip al instante.',
        },
        {
          label: 'Tanto tú como tus amigos oís el audio:',
          body: 'controles separados de altavoces y micrófono virtual permiten ajustar la reproducción sin saturar los oídos de nadie.',
        },
        {
          label: 'Listas, vistas de iconos o lista y búsqueda al instante:',
          body: 'organiza packs de memes, efectos de rol de mesa o cortinillas de stream como en una app nativa de Mac.',
        },
        {
          label: 'Recorte no destructivo y volumen por sonido:',
          body: 'corta intros o equilibra clips demasiado altos sin alterar los archivos de audio originales.',
        },
        {
          label: 'Importación desde archivos o enlaces:',
          body: 'compatible con MP3, WAV, FLAC, M4A, OGG, AIFF, Opus y enlaces directos mediante yt-dlp.',
        },
      ],
      compareHeading: 'Cómo se compara Soundpad para Mac',
      compareHeaders: ['Capacidad', 'Soundpad para Mac', 'Windows Soundpad (Steam)', 'Soundboards Web / Nitro'],
      compareRows: [
        ['Funciona de forma nativa en macOS', 'Sí (Apple silicon e Intel)', 'No (solo Windows)', 'Solo navegador / Discord'],
        ['Precio y límite de clips', 'Gratis, clips ilimitados', 'De pago (demo limitada a 10 sonidos)', 'Suscripción / límite de espacios'],
        ['Funciona en Zoom, Microsoft Teams, Slack y juegos', 'Sí (micrófono virtual del sistema)', 'Sí (Windows)', 'No (solo una aplicación)'],
        ['Código abierto y sin conexión', 'Sí (MIT)', 'Código cerrado', 'En la nube'],
        ['Idiomas de interfaz', '40 idiomas', '~20 idiomas', 'Varía'],
      ],
      faqHeading: 'Preguntas frecuentes',
      faqs: [
        {
          q: '¿Está disponible Steam Soundpad para Mac?',
          a: 'No. Leppsoft Soundpad en Steam solo existe para Windows porque depende de ganchos de audio WASAPI de Windows. Soundpad para Mac es una app independiente, gratuita y de código abierto diseñada específicamente para macOS sobre CoreAudio.',
        },
        {
          q: '¿Tiene Soundpad para Mac límite de sonidos o versión de prueba?',
          a: 'No. Soundpad para Mac es totalmente gratis bajo licencia MIT: sin límite demo de 10 sonidos, sin suscripciones, sin cuenta y sin anuncios.',
        },
        {
          q: '¿Puedo reproducir varios sonidos superpuestos a la vez?',
          a: 'Sí. En Ajustes puedes alternar entre reemplazar el clip actual o superponer varios clips de forma simultánea.',
        },
        {
          q: '¿Qué aplicaciones de macOS funcionan con Soundpad para Mac?',
          a: 'Cualquier app que permita elegir entrada de micrófono: Discord, Zoom, Microsoft Teams, Slack, Google Meet (en Safari, Chrome o Firefox), FaceTime, OBS y juegos de macOS.',
        },
      ],
    },
  },

  it: {
    ui: {
      homeBreadcrumb: 'Soundpad per Mac',
      downloadCtaPrefix: 'Scarica Soundpad',
      updatedLabel: 'Aggiornato',
      discordMetaSuffix: 'Gratis e open source MIT · Apple silicon e Intel',
      virtualMicMetaSuffix: 'Motore audio nativo in Rust · Driver CoreAudio HAL open source',
      alternativeMetaSuffix: 'Open source MIT · Nativo SwiftUI + Rust',
      relatedHeading: 'Guide correlate',
      homeCardTitle: 'Home di Soundpad per Mac',
      homeCardDesc: 'Elenco completo delle funzioni, screenshot, 40 lingue e download diretto.',
    },
    cards: {
      discord: {
        title: 'Soundboard Discord su Mac',
        description: 'Configurazione Discord passo passo, fix per Krisp e come evitare l’eco della doppia voce.',
      },
      virtualMic: {
        title: 'Microfono virtuale integrato vs BlackHole',
        description: 'Come funziona Soundpad Virtual Mic nativamente su macOS e convive senza conflitti con BlackHole o Loopback.',
      },
      alternative: {
        title: 'Alternativa a Soundpad per Mac',
        description: 'Alternativa nativa macOS a Windows Soundpad con scorciatoie globali, playlist e zero costi.',
      },
    },
    discord: {
      metaTitle: 'Soundboard Discord per Mac — Guida gratis senza Nitro',
      metaDescription:
        'Come configurare una soundboard Discord gratis su Mac con Soundpad: microfono virtuale passo passo, fix Krisp, scorciatoie globali e zero eco.',
      keywords:
        'soundboard discord mac, soundboard gratis macos discord, riprodurre suoni microfono discord mac, configurare soundpad discord mac, krisp soundboard fix',
      breadcrumb: 'Soundboard Discord su Mac',
      h1: 'Come configurare una soundboard Discord gratuita su Mac',
      lead: 'Riproduci clip MP3, WAV, FLAC, M4A e OGG senza limiti in qualsiasi canale vocale Discord su macOS — con scorciatoie globali, zero abbonamenti Nitro e senza configurare BlackHole separatamente.',
      stepsHeading: 'Configurazione di Discord passo passo',
      steps: [
        {
          title: 'Installa Soundpad e il microfono virtuale integrato',
          body: 'Scarica l’ultima versione di Soundpad, sposta Soundpad.app nella cartella Applicazioni, avviala e fai clic su Installa nel banner del microfono virtuale. macOS chiede la password una sola volta per registrare Soundpad Virtual Mic.',
        },
        {
          title: 'Seleziona il tuo microfono fisico in Soundpad',
          body: 'Apri le impostazioni di Soundpad, verifica che il tuo microfono reale (microfono del MacBook, microfono USB o cuffie) sia selezionato per il passthrough vocale e scegli cuffie o altoparlanti per l’ascolto locale.',
        },
        {
          title: 'Cambia il dispositivo di input in Discord',
          body: 'In Discord, apri Impostazioni utente → Voce e video e imposta Dispositivo di input su Soundpad Virtual Mic. Lascia Dispositivo di output sulle tue normali cuffie o altoparlanti.',
        },
        {
          title: 'Disattiva la soppressione del rumore Krisp',
          body: 'Scorri fino a Elaborazione della voce e cambia Soppressione del rumore da Krisp a Nessuna. Krisp è addestrato a mantenere solo la voce umana e taglia in modo aggressivo musica, trombe e clip meme.',
        },
        {
          title: 'Regola la sensibilità di input se necessario',
          body: 'Se i clip più bassi non aprono il gate vocale, disattiva Determina automaticamente la sensibilità di input in Discord e abbassa leggermente il cursore, oppure usa Push-to-Talk.',
        },
      ],
      tipLabel: 'Consiglio per chi usa le cuffie:',
      tipBody:
        'Soundpad separa automaticamente il volume degli altoparlanti da quello del microfono virtuale, così puoi sentire i clip a un volume confortevole mentre invii a Discord un audio nitido e costante.',
      clipsHeading: 'Usare clip da YouTube e file audio locali',
      clipsBody:
        'Con Soundpad puoi trascinare file locali, importare intere cartelle o incollare un link da YouTube, SoundCloud, TikTok o altri siti supportati da yt-dlp per salvare i clip direttamente nella libreria. L’editor di taglio integrato rimuove intro e silenzi in modo non distruttivo prima di assegnare una scorciatoia.',
      troubleHeading: 'Risoluzione dei problemi della soundboard su Discord',
      troubleHeaders: ['Sintomo', 'Causa probabile', 'Soluzione'],
      troubleRows: [
        [
          'Gli amici sentono i suoni muti o a scatti',
          'Krisp su Discord filtra l’audio diverso dalla voce',
          'Vai in Voce e video → Soppressione del rumore e imposta Nessuna',
        ],
        [
          'Gli amici sentono i suoni ma non la tua voce',
          'Mix del microfono disattivato o microfono fisico errato',
          'Controlla l’icona del microfono sulla barra di Soundpad e seleziona il tuo microfono fisico nelle impostazioni',
        ],
        [
          'Le scorciatoie non funzionano dentro i giochi',
          'Permesso di Accessibilità non concesso',
          'Abilita Soundpad in Impostazioni di Sistema → Privacy e sicurezza → Accessibilità',
        ],
        [
          'Il microfono virtuale manca su Discord',
          'CoreAudio non aggiornato o driver non installato',
          'Installa il driver dalle impostazioni di Soundpad e riavvia Discord',
        ],
      ],
      faqHeading: 'Domande frequenti',
      faqs: [
        {
          q: 'Perché Discord taglia l’audio della mia soundboard?',
          a: 'Discord attiva di default la soppressione del rumore Krisp, che tratta musica, meme ed effetti sonori come rumore di fondo e li elimina. Apri Discord → Impostazioni utente → Voce e video e imposta Soppressione del rumore su Nessuna.',
        },
        {
          q: 'I miei amici sentono la mia voce doppia usando Soundpad su Discord?',
          a: 'No. Soundpad miscela il tuo microfono reale e gli effetti sonori in un unico flusso Soundpad Virtual Mic e tiene il dispositivo virtuale fuori dalle cuffie locali, evitando eco e doppia voce.',
        },
        {
          q: 'Le scorciatoie globali funzionano nei giochi a schermo intero su Mac?',
          a: 'Sì. Dopo aver concesso il permesso in Impostazioni di Sistema → Privacy e sicurezza → Accessibilità, le tue scorciatoie avviano i suoni anche quando Discord o un gioco è in primo piano.',
        },
        {
          q: 'Posso usare Soundpad su Discord senza abbonamento Nitro?',
          a: 'Sì. Soundpad invia i suoni direttamente tramite il microfono virtuale, permettendoti di riprodurre clip illimitati MP3, WAV, FLAC, M4A e OGG in qualsiasi canale vocale o chiamata privata senza limiti Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Microfono virtuale su Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Riproduci suoni dal microfono su macOS senza Audio MIDI Setup né Loopback a pagamento. Scopri come Soundpad Virtual Mic lavora accanto a BlackHole.',
      keywords:
        'microfono virtuale mac, riprodurre audio nel microfono macos, soundpad virtual mic, alternativa blackhole soundboard mac, microfono virtuale discord zoom mac',
      breadcrumb: 'Microfono virtuale su Mac',
      h1: 'Microfono virtuale su Mac: routing integrato vs BlackHole',
      lead: 'macOS non include un microfono virtuale predefinito per inserire effetti sonori nelle chat vocali. Il driver CoreAudio integrato in Soundpad risolve il problema con un clic — senza bloccare i tasti volume di macOS né entrare in conflitto con BlackHole.',
      articleHeadline: 'Microfono virtuale su Mac per soundboard: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Come Soundpad instrada l’audio su macOS',
      howIntro:
        'Quando avvii un clip audio in Soundpad, il motore audio in Rust decodifica il file in tempo reale e invia due flussi indipendenti:',
      howBullets: [
        {
          label: 'Flusso di monitoraggio locale:',
          body: 'inviato alle cuffie o agli altoparlanti scelti (ascolti solo il clip, mai la tua voce).',
        },
        {
          label: 'Flusso del microfono virtuale:',
          body: 'miscela il microfono fisico con i clip attivi della soundboard e scrive il segnale combinato in Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Ogni app vocale — Discord, Zoom, Microsoft Teams, Slack, FaceTime, OBS o i giochi per macOS — vede Soundpad Virtual Mic come un normale microfono di sistema.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Funzione', 'Soundpad Virtual Mic', 'BlackHole (manuale)', 'Loopback'],
      compareRows: [
        ['Prezzo', 'Gratis (MIT)', 'Gratis (GPL)', 'A pagamento ($99+)'],
        ['Richiede Audio MIDI Setup', 'No — installazione in 1 clic', 'Sì (Dispositivo con uscite multiple + combinato)', 'No'],
        ['Tasti volume macOS funzionanti', 'Sì', 'Disattivati su uscita multipla', 'Sì'],
        ['Soundboard integrata + scorciatoie globali', 'Sì', 'No (solo driver di routing)', 'No (solo app di routing)'],
        ['Convive con BlackHole già installato', 'Sì', '—', 'Sì'],
      ],
      ossHeading: 'Costruito su basi open source',
      ossBody:
        'Soundpad Virtual Mic deriva da BlackHole di Existential Audio ed è compilato con un proprio identificatore di driver, così non collide mai con un’installazione esistente di BlackHole. Tutto gira in locale sul tuo Mac senza servizi cloud, zero telemetria e consumo CPU minimo.',
      faqHeading: 'Domande frequenti',
      faqs: [
        {
          q: 'Devo installare BlackHole separatamente per usare Soundpad su Mac?',
          a: 'No. Soundpad integra il proprio driver CoreAudio dedicato chiamato Soundpad Virtual Mic, installabile con un clic direttamente dall’app.',
        },
        {
          q: 'Soundpad Virtual Mic entra in conflitto con BlackHole 2ch o Loopback?',
          a: 'No. Soundpad Virtual Mic utilizza un identificatore bundle e un nome dispositivo univoci, quindi convive senza problemi con BlackHole, Loopback e i dispositivi Rogue Amoeba.',
        },
        {
          q: 'Perché un microfono virtuale dedicato è più semplice dei dispositivi con uscite multiple?',
          a: 'Con il solo BlackHole occorre configurare dispositivi combinati e con uscite multiple in Audio MIDI Setup, perdendo i tasti volume di macOS e rischiando loop di feedback. Soundpad miscela microfono fisico e clip direttamente in Rust con volumi separati.',
        },
        {
          q: 'Come si disinstalla Soundpad Virtual Mic?',
          a: 'Puoi rimuovere il driver direttamente dalle impostazioni di Soundpad oppure eliminare /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver e riavviare coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternativa a Soundpad per Mac — Gratis, nativa e open source',
      metaDescription:
        'Cerchi Soundpad per Mac? Una soundboard macOS nativa, gratis e open source con microfono virtuale integrato, scorciatoie, playlist e importazione YouTube.',
      keywords:
        'alternativa soundpad mac, soundpad per mac, soundpad macos gratis, miglior soundboard per mac, equivalente windows soundpad mac',
      breadcrumb: 'Alternativa a Soundpad per Mac',
      h1: 'L’alternativa nativa e gratuita a Soundpad per Mac',
      lead: 'Chi usa Windows si affida da anni a Soundpad per lanciare effetti sonori in chat vocale, ma la versione su Steam non è mai arrivata su macOS. Soundpad per Mac porta lo stesso flusso immediato in modo nativo sui Mac Apple silicon e Intel — gratis.',
      articleHeadline: 'Migliore alternativa gratuita a Soundpad per Mac (soundboard macOS nativa)',
      whyHeading: 'Perché chi passa da Windows Soundpad si sente subito a casa',
      whyBullets: [
        {
          label: 'Nessuna app esterna di routing audio:',
          body: 'il driver del microfono virtuale si installa con un clic direttamente dentro Soundpad.',
        },
        {
          label: 'Scorciatoie globali ovunque:',
          body: 'premi una scorciatoia mentre sei in gioco, su Discord, Zoom o Microsoft Teams per attivare qualsiasi clip all’istante.',
        },
        {
          label: 'Sia tu che i tuoi amici sentite l’audio:',
          body: 'volumi separati per altoparlanti e microfono virtuale permettono di regolare l’ascolto senza assordare nessuno.',
        },
        {
          label: 'Playlist, viste a icone o elenco e ricerca istantanea:',
          body: 'organizza pacchetti meme, effetti per giochi di ruolo da tavolo o stinger da stream come in una vera app Mac.',
        },
        {
          label: 'Taglio non distruttivo e volume per singolo suono:',
          body: 'taglia le intro o bilancia i clip troppo forti senza modificare i file audio originali.',
        },
        {
          label: 'Importazione da file o URL:',
          body: 'supporta MP3, WAV, FLAC, M4A, OGG, AIFF, Opus e link diretti tramite yt-dlp.',
        },
      ],
      compareHeading: 'Soundpad per Mac a confronto',
      compareHeaders: ['Funzionalità', 'Soundpad per Mac', 'Windows Soundpad (Steam)', 'Soundboard Web / Nitro'],
      compareRows: [
        ['Gira nativamente su macOS', 'Sì (Apple silicon e Intel)', 'No (solo Windows)', 'Solo browser / Discord'],
        ['Prezzo e limite di clip', 'Gratis, clip illimitati', 'A pagamento (demo max 10 suoni)', 'Abbonamento / limiti slot'],
        ['Funziona in Zoom, Microsoft Teams, Slack e giochi', 'Sì (microfono virtuale di sistema)', 'Sì (Windows)', 'No (una sola app)'],
        ['Open source e offline', 'Sì (MIT)', 'Codice chiuso', 'In cloud'],
        ['Lingue dell’interfaccia', '40 lingue', '~20 lingue', 'Variabile'],
      ],
      faqHeading: 'Domande frequenti',
      faqs: [
        {
          q: 'Steam Soundpad è disponibile per Mac?',
          a: 'No. Leppsoft Soundpad su Steam funziona solo su Windows perché si basa sugli hook audio WASAPI di Windows. Soundpad per Mac è un’app macOS indipendente, gratuita e open source progettata appositamente intorno a CoreAudio.',
        },
        {
          q: 'Soundpad per Mac ha un limite di suoni o una versione di prova?',
          a: 'No. Soundpad per Mac è completamente gratuito con licenza MIT: nessun limite demo di 10 suoni, nessun abbonamento, nessun account e nessuna pubblicità.',
        },
        {
          q: 'Posso riprodurre più suoni sovrapposti contemporaneamente?',
          a: 'Sì. Dalle impostazioni puoi scegliere se sostituire il clip in corso oppure sovrapporre più clip allo stesso tempo.',
        },
        {
          q: 'Quali app macOS funzionano con Soundpad per Mac?',
          a: 'Qualsiasi app che consenta di scegliere un microfono in ingresso: Discord, Zoom, Microsoft Teams, Slack, Google Meet (in Safari, Chrome o Firefox), FaceTime, OBS e i giochi per macOS.',
        },
      ],
    },
  },
};
