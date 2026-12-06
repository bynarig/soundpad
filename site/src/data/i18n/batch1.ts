import type { LandingCopy } from './types';

export const BATCH1: Record<string, LandingCopy> = {
  uk: {
    title: 'Soundpad для Mac – Безкоштовний саундборд для Discord і Zoom',
    description:
      'Soundpad — безкоштовний open-source саундборд для Mac. Вмикайте звуки в Discord, Zoom, Teams та іграх гарячими клавішами через вбудований віртуальний мікрофон.',
    keywords:
      'саундборд для mac, soundpad mac, soundpad для mac, саундборд discord mac, віртуальний мікрофон mac, звукові ефекти, гарячі клавіші, mac soundboard',
    ogImageAlt: 'Soundpad для Mac: безкоштовний саундборд для Discord, Zoom, Teams та ігор',
    softwareDescription:
      'Безкоштовний саундборд для Mac із відкритим кодом. Вмикайте звуки в Discord, Zoom, Microsoft Teams та іграх глобальними гарячими клавішами через вбудований віртуальний мікрофон і чуйте їх самі.',
    nav: {
      features: 'Можливості',
      guides: 'Гайди',
      faq: 'Часті питання',
      languageLabel: 'Мова',
    },
    hero: {
      iconAlt: 'Іконка програми-саундборда Soundpad для Mac',
      h1: 'Soundpad для Mac',
      lead: 'Безкоштовний саундборд для Mac. Вмикайте звуки в Discord, Zoom, Teams та іграх і чуйте їх самі — одним натисканням клавіші.',
      downloadPrefix: 'Завантажити',
      metaMacOS: 'macOS 26 або новіша',
      metaArch: 'Apple silicon та Intel',
      metaOpenSource: 'Відкритий код',
      scanLink: 'Перевіряється на віруси перед кожним релізом',
      keyAirhorn: 'гудок',
      keyApplause: 'оплески',
      heroShotAlt:
        'Вікно Soundpad у режимі іконок: звуки у вигляді обкладинок альбомів із гарячими клавішами, бічна панель плейлистів і панель плеєра під час відтворення',
    },
    sections: {
      features: 'Можливості',
      screenshots: 'Скріншоти',
      install: 'Встановлення',
      guides: 'Гайди',
      faq: 'Питання',
    },
    features: [
      {
        title: 'Глобальні гарячі клавіші',
        description: 'Призначайте комбінацію кожному звуку. Працює у фоні, навіть посеред гри.',
      },
      {
        title: 'Вбудований віртуальний мікрофон',
        description: 'Інші програми чують Soundpad напряму. Нічого додаткового встановлювати не треба.',
      },
      {
        title: 'І ваш голос також',
        description: 'Ваш справжній мікрофон підмішується до звуків — із автоматичним захистом від луни.',
      },
      {
        title: 'Дві гучності',
        description: 'Налаштовуйте окремо, наскільки гучно чуєте ви й наскільки гучно чують інші.',
      },
      {
        title: 'Плейлисти',
        description: 'Перетягніть папку з Finder, щоб зробити з неї плейлист, або кидайте файли в будь-який список.',
      },
      {
        title: 'Іконки або список',
        description: 'Переглядайте звуки як великі обкладинки альбомів або компактний список — як у Finder.',
      },
      {
        title: 'Сортування й фільтр',
        description: 'За назвою, тривалістю чи датою додавання. Знаходьте потрібний звук за секунду.',
      },
      {
        title: 'Керування плеєром',
        description: 'Пауза, перемотування, стрибок на ±10 с, повтор одного звуку або всього списку.',
      },
      {
        title: 'Майже будь-який формат',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF і CAF. Навіть годинні мікси працюють легко.',
      },
      {
        title: '40 мов',
        description: 'Автоматично підлаштовується під мову вашого Mac.',
      },
      {
        title: 'Завантаження за посиланням',
        description: 'За бажанням вставте посилання на YouTube, SoundCloud або Spotify, щоб додати аудіо.',
      },
      {
        title: 'Оновлення у фоні',
        description: 'Нові версії завантажуються самі. Коли перезапустити програму — вирішуєте ви.',
      },
      {
        title: 'Приватність',
        description: 'Без акаунтів, без реклами, без стеження. Безкоштовно й із відкритим кодом.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad у режимі списку з елементами сортування й фільтрації, гарячими клавішами та тривалістю',
      listCaption: 'Режим списку із сортуванням і фільтрами',
      settingsAlt: 'Параметри Soundpad: динаміки, віртуальний мікрофон, підмішування мікрофона й параметри відтворення',
      settingsCaption: 'Параметри',
    },
    install: {
      steps: [
        {
          title: 'Завантажте й розпакуйте',
          body: 'Завантажте найновіший архів Soundpad із GitHub Releases і перетягніть Soundpad у папку «Програми».',
        },
        {
          title: 'Дозвольте запуск один раз',
          body: 'Під час першого запуску macOS покаже повідомлення «“Soundpad” не відкрито». Натисніть «Готово», потім відкрийте Системні параметри → Приватність і безпека й натисніть «Все одно відкрити».',
        },
        {
          title: 'Встановіть віртуальний мікрофон',
          body: 'Натисніть «Встановити» на помаранчевому банері в Soundpad. macOS один раз попросить пароль.',
        },
        {
          title: 'Виберіть його в програмі для спілкування',
          body: 'Виберіть Soundpad Virtual Mic як мікрофон у Discord, Zoom, Teams або грі.',
        },
      ],
      tipLabel: 'Порада:',
      tipBody:
        'якщо звуки обриваються або звучать тихо для інших, вимкніть шумозаглушення в програмі для дзвінків (у Discord воно називається Krisp).',
    },
    faqs: [
      {
        question: 'Друзі не чують звуків.',
        answer:
          'Перевірте, чи вибрано Soundpad Virtual Mic як мікрофон у програмі для спілкування, і чи не стоїть повзунок 🎙 у Soundpad на нулі або в режимі без звуку.',
      },
      {
        question: 'Вони чують звуки, але не чують мій голос.',
        answer:
          'У Параметрах виберіть свій справжній мікрофон у пункті «Підмішувати мій мікрофон» і надайте доступ до мікрофона в Системні параметри → Приватність і безпека → Мікрофон.',
      },
      {
        question: 'Я вже користуюся BlackHole або Loopback.',
        answer:
          'Вони чудово працюють поруч. Soundpad ніколи не перехоплює BlackHole самостійно. Якщо хочете виводити звук через BlackHole, виберіть його в Параметри → Віртуальний мікрофон.',
      },
      {
        question: 'Звідки беруться обкладинки?',
        answer:
          'Із зображення, вшитого в аудіофайл, або з файла cover.jpg чи folder.jpg у тій самій папці. Звуки без обкладинки отримують кольорову плитку.',
      },
      {
        question: 'Гаряча клавіша не спрацьовує.',
        answer: 'Можливо, цю комбінацію вже використовує інша програма. Виберіть іншу.',
      },
      {
        question: 'Чи збирає програма якісь дані?',
        answer:
          'Ні. Жодних акаунтів, реклами чи аналітики. Програма виходить в інтернет лише для перевірки оновлень, і це можна вимкнути.',
      },
      {
        question: 'Як працюють оновлення?',
        answer:
          'Щоразу під час запуску Soundpad перевіряє наявність нової версії й завантажує її у фоні. Коли все готово, з’являється кнопка «Перезапустити для оновлення» — нічого не змінюється, доки ви її не натиснете. Немає інтернету? Програма просто спробує наступного разу. Це можна вимкнути в Параметри → Оновлення.',
      },
      {
        question: 'Чи безпечна програма? Чи перевіряється вона на віруси?',
        answer:
          'Кожен реліз автоматично сканується на GitHub перед публікацією за допомогою ClamAV та антивірусних рушіїв VirusTotal. Якщо щось виявлено, публікація зупиняється. Результати, посилання на повний звіт VirusTotal і контрольна сума SHA-256 архіву є внизу опису кожного релізу. Крім того, Soundpad має відкритий код — кожен може перевірити, із чого його зібрано.',
      },
      {
        question: 'Як видалити програму?',
        answer:
          'Відкрийте Параметри → Soundpad Virtual Mic → Керувати → Видалити, а потім перетягніть Soundpad із папки «Програми» до Смітника.',
      },
      {
        question: 'Хочете дозволити перший запуск через Terminal?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Безкоштовний проєкт із відкритим кодом за',
      mitLicense: 'ліцензією MIT',
      createdBy: 'Створили bynarig і Claude.',
      virtualMicPrefix: 'Віртуальний мікрофон створено на основі',
      byExistential: 'від Existential Audio.',
      reportIssue: 'Повідомити про проблему',
      languagesHeading: 'Мови',
    },
  },

  cs: {
    title: 'Soundpad pro Mac – Zdarma soundboard pro Discord, Zoom a hry',
    description:
      'Soundpad je bezplatný open-source soundboard pro Mac. Pouštějte zvuky do Discordu, Zoomu, Teams a her klávesovými zkratkami přes vestavěný virtuální mikrofon.',
    keywords:
      'soundboard pro mac, soundpad pro mac, soundpad mac, discord soundboard mac, virtuální mikrofon mac, zvukové efekty, klávesové zkratky',
    ogImageAlt: 'Soundpad pro Mac: bezplatný soundboard pro Discord, Zoom, Teams a hry',
    softwareDescription:
      'Bezplatný open-source soundboard pro Mac. Pouštějte zvuky do Discordu, Zoomu, Microsoft Teams a her globálními klávesovými zkratkami přes vestavěný virtuální mikrofon a slyšte je i sami.',
    nav: {
      features: 'Funkce',
      guides: 'Návody',
      faq: 'FAQ',
      languageLabel: 'Jazyk',
    },
    hero: {
      iconAlt: 'Ikona aplikace soundboardu Soundpad pro Mac',
      h1: 'Soundpad pro Mac',
      lead: 'Bezplatný soundboard pro Mac. Pouštějte zvuky do Discordu, Zoomu, Teams a her a slyšte je i sami — jedním stiskem klávesy.',
      downloadPrefix: 'Stáhnout',
      metaMacOS: 'macOS 26 nebo novější',
      metaArch: 'Apple silicon & Intel',
      metaOpenSource: 'Open source',
      scanLink: 'Před každým vydáním testováno na viry',
      keyAirhorn: 'klakson',
      keyApplause: 'potlesk',
      heroShotAlt:
        'Okno Soundpadu v zobrazení ikon: zvuky jako obaly alb s klávesovými zkratkami, boční panel playlistů a lišta přehrávače při přehrávání',
    },
    sections: {
      features: 'Funkce',
      screenshots: 'Ukázky',
      install: 'Instalace',
      guides: 'Návody',
      faq: 'Otázky',
    },
    features: [
      {
        title: 'Globální zkratky',
        description: 'Přiřaďte každému zvuku klávesovou zkratku. Funguje na pozadí, i uprostřed hry.',
      },
      {
        title: 'Vestavěný virtuální mikrofon',
        description: 'Ostatní aplikace slyší Soundpad přímo. Není třeba instalovat nic dalšího.',
      },
      {
        title: 'I váš vlastní hlas',
        description: 'Váš skutečný mikrofon se míchá se zvuky — s automatickou ochranou proti ozvěně.',
      },
      {
        title: 'Dvě hlasitosti',
        description: 'Nastavte zvlášť, jak hlasitě zvuky slyšíte vy a jak ostatní.',
      },
      {
        title: 'Playlisty',
        description: 'Přetáhněte složku z Finderu a vytvořte z ní playlist, nebo přidejte soubory do libovolného seznamu.',
      },
      {
        title: 'Ikony nebo seznam',
        description: 'Procházejte zvuky jako velké obaly alb nebo přehledný seznam, stejně jako ve Finderu.',
      },
      {
        title: 'Řazení a filtrování',
        description: 'Podle názvu, délky nebo data přidání. Správný zvuk najdete během vteřiny.',
      },
      {
        title: 'Ovládání přehrávače',
        description: 'Pauza, posun v čase, skok o ±10 s, opakování jednoho zvuku nebo celého seznamu.',
      },
      {
        title: 'Téměř jakýkoli formát',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF i CAF. I hodinové mixy zůstávají svižné.',
      },
      {
        title: '40 jazyků',
        description: 'Automaticky se přizpůsobí jazyku vašeho Macu.',
      },
      {
        title: 'Stahování z odkazů',
        description: 'Volitelně vložte odkaz z YouTube, SoundCloud nebo Spotify a přidejte jeho zvuk.',
      },
      {
        title: 'Aktualizace na pozadí',
        description: 'Nové verze se stahují samy. Sami si zvolíte, kdy aplikaci restartovat.',
      },
      {
        title: 'Soukromí',
        description: 'Žádné účty, žádné reklamy, žádné sledování. Zdarma a open source.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad v zobrazení seznamu s řazením a filtrováním, klávesovými zkratkami a délkami',
      listCaption: 'Zobrazení seznamu s řazením a filtry',
      settingsAlt: 'Nastavení Soundpadu: reproduktory, virtuální mikrofon, míchání mikrofonu a možnosti přehrávání',
      settingsCaption: 'Nastavení',
    },
    install: {
      steps: [
        {
          title: 'Stáhněte a rozbalte',
          body: 'Stáhněte nejnovější zip Soundpadu z GitHub Releases a přetáhněte Soundpad do složky Aplikace.',
        },
        {
          title: 'Jednorázově povolte spuštění',
          body: 'Při prvním spuštění macOS zobrazí „Soundpad“ nelze otevřít. Klikněte na Hotovo, otevřete Nastavení systému → Soukromí a zabezpečení a klikněte na Přesto otevřít.',
        },
        {
          title: 'Nainstalujte virtuální mikrofon',
          body: 'Klikněte na Nainstalovat v oranžovém pruhu uvnitř Soundpadu. macOS vás jednou požádá o heslo.',
        },
        {
          title: 'Vyberte ho v komunikační aplikaci',
          body: 'Zvolte Soundpad Virtual Mic jako mikrofon v Discordu, Zoomu, Teams nebo ve hře.',
        },
      ],
      tipLabel: 'Tip:',
      tipBody:
        'pokud se zvuky ostatním zasekávají nebo zní potichu, vypněte potlačení hluku v komunikační aplikaci (v Discordu se jmenuje Krisp).',
    },
    faqs: [
      {
        question: 'Kamarádi zvuky neslyší.',
        answer:
          'Zkontrolujte, že máte v komunikační aplikaci vybraný mikrofon Soundpad Virtual Mic a že posuvník 🎙 v Soundpadu není na nule nebo ztlumený.',
      },
      {
        question: 'Slyší zvuky, ale neslyší můj hlas.',
        answer:
          'V Nastavení vyberte v poli Přimíchat můj mikrofon svůj skutečný mikrofon a povolte přístup k mikrofonu v Nastavení systému → Soukromí a zabezpečení → Mikrofon.',
      },
      {
        question: 'Už používám BlackHole nebo Loopback.',
        answer:
          'Fungují vedle sebe bez problémů. Soundpad sám BlackHole nikdy nepřebírá. Pokud chcete zvuk směrovat do BlackHole, vyberte ho v Nastavení → Virtuální mikrofon.',
      },
      {
        question: 'Odkud se berou obaly alb?',
        answer:
          'Z obrázku uloženého přímo v audio souboru, nebo ze souboru cover.jpg či folder.jpg ve stejné složce. Zvuky bez obrázku dostanou barevnou dlaždici.',
      },
      {
        question: 'Klávesová zkratka nefunguje.',
        answer: 'Tuto kombinaci už pravděpodobně používá jiná aplikace. Zkuste zvolit jinou.',
      },
      {
        question: 'Sbírá aplikace nějaká data?',
        answer:
          'Ne. Žádné účty, reklamy ani analytika. Na internet se připojuje pouze kvůli kontrole aktualizací, a to můžete vypnout.',
      },
      {
        question: 'Jak fungují aktualizace?',
        answer:
          'Při každém spuštění Soundpad zkontroluje novou verzi a stáhne ji na pozadí. Jakmile je připravena, zobrazí se tlačítko Restartovat a aktualizovat — dokud na něj nekliknete, nic se nemění. Jste offline? Zkusí to příště. Funkci můžete vypnout v Nastavení → Aktualizace.',
      },
      {
        question: 'Je aplikace bezpečná? Kontroluje se na viry?',
        answer:
          'Každé vydání se na GitHubu před zveřejněním automaticky skenuje pomocí ClamAV i antivirových enginů VirusTotal. Jakákoli detekce vydání zastaví. Výsledky, odkaz na kompletní zprávu VirusTotal a kontrolní součet SHA-256 zipu najdete dole v poznámkách k vydání. Soundpad je navíc open source, takže si kód může kdokoli zkontrolovat.',
      },
      {
        question: 'Jak aplikaci odinstaluji?',
        answer:
          'Otevřete Nastavení → Soundpad Virtual Mic → Spravovat → Odinstalovat a poté přetáhněte Soundpad ze složky Aplikace do Koše.',
      },
      {
        question: 'Raději první spuštění přes Terminál?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Zdarma a open source pod',
      mitLicense: 'licencí MIT',
      createdBy: 'Vytvořili bynarig a Claude.',
      virtualMicPrefix: 'Virtuální mikrofon vychází z',
      byExistential: 'od Existential Audio.',
      reportIssue: 'Nahlásit problém',
      languagesHeading: 'Jazyky',
    },
  },

  sk: {
    title: 'Soundpad pre Mac – Bezplatný soundboard pre Discord a Zoom',
    description:
      'Soundpad je bezplatný open-source soundboard pre Mac. Púšťajte zvuky do Discordu, Zoomu, Teams a hier klávesovými skratkami cez vstavaný virtuálny mikrofón.',
    keywords:
      'soundboard pre mac, soundpad pre mac, soundpad mac, discord soundboard mac, virtuálny mikrofón mac, zvukové efekty, klávesové skratky',
    ogImageAlt: 'Soundpad pre Mac: bezplatný soundboard pre Discord, Zoom, Teams a hry',
    softwareDescription:
      'Bezplatný open-source soundboard pre Mac. Púšťajte zvuky do Discordu, Zoomu, Microsoft Teams a hier globálnymi klávesovými skratkami cez vstavaný virtuálny mikrofón a počujte ich aj sami.',
    nav: {
      features: 'Funkcie',
      guides: 'Návody',
      faq: 'FAQ',
      languageLabel: 'Jazyk',
    },
    hero: {
      iconAlt: 'Ikona aplikácie soundboardu Soundpad pre Mac',
      h1: 'Soundpad pre Mac',
      lead: 'Bezplatný soundboard pre Mac. Púšťajte zvuky do Discordu, Zoomu, Teams a hier a počujte ich aj sami — jedným stlačením klávesu.',
      downloadPrefix: 'Stiahnuť',
      metaMacOS: 'macOS 26 alebo novší',
      metaArch: 'Apple silicon & Intel',
      metaOpenSource: 'Open source',
      scanLink: 'Pred každým vydaním kontrolované na vírusy',
      keyAirhorn: 'klaksón',
      keyApplause: 'potlesk',
      heroShotAlt:
        'Okno Soundpadu v zobrazení ikon: zvuky ako obaly albumov s klávesovými skratkami, bočný panel playlistov a lišta prehrávača počas prehrávania',
    },
    sections: {
      features: 'Funkcie',
      screenshots: 'Ukážky',
      install: 'Inštalácia',
      guides: 'Návody',
      faq: 'Otázky',
    },
    features: [
      {
        title: 'Globálne skratky',
        description: 'Priraďte každému zvuku klávesovú skratku. Funguje na pozadí, aj uprostred hry.',
      },
      {
        title: 'Vstavaný virtuálny mikrofón',
        description: 'Ostatné aplikácie počujú Soundpad priamo. Netreba inštalovať žiadny ďalší softvér.',
      },
      {
        title: 'Aj váš hlas',
        description: 'Váš skutočný mikrofón sa primiešava k zvukom — s automatickou ochranou proti ozvene.',
      },
      {
        title: 'Dve hlasitosti',
        description: 'Nastavte zvlášť, ako nahlas zvuky počujete vy a ako všetci ostatní.',
      },
      {
        title: 'Playlisty',
        description: 'Potiahnite priečinok z Finderu a urobte z neho playlist, alebo pustite súbory do ľubovoľného zoznamu.',
      },
      {
        title: 'Ikony alebo zoznam',
        description: 'Prehliadajte zvuky ako veľké obaly albumov alebo kompaktný zoznam, presne ako vo Finderi.',
      },
      {
        title: 'Triedenie a filtrovanie',
        description: 'Podľa názvu, dĺžky alebo dátumu pridania. Správny zvuk nájdete za sekundu.',
      },
      {
        title: 'Ovládanie prehrávača',
        description: 'Pauza, posúvanie, skok o ±10 s, opakovanie jedného zvuku alebo celého zoznamu.',
      },
      {
        title: 'Takmer akýkoľvek formát',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF aj CAF. Aj hodinové mixy zostávajú ľahké.',
      },
      {
        title: '40 jazykov',
        description: 'Automaticky sa prispôsobí jazyku vášho Macu.',
      },
      {
        title: 'Sťahovanie z odkazov',
        description: 'Voliteľne vložte odkaz z YouTube, SoundCloud alebo Spotify a pridajte jeho zvuk.',
      },
      {
        title: 'Aktualizácie na pozadí',
        description: 'Nové verzie sa sťahujú samy. Vy rozhodnete, kedy aplikáciu reštartovať.',
      },
      {
        title: 'Súkromie',
        description: 'Žiadne účty, žiadne reklamy, žiadne sledovanie. Zadarmo a open source.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad v zobrazení zoznamu s triedením a filtrovaním, klávesovými skratkami a dĺžkami',
      listCaption: 'Zobrazenie zoznamu s triedením a filtrami',
      settingsAlt: 'Nastavenia Soundpadu: reproduktory, virtuálny mikrofón, mix mikrofónu a možnosti prehrávania',
      settingsCaption: 'Nastavenia',
    },
    install: {
      steps: [
        {
          title: 'Stiahnite a rozbaľte',
          body: 'Stiahnite najnovší zip Soundpadu z GitHub Releases a presuňte Soundpad do priečinka Aplikácie.',
        },
        {
          title: 'Raz povoľte spustenie',
          body: 'Pri prvom spustení macOS zobrazí „Soundpad“ sa nepodarilo otvoriť. Kliknite na Hotovo, otvorte Systémové nastavenia → Súkromie a bezpečnosť a kliknite na Napriek tomu otvoriť.',
        },
        {
          title: 'Nainštalujte virtuálny mikrofón',
          body: 'Kliknite na Inštalovať v oranžovom pruhu v Soundpade. macOS si raz vypýta vaše heslo.',
        },
        {
          title: 'Vyberte ho v chatovacej aplikácii',
          body: 'Zvoľte Soundpad Virtual Mic ako mikrofón v Discorde, Zoome, Teams alebo v hre.',
        },
      ],
      tipLabel: 'Tip:',
      tipBody:
        'ak sa zvuky ostatným orezávajú alebo znejú potichu, vypnite potlačenie hluku v chatovacej aplikácii (v Discorde sa volá Krisp).',
    },
    faqs: [
      {
        question: 'Kamarátom nepočuť zvuky.',
        answer:
          'Skontrolujte, či je v chatovacej aplikácii nastavený mikrofón Soundpad Virtual Mic a či posuvník 🎙 v Soundpade nie je na nule alebo stlmený.',
      },
      {
        question: 'Počujú zvuky, ale nepočujú môj hlas.',
        answer:
          'V Nastaveniach vyberte v možnosti Primiešať môj mikrofón svoj skutočný mikrofón a povoľte prístup k mikrofónu v Systémové nastavenia → Súkromie a bezpečnosť → Mikrofón.',
      },
      {
        question: 'Už používam BlackHole alebo Loopback.',
        answer:
          'Fungujú vedľa seba. Soundpad sám BlackHole nikdy nepreberá. Ak radšej chcete smerovať zvuk do BlackHole, vyberte ho v Nastavenia → Virtuálny mikrofón.',
      },
      {
        question: 'Odkiaľ pochádzajú obaly albumov?',
        answer:
          'Z obrázka uloženého v hudobnom súbore alebo zo súboru cover.jpg či folder.jpg v rovnakom priečinku. Zvuky bez obrázka dostanú farebnú dlaždicu.',
      },
      {
        question: 'Klávesová skratka nefunguje.',
        answer: 'Túto kombináciu už možno používa iná aplikácia. Zvoľte inú.',
      },
      {
        question: 'Zbiera aplikácia nejaké údaje?',
        answer:
          'Nie. Žiadne účty, reklamy ani analytika. Na internet sa pripája len pri kontrole aktualizácií, a to sa dá vypnúť.',
      },
      {
        question: 'Ako fungujú aktualizácie?',
        answer:
          'Pri každom spustení Soundpad skontroluje novú verziu a stiahne ju na pozadí. Keď je pripravená, zobrazí sa tlačidlo Reštartovať a aktualizovať a dovtedy sa nič nemení. Ste offline? Jednoducho to skúsi nabudúce. Dá sa to vypnúť v Nastavenia → Aktualizácie.',
      },
      {
        question: 'Je aplikácia bezpečná? Kontroluje sa na vírusy?',
        answer:
          'Každé vydanie sa pred zverejnením automaticky skenuje na GitHube pomocou ClamAV a antivírusových enginov VirusTotal. Akákoľvek detekcia vydanie zastaví. Výsledky, odkaz na celý report VirusTotal a kontrolný súčet SHA-256 zipu nájdete na konci poznámok k vydaniu. Soundpad je tiež open source, takže zdrojový kód si môže prečítať každý.',
      },
      {
        question: 'Ako aplikáciu odinštalujem?',
        answer:
          'Otvorte Nastavenia → Soundpad Virtual Mic → Spravovať → Odinštalovať a potom presuňte Soundpad z priečinka Aplikácie do Koša.',
      },
      {
        question: 'Uprednostňujete prvé spustenie cez Terminál?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Zadarmo a open source pod',
      mitLicense: 'licenciou MIT',
      createdBy: 'Vytvorili bynarig a Claude.',
      virtualMicPrefix: 'Virtuálny mikrofón vychádza z',
      byExistential: 'od Existential Audio.',
      reportIssue: 'Nahlásiť problém',
      languagesHeading: 'Jazyky',
    },
  },

  pl: {
    title: 'Soundpad na Mac – Darmowy soundboard do Discorda, Zoom i gier',
    description:
      'Soundpad to darmowy soundboard open source na Mac. Odtwarzaj dźwięki w Discordzie, Zoom, Teams i grach skrótami klawiszowymi przez wbudowany wirtualny mikrofon.',
    keywords:
      'soundboard na mac, soundpad na mac, soundpad mac, discord soundboard mac, wirtualny mikrofon mac, efekty dźwiękowe, skróty klawiszowe',
    ogImageAlt: 'Soundpad na Mac: darmowy soundboard do Discorda, Zoom, Teams i gier',
    softwareDescription:
      'Darmowy soundboard open source na Mac. Odtwarzaj dźwięki w Discordzie, Zoom, Microsoft Teams i grach za pomocą globalnych skrótów klawiszowych przez wbudowany wirtualny mikrofon i słysz je również u siebie.',
    nav: {
      features: 'Funkcje',
      guides: 'Poradniki',
      faq: 'FAQ',
      languageLabel: 'Język',
    },
    hero: {
      iconAlt: 'Ikona aplikacji soundboard Soundpad na Mac',
      h1: 'Soundpad na Mac',
      lead: 'Darmowy soundboard na Mac. Odtwarzaj dźwięki w Discordzie, Zoom, Teams i grach oraz słysz je u siebie — jednym klawiszem.',
      downloadPrefix: 'Pobierz',
      metaMacOS: 'macOS 26 lub nowszy',
      metaArch: 'Apple silicon i Intel',
      metaOpenSource: 'Open source',
      scanLink: 'Skanowane antywirusem przed każdym wydaniem',
      keyAirhorn: 'trąbka',
      keyApplause: 'oklaski',
      heroShotAlt:
        'Okno Soundpad w widoku ikon: dźwięki jako okładki albumów ze skrótami klawiszowymi, pasek boczny playlist i pasek odtwarzacza w trakcie grania',
    },
    sections: {
      features: 'Funkcje',
      screenshots: 'Zrzuty ekranu',
      install: 'Instalacja',
      guides: 'Poradniki',
      faq: 'Pytania',
    },
    features: [
      {
        title: 'Globalne skróty',
        description: 'Przypisz skrót każdemu dźwiękowi. Działa w tle, nawet w środku gry.',
      },
      {
        title: 'Wbudowany wirtualny mikrofon',
        description: 'Inne aplikacje słyszą Soundpad bezpośrednio. Nie trzeba instalować dodatkowych programów.',
      },
      {
        title: 'Twój głos też',
        description: 'Twój prawdziwy mikrofon jest miksowany z dźwiękami — z automatyczną ochroną przed echem.',
      },
      {
        title: 'Dwie głośności',
        description: 'Ustaw osobno, jak głośno słyszysz dźwięki Ty, a jak pozostali.',
      },
      {
        title: 'Playlisty',
        description: 'Przeciągnij folder z Findera, by zamienić go w playlistę, albo upuść pliki na dowolną listę.',
      },
      {
        title: 'Ikony lub lista',
        description: 'Przeglądaj dźwięki jako duże okładki albumów albo zwartą listę, jak w Finderze.',
      },
      {
        title: 'Sortowanie i filtrowanie',
        description: 'Po nazwie, długości lub dacie dodania. Znajdziesz właściwy dźwięk w sekundę.',
      },
      {
        title: 'Sterowanie odtwarzaczem',
        description: 'Pauza, przewijanie, skok o ±10 s, zapętlenie jednego dźwięku lub całej listy.',
      },
      {
        title: 'Prawie każdy format',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF i CAF. Nawet godzinne miksy działają lekko.',
      },
      {
        title: '40 języków',
        description: 'Automatycznie dopasowuje się do języka Twojego Maca.',
      },
      {
        title: 'Pobieranie z linków',
        description: 'Opcjonalnie wklej link z YouTube, SoundCloud lub Spotify, aby dodać jego audio.',
      },
      {
        title: 'Aktualizacje w tle',
        description: 'Nowe wersje pobierają się same. Ty decydujesz, kiedy uruchomić ponownie.',
      },
      {
        title: 'Prywatność',
        description: 'Bez kont, bez reklam, bez śledzenia. Za darmo i open source.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad w widoku listy z opcjami sortowania i filtrowania, skrótami klawiszowymi i długościami',
      listCaption: 'Widok listy z sortowaniem i filtrami',
      settingsAlt: 'Ustawienia Soundpad: głośniki, wirtualny mikrofon, miks mikrofonu i opcje odtwarzania',
      settingsCaption: 'Ustawienia',
    },
    install: {
      steps: [
        {
          title: 'Pobierz i rozpakuj',
          body: 'Pobierz najnowszy plik zip Soundpad z GitHub Releases i przeciągnij Soundpad do folderu Aplikacje.',
        },
        {
          title: 'Zezwól raz na uruchomienie',
          body: 'Przy pierwszym uruchomieniu macOS wyświetli komunikat, że „Soundpad” nie został otwarty. Kliknij Gotowe, wejdź w Ustawienia systemowe → Prywatność i ochrona i kliknij Otwórz mimo to.',
        },
        {
          title: 'Zainstaluj wirtualny mikrofon',
          body: 'Kliknij Zainstaluj na pomarańczowym pasku w Soundpad. macOS raz poprosi o hasło.',
        },
        {
          title: 'Wybierz go w komunikatorze',
          body: 'Wybierz Soundpad Virtual Mic jako mikrofon w Discordzie, Zoom, Teams lub w grze.',
        },
      ],
      tipLabel: 'Wskazówka:',
      tipBody:
        'jeśli dźwięki się ucinają lub są ciche dla innych, wyłącz redukcję szumów w komunikatorze (w Discordzie nazywa się Krisp).',
    },
    faqs: [
      {
        question: 'Znajomi nie słyszą dźwięków.',
        answer:
          'Sprawdź, czy w komunikatorze wybrano mikrofon Soundpad Virtual Mic oraz czy suwak 🎙 w Soundpad nie jest ustawiony na zero ani wyciszony.',
      },
      {
        question: 'Słychać dźwięki, ale nie słychać mojego głosu.',
        answer:
          'W Ustawieniach ustaw opcję Miksuj mój mikrofon na swój prawdziwy mikrofon i zezwól na dostęp do mikrofonu w Ustawienia systemowe → Prywatność i ochrona → Mikrofon.',
      },
      {
        question: 'Korzystam już z BlackHole lub Loopback.',
        answer:
          'Działają obok siebie bez problemu. Soundpad nigdy sam nie przejmuje BlackHole. Jeśli wolisz kierować dźwięk do BlackHole, wybierz go w Ustawienia → Wirtualny mikrofon.',
      },
      {
        question: 'Skąd biorą się okładki?',
        answer:
          'Z grafiki zapisanej w pliku audio lub z pliku cover.jpg albo folder.jpg w tym samym folderze. Dźwięki bez okładki dostają kolorowy kafelek.',
      },
      {
        question: 'Skrót klawiszowy nie działa.',
        answer: 'Inna aplikacja może już używać tej kombinacji. Wybierz inną.',
      },
      {
        question: 'Czy aplikacja zbiera jakieś dane?',
        answer:
          'Nie. Bez kont, reklam i analityki. Łączy się z internetem tylko przy sprawdzaniu aktualizacji, co można wyłączyć.',
      },
      {
        question: 'Jak działają aktualizacje?',
        answer:
          'Przy każdym starcie Soundpad sprawdza nową wersję i pobiera ją w tle. Gdy będzie gotowa, pojawi się przycisk Uruchom ponownie, aby zaktualizować — nic się nie zmienia, dopóki go nie klikniesz. Jesteś offline? Po prostu spróbuje następnym razem. Możesz to wyłączyć w Ustawienia → Aktualizacje.',
      },
      {
        question: 'Czy to bezpieczne? Czy pliki są skanowane pod kątem wirusów?',
        answer:
          'Każde wydanie jest automatycznie skanowane na GitHubie przed publikacją za pomocą ClamAV i silników antywirusowych VirusTotal. Każde wykrycie wstrzymuje wydanie. Wyniki, link do pełnego raportu VirusTotal i suma kontrolna SHA-256 pliku zip znajdują się na dole opisu wydania. Soundpad jest też open source, więc każdy może przejrzeć kod źródłowy.',
      },
      {
        question: 'Jak odinstalować aplikację?',
        answer:
          'Otwórz Ustawienia → Soundpad Virtual Mic → Zarządzaj → Odinstaluj, a następnie przeciągnij Soundpad z folderu Aplikacje do Kosza.',
      },
      {
        question: 'Wolisz użyć Terminala przy pierwszym uruchomieniu?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Darmowy projekt open source na',
      mitLicense: 'licencji MIT',
      createdBy: 'Stworzone przez bynarig i Claude.',
      virtualMicPrefix: 'Wirtualny mikrofon oparty na',
      byExistential: 'od Existential Audio.',
      reportIssue: 'Zgłoś problem',
      languagesHeading: 'Języki',
    },
  },

  de: {
    title: 'Soundpad für Mac – Kostenloses Soundboard für Discord & Zoom',
    description:
      'Soundpad ist ein kostenloses Open-Source-Soundboard für Mac. Spiele Sounds in Discord, Zoom, Teams und Spielen per Shortcut über das virtuelle Mikrofon ab.',
    keywords:
      'soundboard für mac, mac soundboard, soundpad mac, discord soundboard mac, virtuelles mikrofon mac, soundeffekte, tastenkürzel',
    ogImageAlt: 'Soundpad für Mac: kostenloses Soundboard für Discord, Zoom, Teams und Spiele',
    softwareDescription:
      'Kostenloses Open-Source-Soundboard für Mac. Spiele Sounds in Discord, Zoom, Microsoft Teams und Spielen per globalem Tastenkürzel über ein integriertes virtuelles Mikrofon ab und höre sie gleichzeitig selbst.',
    nav: {
      features: 'Funktionen',
      guides: 'Anleitungen',
      faq: 'FAQ',
      languageLabel: 'Sprache',
    },
    hero: {
      iconAlt: 'App-Symbol des Soundpad-Soundboards für Mac',
      h1: 'Soundpad für Mac',
      lead: 'Ein kostenloses Soundboard für Mac. Spiele Sounds in Discord, Zoom, Teams und Spielen ab und höre sie selbst — mit einem Tastendruck.',
      downloadPrefix: 'Herunterladen',
      metaMacOS: 'macOS 26 oder neuer',
      metaArch: 'Apple Silicon & Intel',
      metaOpenSource: 'Open Source',
      scanLink: 'Vor jedem Release auf Viren geprüft',
      keyAirhorn: 'Tröte',
      keyApplause: 'Applaus',
      heroShotAlt:
        'Soundpad-Fenster in der Symbolansicht: Sounds als Albumcover mit Tastenkürzeln, Playlist-Seitenleiste und Player-Leiste während der Wiedergabe',
    },
    sections: {
      features: 'Funktionen',
      screenshots: 'Screenshots',
      install: 'Installation',
      guides: 'Anleitungen',
      faq: 'Fragen',
    },
    features: [
      {
        title: 'Globale Tastenkürzel',
        description: 'Weise jedem Sound ein Kürzel zu. Funktioniert im Hintergrund, sogar mitten im Spiel.',
      },
      {
        title: 'Integriertes virtuelles Mikrofon',
        description: 'Andere Apps hören Soundpad direkt. Keine zusätzliche Software nötig.',
      },
      {
        title: 'Deine Stimme bleibt dabei',
        description: 'Dein echtes Mikrofon wird mit den Sounds gemischt — mit automatischem Echo-Schutz.',
      },
      {
        title: 'Zwei Lautstärken',
        description: 'Stelle getrennt ein, wie laut es für dich und wie laut es für alle anderen ist.',
      },
      {
        title: 'Playlists',
        description: 'Ziehe einen Ordner aus dem Finder als Playlist hinein oder lege Dateien in jeder Liste ab.',
      },
      {
        title: 'Symbole oder Liste',
        description: 'Durchsuche Sounds als große Albumcover oder kompakte Liste, genau wie im Finder.',
      },
      {
        title: 'Sortieren und filtern',
        description: 'Nach Name, Länge oder Hinzufügedatum. Finde den passenden Sound in einer Sekunde.',
      },
      {
        title: 'Player-Steuerung',
        description: 'Pause, Spulen, ±10 s springen, einen Sound wiederholen oder die ganze Liste abspielen.',
      },
      {
        title: 'Fast jedes Format',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF und CAF. Selbst stundenlange Mixe bleiben schlank.',
      },
      {
        title: '40 Sprachen',
        description: 'Übernimmt automatisch die Sprache deines Mac.',
      },
      {
        title: 'Per Link herunterladen',
        description: 'Optional: Füge einen YouTube-, SoundCloud- oder Spotify-Link ein, um das Audio hinzuzufügen.',
      },
      {
        title: 'Updates im Hintergrund',
        description: 'Neue Versionen laden von selbst herunter. Du entscheidest, wann du neu startest.',
      },
      {
        title: 'Privat',
        description: 'Keine Konten, keine Werbung, kein Tracking. Kostenlos und Open Source.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad in der Listenansicht mit Sortier- und Filterfunktionen, Tastenkürzeln und Längen',
      listCaption: 'Listenansicht mit Sortierung und Filtern',
      settingsAlt: 'Soundpad-Einstellungen: Lautsprecher, virtuelles Mikrofon, Mikrofon-Mix und Wiedergabeoptionen',
      settingsCaption: 'Einstellungen',
    },
    install: {
      steps: [
        {
          title: 'Herunterladen und entpacken',
          body: 'Lade die neueste Soundpad-ZIP-Datei von GitHub Releases herunter und ziehe Soundpad in den Ordner „Programme“.',
        },
        {
          title: 'Einmalig freigeben',
          body: 'Beim ersten Start meldet macOS „Soundpad“ wurde nicht geöffnet. Klicke auf Fertig, gehe zu Systemeinstellungen → Datenschutz & Sicherheit und klicke auf Dennoch öffnen.',
        },
        {
          title: 'Virtuelles Mikrofon installieren',
          body: 'Klicke im orangefarbenen Banner in Soundpad auf Installieren. macOS fragt einmalig nach deinem Passwort.',
        },
        {
          title: 'In deiner Chat-App auswählen',
          body: 'Wähle Soundpad Virtual Mic als Mikrofon in Discord, Zoom, Teams oder deinem Spiel.',
        },
      ],
      tipLabel: 'Tipp:',
      tipBody:
        'Wenn Sounds für andere abgeschnitten oder zu leise klingen, schalte die Rauschunterdrückung der Chat-App aus (in Discord heißt sie Krisp).',
    },
    faqs: [
      {
        question: 'Meine Freunde hören die Sounds nicht.',
        answer:
          'Prüfe, ob in deiner Chat-App Soundpad Virtual Mic als Mikrofon gewählt ist und der 🎙-Regler in Soundpad nicht auf null steht oder stummgeschaltet ist.',
      },
      {
        question: 'Sie hören die Sounds, aber nicht meine Stimme.',
        answer:
          'Wähle in den Einstellungen unter „Mein Mikrofon beimischen“ dein echtes Mikrofon und erlaube den Mikrofonzugriff unter Systemeinstellungen → Datenschutz & Sicherheit → Mikrofon.',
      },
      {
        question: 'Ich nutze bereits BlackHole oder Loopback.',
        answer:
          'Sie funktionieren problemlos nebeneinander. Soundpad übernimmt BlackHole niemals von sich aus. Wenn du lieber über BlackHole routen möchtest, wähle es unter Einstellungen → Virtuelles Mikrofon.',
      },
      {
        question: 'Woher kommen die Coverbilder?',
        answer:
          'Aus dem Bild in der Audiodatei oder einer cover.jpg bzw. folder.jpg im selben Ordner. Sounds ohne Cover erhalten eine farbige Kachel.',
      },
      {
        question: 'Ein Tastenkürzel funktioniert nicht.',
        answer: 'Eine andere App verwendet diese Kombination möglicherweise bereits. Wähle eine andere.',
      },
      {
        question: 'Sammelt die App irgendwelche Daten?',
        answer:
          'Nein. Keine Konten, keine Werbung, keine Analyse. Sie geht nur online, um nach Updates zu suchen — und das lässt sich abschalten.',
      },
      {
        question: 'Wie funktionieren Updates?',
        answer:
          'Bei jedem Start prüft Soundpad auf eine neue Version und lädt sie im Hintergrund herunter. Sobald sie bereit ist, erscheint „Zum Aktualisieren neu starten“, und vorher ändert sich nichts. Offline? Dann versucht es beim nächsten Mal erneut. Abschaltbar unter Einstellungen → Updates.',
      },
      {
        question: 'Ist es sicher? Wird es auf Viren geprüft?',
        answer:
          'Jedes Release wird vor der Veröffentlichung automatisch auf GitHub gescannt: mit ClamAV und den Antiviren-Engines von VirusTotal. Ein Treffer stoppt das Release. Die Ergebnisse, der Link zum vollständigen VirusTotal-Bericht und die SHA-256-Prüfsumme der ZIP-Datei stehen am Ende jeder Release-Notiz. Zudem ist Soundpad Open Source, sodass jeder den Quellcode prüfen kann.',
      },
      {
        question: 'Wie deinstalliere ich es?',
        answer:
          'Öffne Einstellungen → Soundpad Virtual Mic → Verwalten → Deinstallieren und ziehe Soundpad dann aus „Programme“ in den Papierkorb.',
      },
      {
        question: 'Lieber Terminal für den ersten Start?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Kostenlos und Open Source unter der',
      mitLicense: 'MIT-Lizenz',
      createdBy: 'Erstellt von bynarig und Claude.',
      virtualMicPrefix: 'Virtuelles Mikrofon auf Basis von',
      byExistential: 'von Existential Audio.',
      reportIssue: 'Problem melden',
      languagesHeading: 'Sprachen',
    },
  },

  fr: {
    title: 'Soundpad pour Mac – Soundboard gratuit pour Discord et Zoom',
    description:
      'Soundpad est un soundboard gratuit et open source pour Mac. Lancez des sons dans Discord, Zoom, Teams et vos jeux par raccourci via un micro virtuel intégré.',
    keywords:
      'soundboard pour mac, soundboard mac, soundpad mac, soundboard discord mac, micro virtuel mac, boîte à sons mac, effets sonores, raccourcis',
    ogImageAlt: 'Soundpad pour Mac : soundboard gratuit pour Discord, Zoom, Teams et les jeux',
    softwareDescription:
      'Soundboard gratuit et open source pour Mac. Diffusez des sons dans Discord, Zoom, Microsoft Teams et vos jeux par raccourcis globaux via un micro virtuel intégré, tout en les entendant vous-même.',
    nav: {
      features: 'Fonctionnalités',
      guides: 'Guides',
      faq: 'FAQ',
      languageLabel: 'Langue',
    },
    hero: {
      iconAlt: 'Icône de l’application soundboard Soundpad pour Mac',
      h1: 'Soundpad pour Mac',
      lead: 'Un soundboard gratuit pour Mac. Diffusez des sons dans Discord, Zoom, Teams et vos jeux, et entendez-les vous-même, en une touche.',
      downloadPrefix: 'Télécharger',
      metaMacOS: 'macOS 26 ou ultérieur',
      metaArch: 'Apple Silicon & Intel',
      metaOpenSource: 'Open source',
      scanLink: 'Analysé contre les virus avant chaque version',
      keyAirhorn: 'klaxon',
      keyApplause: 'applaudissements',
      heroShotAlt:
        'Fenêtre Soundpad en vue icônes : sons affichés en pochettes d’album avec leurs raccourcis, barre latérale de playlists et barre de lecture en cours',
    },
    sections: {
      features: 'Fonctionnalités',
      screenshots: 'Captures d’écran',
      install: 'Installation',
      guides: 'Guides',
      faq: 'Questions',
    },
    features: [
      {
        title: 'Raccourcis globaux',
        description: 'Attribuez un raccourci à chaque son. Fonctionne en arrière-plan, même en plein jeu.',
      },
      {
        title: 'Micro virtuel intégré',
        description: 'Les autres apps entendent Soundpad directement. Aucun logiciel supplémentaire à installer.',
      },
      {
        title: 'Votre voix aussi',
        description: 'Votre vrai micro est mixé avec les sons — avec protection anti-écho automatique.',
      },
      {
        title: 'Deux volumes',
        description: 'Réglez séparément le volume pour vous et celui entendu par les autres.',
      },
      {
        title: 'Playlists',
        description: 'Glissez un dossier depuis le Finder pour en faire une playlist, ou déposez des fichiers dans une liste.',
      },
      {
        title: 'Icônes ou liste',
        description: 'Parcourez vos sons en grandes pochettes d’album ou en liste compacte, comme dans le Finder.',
      },
      {
        title: 'Tri et filtre',
        description: 'Par nom, durée ou date d’ajout. Trouvez le bon son en une seconde.',
      },
      {
        title: 'Contrôles de lecture',
        description: 'Pause, avance/retour, saut ±10 s, répétition d’un son ou lecture de toute une liste.',
      },
      {
        title: 'Presque tous les formats',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF et CAF. Même les mixes d’une heure restent légers.',
      },
      {
        title: '40 langues',
        description: 'Suit automatiquement la langue de votre Mac.',
      },
      {
        title: 'Téléchargement par lien',
        description: 'Optionnel : collez un lien YouTube, SoundCloud ou Spotify pour ajouter son audio.',
      },
      {
        title: 'Mises à jour en arrière-plan',
        description: 'Les nouvelles versions se téléchargent toutes seules. Vous choisissez quand redémarrer.',
      },
      {
        title: 'Privé',
        description: 'Sans compte, sans pub, sans suivi. Gratuit et open source.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad en vue liste avec options de tri et de filtre, raccourcis clavier et durées',
      listCaption: 'Vue liste avec tri et filtres',
      settingsAlt: 'Réglages de Soundpad : haut-parleurs, micro virtuel, mixage du micro et options de lecture',
      settingsCaption: 'Réglages',
    },
    install: {
      steps: [
        {
          title: 'Téléchargez et dézippez',
          body: 'Récupérez la dernière archive zip de Soundpad sur GitHub Releases et glissez Soundpad dans Applications.',
        },
        {
          title: 'Autorisez-le une fois',
          body: 'Au premier lancement, macOS indique que « Soundpad » n’a pas pu être ouvert. Cliquez sur OK, ouvrez Réglages Système → Confidentialité et sécurité, puis cliquez sur Ouvrir quand même.',
        },
        {
          title: 'Installez le micro virtuel',
          body: 'Cliquez sur Installer dans la bannière orange de Soundpad. macOS vous demande votre mot de passe une fois.',
        },
        {
          title: 'Choisissez-le dans votre app de chat',
          body: 'Sélectionnez Soundpad Virtual Mic comme micro dans Discord, Zoom, Teams ou votre jeu.',
        },
      ],
      tipLabel: 'Astuce :',
      tipBody:
        'si les sons sont coupés ou faibles pour les autres, désactivez la suppression de bruit de votre app de chat (dans Discord, elle s’appelle Krisp).',
    },
    faqs: [
      {
        question: 'Mes amis n’entendent pas les sons.',
        answer:
          'Vérifiez que le micro de votre app de chat est réglé sur Soundpad Virtual Mic et que le curseur 🎙 dans Soundpad n’est pas à zéro ni coupé.',
      },
      {
        question: 'Ils entendent les sons, mais pas ma voix.',
        answer:
          'Dans Réglages, choisissez votre vrai micro sous « Mixer mon micro » et autorisez l’accès au micro dans Réglages Système → Confidentialité et sécurité → Micro.',
      },
      {
        question: 'J’utilise déjà BlackHole ou Loopback.',
        answer:
          'Ils fonctionnent côte à côte. Soundpad ne prend jamais le contrôle de BlackHole tout seul. Si vous préférez router vers BlackHole, choisissez-le dans Réglages → Micro virtuel.',
      },
      {
        question: 'D’où viennent les pochettes ?',
        answer:
          'De l’image intégrée au fichier audio, ou d’un fichier cover.jpg ou folder.jpg dans le même dossier. Les sons sans image reçoivent une vignette colorée.',
      },
      {
        question: 'Un raccourci ne fonctionne pas.',
        answer: 'Une autre application utilise peut-être déjà cette combinaison. Choisissez-en une autre.',
      },
      {
        question: 'Est-ce que l’app collecte des données ?',
        answer:
          'Non. Aucun compte, aucune pub, aucune télémétrie. Elle se connecte uniquement pour vérifier les mises à jour, et vous pouvez désactiver cela.',
      },
      {
        question: 'Comment fonctionnent les mises à jour ?',
        answer:
          'À chaque démarrage, Soundpad vérifie si une nouvelle version existe et la télécharge en arrière-plan. Un bouton Redémarrer pour mettre à jour apparaît dès qu’elle est prête, et rien ne change tant que vous ne cliquez pas. Hors ligne ? Il réessaie simplement la fois suivante. Désactivable dans Réglages → Mises à jour.',
      },
      {
        question: 'Est-ce sûr ? Est-ce analysé contre les virus ?',
        answer:
          'Chaque version est analysée automatiquement sur GitHub avant publication avec ClamAV et les moteurs antivirus de VirusTotal. Toute détection bloque la sortie. Les résultats, le lien vers le rapport VirusTotal complet et la somme SHA-256 du zip figurent en bas des notes de version. Soundpad est aussi open source : tout le monde peut lire le code.',
      },
      {
        question: 'Comment le désinstaller ?',
        answer:
          'Ouvrez Réglages → Soundpad Virtual Mic → Gérer → Désinstaller, puis glissez Soundpad d’Applications vers la Corbeille.',
      },
      {
        question: 'Vous préférez Terminal pour le premier lancement ?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Gratuit et open source sous',
      mitLicense: 'licence MIT',
      createdBy: 'Créé par bynarig et Claude.',
      virtualMicPrefix: 'Micro virtuel basé sur',
      byExistential: 'd’Existential Audio.',
      reportIssue: 'Signaler un problème',
      languagesHeading: 'Langues',
    },
  },

  es: {
    title: 'Soundpad para Mac – Soundboard gratis para Discord y juegos',
    description:
      'Soundpad es un soundboard gratis y open source para Mac. Reproduce sonidos en Discord, Zoom, Teams y juegos con atajos mediante su micrófono virtual integrado.',
    keywords:
      'soundboard para mac, soundboard mac, soundpad mac, soundpad para mac, soundboard discord mac, micrófono virtual mac, efectos de sonido, atajos',
    ogImageAlt: 'Soundpad para Mac: soundboard gratis para Discord, Zoom, Teams y juegos',
    softwareDescription:
      'Soundboard gratis y open source para Mac. Reproduce sonidos en Discord, Zoom, Microsoft Teams y juegos con atajos globales a través de un micrófono virtual integrado y escúchalos tú también.',
    nav: {
      features: 'Funciones',
      guides: 'Guías',
      faq: 'Preguntas',
      languageLabel: 'Idioma',
    },
    hero: {
      iconAlt: 'Icono de la app soundboard Soundpad para Mac',
      h1: 'Soundpad para Mac',
      lead: 'Un soundboard gratis para Mac. Reproduce sonidos en Discord, Zoom, Teams y juegos, y escúchalos tú también, con una sola tecla.',
      downloadPrefix: 'Descargar',
      metaMacOS: 'macOS 26 o posterior',
      metaArch: 'Apple silicon e Intel',
      metaOpenSource: 'Código abierto',
      scanLink: 'Analizado contra virus antes de cada versión',
      keyAirhorn: 'bocina',
      keyApplause: 'aplausos',
      heroShotAlt:
        'Ventana de Soundpad en vista de iconos: sonidos como portadas de álbum con sus atajos, barra lateral de listas y barra del reproductor en uso',
    },
    sections: {
      features: 'Funciones',
      screenshots: 'Capturas',
      install: 'Instalación',
      guides: 'Guías',
      faq: 'Preguntas',
    },
    features: [
      {
        title: 'Atajos globales',
        description: 'Asigna un atajo a cada sonido. Funciona en segundo plano, incluso en mitad de una partida.',
      },
      {
        title: 'Micrófono virtual integrado',
        description: 'Las demás apps escuchan Soundpad directamente. No hay que instalar software extra.',
      },
      {
        title: 'También tu voz',
        description: 'Tu micrófono real se mezcla con los sonidos, con protección automática contra el eco.',
      },
      {
        title: 'Dos volúmenes',
        description: 'Ajusta por separado qué tan alto lo oyes tú y qué tan alto lo oyen los demás.',
      },
      {
        title: 'Listas de reproducción',
        description: 'Arrastra una carpeta desde el Finder para convertirla en lista, o suelta archivos en cualquiera.',
      },
      {
        title: 'Iconos o lista',
        description: 'Explora sonidos como portadas grandes o en una lista compacta, igual que en el Finder.',
      },
      {
        title: 'Ordena y filtra',
        description: 'Por nombre, duración o fecha de adición. Encuentra el sonido exacto en un segundo.',
      },
      {
        title: 'Controles del reproductor',
        description: 'Pausa, busca un punto exacto, salta ±10 s, repite un sonido o reproduce toda una lista.',
      },
      {
        title: 'Casi cualquier formato',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF y CAF. Incluso mezclas de una hora van ligeras.',
      },
      {
        title: '40 idiomas',
        description: 'Sigue automáticamente el idioma de tu Mac.',
      },
      {
        title: 'Descarga desde enlaces',
        description: 'Opcional: pega un enlace de YouTube, SoundCloud o Spotify para añadir su audio.',
      },
      {
        title: 'Actualizaciones en segundo plano',
        description: 'Las nuevas versiones se descargan solas. Tú eliges cuándo reiniciar.',
      },
      {
        title: 'Privado',
        description: 'Sin cuentas, sin anuncios, sin rastreo. Gratis y de código abierto.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad en vista de lista con controles de ordenación y filtro, atajos y duraciones',
      listCaption: 'Vista de lista con ordenación y filtros',
      settingsAlt: 'Ajustes de Soundpad: altavoces, micrófono virtual, mezcla de micrófono y opciones de reproducción',
      settingsCaption: 'Ajustes',
    },
    install: {
      steps: [
        {
          title: 'Descarga y descomprime',
          body: 'Descarga el último zip de Soundpad en GitHub Releases y arrastra Soundpad a la carpeta Aplicaciones.',
        },
        {
          title: 'Permítelo una vez',
          body: 'Al abrirlo por primera vez, macOS muestra “Soundpad” no se ha abierto. Haz clic en Aceptar, ve a Ajustes del Sistema → Privacidad y seguridad y pulsa Abrir igualmente.',
        },
        {
          title: 'Instala el micrófono virtual',
          body: 'Haz clic en Instalar en el aviso naranja dentro de Soundpad. macOS te pedirá la contraseña una sola vez.',
        },
        {
          title: 'Elígelo en tu app de chat',
          body: 'Selecciona Soundpad Virtual Mic como micrófono en Discord, Zoom, Teams o tu juego.',
        },
      ],
      tipLabel: 'Consejo:',
      tipBody:
        'si los sonidos se entrecortan o se oyen bajos para los demás, desactiva la supresión de ruido de tu app de chat (en Discord se llama Krisp).',
    },
    faqs: [
      {
        question: 'Mis amigos no escuchan los sonidos.',
        answer:
          'Comprueba que el micrófono de tu app de chat sea Soundpad Virtual Mic y que el deslizador 🎙 de Soundpad no esté a cero ni silenciado.',
      },
      {
        question: 'Escuchan los sonidos, pero no mi voz.',
        answer:
          'En Ajustes, elige tu micrófono real en «Mezclar mi micrófono» y permite el acceso en Ajustes del Sistema → Privacidad y seguridad → Micrófono.',
      },
      {
        question: 'Ya uso BlackHole o Loopback.',
        answer:
          'Funcionan juntos sin problemas. Soundpad nunca toma el control de BlackHole por su cuenta. Si prefieres enviar el audio a BlackHole, elígelo en Ajustes → Micrófono virtual.',
      },
      {
        question: '¿De dónde salen las portadas?',
        answer:
          'De la imagen incrustada en el archivo de audio o de un archivo cover.jpg o folder.jpg en la misma carpeta. Los sonidos sin portada reciben un recuadro de color.',
      },
      {
        question: 'Un atajo de teclado no funciona.',
        answer: 'Puede que otra app ya use esa combinación. Elige otra diferente.',
      },
      {
        question: '¿Recopila algún dato?',
        answer:
          'No. Sin cuentas, anuncios ni analíticas. Solo se conecta a internet para comprobar actualizaciones, y puedes desactivarlo.',
      },
      {
        question: '¿Cómo funcionan las actualizaciones?',
        answer:
          'Cada vez que abres Soundpad, comprueba si hay una versión nueva y la descarga en segundo plano. Cuando está lista aparece el botón Reiniciar para actualizar y nada cambia hasta que lo pulsas. ¿Sin conexión? Lo intenta la próxima vez. Puedes desactivarlo en Ajustes → Actualizaciones.',
      },
      {
        question: '¿Es seguro? ¿Se analiza contra virus?',
        answer:
          'Cada versión se analiza automáticamente en GitHub antes de publicarse con ClamAV y los motores antivirus de VirusTotal. Si se detecta algo, el lanzamiento se detiene. Los resultados, el enlace al informe completo de VirusTotal y la suma SHA-256 del zip están al final de las notas de cada versión. Además, Soundpad es de código abierto y cualquiera puede revisar el código.',
      },
      {
        question: '¿Cómo lo desinstalo?',
        answer:
          'Abre Ajustes → Soundpad Virtual Mic → Gestionar → Desinstalar y luego arrastra Soundpad desde Aplicaciones a la Papelera.',
      },
      {
        question: '¿Prefieres usar Terminal para el primer inicio?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Gratis y de código abierto bajo la',
      mitLicense: 'licencia MIT',
      createdBy: 'Creado por bynarig y Claude.',
      virtualMicPrefix: 'Micrófono virtual basado en',
      byExistential: 'de Existential Audio.',
      reportIssue: 'Informar de un problema',
      languagesHeading: 'Idiomas',
    },
  },

  it: {
    title: 'Soundpad per Mac – Soundboard gratis per Discord, Zoom e giochi',
    description:
      'Soundpad è una soundboard gratis e open source per Mac. Riproduci suoni su Discord, Zoom, Teams e nei giochi con scorciatoie tramite microfono virtuale.',
    keywords:
      'soundboard per mac, soundboard mac, soundpad mac, soundpad per mac, soundboard discord mac, microfono virtuale mac, effetti sonori, scorciatoie',
    ogImageAlt: 'Soundpad per Mac: soundboard gratuita per Discord, Zoom, Teams e giochi',
    softwareDescription:
      'Soundboard gratuita e open source per Mac. Riproduci suoni su Discord, Zoom, Microsoft Teams e nei giochi con scorciatoie globali tramite un microfono virtuale integrato, ascoltandoli anche tu.',
    nav: {
      features: 'Funzioni',
      guides: 'Guide',
      faq: 'FAQ',
      languageLabel: 'Lingua',
    },
    hero: {
      iconAlt: 'Icona dell’app soundboard Soundpad per Mac',
      h1: 'Soundpad per Mac',
      lead: 'Una soundboard gratuita per Mac. Riproduci suoni su Discord, Zoom, Teams e nei giochi, e ascoltali anche tu, con un solo tasto.',
      downloadPrefix: 'Scarica',
      metaMacOS: 'macOS 26 o successivo',
      metaArch: 'Apple silicon e Intel',
      metaOpenSource: 'Open source',
      scanLink: 'Scansionato contro i virus prima di ogni rilascio',
      keyAirhorn: 'tromba',
      keyApplause: 'applausi',
      heroShotAlt:
        'Finestra di Soundpad in vista icone: suoni mostrati come copertine di album con le scorciatoie, barra laterale delle playlist e barra del lettore in riproduzione',
    },
    sections: {
      features: 'Funzioni',
      screenshots: 'Screenshot',
      install: 'Installazione',
      guides: 'Guide',
      faq: 'Domande',
    },
    features: [
      {
        title: 'Scorciatoie globali',
        description: 'Assegna una scorciatoia a ogni suono. Funziona in background, anche mentre giochi.',
      },
      {
        title: 'Microfono virtuale integrato',
        description: 'Le altre app sentono Soundpad direttamente. Nessun software aggiuntivo da installare.',
      },
      {
        title: 'Anche la tua voce',
        description: 'Il tuo vero microfono viene mixato con i suoni, con protezione anti-eco automatica.',
      },
      {
        title: 'Due volumi',
        description: 'Regola separatamente il volume che senti tu e quello che sentono gli altri.',
      },
      {
        title: 'Playlist',
        description: 'Trascina una cartella dal Finder per trasformarla in una playlist, o rilascia file in qualsiasi elenco.',
      },
      {
        title: 'Icone o elenco',
        description: 'Sfoglia i suoni come grandi copertine o come elenco compatto, proprio come nel Finder.',
      },
      {
        title: 'Ordina e filtra',
        description: 'Per nome, durata o data di aggiunta. Trovi il suono giusto in un secondo.',
      },
      {
        title: 'Controlli del lettore',
        description: 'Pausa, avanzamento rapido, salto di ±10 s, ripetizione di un suono o di un’intera lista.',
      },
      {
        title: 'Quasi ogni formato',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF e CAF. Anche mix di un’ora restano leggeri.',
      },
      {
        title: '40 lingue',
        description: 'Segue automaticamente la lingua del tuo Mac.',
      },
      {
        title: 'Scarica dai link',
        description: 'Opzionale: incolla un link YouTube, SoundCloud o Spotify per aggiungerne l’audio.',
      },
      {
        title: 'Aggiornamenti in background',
        description: 'Le nuove versioni si scaricano da sole. Decidi tu quando riavviare.',
      },
      {
        title: 'Privato',
        description: 'Niente account, niente pubblicità, niente tracciamento. Gratuito e open source.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad in vista elenco con controlli di ordinamento e filtro, scorciatoie e durate',
      listCaption: 'Vista elenco con ordinamento e filtri',
      settingsAlt: 'Impostazioni di Soundpad: altoparlanti, microfono virtuale, mix del microfono e opzioni di riproduzione',
      settingsCaption: 'Impostazioni',
    },
    install: {
      steps: [
        {
          title: 'Scarica e decomprimi',
          body: 'Scarica l’ultimo zip di Soundpad da GitHub Releases e trascina Soundpad nella cartella Applicazioni.',
        },
        {
          title: 'Consentilo una volta',
          body: 'Al primo avvio macOS mostra “Soundpad” non aperto. Fai clic su Fine, apri Impostazioni di Sistema → Privacy e sicurezza e fai clic su Apri comunque.',
        },
        {
          title: 'Installa il microfono virtuale',
          body: 'Fai clic su Installa nel banner arancione dentro Soundpad. macOS ti chiede la password una sola volta.',
        },
        {
          title: 'Sceglilo nella tua app di chat',
          body: 'Seleziona Soundpad Virtual Mic come microfono in Discord, Zoom, Teams o nel tuo gioco.',
        },
      ],
      tipLabel: 'Suggerimento:',
      tipBody:
        'se i suoni risultano tagliati o bassi per gli altri, disattiva la soppressione del rumore nella tua app di chat (su Discord si chiama Krisp).',
    },
    faqs: [
      {
        question: 'I miei amici non sentono i suoni.',
        answer:
          'Controlla che il microfono della tua app di chat sia impostato su Soundpad Virtual Mic e che il cursore 🎙 in Soundpad non sia a zero o silenziato.',
      },
      {
        question: 'Sentono i suoni ma non la mia voce.',
        answer:
          'In Impostazioni imposta «Mixa il mio microfono» sul tuo vero microfono e consenti l’accesso in Impostazioni di Sistema → Privacy e sicurezza → Microfono.',
      },
      {
        question: 'Uso già BlackHole o Loopback.',
        answer:
          'Funzionano insieme senza problemi. Soundpad non prende mai il controllo di BlackHole da solo. Se preferisci instradare su BlackHole, sceglilo in Impostazioni → Microfono virtuale.',
      },
      {
        question: 'Da dove arrivano le copertine?',
        answer:
          'Dall’immagine salvata nel file audio oppure da un file cover.jpg o folder.jpg nella stessa cartella. I suoni senza copertina ricevono una tessera colorata.',
      },
      {
        question: 'Una scorciatoia non funziona.',
        answer: 'Un’altra app potrebbe già usare quella combinazione. Scegline una diversa.',
      },
      {
        question: 'Raccoglie qualche dato?',
        answer:
          'No. Nessun account, pubblicità o statistica. Si collega a internet solo per controllare gli aggiornamenti, e puoi disattivarlo.',
      },
      {
        question: 'Come funzionano gli aggiornamenti?',
        answer:
          'A ogni avvio Soundpad verifica se c’è una nuova versione e la scarica in background. Quando è pronta compare il pulsante Riavvia per aggiornare e nulla cambia finché non fai clic. Offline? Riprova semplicemente la volta successiva. Puoi disattivarlo in Impostazioni → Aggiornamenti.',
      },
      {
        question: 'È sicuro? Viene controllato contro i virus?',
        answer:
          'Ogni rilascio viene scansionato automaticamente su GitHub prima della pubblicazione con ClamAV e i motori antivirus di VirusTotal. Qualsiasi rilevamento blocca il rilascio. I risultati, il link al report completo di VirusTotal e il checksum SHA-256 dello zip sono in fondo alle note di rilascio. Soundpad è anche open source, quindi chiunque può leggere il codice.',
      },
      {
        question: 'Come si disinstalla?',
        answer:
          'Apri Impostazioni → Soundpad Virtual Mic → Gestisci → Disinstalla, poi trascina Soundpad da Applicazioni nel Cestino.',
      },
      {
        question: 'Preferisci il Terminale per il primo avvio?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Gratuito e open source con',
      mitLicense: 'licenza MIT',
      createdBy: 'Creato da bynarig e Claude.',
      virtualMicPrefix: 'Microfono virtuale basato su',
      byExistential: 'di Existential Audio.',
      reportIssue: 'Segnala un problema',
      languagesHeading: 'Lingue',
    },
  },
};
