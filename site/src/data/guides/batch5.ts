import type { LocaleGuidesBundle } from './types';

export const GUIDES_BATCH5: Record<string, LocaleGuidesBundle> = {
  hr: {
    ui: {
      homeBreadcrumb: 'Soundpad za Mac',
      downloadCtaPrefix: 'Preuzmi Soundpad',
      updatedLabel: 'Ažurirano',
      discordMetaSuffix: 'Besplatan i MIT otvorenog koda · Apple silicon i Intel',
      virtualMicMetaSuffix: 'Izvorni Rust audio pogon · CoreAudio HAL upravljački program otvorenog koda',
      alternativeMetaSuffix: 'MIT otvorenog koda · Izvorni SwiftUI + Rust',
      relatedHeading: 'Povezani vodiči',
      homeCardTitle: 'Početna stranica Soundpad za Mac',
      homeCardDesc: 'Potpuni popis značajki, snimke zaslona, 40 jezika i izravno preuzimanje.',
    },
    cards: {
      discord: {
        title: 'Discord soundboard na Mac računalima',
        description:
          'Vodič korak po korak za podešavanje aplikacije Discord, rješavanje problema sa smanjenjem šuma Krisp i sprječavanje dvostrukog glasa.',
      },
      virtualMic: {
        title: 'Ugrađeni virtualni mikrofon u usporedbi s BlackHole',
        description:
          'Kako Soundpad Virtual Mic izvornim putem radi na sustavu macOS i bez sukoba surađuje s alatima BlackHole ili Loopback.',
      },
      alternative: {
        title: 'Soundpad alternativa za Mac',
        description:
          'Izvorna macOS alternativa Windows aplikaciji Soundpad s globalnim prečacima, popisima za reprodukciju i bez ikakvih naknada.',
      },
    },
    discord: {
      metaTitle: 'Discord soundboard za Mac — Besplatan vodič za podešavanje (bez Nitro i bez BlackHole)',
      metaDescription:
        'Kako postaviti besplatan Discord soundboard na Mac računalu pomoću aplikacije Soundpad. Podešavanje virtualnog mikrofona korak po korak, rješenje za Krisp, globalni prečaci i sprječavanje jeke.',
      keywords:
        'discord soundboard mac, mac soundboard za discord, besplatni discord soundboard macos, pustanje zvuka kroz mikrofon discord mac, krisp soundboard rjesenje',
      breadcrumb: 'Discord soundboard na Mac računalima',
      h1: 'Kako postaviti besplatan Discord soundboard na Mac računalu',
      lead: 'Puštajte neograničen broj vlastitih MP3, WAV, FLAC, M4A i OGG zvukova u bilo koji glasovni kanal na platformi Discord na sustavu macOS — uz globalne prečace, bez Nitro ograničenja i bez zasebnog podešavanja alata BlackHole.',
      stepsHeading: 'Podešavanje aplikacije Discord korak po korak',
      steps: [
        {
          title: 'Instalirajte Soundpad i ugrađeni virtualni mikrofon',
          body: 'Preuzmite najnovije izdanje aplikacije Soundpad, premjestite Soundpad.app u mapu Aplikacije, pokrenite je i kliknite Instaliraj na traci za virtualni mikrofon. Sustav macOS jednom će zatražiti vašu lozinku kako bi registrirao Soundpad Virtual Mic.',
        },
        {
          title: 'Odaberite svoj stvarni mikrofon u aplikaciji Soundpad',
          body: 'Otvorite Postavke u aplikaciji Soundpad, provjerite je li vaš fizički mikrofon (MacBook mikrofon, USB mikrofon ili slušalice s mikrofonom) odabran za prijenos glasa te odaberite slušalice ili zvučnike za lokalnu reprodukciju.',
        },
        {
          title: 'Promijenite ulazni uređaj u aplikaciji Discord',
          body: 'U aplikaciji Discord otvorite Korisničke postavke → Glas i video i postavite Ulazni uređaj na Soundpad Virtual Mic. Izlazni uređaj ostavite na svojim uobičajenim slušalicama ili zvučnicima.',
        },
        {
          title: 'Isključite smanjenje šuma Krisp',
          body: 'Pomaknite se dolje do odjeljka Obrada glasa i promijenite Smanjenje šuma s Krisp na Ništa. Krisp je obučen da propušta isključivo ljudski govor pa agresivno prigušuje glazbu, sirene i kratke zvučne efekte.',
        },
        {
          title: 'Po potrebi prilagodite osjetljivost ulaza',
          body: 'Ako tiši zvučni isječci ne aktiviraju glasovni prijenos, isključite opciju Automatski odredi osjetljivost ulaza u aplikaciji Discord i lagano spustite klizač, ili koristite način Pritisni za razgovor (Push-to-Talk).',
        },
      ],
      tipLabel: 'Savjet za korisnike slušalica:',
      tipBody:
        'Soundpad automatski odvaja glasnoću zvučnika od glasnoće virtualnog mikrofona, tako da isječke možete čuti ugodno tiho na vlastitim slušalicama dok u Discord šaljete čist i ujednačen zvuk.',
      clipsHeading: 'Korištenje YouTube i lokalnih audio isječaka',
      clipsBody:
        'Soundpad omogućuje povlačenje lokalnih datoteka, uvoz cijelih mapa ili lijepljenje poveznice s platformi YouTube, SoundCloud, TikTok i drugih servisa koje podržava yt-dlp kako biste isječke spremili izravno u biblioteku. Ugrađenim uređivačem za skraćivanje možete nedestruktivno ukloniti uvode ili tišinu prije nego što dodijelite prečac.',
      troubleHeading: 'Rješavanje problema za Discord soundboard',
      troubleHeaders: ['Simptom', 'Vjerojatni uzrok', 'Rješenje'],
      troubleRows: [
        [
          'Zvukovi su prijateljima utišani ili isprekidani',
          'Discord Krisp filtrira zvuk koji nije ljudski glas',
          'Postavite Glas i video → Smanjenje šuma na Ništa',
        ],
        [
          'Prijatelji čuju zvučne efekte, ali ne i vaš glas',
          'Miks mikrofona je utišan ili je odabran pogrešan fizički mikrofon',
          'Provjerite ikonu mikrofona na traci reproduktora u aplikaciji Soundpad i odaberite fizički mikrofon u Postavkama',
        ],
        [
          'Prečaci ne reagiraju tijekom igranja',
          'Nije dodijeljeno dopuštenje za Pristupačnost',
          'Omogućite Soundpad u Postavke sustava → Privatnost i sigurnost → Pristupačnost',
        ],
        [
          'Virtualni mikrofon se ne prikazuje u aplikaciji Discord',
          'CoreAudio nije osvježen ili upravljački program nije instaliran',
          'Instalirajte upravljački program iz Postavki aplikacije Soundpad, a zatim ponovno pokrenite Discord',
        ],
      ],
      faqHeading: 'Često postavljana pitanja',
      faqs: [
        {
          q: 'Zašto Discord prekida ili prigušuje zvukove mog soundboarda?',
          a: 'Discord prema zadanim postavkama uključuje smanjenje šuma Krisp, koje glazbu, meme isječke i zvučne efekte prepoznaje kao pozadinsku buku i filtrira ih. Otvorite Discord → Korisničke postavke → Glas i video i postavite Smanjenje šuma na Ništa.',
        },
        {
          q: 'Čuju li prijatelji moj glas dvostruko kada koristim Soundpad na platformi Discord?',
          a: 'Ne. Soundpad spaja vaš stvarni mikrofon i zvučne efekte u jedan jedinstveni signal za Soundpad Virtual Mic, a virtualni uređaj ne vraća u lokalni izlaz slušalica, čime se sprječavaju jeka i dvostruki glas.',
        },
        {
          q: 'Rade li globalni prečaci dok igram igre preko cijelog zaslona na Mac računalu?',
          a: 'Da. Nakon što odobrite dopuštenje Pristupačnost u Postavke sustava → Privatnost i sigurnost → Pristupačnost na sustavu macOS, vaši prečaci pokreću zvukove čak i kada je fokus na igri ili aplikaciji Discord.',
        },
        {
          q: 'Mogu li koristiti Soundpad u aplikaciji Discord bez pretplate Nitro?',
          a: 'Da. Soundpad šalje zvukove izravno kroz vaš virtualni mikrofon, pa možete puštati neograničen broj vlastitih MP3, WAV, FLAC, M4A i OGG isječaka u svakom glasovnom kanalu ili privatnom pozivu bez Discord Nitro ograničenja.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtualni mikrofon na Mac računalima: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Puštajte zvukove kroz mikrofon na sustavu macOS bez podešavanja u Audio MIDI Setup ili skupih Loopback licenci. Saznajte kako Soundpad Virtual Mic radi uz BlackHole.',
      keywords:
        'virtualni mikrofon mac, pustanje zvuka kroz mikrofon mac, soundpad virtual mic, blackhole alternativa soundboard mac, macos virtualni mikrofon discord zoom',
      breadcrumb: 'Virtualni mikrofon na Mac računalima',
      h1: 'Virtualni mikrofon na Mac računalima: ugrađeno usmjeravanje naspram alata BlackHole',
      lead: 'macOS ne dolazi s ugrađenim virtualnim mikrofonom za ubacivanje zvučnih efekata u glasovne razgovore. Evo kako integrirani CoreAudio upravljački program aplikacije Soundpad to rješava jednim klikom — bez onemogućavanja macOS tipki za glasnoću i bez sukoba s alatom BlackHole.',
      articleHeadline: 'Virtualni mikrofon na Mac računalima za soundboard: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Kako Soundpad usmjerava zvuk na sustavu macOS',
      howIntro:
        'Kada pokrenete zvučni isječak u aplikaciji Soundpad, audio pogon napisan u jeziku Rust dekodira datoteku u stvarnom vremenu i šalje dva neovisna toka:',
      howBullets: [
        {
          label: 'Lokalni tok za preslušavanje:',
          body: 'reproducira se na odabrane slušalice ili zvučnike (čujete samo zvučni isječak, nikada vlastiti glas).',
        },
        {
          label: 'Tok virtualnog mikrofona:',
          body: 'miješa vaš fizički mikrofon s aktivnim isječcima soundboarda i šalje kombinirani signal u Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Svaka aplikacija za glasovnu komunikaciju — Discord, Zoom, Microsoft Teams, Slack pozivi, FaceTime, OBS ili macOS igre — vidi Soundpad Virtual Mic kao standardni sistemski mikrofon.',
      compareHeading: 'Usporedba: Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Značajka', 'Soundpad Virtual Mic', 'BlackHole (ručno)', 'Loopback'],
      compareRows: [
        ['Cijena', 'Besplatno (MIT)', 'Besplatno (GPL)', 'Plaćeno ($99+)'],
        ['Potreban Audio MIDI Setup', 'Ne — instalacija u 1 klik', 'Da (Multi-Output + Aggregate)', 'Ne'],
        ['Hardverske macOS tipke za glasnoću i dalje rade', 'Da', 'Onemogućene na Multi-Output uređaju', 'Da'],
        ['Ugrađeni soundboard + globalni prečaci', 'Da', 'Ne (samo upravljački program)', 'Ne (samo aplikacija za usmjeravanje)'],
        ['Radi usporedno s postojećim BlackHole podešavanjem', 'Da', '—', 'Da'],
      ],
      ossHeading: 'Izgrađen na temeljima otvorenog koda',
      ossBody:
        'Soundpad Virtual Mic zasniva se na projektu BlackHole tvrtke Existential Audio, ali je kompajliran pod vlastitim identifikatorom upravljačkog programa tako da se nikada ne sukobljava s postojećom instalacijom alata BlackHole. Sve se izvršava lokalno na vašem Mac računalu bez usluga u oblaku, bez telemetrije i s minimalnim opterećenjem procesora.',
      faqHeading: 'Često postavljana pitanja',
      faqs: [
        {
          q: 'Moram li zasebno instalirati BlackHole kako bih koristio Soundpad na Mac računalu?',
          a: 'Ne. Soundpad sadrži vlastiti namjenski CoreAudio upravljački program pod nazivom Soundpad Virtual Mic, koji se instalira jednim klikom izravno iz aplikacije.',
        },
        {
          q: 'Dolazi li Soundpad Virtual Mic u sukob s BlackHole 2ch ili aplikacijom Loopback?',
          a: 'Ne. Soundpad Virtual Mic koristi vlastiti jedinstveni identifikator paketa upravljačkog programa i naziv uređaja, pa uredno radi uz BlackHole, Loopback ili Rogue Amoeba uređaje.',
        },
        {
          q: 'Zašto je namjenski virtualni mikrofon za soundboard jednostavniji od Multi-Output uređaja?',
          a: 'Kod samog alata BlackHole obično morate ručno stvarati Aggregate i Multi-Output uređaje u aplikaciji Audio MIDI Setup, što onemogućuje macOS tipke za glasnoću i lako uzrokuje povratnu spregu. Soundpad izravno u jeziku Rust usmjerava vaš stvarni mikrofon i isječke uz zasebne kontrole lokalne i mikrofonske glasnoće.',
        },
        {
          q: 'Kako mogu deinstalirati Soundpad Virtual Mic?',
          a: 'Upravljački program možete ukloniti izravno iz Postavki aplikacije Soundpad ili izbrisati /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver i ponovno pokrenuti servis coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad alternativa za Mac — Besplatan, izvoran soundboard otvorenog koda',
      metaDescription:
        'Tražite Soundpad za Mac? Soundpad za Mac je besplatan, izvorni macOS soundboard otvorenog koda s ugrađenim virtualnim mikrofonom, globalnim prečacima, popisima i YouTube uvozom.',
      keywords:
        'soundpad alternativa mac, soundpad za mac, soundpad macos besplatno, najbolji soundboard za mac, windows soundpad mac ekvivalent',
      breadcrumb: 'Soundpad alternativa za Mac',
      h1: 'Izvorna besplatna Soundpad alternativa za Mac',
      lead: 'Korisnici sustava Windows dugo se oslanjaju na Soundpad za pokretanje zvučnih efekata u glasovnom razgovoru, ali Steam verzija aplikacije Soundpad nikada nije objavljena za macOS. Soundpad za Mac donosi isti brzi tijek rada izvornim putem na Apple silicon i Intel Mac računala — potpuno besplatno.',
      articleHeadline: 'Najbolja besplatna Soundpad alternativa za Mac (izvorni macOS soundboard)',
      whyHeading: 'Zašto se korisnici koji prelaze s Windows aplikacije Soundpad odmah osjećaju kao kod kuće',
      whyBullets: [
        {
          label: 'Bez vanjskih aplikacija za usmjeravanje zvuka:',
          body: 'upravljački program virtualnog mikrofona instalira se jednim klikom unutar aplikacije Soundpad.',
        },
        {
          label: 'Globalni prečaci posvuda:',
          body: 'pritisnite tipkovnički prečac unutar igara, aplikacija Discord, Zoom ili Teams kako biste trenutno pustili bilo koji isječak.',
        },
        {
          label: 'Zvuk čujete i vi i vaši prijatelji:',
          body: 'odvojena glasnoća zvučnika i virtualnog mikrofona omogućuje precizno podešavanje bez preglasnog zvuka za bilo koga.',
        },
        {
          label: 'Popisi za reprodukciju, prikaz ikona i popisa te trenutačna pretraga:',
          body: 'organizirajte meme kolekcije, zvučne efekte za stolne RPG igre ili stream efekte baš kao u izvornoj Mac aplikaciji.',
        },
        {
          label: 'Nedestruktivno skraćivanje i glasnoća po zvuku:',
          body: 'izrežite uvode ili ujednačite glasne isječke bez mijenjanja izvornih audio datoteka.',
        },
        {
          label: 'Uvoz iz datoteka ili s poveznica:',
          body: 'podržava MP3, WAV, FLAC, M4A, OGG, AIFF, Opus te izravne poveznice putem alata yt-dlp.',
        },
      ],
      compareHeading: 'Kako se Soundpad za Mac uspoređuje s drugima',
      compareHeaders: ['Mogućnost', 'Soundpad za Mac', 'Windows Soundpad (Steam)', 'Web / Nitro soundboardi'],
      compareRows: [
        ['Radi izvorno na sustavu macOS', 'Da (Apple silicon i Intel)', 'Ne (samo Windows)', 'Samo preglednik / Discord'],
        ['Cijena i ograničenje isječaka', 'Besplatno, neograničeno isječaka', 'Plaćeno (demo ograničenje od 10 zvukova)', 'Pretplata / ograničen broj mjesta'],
        ['Radi u aplikacijama Zoom, Teams, Slack i igrama', 'Da (sistemski virtualni mikrofon)', 'Da (Windows)', 'Ne (samo jedna aplikacija)'],
        ['Otvoreni kod i rad bez interneta', 'Da (MIT)', 'Zatvoreni kod', 'U oblaku'],
        ['Jezici sučelja', '40 jezika', '~20 jezika', 'Razlikuje se'],
      ],
      faqHeading: 'Često postavljana pitanja',
      faqs: [
        {
          q: 'Je li Steam Soundpad dostupan za Mac?',
          a: 'Ne. Leppsoft Soundpad na platformi Steam dostupan je samo za Windows jer se oslanja na Windows WASAPI audio mehanizme. Soundpad za Mac je neovisna, besplatna macOS aplikacija otvorenog koda izgrađena posebno za CoreAudio.',
        },
        {
          q: 'Ima li Soundpad za Mac ograničenje broja zvukova ili probna ograničenja?',
          a: 'Ne. Soundpad za Mac potpuno je besplatan pod licencom MIT — bez demo ograničenja od 10 zvukova, bez pretplate, bez korisničkog računa i bez oglasa.',
        },
        {
          q: 'Mogu li reproducirati više preklapajućih zvukova istovremeno?',
          a: 'Da. U Postavkama možete birati između zamjene trenutačnog isječka i istovremenog slojevitog reproduciranja više isječaka.',
        },
        {
          q: 'Koje macOS aplikacije rade s aplikacijom Soundpad za Mac?',
          a: 'Svaka aplikacija koja dopušta odabir ulaznog mikrofona: Discord, Zoom, Microsoft Teams, Slack, Google Meet (u preglednicima Safari/Chrome/Firefox), FaceTime, OBS Studio i macOS igre.',
        },
      ],
    },
  },

  sl: {
    ui: {
      homeBreadcrumb: 'Soundpad za Mac',
      downloadCtaPrefix: 'Prenesi Soundpad',
      updatedLabel: 'Posodobljeno',
      discordMetaSuffix: 'Brezplačen in odprtokoden (MIT) · Apple silicon in Intel',
      virtualMicMetaSuffix: 'Domorodni zvočni pogon Rust · Odprtokodni gonilnik CoreAudio HAL',
      alternativeMetaSuffix: 'Odprtokodna licenca MIT · Domorodni SwiftUI + Rust',
      relatedHeading: 'Povezani vodniki',
      homeCardTitle: 'Domov — Soundpad za Mac',
      homeCardDesc: 'Celoten seznam funkcij, posnetki zaslona, 40 jezikov in neposreden prenos.',
    },
    cards: {
      discord: {
        title: 'Discord soundboard na računalniku Mac',
        description:
          'Navodila po korakih za nastavitev v programu Discord, odpravljanje motenj filtra Krisp in preprečevanje odmeva glasu.',
      },
      virtualMic: {
        title: 'Vgrajeni virtualni mikrofon proti BlackHole',
        description:
          'Kako Soundpad Virtual Mic domorodno deluje v sistemu macOS in brez konfliktov sobiva z orodjema BlackHole ali Loopback.',
      },
      alternative: {
        title: 'Soundpad alternativa za Mac',
        description:
          'Domorodna macOS alternativa programu Soundpad za Windows s splošnimi bližnjicami, seznami predvajanja in brez stroškov.',
      },
    },
    discord: {
      metaTitle: 'Discord soundboard za Mac — Brezplačen vodnik za nastavitev (brez Nitro in brez BlackHole)',
      metaDescription:
        'Kako nastaviti brezplačen Discord soundboard na računalniku Mac z aplikacijo Soundpad. Nastavitev virtualnega mikrofona po korakih, rešitev za Krisp, splošne bližnjice in preprečevanje odmeva.',
      keywords:
        'discord soundboard mac, mac soundboard za discord, brezplacen discord soundboard macos, predvajanje zvoka cez mikrofon discord mac, krisp soundboard resitev',
      breadcrumb: 'Discord soundboard na računalniku Mac',
      h1: 'Kako nastaviti brezplačen Discord soundboard na računalniku Mac',
      lead: 'Predvajajte neomejeno število lastnih zvočnih datotek MP3, WAV, FLAC, M4A in OGG v katerem koli glasovnem kanalu v programu Discord na sistemu macOS — s splošnimi bližnjicami, brez plačljive naročnine Nitro in brez ločenega nastavljanja gonilnika BlackHole.',
      stepsHeading: 'Nastavitev programa Discord po korakih',
      steps: [
        {
          title: 'Namestite Soundpad in vgrajeni virtualni mikrofon',
          body: 'Prenesite najnovejšo različico aplikacije Soundpad, premaknite Soundpad.app v mapo Aplikacije, jo zaženite in kliknite Namesti na pasici za virtualni mikrofon. Sistem macOS bo enkrat zahteval vaše geslo za registracijo naprave Soundpad Virtual Mic.',
        },
        {
          title: 'Izberite svoj pravi mikrofon v aplikaciji Soundpad',
          body: 'Odprite Nastavitve v aplikaciji Soundpad, preverite, ali je za prenos glasu izbran vaš fizični mikrofon (mikrofon MacBook, USB mikrofon ali slušalke), ter izberite slušalke ali zvočnike za lokalno predvajanje.',
        },
        {
          title: 'Preklopite vhodno napravo v programu Discord',
          body: 'V programu Discord odprite Uporabniške nastavitve → Glas in video ter nastavite Vhodno napravo na Soundpad Virtual Mic. Izhodno napravo pustite nastavljeno na vaše običajne slušalke ali zvočnike.',
        },
        {
          title: 'Izklopite odpravljanje šumov Krisp',
          body: 'Pomaknite se navzdol do razdelka Obdelava glasu in preklopite Odpravljanje šumov iz Krisp na Brez. Krisp je zasnovan tako, da ohranja le človeški govor, zato agresivno reže glasbo, sirene in kratke zvočne izseke.',
        },
        {
          title: 'Po potrebi prilagodite občutljivost vhoda',
          body: 'Če tišji zvočni izseki ne sprožijo glasovnega prenosa, v programu Discord izklopite možnost Samodejno določi občutljivost vhoda in drsnik nekoliko znižajte, ali pa uporabite način Pritisni in govori (Push-to-Talk).',
        },
      ],
      tipLabel: 'Nasvet za uporabnike slušalk:',
      tipBody:
        'Soundpad samodejno loči glasnost zvočnikov in glasnost virtualnega mikrofona, zato lahko izseke v svojih slušalkah poslušate na prijetni ravni, v Discord pa pošiljate čist in enakomeren zvok.',
      clipsHeading: 'Uporaba posnetkov iz storitve YouTube in lokalnih zvočnih izsekov',
      clipsBody:
        'Soundpad vam omogoča, da povlečete lokalne datoteke, uvozite cele mape ali prilepite povezavo iz storitev YouTube, SoundCloud, TikTok ali drugih spletnih mest, ki jih podpira yt-dlp, in izseke shranite neposredno v knjižnico. Z vgrajenim urejevalnikom za obrezovanje lahko nedestruktivno odstranite uvode ali tišino, preden dodelite bližnjico.',
      troubleHeading: 'Odpravljanje težav za Discord soundboard',
      troubleHeaders: ['Težava', 'Verjeten vzrok', 'Rešitev'],
      troubleRows: [
        [
          'Zvoki so za prijatelje utišani ali prekinjeni',
          'Discord Krisp filtrira zvok, ki ni človeški govor',
          'Nastavite Glas in video → Odpravljanje šumov na Brez',
        ],
        [
          'Prijatelji slišijo zvočne učinke, ne pa vašega glasu',
          'Mešanje mikrofona je utišano ali je izbran napačen fizični mikrofon',
          'Preverite ikono mikrofona v vrstici predvajalnika Soundpad in v Nastavitvah izberite svoj fizični mikrofon',
        ],
        [
          'Bližnjice ne delujejo med igranjem iger',
          'Dovoljenje za Dostopnost ni odobreno',
          'Omogočite Soundpad v Nastavitve sistema → Zasebnost in varnost → Dostopnost',
        ],
        [
          'Virtualnega mikrofona ni na seznamu v programu Discord',
          'CoreAudio ni osvežen ali gonilnik ni nameščen',
          'Namestite gonilnik iz Nastavitev aplikacije Soundpad in nato znova zaženite Discord',
        ],
      ],
      faqHeading: 'Pogosta vprašanja',
      faqs: [
        {
          q: 'Zakaj Discord reže ali utiša zvoke mojega soundboarda?',
          a: 'Discord privzeto vklopi odpravljanje šumov Krisp, ki glasbo, meme in zvočne učinke obravnava kot hrup v ozadju ter jih odstrani. Odprite Discord → Uporabniške nastavitve → Glas in video in nastavite Odpravljanje šumov na Brez.',
        },
        {
          q: 'Ali me prijatelji slišijo dvojno, ko uporabljam Soundpad v programu Discord?',
          a: 'Ne. Soundpad združi vaš pravi mikrofon in zvočne učinke v enoten signal za Soundpad Virtual Mic, virtualne naprave pa ne pošilja v vaše slušalke, kar preprečuje odmev in dvojni glas.',
        },
        {
          q: 'Ali splošne bližnjice delujejo med igranjem celozaslonskih iger na računalniku Mac?',
          a: 'Da. Ko v sistemu macOS odobrite dovoljenje v Nastavitve sistema → Zasebnost in varnost → Dostopnost, vaše bližnjice sprožajo zvoke tudi takrat, ko je v ospredju Discord ali igra.',
        },
        {
          q: 'Ali lahko uporabljam Soundpad v programu Discord brez naročnine Nitro?',
          a: 'Da. Soundpad pošilja zvoke neposredno prek vašega virtualnega mikrofona, zato lahko predvajate neomejeno število lastnih izsekov MP3, WAV, FLAC, M4A in OGG v katerem koli glasovnem kanalu ali zasebnem klicu brez omejitev naročnine Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtualni mikrofon na računalniku Mac: Soundpad Virtual Mic proti BlackHole',
      metaDescription:
        'Predvajajte zvoke prek mikrofona na sistemu macOS brez orodja Audio MIDI Setup ali plačljive licence za Loopback. Spoznajte, kako Soundpad Virtual Mic deluje vzporedno z BlackHole.',
      keywords:
        'virtualni mikrofon mac, predvajanje zvoka cez mikrofon mac, soundpad virtual mic, blackhole alternativa soundboard mac, macos virtualni mikrofon discord zoom',
      breadcrumb: 'Virtualni mikrofon na računalniku Mac',
      h1: 'Virtualni mikrofon na računalniku Mac: vgrajeno usmerjanje proti BlackHole',
      lead: 'macOS nima vgrajenega virtualnega mikrofona za vključevanje zvočnih učinkov v glasovni klepet. Tukaj je razlaga, kako priloženi CoreAudio gonilnik aplikacije Soundpad to reši z enim klikom — brez onemogočanja macOS tipk za glasnost in brez konfliktov z orodjem BlackHole.',
      articleHeadline: 'Virtualni mikrofon na računalniku Mac za soundboard: Soundpad Virtual Mic proti BlackHole',
      howHeading: 'Kako Soundpad usmerja zvok v sistemu macOS',
      howIntro:
        'Ko v aplikaciji Soundpad predvajate zvočni izsek, zvočni pogon v jeziku Rust datoteko sproti dekodira in pošlje dva ločena toka:',
      howBullets: [
        {
          label: 'Lokalni tok za spremljanje:',
          body: 'predvaja se na izbrane slušalke ali zvočnike (slišite le zvočni izsek, nikoli svojega glasu).',
        },
        {
          label: 'Tok virtualnega mikrofona:',
          body: 'zmeša vaš fizični mikrofon z aktivnimi zvočnimi izseki in združeni signal zapiše v Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Vsaka aplikacija za glasovno komunikacijo — Discord, Zoom, Microsoft Teams, Slack klici, FaceTime, OBS ali igre za macOS — vidi Soundpad Virtual Mic kot običajen sistemski mikrofon.',
      compareHeading: 'Primerjava: Soundpad Virtual Mic proti BlackHole in Loopback',
      compareHeaders: ['Funkcija', 'Soundpad Virtual Mic', 'BlackHole (ročno)', 'Loopback'],
      compareRows: [
        ['Cena', 'Brezplačno (MIT)', 'Brezplačno (GPL)', 'Plačljivo ($99+)'],
        ['Potreben Audio MIDI Setup', 'Ne — namestitev z 1 klikom', 'Da (Multi-Output + Aggregate)', 'Ne'],
        ['Strojna tipkala macOS za glasnost še delujejo', 'Da', 'Onemogočena pri napravi Multi-Output', 'Da'],
        ['Vgrajen soundboard + splošne bližnjice', 'Da', 'Ne (samo gonilnik za usmerjanje)', 'Ne (samo aplikacija za usmerjanje)'],
        ['Sobiva z obstoječo namestitvijo BlackHole', 'Da', '—', 'Da'],
      ],
      ossHeading: 'Zgrajeno na odprtokodnih temeljih',
      ossBody:
        'Soundpad Virtual Mic izhaja iz projekta BlackHole razvijalca Existential Audio, vendar je preveden pod lastnim identifikatorjem gonilnika, zato nikoli ne pride v spor z obstoječo namestitvijo BlackHole. Vse poteka lokalno na vašem računalniku Mac brez storitev v oblaku, brez telemetrije in z minimalno obremenitvijo procesorja.',
      faqHeading: 'Pogosta vprašanja',
      faqs: [
        {
          q: 'Ali moram posebej namestiti BlackHole za uporabo aplikacije Soundpad na računalniku Mac?',
          a: 'Ne. Soundpad vsebuje lasten namenski CoreAudio gonilnik z imenom Soundpad Virtual Mic, ki se namesti z enim klikom neposredno iz aplikacije.',
        },
        {
          q: 'Ali se Soundpad Virtual Mic tepe z napravami BlackHole 2ch ali Loopback?',
          a: 'Ne. Soundpad Virtual Mic uporablja lasten edinstven identifikator paketa gonilnika in ime naprave, zato brez težav deluje vzporedno z BlackHole, Loopback ali napravami Rogue Amoeba.',
        },
        {
          q: 'Zakaj je namenski virtualni mikrofon za soundboard lažji za uporabo od naprav Multi-Output?',
          a: 'Pri samem gonilniku BlackHole morate v orodju Audio MIDI Setup običajno ročno nastaviti Aggregate in Multi-Output naprave, kar onemogoči tipke za glasnost v sistemu macOS in hitro povzroči zvočno povratno zanko. Soundpad neposredno v jeziku Rust usmerja vaš pravi mikrofon in zvočne izseke z ločenima drsnikoma za lokalno in mikrofonsko glasnost.',
        },
        {
          q: 'Kako odstranim Soundpad Virtual Mic?',
          a: 'Gonilnik lahko odstranite neposredno iz Nastavitev aplikacije Soundpad ali izbrišete /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver in znova zaženete proces coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad alternativa za Mac — Brezplačen, domoroden in odprtokoden soundboard',
      metaDescription:
        'Iščete Soundpad za Mac? Soundpad za Mac je brezplačen, odprtokoden in domoroden macOS soundboard z vgrajenim virtualnim mikrofonom, splošnimi bližnjicami, seznami in uvozom iz storitve YouTube.',
      keywords:
        'soundpad alternativa mac, soundpad za mac, soundpad macos brezplacno, najboljsi soundboard za mac, windows soundpad mac zamenjava',
      breadcrumb: 'Soundpad alternativa za Mac',
      h1: 'Domorodna brezplačna Soundpad alternativa za Mac',
      lead: 'Uporabniki sistema Windows se že dolgo zanašajo na Soundpad za predvajanje zvočnih učinkov v glasovnem klepetu, vendar različica Soundpad na platformi Steam nikoli ni izšla za macOS. Soundpad za Mac prinaša enak hiter potek dela domorodno na računalnike Mac s procesorji Apple silicon in Intel — popolnoma brezplačno.',
      articleHeadline: 'Najboljša brezplačna Soundpad alternativa za Mac (domorodni macOS soundboard)',
      whyHeading: 'Zakaj se uporabniki, ki prehajajo iz programa Windows Soundpad, takoj počutijo domače',
      whyBullets: [
        {
          label: 'Brez zunanjih programov za usmerjanje zvoka:',
          body: 'gonilnik virtualnega mikrofona se namesti z enim klikom neposredno v aplikaciji Soundpad.',
        },
        {
          label: 'Splošne bližnjice povsod:',
          body: 'pritisnite bližnjico v igrah ali programih Discord, Zoom in Teams za takojšnje predvajanje katerega koli izseka.',
        },
        {
          label: 'Zvok slišite tako vi kot vaši prijatelji:',
          body: 'ločena glasnost zvočnikov in virtualnega mikrofona omogoča natančno prilagoditev brez preglasnega zvoka.',
        },
        {
          label: 'Seznami predvajanja, pogled ikon in seznama ter takojšnje iskanje:',
          body: 'uredite pakete memov, učinke za namizne RPG igre ali zvočne signale za prenose kot v pravi domorodni aplikaciji za Mac.',
        },
        {
          label: 'Nedestruktivno obrezovanje in glasnost posameznega zvoka:',
          body: 'skrajšajte uvode ali uravnotežite glasne izseke brez spreminjanja izvirnih zvočnih datotek.',
        },
        {
          label: 'Uvoz iz datotek ali spletnih povezav:',
          body: 'podpira formate MP3, WAV, FLAC, M4A, OGG, AIFF, Opus ter neposredne povezave prek orodja yt-dlp.',
        },
      ],
      compareHeading: 'Primerjava aplikacije Soundpad za Mac z drugimi rešitvami',
      compareHeaders: ['Zmogljivost', 'Soundpad za Mac', 'Windows Soundpad (Steam)', 'Spletni / Nitro soundboardi'],
      compareRows: [
        ['Deluje domorodno v sistemu macOS', 'Da (Apple silicon in Intel)', 'Ne (samo Windows)', 'Samo brskalnik / Discord'],
        ['Cena in omejitev števila izsekov', 'Brezplačno, neomejeno izsekov', 'Plačljivo (demo omejitev 10 zvokov)', 'Naročnina / omejitev mest'],
        ['Deluje v programih Zoom, Teams, Slack in igrah', 'Da (sistemski virtualni mikrofon)', 'Da (Windows)', 'Ne (samo ena aplikacija)'],
        ['Odprtokodno in brez interneta', 'Da (MIT)', 'Zaprta koda', 'Gostovanje v oblaku'],
        ['Jeziki vmesnika', '40 jezikov', '~20 jezikov', 'Različno'],
      ],
      faqHeading: 'Pogosta vprašanja',
      faqs: [
        {
          q: 'Ali je Steam Soundpad na voljo za Mac?',
          a: 'Ne. Leppsoft Soundpad na platformi Steam je namenjen izključno sistemu Windows, ker se opira na zvočne vmesnike Windows WASAPI. Soundpad za Mac je neodvisna, brezplačna in odprtokodna macOS aplikacija, zgrajena posebej za CoreAudio.',
        },
        {
          q: 'Ali ima Soundpad za Mac omejitev števila zvokov ali preizkusne omejitve?',
          a: 'Ne. Soundpad za Mac je popolnoma brezplačen pod licenco MIT — brez demo omejitve 10 zvokov, brez naročnine, brez računa in brez oglasov.',
        },
        {
          q: 'Ali lahko hkrati predvajam več prekrivajočih se zvokov?',
          a: 'Da. V Nastavitvah lahko preklapljate med zamenjavo trenutnega izseka in sočasnim plastenjem več prekrivajočih se zvokov.',
        },
        {
          q: 'Katere aplikacije v sistemu macOS delujejo s programom Soundpad za Mac?',
          a: 'Vsaka aplikacija, ki omogoča izbiro vhodnega mikrofona: Discord, Zoom, Microsoft Teams, Slack, Google Meet (v brskalnikih Safari/Chrome/Firefox), FaceTime, OBS Studio in igre za macOS.',
        },
      ],
    },
  },

  lt: {
    ui: {
      homeBreadcrumb: 'Soundpad skirtas Mac',
      downloadCtaPrefix: 'Atsisiųsti Soundpad',
      updatedLabel: 'Atnaujinta',
      discordMetaSuffix: 'Nemokama ir MIT atvirojo kodo · Apple silicon ir Intel',
      virtualMicMetaSuffix: 'Natyvus Rust garso variklis · Atvirojo kodo CoreAudio HAL tvarkyklė',
      alternativeMetaSuffix: 'MIT atvirojo kodo · Natyvus SwiftUI + Rust',
      relatedHeading: 'Susiję gidai',
      homeCardTitle: 'Soundpad skirtas Mac pradžia',
      homeCardDesc: 'Visas funkcijų sąrašas, ekrano nuotraukos, 40 kalbų ir tiesioginis atsisiuntimas.',
    },
    cards: {
      discord: {
        title: 'Discord garsų lenta „Mac“ kompiuteryje',
        description:
          'Nuoseklus Discord nustatymo gidas, Krisp triukšmo slopinimo sprendimas ir dvigubo balso aido prevencija.',
      },
      virtualMic: {
        title: 'Integruotas virtualus mikrofonas palyginti su BlackHole',
        description:
          'Kaip Soundpad Virtual Mic natyviai veikia macOS sistemoje ir be konfliktų veikia kartu su BlackHole ar Loopback.',
      },
      alternative: {
        title: 'Soundpad alternatyva Mac kompiuteriams',
        description:
          'Natyvi macOS alternatyva Windows programai Soundpad su globaliais sparčiaisiais klavišais, grojaraščiais ir be jokių mokesčių.',
      },
    },
    discord: {
      metaTitle: 'Discord garsų lenta (soundboard) Mac kompiuteriams — Nemokamas nustatymo gidas (be Nitro, be BlackHole)',
      metaDescription:
        'Kaip nemokamai nustatyti Discord garsų lentą (soundboard) Mac kompiuteryje su Soundpad. Virtualaus mikrofono diegimas žingsnis po žingsnio, Krisp sprendimas, spartieji klavišai ir aido šalinimas.',
      keywords:
        'discord soundboard mac, discord garsu lenta mac, nemokamas discord soundboard macos, leisti garsus per mikrofona discord mac, krisp soundboard sprendimas',
      breadcrumb: 'Discord garsų lenta „Mac“ kompiuteryje',
      h1: 'Kaip nemokamai nustatyti Discord garsų lentą „Mac“ kompiuteryje',
      lead: 'Leiskite neribotą kiekį savų MP3, WAV, FLAC, M4A ir OGG garsų bet kuriame Discord balso kanale macOS sistemoje — su globaliais sparčiaisiais klavišais, be Nitro mokamų ribojimų ir be atskiro BlackHole diegimo.',
      stepsHeading: 'Nuoseklus Discord nustatymas',
      steps: [
        {
          title: 'Įdiekite Soundpad ir integruotą virtualų mikrofoną',
          body: 'Atsisiųskite naujausią Soundpad leidimą, perkelkite Soundpad.app į aplanką Programos, paleiskite programą ir virtualaus mikrofono juostoje spustelėkite Įdiegti. Sistema macOS vieną kartą paprašys jūsų slaptažodžio, kad užregistruotų Soundpad Virtual Mic.',
        },
        {
          title: 'Pasirinkite tikrąjį mikrofoną programoje Soundpad',
          body: 'Atidarykite Soundpad Nustatymus, patikrinkite, ar jūsų fizinis mikrofonas (MacBook mikrofonas, USB mikrofonas ar ausinių mikrofonas) pasirinktas balso perdavimui, o lokaliam klausymuisi nurodykite savo ausines arba garsiakalbius.',
        },
        {
          title: 'Pakeiskite įvesties įrenginį programoje Discord',
          body: 'Programoje Discord atidarykite Naudotojo nustatymai → Balsas ir vaizdas ir laukelyje Įvesties įrenginys pasirinkite Soundpad Virtual Mic. Išvesties įrenginį palikite įprastoms ausinėms arba garsiakalbiams.',
        },
        {
          title: 'Išjunkite Krisp triukšmo slopinimą',
          body: 'Slinkite žemyn iki skilties Balso apdorojimas ir pakeiskite Triukšmo slopinimas iš Krisp į Jokio. Krisp yra apmokytas praleisti tik žmogaus kalbą, todėl agresyviai nutildo muziką, sirenas ir memų įrašus.',
        },
        {
          title: 'Prireikus pakoreguokite įvesties jautrumą',
          body: 'Jei tylesni garso įrašai neatidaro balso perdavimo, programoje Discord išjunkite parinktį Automatiškai nustatyti įvesties jautrumą ir šiek tiek sumažinkite slankiklį, arba naudokite režimą Spausti ir kalbėti (Push-to-Talk).',
        },
      ],
      tipLabel: 'Patarimas ausinių naudotojams:',
      tipBody:
        'Soundpad automatiškai atskiria garsiakalbių garsumą nuo virtualaus mikrofono garsumo, todėl patys galite girdėti garsus patogiu lygiu, o į Discord siųsti aiškų ir tolygų garsą.',
      clipsHeading: 'YouTube ir vietinių garso įrašų naudojimas',
      clipsBody:
        'Soundpad leidžia tiesiog nutempti vietinius failus, importuoti ištisus aplankus arba įklijuoti nuorodą iš YouTube, SoundCloud, TikTok ar kitų yt-dlp palaikomų svetainių ir išsaugoti įrašus tiesiai savo bibliotekoje. Prieš priskirdami spartųjį klavišą, integruotu apkarpymo redaktoriumi galite nedestruktyviai nukirpti įžangas ar tylos pauzes.',
      troubleHeading: 'Discord garsų lentos trikčių šalinimas',
      troubleHeaders: ['Požymis', 'Tikėtina priežastis', 'Sprendimas'],
      troubleRows: [
        [
          'Draugai negirdi garsų arba jie trūkinėja',
          'Discord Krisp filtruoja ne žmogaus balso garsus',
          'Nustatykite Balsas ir vaizdas → Triukšmo slopinimas į Jokio',
        ],
        [
          'Draugai girdi garso efektus, bet negirdi jūsų balso',
          'Mikrofono įmaišymas nutildytas arba pasirinktas neteisingas fizinis mikrofonas',
          'Patikrinkite mikrofono piktogramą Soundpad grotuvo juostoje ir Nustatymuose pasirinkite savo fizinį mikrofoną',
        ],
        [
          'Spartieji klavišai neveikia žaidimuose',
          'Nesuteiktas Prieinamumo leidimas',
          'Įjunkite Soundpad skiltyje Sistemos nustatymai → Privatumas ir saugumas → Prieinamumas',
        ],
        [
          'Virtualaus mikrofono nematyti programoje Discord',
          'CoreAudio neatnaujintas arba tvarkyklė neįdiegta',
          'Įdiekite tvarkyklę per Soundpad Nustatymus, tada iš naujo paleiskite Discord',
        ],
      ],
      faqHeading: 'Dažniausiai užduodami klausimai',
      faqs: [
        {
          q: 'Kodėl Discord nutraukia mano garsų lentos garsą?',
          a: 'Discord pagal numatytuosius nustatymus įjungia Krisp triukšmo slopinimą, kuris muziką, memus ir garso efektus palaiko foniniu triukšmu ir juos išfiltruoja. Atidarykite Discord → Naudotojo nustatymai → Balsas ir vaizdas ir nustatykite Triukšmo slopinimas į Jokio.',
        },
        {
          q: 'Ar draugai girdės mano balsą dvigubai naudojant Soundpad programoje Discord?',
          a: 'Ne. Soundpad sujungia jūsų tikrąjį mikrofoną ir garso efektus į vieną Soundpad Virtual Mic srautą ir nenukreipia virtualaus įrenginio į jūsų ausines, todėl išvengiama aido ir dvigubo balso.',
        },
        {
          q: 'Ar globalūs spartieji klavišai veikia žaidžiant viso ekrano žaidimus Mac kompiuteryje?',
          a: 'Taip. Suteikus Prieinamumo leidimą skiltyje Sistemos nustatymai → Privatumas ir saugumas → Prieinamumas sistemoje macOS, jūsų spartieji klavišai paleidžia garsus net tada, kai aktyvus Discord ar žaidimo langas.',
        },
        {
          q: 'Ar galiu naudoti Soundpad programoje Discord nepirkdamas Nitro?',
          a: 'Taip. Soundpad siunčia garsus tiesiogiai per jūsų virtualų mikrofoną, todėl galite leisti neribotą kiekį savų MP3, WAV, FLAC, M4A ir OGG įrašų bet kuriame balso kanale ar asmeniniame skambutyje be Discord Nitro apribojimų.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtualus mikrofonas Mac kompiuteryje: Soundpad Virtual Mic ir BlackHole palyginimas',
      metaDescription:
        'Leiskite garsus per mikrofoną macOS sistemoje be Audio MIDI Setup konfigūravimo ar mokamų Loopback licencijų. Sužinokite, kaip Soundpad Virtual Mic veikia kartu su BlackHole.',
      keywords:
        'virtualus mikrofonas mac, leisti garsa per mikrofona mac, soundpad virtual mic, blackhole alternatyva soundboard mac, macos virtualus mikrofonas discord zoom',
      breadcrumb: 'Virtualus mikrofonas Mac kompiuteryje',
      h1: 'Virtualus mikrofonas Mac kompiuteryje: integruotas nukreipimas palyginti su BlackHole',
      lead: 'macOS neturi integruoto virtualaus mikrofono garso efektams įterpti į balso pokalbius. Štai kaip kartu su Soundpad pateikiama CoreAudio tvarkyklė tai išsprendžia vienu spustelėjimu — nesugadindama macOS garsumo klavišų ir nekonfliktuodama su BlackHole.',
      articleHeadline: 'Virtualus mikrofonas Mac kompiuteriams ir garsų lentoms: Soundpad Virtual Mic ir BlackHole',
      howHeading: 'Kaip Soundpad nukreipia garsą macOS sistemoje',
      howIntro:
        'Kai programoje Soundpad paleidžiate garso įrašą, Rust kalba parašytas garso variklis realiuoju laiku dekoduoja failą ir siunčia du nepriklausomus srautus:',
      howBullets: [
        {
          label: 'Vietinis klausymosi srautas:',
          body: 'grojamas į pasirinktas ausines arba garsiakalbius (girdite tik patį garso įrašą, niekada savo balso).',
        },
        {
          label: 'Virtualaus mikrofono srautas:',
          body: 'sujungia jūsų fizinį mikrofoną su aktyviais garsų lentos įrašais ir įrašo bendrą signalą į Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Kiekviena balso programa — Discord, Zoom, Microsoft Teams, Slack pokalbiai, FaceTime, OBS ar macOS žaidimai — mato Soundpad Virtual Mic kaip standartinį sistemos mikrofoną.',
      compareHeading: 'Soundpad Virtual Mic, BlackHole ir Loopback palyginimas',
      compareHeaders: ['Funkcija', 'Soundpad Virtual Mic', 'BlackHole (rankinis)', 'Loopback'],
      compareRows: [
        ['Kaina', 'Nemokama (MIT)', 'Nemokama (GPL)', 'Mokama ($99+)'],
        ['Reikalingas Audio MIDI Setup', 'Ne — įdiegimas 1 spustelėjimu', 'Taip (Multi-Output + Aggregate)', 'Ne'],
        ['macOS aparatiniai garsumo klavišai veikia toliau', 'Taip', 'Išjungti naudojant Multi-Output įrenginį', 'Taip'],
        ['Integruota garsų lenta + globalūs spartieji klavišai', 'Taip', 'Ne (tik nukreipimo tvarkyklė)', 'Ne (tik nukreipimo programa)'],
        ['Veikia kartu su esama BlackHole sąranka', 'Taip', '—', 'Taip'],
      ],
      ossHeading: 'Sukurta ant atvirojo kodo pagrindų',
      ossBody:
        'Soundpad Virtual Mic yra sukurtas remiantis Existential Audio projektu BlackHole, tačiau sukompiliuotas naudojant nuosavą tvarkyklės identifikatorių, todėl niekada nesusiduria su esamu BlackHole diegimu. Viskas vyksta lokaliai jūsų Mac kompiuteryje be jokių debesijos paslaugų, be telemetrijos ir su minimalia procesoriaus apkrova.',
      faqHeading: 'Dažniausiai užduodami klausimai',
      faqs: [
        {
          q: 'Ar reikia atskirai įdiegti BlackHole, kad galėčiau naudoti Soundpad Mac kompiuteryje?',
          a: 'Ne. Soundpad turi nuosavą tam skirtą CoreAudio tvarkyklę Soundpad Virtual Mic, kurią galima įdiegti vienu spustelėjimu tiesiai iš programos.',
        },
        {
          q: 'Ar Soundpad Virtual Mic konfliktuoja su BlackHole 2ch arba Loopback?',
          a: 'Ne. Soundpad Virtual Mic naudoja savo unikalų tvarkyklės paketo identifikatorių ir įrenginio pavadinimą, todėl sklandžiai veikia greta BlackHole, Loopback ar Rogue Amoeba įrenginių.',
        },
        {
          q: 'Kodėl specialus garsų lentos virtualus mikrofonas yra patogesnis nei Multi-Output įrenginiai?',
          a: 'Naudojant vien tik BlackHole, programoje Audio MIDI Setup paprastai tenka kurti Aggregate ir Multi-Output įrenginius, o tai išjungia macOS garsumo klavišus ir lengvai sukelia grįžtamąjį ryšį. Soundpad tiesiogiai Rust variklyje nukreipia jūsų tikrąjį mikrofoną ir garso įrašus su atskirais vietinio ir mikrofono garsumo valdikliais.',
        },
        {
          q: 'Kaip pašalinti Soundpad Virtual Mic?',
          a: 'Tvarkyklę galite pašalinti tiesiai iš Soundpad Nustatymų arba ištrinti /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver ir iš naujo paleisti coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad alternatyva Mac kompiuteriams — Nemokama, natyvi atvirojo kodo garsų lenta',
      metaDescription:
        'Ieškote Soundpad Mac kompiuteriui? Soundpad skirtas Mac yra nemokama, atvirojo kodo natyvi macOS garsų lenta su integruotu virtualiu mikrofonu, sparčiaisiais klavišais, grojaraščiais ir YouTube importu.',
      keywords:
        'soundpad alternatyva mac, soundpad mac, soundpad macos nemokamai, geriausia garsu lenta mac, windows soundpad atitikmuo mac',
      breadcrumb: 'Soundpad alternatyva Mac kompiuteriams',
      h1: 'Natyvi nemokama Soundpad alternatyva Mac kompiuteriams',
      lead: 'Windows naudotojai jau seniai pasikliauja Soundpad garso efektams balso pokalbiuose, tačiau Steam parduotuvės Soundpad taip ir nebuvo išleista macOS sistemai. Soundpad skirtas Mac perkelia tą patį greitą darbo principą natyviai į Apple silicon ir Intel Mac kompiuterius — visiškai nemokamai.',
      articleHeadline: 'Geriausia nemokama Soundpad alternatyva Mac kompiuteriams (natyvi macOS garsų lenta)',
      whyHeading: 'Kodėl pereinantys iš Windows Soundpad iškart jaučiasi kaip namie',
      whyBullets: [
        {
          label: 'Jokių papildomų garso nukreipimo programų:',
          body: 'virtualaus mikrofono tvarkyklė įdiegiama vienu spustelėjimu tiesiai programoje Soundpad.',
        },
        {
          label: 'Globalūs spartieji klavišai visur:',
          body: 'spauskite klavišų kombinaciją žaidimuose, Discord, Zoom ar Teams ir akimirksniu paleiskite bet kurį įrašą.',
        },
        {
          label: 'Garsą girdite ir jūs, ir jūsų draugai:',
          body: 'atskiras garsiakalbių ir virtualaus mikrofono garsumas leidžia tiksliai suderinti garsą niekam nepakenkiant ausims.',
        },
        {
          label: 'Grojaraščiai, piktogramų ir sąrašo rodiniai bei momentinė paieška:',
          body: 'tvarkykite memų rinkinius, stalo RPG garso efektus ar transliacijų intarpus kaip tikroje natyvioje Mac programoje.',
        },
        {
          label: 'Nedestruktyvus apkarpymas ir individualus garsumas:',
          body: 'nukirpkite įžangas ar suvienodinkite garsius įrašus nekeisdami originalių garso failų.',
        },
        {
          label: 'Importas iš failų arba URL nuorodų:',
          body: 'palaiko MP3, WAV, FLAC, M4A, OGG, AIFF, Opus formatus ir tiesiogines nuorodas per yt-dlp.',
        },
      ],
      compareHeading: 'Kaip Soundpad skirtas Mac atrodo palyginti su kitais',
      compareHeaders: ['Galimybė', 'Soundpad skirtas Mac', 'Windows Soundpad (Steam)', 'Naršyklės / Nitro garsų lentos'],
      compareRows: [
        ['Veikia natyviai macOS sistemoje', 'Taip (Apple silicon ir Intel)', 'Ne (tik Windows)', 'Tik naršyklėje / Discord'],
        ['Kaina ir įrašų limitas', 'Nemokama, neriboti įrašai', 'Mokama (10 garsų demo limitas)', 'Prenumerata / vietų limitai'],
        ['Veikia Zoom, Teams, Slack ir žaidimuose', 'Taip (sisteminis virtualus mikrofonas)', 'Taip (Windows)', 'Ne (tik vienoje programoje)'],
        ['Atvirasis kodas ir veikimas be interneto', 'Taip (MIT)', 'Uždarasis kodas', 'Debesijoje'],
        ['Sąsajos kalbos', '40 kalbų', '~20 kalbų', 'Skiriasi'],
      ],
      faqHeading: 'Dažniausiai užduodami klausimai',
      faqs: [
        {
          q: 'Ar Steam Soundpad yra prieinama Mac kompiuteriams?',
          a: 'Ne. Leppsoft Soundpad platformoje Steam skirta tik Windows, nes remiasi Windows WASAPI garso sąsajomis. Soundpad skirtas Mac yra nepriklausoma, nemokama, atvirojo kodo macOS programa, sukurta specialiai su CoreAudio.',
        },
        {
          q: 'Ar Soundpad skirtas Mac turi garsų skaičiaus ribojimą ar bandomosios versijos ženklus?',
          a: 'Ne. Soundpad skirtas Mac yra visiškai nemokama pagal MIT licenciją — jokio 10 garsų demo limito, jokios prenumeratos, jokios paskyros ir jokių reklamų.',
        },
        {
          q: 'Ar galiu vienu metu leisti kelis persidengiančius garsus?',
          a: 'Taip. Nustatymuose galite pasirinkti, ar naujas įrašas pakeis dabartinį, ar keli garsai bus sluoksniuojami vienu metu.',
        },
        {
          q: 'Kurios macOS programos veikia su Soundpad skirtas Mac?',
          a: 'Bet kuri programa, leidžianti pasirinkti mikrofono įvestį: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safari/Chrome/Firefox naršyklėse), FaceTime, OBS Studio ir macOS žaidimai.',
        },
      ],
    },
  },

  lv: {
    ui: {
      homeBreadcrumb: 'Soundpad priekš Mac',
      downloadCtaPrefix: 'Lejupielādēt Soundpad',
      updatedLabel: 'Atjaunināts',
      discordMetaSuffix: 'Bezmaksas un MIT atvērtā pirmkoda · Apple silicon un Intel',
      virtualMicMetaSuffix: 'Natīvs Rust audio dzinis · Atvērtā pirmkoda CoreAudio HAL draiveris',
      alternativeMetaSuffix: 'MIT atvērtā pirmkoda · Natīvs SwiftUI + Rust',
      relatedHeading: 'Saistītie ceļveži',
      homeCardTitle: 'Soundpad priekš Mac sākumlapa',
      homeCardDesc: 'Pilns funkciju saraksts, ekrānuzņēmumi, 40 valodas un tiešā lejupielāde.',
    },
    cards: {
      discord: {
        title: 'Discord skaņu panelis Mac datorā',
        description:
          'Soli pa solim Discord iestatīšana, Krisp trokšņu slāpēšanas risinājums un dubultās balss atbalss novēršana.',
      },
      virtualMic: {
        title: 'Iebūvētais virtuālais mikrofons pret BlackHole',
        description:
          'Kā Soundpad Virtual Mic natīvi darbojas macOS sistēmā un bez konfliktiem sadzīvo ar BlackHole vai Loopback.',
      },
      alternative: {
        title: 'Soundpad alternatīva Mac datoriem',
        description:
          'Natīva macOS alternatīva Windows programmai Soundpad ar globāliem īsinājumtaustiņiem, atskaņošanas sarakstiem un bez maksas.',
      },
    },
    discord: {
      metaTitle: 'Discord skaņu panelis (soundboard) Mac datoriem — Bezmaksas iestatīšanas ceļvedis (bez Nitro, bez BlackHole)',
      metaDescription:
        'Kā bez maksas iestatīt Discord skaņu paneli (soundboard) Mac datorā ar Soundpad. Virtuālā mikrofona uzstādīšana soli pa solim, Krisp risinājums, globālie īsinājumtaustiņi un atbalss novēršana.',
      keywords:
        'discord soundboard mac, discord skanu panelis mac, bezmaksas discord soundboard macos, atskanot skanu caur mikrofonu discord mac, krisp soundboard risinajums',
      breadcrumb: 'Discord skaņu panelis Mac datorā',
      h1: 'Kā bez maksas iestatīt Discord skaņu paneli Mac datorā',
      lead: 'Atskaņojiet neierobežotu skaitu savu MP3, WAV, FLAC, M4A un OGG skaņu jebkurā Discord balss kanālā macOS sistēmā — ar globāliem īsinājumtaustiņiem, bez Nitro maksas ierobežojumiem un bez atsevišķas BlackHole uzstādīšanas.',
      stepsHeading: 'Discord iestatīšana soli pa solim',
      steps: [
        {
          title: 'Instalējiet Soundpad un iebūvēto virtuālo mikrofonu',
          body: 'Lejupielādējiet jaunāko Soundpad versiju, pārvietojiet Soundpad.app uz mapi Lietotnes, palaidiet to un virtuālā mikrofona joslā noklikšķiniet Instalēt. macOS vienu reizi pieprasīs jūsu paroli, lai reģistrētu Soundpad Virtual Mic.',
        },
        {
          title: 'Izvēlieties savu īsto mikrofonu lietotnē Soundpad',
          body: 'Atveriet Soundpad Iestatījumus, pārliecinieties, ka balss pārraidei ir atlasīts jūsu fiziskais mikrofons (MacBook mikrofons, USB mikrofons vai austiņas), un vietējai atskaņošanai izvēlieties savas austiņas vai skaļruņus.',
        },
        {
          title: 'Nomainiet ievades ierīci lietotnē Discord',
          body: 'Lietotnē Discord atveriet Lietotāja iestatījumi → Balss un video un iestatiet Ievades ierīci uz Soundpad Virtual Mic. Izvades ierīci atstājiet savām parastajām austiņām vai skaļruņiem.',
        },
        {
          title: 'Izslēdziet Krisp trokšņu slāpēšanu',
          body: 'Ritiniet uz leju līdz sadaļai Balss apstrāde un nomainiet Trokšņu slāpēšanu no Krisp uz Nav. Krisp ir apmācīts saglabāt tikai cilvēka runu un agresīvi nogriež mūziku, tauru signālus un mēmu klipus.',
        },
        {
          title: 'Ja nepieciešams, pielāgojiet ievades jutību',
          body: 'Ja klusāki klipi neatver balss pārraidi, lietotnē Discord izslēdziet opciju Automātiski noteikt ievades jutību un nedaudz pazeminiet slīdni, vai izmantojiet režīmu Spied un runā (Push-to-Talk).',
        },
      ],
      tipLabel: 'Padoms austiņu lietotājiem:',
      tipBody:
        'Soundpad automātiski atdala skaļruņu skaļumu no virtuālā mikrofona skaļuma, tāpēc savās austiņās varat dzirdēt skaņas ērtā līmenī, vienlaikus sūtot skaidru un vienmērīgu audio uz Discord.',
      clipsHeading: 'YouTube un lokālo audio klipu izmantošana',
      clipsBody:
        'Soundpad ļauj ievilkt lokālos failus, importēt veselas mapes vai ielīmēt saiti no YouTube, SoundCloud, TikTok vai citām yt-dlp atbalstītām vietnēm, lai saglabātu klipus tieši savā bibliotēkā. Pirms īsinājumtaustiņa piesaistes ar iebūvēto apgriešanas redaktoru varat nedestruktīvi izgriezt ievadus vai klusuma pauzes.',
      troubleHeading: 'Discord skaņu paneļa problēmu novēršana',
      troubleHeaders: ['Simptoms', 'Iespējamais cēlonis', 'Risinājums'],
      troubleRows: [
        [
          'Draugiem skaņas ir klusas vai saraustītas',
          'Discord Krisp filtrē skaņu, kas nav cilvēka balss',
          'Iestatiet Balss un video → Trokšņu slāpēšana uz Nav',
        ],
        [
          'Draugi dzird skaņu efektus, bet ne jūsu balsi',
          'Mikrofona mikss ir izslēgts vai izvēlēts nepareizs fiziskais mikrofons',
          'Pārbaudiet mikrofona ikonu Soundpad atskaņotāja joslā un Iestatījumos izvēlieties savu fizisko mikrofonu',
        ],
        [
          'Īsinājumtaustiņi nedarbojas spēļu laikā',
          'Nav piešķirta Pieejamības atļauja',
          'Iespējojiet Soundpad sadaļā Sistēmas iestatījumi → Konfidencialitāte un drošība → Pieejamība',
        ],
        [
          'Virtuālais mikrofons nav redzams lietotnē Discord',
          'CoreAudio nav atsvaidzināts vai draiveris nav instalēts',
          'Instalējiet draiveri no Soundpad Iestatījumiem un pēc tam restartējiet Discord',
        ],
      ],
      faqHeading: 'Biežāk uzdotie jautājumi',
      faqs: [
        {
          q: 'Kāpēc Discord nogriež mana skaņu paneļa audio?',
          a: 'Discord pēc noklusējuma ieslēdz Krisp trokšņu slāpēšanu, kas mūziku, mēmes un skaņas efektus uzskata par fona troksni un izfiltrē. Atveriet Discord → Lietotāja iestatījumi → Balss un video un iestatiet Trokšņu slāpēšanu uz Nav.',
        },
        {
          q: 'Vai draugi dzirdēs manu balsi divreiz, kad izmantoju Soundpad lietotnē Discord?',
          a: 'Nē. Soundpad apvieno jūsu īsto mikrofonu un skaņas efektus vienā Soundpad Virtual Mic plūsmā un nelaida virtuālo ierīci atpakaļ jūsu austiņās, tādējādi novēršot atbalsi un dubultu balsi.',
        },
        {
          q: 'Vai globālie īsinājumtaustiņi darbojas, spēlējot pilnekrāna spēles Mac datorā?',
          a: 'Jā. Tiklīdz piešķirat Pieejamības atļauju sadaļā Sistēmas iestatījumi → Konfidencialitāte un drošība → Pieejamība sistēmā macOS, jūsu īsinājumtaustiņi atskaņo skaņas arī tad, kad aktīvs ir Discord vai spēle.',
        },
        {
          q: 'Vai varu izmantot Soundpad lietotnē Discord bez Nitro abonementa?',
          a: 'Jā. Soundpad sūta skaņas tieši caur jūsu virtuālo mikrofonu, tāpēc varat atskaņot neierobežotu skaitu savu MP3, WAV, FLAC, M4A un OGG klipu jebkurā balss kanālā vai privātā zvanā bez Discord Nitro ierobežojumiem.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuālais mikrofons Mac datorā: Soundpad Virtual Mic pret BlackHole',
      metaDescription:
        'Atskaņojiet skaņas caur mikrofonu macOS sistēmā bez Audio MIDI Setup konfigurēšanas vai maksas Loopback licencēm. Uzziniet, kā Soundpad Virtual Mic darbojas kopā ar BlackHole.',
      keywords:
        'virtualais mikrofons mac, atskanot audio caur mikrofonu mac, soundpad virtual mic, blackhole alternativa soundboard mac, macos virtualais mikrofons discord zoom',
      breadcrumb: 'Virtuālais mikrofons Mac datorā',
      h1: 'Virtuālais mikrofons Mac datorā: iebūvētā maršrutēšana pret BlackHole',
      lead: 'macOS netiek piegādāta ar iebūvētu virtuālo mikrofonu skaņas efektu ievadīšanai balss sarunās. Lūk, kā Soundpad iebūvētais CoreAudio draiveris to atrisina ar vienu klikšķi — neatslēdzot macOS skaļuma taustiņus un nekonfliktējot ar BlackHole.',
      articleHeadline: 'Virtuālais mikrofons Mac datoriem skaņu paneļiem: Soundpad Virtual Mic pret BlackHole',
      howHeading: 'Kā Soundpad maršrutē skaņu macOS sistēmā',
      howIntro:
        'Kad lietotnē Soundpad atskaņojat skaņas klipu, Rust audio dzinis reāllaikā dekodē failu un nosūta divas neatkarīgas plūsmas:',
      howBullets: [
        {
          label: 'Vietējās klausīšanās plūsma:',
          body: 'tiek atskaņota uz jūsu izvēlētajām austiņām vai skaļruņiem (jūs dzirdat tikai skaņas klipu, nekad savu balsi).',
        },
        {
          label: 'Virtuālā mikrofona plūsma:',
          body: 'samiksē jūsu fizisko mikrofonu ar aktīvajiem skaņu paneļa klipiem un ieraksta apvienoto signālu ierīcē Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Jebkura balss lietotne — Discord, Zoom, Microsoft Teams, Slack zvani, FaceTime, OBS vai macOS spēles — redz Soundpad Virtual Mic kā standarta sistēmas mikrofonu.',
      compareHeading: 'Soundpad Virtual Mic, BlackHole un Loopback salīdzinājums',
      compareHeaders: ['Funkcija', 'Soundpad Virtual Mic', 'BlackHole (manuāli)', 'Loopback'],
      compareRows: [
        ['Cena', 'Bezmaksas (MIT)', 'Bezmaksas (GPL)', 'Maksas ($99+)'],
        ['Nepieciešams Audio MIDI Setup', 'Nē — instalācija ar 1 klikšķi', 'Jā (Multi-Output + Aggregate)', 'Nē'],
        ['macOS aparatūras skaļuma taustiņi joprojām darbojas', 'Jā', 'Atspējoti Multi-Output ierīcei', 'Jā'],
        ['Iebūvēts skaņu panelis + globālie īsinājumtaustiņi', 'Jā', 'Nē (tikai maršrutēšanas draiveris)', 'Nē (tikai maršrutēšanas lietotne)'],
        ['Darbojas kopā ar esošo BlackHole iestatījumu', 'Jā', '—', 'Jā'],
      ],
      ossHeading: 'Veidots uz atvērtā pirmkoda pamatiem',
      ossBody:
        'Soundpad Virtual Mic ir veidots uz Existential Audio izstrādātā BlackHole bāzes, taču kompilēts ar savu draivera identifikatoru, tāpēc tas nekad nekonfliktē ar jau instalētu BlackHole. Viss darbojas lokāli jūsu Mac datorā bez mākoņpakalpojumiem, bez telemetrijas un ar minimālu procesora noslodzi.',
      faqHeading: 'Biežāk uzdotie jautājumi',
      faqs: [
        {
          q: 'Vai man atsevišķi jāinstalē BlackHole, lai lietotu Soundpad Mac datorā?',
          a: 'Nē. Soundpad ietver savu speciālu CoreAudio draiveri ar nosaukumu Soundpad Virtual Mic, kas tiek instalēts ar vienu klikšķi tieši no lietotnes.',
        },
        {
          q: 'Vai Soundpad Virtual Mic konfliktē ar BlackHole 2ch vai Loopback?',
          a: 'Nē. Soundpad Virtual Mic izmanto unikālu draivera pakotnes identifikatoru un ierīces nosaukumu, tāpēc tas netraucēti darbojas līdzās BlackHole, Loopback vai Rogue Amoeba ierīcēm.',
        },
        {
          q: 'Kāpēc speciāls skaņu paneļa virtuālais mikrofons ir vienkāršāks par Multi-Output ierīcēm?',
          a: 'Izmantojot tikai BlackHole, lietotnē Audio MIDI Setup parasti jāizveido Aggregate un Multi-Output ierīces, kas atspējo macOS skaļuma taustiņus un var viegli radīt atgriezeniskās saites cilpas. Soundpad tieši Rust dzinī maršrutē jūsu īsto mikrofonu un klipus ar atsevišķiem lokālā un mikrofona skaļuma regulatoriem.',
        },
        {
          q: 'Kā atinstalēt Soundpad Virtual Mic?',
          a: 'Draiveri varat noņemt tieši Soundpad Iestatījumos vai izdzēst /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver un restartēt coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad alternatīva Mac datoriem — Bezmaksas, natīvs atvērtā pirmkoda skaņu panelis',
      metaDescription:
        'Meklējat Soundpad Mac datoram? Soundpad priekš Mac ir bezmaksas, atvērtā pirmkoda natīvs macOS skaņu panelis ar iebūvētu virtuālo mikrofonu, globāliem īsinājumtaustiņiem, sarakstiem un YouTube importu.',
      keywords:
        'soundpad alternativa mac, soundpad mac, soundpad macos bezmaksas, labakais soundboard mac, windows soundpad mac analogs',
      breadcrumb: 'Soundpad alternatīva Mac datoriem',
      h1: 'Natīvā bezmaksas Soundpad alternatīva Mac datoriem',
      lead: 'Windows lietotāji jau sen paļaujas uz Soundpad skaņas efektu atskaņošanai balss tērzēšanā, taču Steam versija Soundpad nekad nav iznākusi macOS sistēmai. Soundpad priekš Mac piedāvā to pašu ātro darba plūsmu natīvi uz Apple silicon un Intel Mac datoriem — pilnīgi bez maksas.',
      articleHeadline: 'Labākā bezmaksas Soundpad alternatīva Mac datoriem (natīvs macOS skaņu panelis)',
      whyHeading: 'Kāpēc lietotāji, kuri pāriet no Windows Soundpad, uzreiz jūtas kā mājās',
      whyBullets: [
        {
          label: 'Bez ārējām audio maršrutēšanas lietotnēm:',
          body: 'virtuālā mikrofona draiveris tiek instalēts ar vienu klikšķi tieši Soundpad lietotnē.',
        },
        {
          label: 'Globālie īsinājumtaustiņi visur:',
          body: 'nospiediet īsinājumtaustiņu spēlēs, Discord, Zoom vai Teams, lai uzreiz atskaņotu jebkuru klipu.',
        },
        {
          label: 'Skaņu dzirdat gan jūs, gan jūsu draugi:',
          body: 'atsevišķs skaļruņu un virtuālā mikrofona skaļums ļauj precīzi pielāgot līmeni, nepārslogojot neviena ausis.',
        },
        {
          label: 'Atskaņošanas saraksti, ikonu un saraksta skati un tūlītēja meklēšana:',
          body: 'sakārtojiet mēmu kolekcijas, galda RPG efektus vai straumēšanas skaņas kā īstā natīvā Mac lietotnē.',
        },
        {
          label: 'Nedestruktīva apgriešana un individuāls skaļums:',
          body: 'nogrieziet ievadus vai izlīdziniet skaļus klipus, nemainot oriģinālos audio failus.',
        },
        {
          label: 'Imports no failiem vai URL saitēm:',
          body: 'atbalsta MP3, WAV, FLAC, M4A, OGG, AIFF, Opus un tiešās saites caur yt-dlp.',
        },
      ],
      compareHeading: 'Kā Soundpad priekš Mac izskatās salīdzinājumā',
      compareHeaders: ['Iespēja', 'Soundpad priekš Mac', 'Windows Soundpad (Steam)', 'Tīmekļa / Nitro skaņu paneļi'],
      compareRows: [
        ['Darbojas natīvi macOS sistēmā', 'Jā (Apple silicon un Intel)', 'Nē (tikai Windows)', 'Tikai pārlūkprogrammā / Discord'],
        ['Cena un klipu ierobežojums', 'Bezmaksas, neierobežoti klipi', 'Maksas (10 skaņu demo limits)', 'Abonements / vietu ierobežojumi'],
        ['Darbojas Zoom, Teams, Slack un spēlēs', 'Jā (sistēmas virtuālais mikrofons)', 'Jā (Windows)', 'Nē (tikai vienā lietotnē)'],
        ['Atvērtais pirmkods un darbs bezsaistē', 'Jā (MIT)', 'Slēgts pirmkods', 'Mākonī'],
        ['Saskarnes valodas', '40 valodas', '~20 valodas', 'Atšķiras'],
      ],
      faqHeading: 'Biežāk uzdotie jautājumi',
      faqs: [
        {
          q: 'Vai Steam Soundpad ir pieejams Mac datoriem?',
          a: 'Nē. Leppsoft Soundpad platformā Steam ir pieejams tikai Windows, jo tas balstās uz Windows WASAPI audio mehānismiem. Soundpad priekš Mac ir neatkarīga, bezmaksas un atvērtā pirmkoda macOS lietotne, kas izveidota tieši uz CoreAudio.',
        },
        {
          q: 'Vai Soundpad priekš Mac ir skaņu skaita limits vai izmēģinājuma ierobežojumi?',
          a: 'Nē. Soundpad priekš Mac ir pilnībā bezmaksas ar MIT licenci — bez 10 skaņu demo limita, bez abonementa, bez konta un bez reklāmām.',
        },
        {
          q: 'Vai varu atskaņot vairākas pārklājošas skaņas vienlaikus?',
          a: 'Jā. Iestatījumos varat pārslēgties starp pašreizējā klipa nomaiņu un vairāku pārklājošu klipu vienlaicīgu atskaņošanu.',
        },
        {
          q: 'Kuras macOS lietotnes darbojas ar Soundpad priekš Mac?',
          a: 'Jebkura lietotne, kas ļauj izvēlēties mikrofona ievadi: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safari/Chrome/Firefox pārlūkprogrammās), FaceTime, OBS Studio un macOS spēles.',
        },
      ],
    },
  },

  et: {
    ui: {
      homeBreadcrumb: 'Soundpad Macile',
      downloadCtaPrefix: 'Laadi alla Soundpad',
      updatedLabel: 'Uuendatud',
      discordMetaSuffix: 'Tasuta ja MIT avatud lähtekoodiga · Apple silicon ja Intel',
      virtualMicMetaSuffix: 'Omane Rust helimootor · Avatud lähtekoodiga CoreAudio HAL draiver',
      alternativeMetaSuffix: 'MIT avatud lähtekoodiga · Omane SwiftUI + Rust',
      relatedHeading: 'Seotud juhendid',
      homeCardTitle: 'Soundpad Macile avaleht',
      homeCardDesc: 'Täielik funktsioonide loend, ekraanipildid, 40 keelt ja otsene allalaadimine.',
    },
    cards: {
      discord: {
        title: 'Discord helipult Macis',
        description:
          'Samm-sammuline Discordi seadistus, Krisp mürasummutuse lahendus ja topelthääle kaja vältimine.',
      },
      virtualMic: {
        title: 'Sisseehitatud virtuaalne mikrofon vs BlackHole',
        description:
          'Kuidas Soundpad Virtual Mic töötab macOS-is loomulikult ning kõrvuti BlackHole’i või Loopbackiga.',
      },
      alternative: {
        title: 'Soundpad alternatiiv Macile',
        description:
          'Loomulik macOS alternatiiv Windowsi Soundpadile globaalsete kiirklahvide, esitusloendite ja nullkuluga.',
      },
    },
    discord: {
      metaTitle: 'Discord helipult (soundboard) Macile — Tasuta seadistusjuhend (ilma Nitro ja BlackHole’ita)',
      metaDescription:
        'Kuidas seadistada Macis tasuta Discord helipult (soundboard) rakendusega Soundpad. Virtuaalse mikrofoni seadistus samm-sammult, Krisp mürasummutuse lahendus, kiirklahvid ja kaja vältimine.',
      keywords:
        'discord soundboard mac, discord helipult mac, tasuta discord soundboard macos, heli esitamine läbi mikrofoni discord mac, krisp soundboard lahendus',
      breadcrumb: 'Discord helipult Macis',
      h1: 'Kuidas seadistada Macis tasuta Discord helipult',
      lead: 'Esita piiramatult oma MP3, WAV, FLAC, M4A ja OGG heliklippe mis tahes Discordi kõnekanalis macOS-is — globaalsete kiirklahvidega, ilma Nitro tasulise seinata ja ilma eraldi BlackHole’i seadistamiseta.',
      stepsHeading: 'Discordi seadistamine samm-sammult',
      steps: [
        {
          title: 'Paigalda Soundpad ja sisseehitatud virtuaalne mikrofon',
          body: 'Laadi alla uusim Soundpad versioon, tõsta Soundpad.app kausta Rakendused, käivita see ja klõpsa virtuaalse mikrofoni ribal nupul Paigalda. macOS küsib korra sinu parooli, et registreerida Soundpad Virtual Mic.',
        },
        {
          title: 'Vali Soundpadis oma päris mikrofon',
          body: 'Ava Soundpadi Seaded, kontrolli, et sinu füüsiline mikrofon (MacBooki mikrofon, USB-mikrofon või peakomplekt) oleks valitud hääle edastamiseks, ning vali kohalikuks kuulamiseks kõrvaklapid või kõlarid.',
        },
        {
          title: 'Vaheta Discordi sisendseade',
          body: 'Ava Discordis Kasutaja seaded → Hääl ja video ning määra Sisendseade väärtuseks Soundpad Virtual Mic. Jäta Väljundseade oma tavapärastele kõrvaklappidele või kõlaritele.',
        },
        {
          title: 'Lülita Krisp mürasummutus välja',
          body: 'Keri allapoole jaotiseni Hääletöötlus ja muuda Mürasummutus valikust Krisp valikule Puudub. Krisp on treenitud läbi laskma ainult inimkõnet ning lõikab agressiivselt välja muusika, pasunad ja meemiklipid.',
        },
        {
          title: 'Reguleeri vajadusel sisendi tundlikkust',
          body: 'Kui vaiksemad klipid ei ava hääleedastust, lülita Discordis välja valik Määra sisendi tundlikkus automaatselt ja nihuta liugurit veidi vasakule või kasuta režiimi Vajuta rääkimiseks (Push-to-Talk).',
        },
      ],
      tipLabel: 'Nõuanne kõrvaklappide kasutajatele:',
      tipBody:
        'Soundpad eraldab automaatselt kõlarite ja virtuaalse mikrofoni helitugevuse, nii et saad ise klippe kuulata mugaval tasemel, saates samal ajal Discordi selge ja ühtlase heli.',
      clipsHeading: 'YouTube’i ja kohalike heliklippide kasutamine',
      clipsBody:
        'Soundpad võimaldab lohistada kohalikke faile, importida terveid kaustu või kleepida lingi YouTube’ist, SoundCloudist, TikTokist ja teistelt yt-dlp toetatud saitidelt, et salvestada klipid otse oma kogusse. Enne kiirklahvi sidumist saad sisseehitatud kärpimistööriistaga mittepurustavalt eemaldada sissejuhatused või vaikuse.',
      troubleHeading: 'Discord helipuldi tõrkeotsing',
      troubleHeaders: ['Sümptom', 'Tõenäoline põhjus', 'Lahendus'],
      troubleRows: [
        [
          'Helid on sõprade jaoks vaigistatud või katkendlikud',
          'Discord Krisp filtreerib välja häälevälise heli',
          'Määra Hääl ja video → Mürasummutus väärtuseks Puudub',
        ],
        [
          'Sõbrad kuulevad heliefekte, kuid mitte sinu häält',
          'Mikrofoni segamine on vaigistatud või valitud on vale füüsiline mikrofon',
          'Kontrolli mikrofoni ikooni Soundpadi mängijaribal ja vali Seadetes oma füüsiline mikrofon',
        ],
        [
          'Kiirklahvid ei tööta mängude sees',
          'Ligipääsetavuse luba pole antud',
          'Luba Soundpad kohas Süsteemiseaded → Privaatsus ja turvalisus → Ligipääsetavus',
        ],
        [
          'Virtuaalne mikrofon puudub Discordist',
          'CoreAudio pole värskendatud või draiver on paigaldamata',
          'Paigalda draiver Soundpadi Seadetest ja seejärel taaskäivita Discord',
        ],
      ],
      faqHeading: 'Korduma kippuvad küsimused',
      faqs: [
        {
          q: 'Miks lõikab Discord minu helipuldi heli ära?',
          a: 'Discord lülitab vaikimisi sisse Krisp mürasummutuse, mis peab muusikat, meeme ja heliefekte taustamüraks ning filtreerib need välja. Ava Discord → Kasutaja seaded → Hääl ja video ja määra Mürasummutus väärtuseks Puudub.',
        },
        {
          q: 'Kas sõbrad kuulevad mu häält topelt, kui kasutan Discordis Soundpadi?',
          a: 'Ei. Soundpad segab sinu päris mikrofoni ja heliefektid üheks Soundpad Virtual Mic vooks ega suuna virtuaalset seadet sinu kõrvaklappide väljundisse, vältides kaja ja topelthäält.',
        },
        {
          q: 'Kas globaalsed kiirklahvid töötavad Macis täisekraanil mängides?',
          a: 'Jah. Kui oled macOS-is andnud Ligipääsetavuse loa kohas Süsteemiseaded → Privaatsus ja turvalisus → Ligipääsetavus, käivitavad kiirklahvid helisid ka siis, kui fookuses on Discord või mäng.',
        },
        {
          q: 'Kas saan kasutada Soundpadi Discordis ilma Nitrot ostmata?',
          a: 'Jah. Soundpad saadab helid otse läbi sinu virtuaalse mikrofoni, nii et saad mängida piiramatult oma MP3, WAV, FLAC, M4A ja OGG klippe igas kõnekanalis või privaatkõnes ilma Discord Nitro piiranguteta.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuaalne mikrofon Macis: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Esita helisid läbi mikrofoni macOS-is ilma Audio MIDI Setup seadistamise või tasulise Loopback litsentsita. Uuri, kuidas Soundpad Virtual Mic töötab koos BlackHole’iga.',
      keywords:
        'virtuaalne mikrofon mac, heli läbi mikrofoni mac, soundpad virtual mic, blackhole alternatiiv soundboard mac, macos virtuaalne mikrofon discord zoom',
      breadcrumb: 'Virtuaalne mikrofon Macis',
      h1: 'Virtuaalne mikrofon Macis: sisseehitatud suunamine vs BlackHole',
      lead: 'macOS ei sisalda sisseehitatud virtuaalset mikrofoni heliefektide lisamiseks kõnedesse. Vaata, kuidas Soundpadiga kaasas olev CoreAudio draiver lahendab selle ühe klõpsuga — lõhkumata macOS helitugevuse klahve ja minemata vastuollu BlackHole’iga.',
      articleHeadline: 'Virtuaalne mikrofon Macis helipultidele: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Kuidas Soundpad macOS-is heli suunab',
      howIntro:
        'Kui esitad Soundpadis heliklipi, dekodeerib Rust helimootor faili reaalajas ja saadab kaks sõltumatut helivoogu:',
      howBullets: [
        {
          label: 'Kohalik kuulamisvoog:',
          body: 'mängitakse sinu valitud kõrvaklappidesse või kõlaritesse (kuuled ainult heliklippi, mitte kunagi enda häält).',
        },
        {
          label: 'Virtuaalse mikrofoni voog:',
          body: 'segab sinu füüsilise mikrofoni aktiivsete helipuldi klippidega ja kirjutab ühendatud signaali seadmesse Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Iga häälerakendus — Discord, Zoom, Microsoft Teams, Slacki kõned, FaceTime, OBS või macOS-i mängud — näeb Soundpad Virtual Mic seadet tavalise süsteemimikrofonina.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Funktsioon', 'Soundpad Virtual Mic', 'BlackHole (käsitsi)', 'Loopback'],
      compareRows: [
        ['Hind', 'Tasuta (MIT)', 'Tasuta (GPL)', 'Tasuline ($99+)'],
        ['Audio MIDI Setup vajalik', 'Ei — 1 klõpsuga paigaldus', 'Jah (Multi-Output + Aggregate)', 'Ei'],
        ['macOS riistvaralised helitugevuse klahvid töötavad edasi', 'Jah', 'Keelatud Multi-Output seadmel', 'Jah'],
        ['Sisseehitatud helipult + globaalsed kiirklahvid', 'Jah', 'Ei (ainult suunamisdraiver)', 'Ei (ainult suunamisrakendus)'],
        ['Töötab kõrvuti olemasoleva BlackHole seadistusega', 'Jah', '—', 'Jah'],
      ],
      ossHeading: 'Loodud avatud lähtekoodi alustele',
      ossBody:
        'Soundpad Virtual Mic põhineb Existential Audio loodud projektil BlackHole, kuid on kompileeritud oma draiveri identifikaatoriga, nii et see ei põrku kunagi olemasoleva BlackHole’i paigaldusega. Kõik töötab lokaalselt sinu Macis ilma pilveteenuste, telemeetria ja liigse protsessorikoormuseta.',
      faqHeading: 'Korduma kippuvad küsimused',
      faqs: [
        {
          q: 'Kas pean Macis Soundpadi kasutamiseks BlackHole’i eraldi paigaldama?',
          a: 'Ei. Soundpad sisaldab oma spetsiaalset CoreAudio draiverit nimega Soundpad Virtual Mic, mis paigaldatakse ühe klõpsuga otse rakendusest.',
        },
        {
          q: 'Kas Soundpad Virtual Mic läheb vastuollu BlackHole 2ch või Loopbackiga?',
          a: 'Ei. Soundpad Virtual Mic kasutab unikaalset draiveripaketi identifikaatorit ja seadme nime, mistõttu töötab see puhtalt kõrvuti BlackHole’i, Loopbacki või Rogue Amoeba seadmetega.',
        },
        {
          q: 'Miks on spetsiaalne helipuldi virtuaalne mikrofon lihtsam kui Multi-Output seadmed?',
          a: 'Palja BlackHole’iga tuleb rakenduses Audio MIDI Setup tavaliselt luua Aggregate ja Multi-Output seadmed, mis keelab macOS helitugevuse klahvid ja võib kergesti tekitada tagasisidekaja. Soundpad suunab sinu päris mikrofoni ja klipid otse Rustis koos eraldi kohaliku ja mikrofoni helitugevuse juhtimisega.',
        },
        {
          q: 'Kuidas eemaldada Soundpad Virtual Mic?',
          a: 'Saad draiveri eemaldada otse Soundpadi Seadetest või kustutada /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver ja taaskäivitada coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad alternatiiv Macile — Tasuta, omane ja avatud lähtekoodiga helipult',
      metaDescription:
        'Otsid Soundpadi Macile? Soundpad Macile on tasuta avatud lähtekoodiga macOS helipult sisseehitatud virtuaalse mikrofoni, globaalsete kiirklahvide, esitusloendite ja YouTube’i impordiga.',
      keywords:
        'soundpad alternatiiv mac, soundpad macile, soundpad macos tasuta, parim helipult macile, windows soundpad mac vaste',
      breadcrumb: 'Soundpad alternatiiv Macile',
      h1: 'Loomulik tasuta Soundpad alternatiiv Macile',
      lead: 'Windowsi kasutajad on juba ammu kasutanud Soundpadi häälvestlustes heliefektide käivitamiseks, kuid Steami Soundpad ei jõudnud kunagi macOS-ile. Soundpad Macile toob sama kiire töövoo loomulikult Apple silicon ja Intel Macidele — täiesti tasuta.',
      articleHeadline: 'Parim tasuta Soundpad alternatiiv Macile (omane macOS helipult)',
      whyHeading: 'Miks Windowsi Soundpadilt üleminejad tunnevad end kohe koduselt',
      whyBullets: [
        {
          label: 'Null välist helisuunamise rakendust:',
          body: 'virtuaalse mikrofoni draiver paigaldatakse ühe klõpsuga otse Soundpadi seest.',
        },
        {
          label: 'Globaalsed kiirklahvid kõikjal:',
          body: 'vajuta kiirklahvi mängudes, Discordis, Zoomis või Teamsis, et käivitada mis tahes klipp hetkega.',
        },
        {
          label: 'Heli kuulete nii sina kui ka su sõbrad:',
          body: 'eraldi kõlarite ja virtuaalse mikrofoni helitugevus laseb heli paika timmida ilma kellegi kõrvu väsitamata.',
        },
        {
          label: 'Esitusloendid, ikooni- ja loendivaade ning hetkeline otsing:',
          body: 'korralda meemipakke, laua-RPG heliefekte või striimi helisid nagu tõelises macOS rakenduses.',
        },
        {
          label: 'Mittepurustav kärpimine ja heli-põhine helitugevus:',
          body: 'lõika sissejuhatused ära või tasakaalusta valjud klipid ilma algseid helifaile muutmata.',
        },
        {
          label: 'Import failidest või linkidest:',
          body: 'toetab MP3, WAV, FLAC, M4A, OGG, AIFF, Opus vorminguid ning otselinke yt-dlp kaudu.',
        },
      ],
      compareHeading: 'Kuidas Soundpad Macile võrdluses silma paistab',
      compareHeaders: ['Võimalus', 'Soundpad Macile', 'Windows Soundpad (Steam)', 'Veebi / Nitro helipuldid'],
      compareRows: [
        ['Töötab loomulikult macOS-is', 'Jah (Apple silicon ja Intel)', 'Ei (ainult Windows)', 'Ainult brauser / Discord'],
        ['Hind ja klippide piirang', 'Tasuta, piiramatu arv klippe', 'Tasuline (10 heli demopiirang)', 'Tellimus / pesade piirangud'],
        ['Töötab Zoomis, Teamsis, Slackis ja mängudes', 'Jah (süsteemi virtuaalne mikrofon)', 'Jah (Windows)', 'Ei (ainult üks rakendus)'],
        ['Avatud lähtekood ja võrguühenduseta töö', 'Jah (MIT)', 'Suletud lähtekood', 'Pilvepõhine'],
        ['Kasutajaliidese keeled', '40 keelt', '~20 keelt', 'Varieerub'],
      ],
      faqHeading: 'Korduma kippuvad küsimused',
      faqs: [
        {
          q: 'Kas Steam Soundpad on Macile saadaval?',
          a: 'Ei. Leppsoft Soundpad Steamis töötab ainult Windowsis, sest see tugineb Windows WASAPI heliliidestele. Soundpad Macile on iseseisev, tasuta ja avatud lähtekoodiga macOS rakendus, mis on loodud spetsiaalselt CoreAudio jaoks.',
        },
        {
          q: 'Kas Soundpad Macile sisaldab helide piirangut või prooviversiooni piiranguid?',
          a: 'Ei. Soundpad Macile on MIT litsentsi all täiesti tasuta — ei mingit 10 heli demopiirangut, tellimust, kontot ega reklaame.',
        },
        {
          q: 'Kas saan esitada mitut kattuvat heli korraga?',
          a: 'Jah. Seadetes saad valida, kas uus klipp asendab praeguse või kõlavad mitu klippi samaaegselt üksteise peal.',
        },
        {
          q: 'Millised macOS rakendused töötavad Soundpad Macile rakendusega?',
          a: 'Iga rakendus, mis laseb valida mikrofonisisendi: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safari/Chrome/Firefox brauseris), FaceTime, OBS Studio ja macOS-i mängud.',
        },
      ],
    },
  },

  ga: {
    ui: {
      homeBreadcrumb: 'Soundpad do Mac',
      downloadCtaPrefix: 'Íoslódáil Soundpad',
      updatedLabel: 'Nuashonraithe',
      discordMetaSuffix: 'Saor in aisce & foinse oscailte MIT · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Inneall fuaime dúchasach Rust · Tiománaí CoreAudio HAL foinse oscailte',
      alternativeMetaSuffix: 'Foinse oscailte MIT · SwiftUI + Rust dúchasach',
      relatedHeading: 'Treoracha gaolmhara',
      homeCardTitle: 'Leathanach Baile Soundpad do Mac',
      homeCardDesc: 'Liosta iomlán gnéithe, seatanna scáileáin, 40 teanga, agus íoslódáil dhíreach.',
    },
    cards: {
      discord: {
        title: 'Clár Fuaime Discord ar Mac',
        description:
          'Socrú Discord céim ar chéim, réiteach ar chosc torainn Krisp, agus cosc ar mhacalla dúbailte gutha.',
      },
      virtualMic: {
        title: 'Micreafón Fíorúil Ionsuite vs BlackHole',
        description:
          'Conas a oibríonn Soundpad Virtual Mic go dúchasach ar macOS agus go réidh taobh le BlackHole nó Loopback.',
      },
      alternative: {
        title: 'Rogha Eile in áit Soundpad do Mac',
        description:
          'Rogha dhúchasach macOS in áit Windows Soundpad le haicearraí domhanda, seinmliostaí, agus gan aon táillí.',
      },
    },
    discord: {
      metaTitle: 'Clár Fuaime Discord do Mac — Treoir Shocraithe Saor in Aisce (Gan Nitro, Gan BlackHole)',
      metaDescription:
        'Conas clár fuaime Discord saor in aisce a shocrú ar Mac le Soundpad. Socrú micreafóin fhíorúil céim ar chéim, réiteach Krisp, aicearraí domhanda, agus cosc ar mhacalla.',
      keywords:
        'clár fuaime discord mac, discord soundboard mac, clár fuaime saor in aisce macos, seinn fuaim trí mhicreafón discord mac, réiteach krisp soundboard',
      breadcrumb: 'Clár Fuaime Discord ar Mac',
      h1: 'Conas Clár Fuaime Discord Saor in Aisce a Shocrú ar Mac',
      lead: 'Seinn líon gan teorainn de chomhaid saincheaptha MP3, WAV, FLAC, M4A, agus OGG isteach in aon chainéal gutha Discord ar macOS — le haicearraí domhanda, gan balla íocaíochta Nitro, agus gan socrú ar leith do BlackHole.',
      stepsHeading: 'Socrú Discord céim ar chéim',
      steps: [
        {
          title: 'Suiteáil Soundpad agus an micreafón fíorúil ionsuite',
          body: 'Íoslódáil an leagan is déanaí de Soundpad, bog Soundpad.app isteach i Feidhmchláir, seol é, agus cliceáil Suiteáil ar bhratach an mhicreafóin fhíorúil. Iarrfaidh macOS do phasfhocal uair amháin chun Soundpad Virtual Mic a chlárú.',
        },
        {
          title: 'Roghnaigh do fhíormhicreafón laistigh de Soundpad',
          body: 'Oscail Socruithe in Soundpad, deimhnigh go bhfuil do mhicreafón fisiciúil (micreafón MacBook, micreafón USB, nó cluasáin) roghnaithe chun do ghlór a sheoladh tríd, agus roghnaigh do chluasáin nó cainteoirí le haghaidh athsheinm áitiúil.',
        },
        {
          title: 'Athraigh Gléas Ionchuir in Discord',
          body: 'In Discord, oscail Socruithe Úsáideora → Guth & Físeán agus socraigh Gléas Ionchuir ar Soundpad Virtual Mic. Fág Gléas Aschuir ar do ghnáthchluasáin nó cainteoirí.',
        },
        {
          title: 'Múch cosc torainn Krisp',
          body: 'Scrollaigh síos go Próiseáil Gutha agus athraigh Cosc Torainn ó Krisp go Dada. Tá Krisp oilte chun caint dhaonna amháin a choinneáil agus gearrann sé amach ceol, adharca, agus gearrthóga meme go dian.',
        },
        {
          title: 'Coigeartaigh íogaireacht ionchuir más gá',
          body: 'Mura n-osclaíonn gearrthóga ciúine an geata gutha, múch Aimsigh íogaireacht ionchuir go huathoibríoch in Discord agus ísligh an sleamhnán beagán, nó úsáid Brúigh chun Labhairt (Push-to-Talk).',
        },
      ],
      tipLabel: 'Leid d’úsáideoirí cluasán:',
      tipBody:
        'Scarann Soundpad airde na gcainteoirí agus airde an mhicreafóin fhíorúil go huathoibríoch, ionas go bhféadfaidh tú gearrthóga a choinneáil compordach i do chluasa féin agus fuaim shoiléir chomhsheasmhach á seoladh chuig Discord.',
      clipsHeading: 'Gearrthóga YouTube agus comhaid fuaime áitiúla a úsáid',
      clipsBody:
        'Ligeann Soundpad duit comhaid áitiúla a tharraingt isteach, fillteáin iomlána a iompórtáil, nó nasc ó YouTube, SoundCloud, TikTok, nó suímh eile a thacaíonn yt-dlp leo a ghreamú chun gearrthóga a shábháil go díreach i do leabharlann. Bain úsáid as an eagarthóir bearrtha ionsuite chun tús nó ciúnas a ghearradh go neamh-millteach sula gceanglaíonn tú aicearra.',
      troubleHeading: 'Fabhtcheartú do chlár fuaime Discord',
      troubleHeaders: ['Comhartha', 'Cúis dóchúil', 'Réiteach'],
      troubleRows: [
        [
          'Tá fuaimeanna balbhaithe nó briste do chairde',
          'Tá Krisp in Discord ag scagadh fuaime nach guth í',
          'Socraigh Guth & Físeán → Cosc Torainn ar Dada',
        ],
        [
          'Cloiseann cairde na fuaimeanna, ach ní do ghlór',
          'Meascán an mhicreafóin balbhaithe nó micreafón fisiciúil mícheart roghnaithe',
          'Seiceáil deilbhín an mhicreafóin ar bharra seinnteora Soundpad agus roghnaigh do mhicreafón fisiciúil i Socruithe',
        ],
        [
          'Ní oibríonn aicearraí taobh istigh de chluichí',
          'Níor tugadh cead Inrochtaineachta',
          'Cumasaigh Soundpad i Socruithe an Chórais → Príobháideacht & Slándáil → Inrochtaineacht',
        ],
        [
          'Níl an micreafón fíorúil le feiceáil in Discord',
          'Níor athnuadh CoreAudio nó níl an tiománaí suiteáilte',
          'Suiteáil an tiománaí ó Socruithe in Soundpad, ansin atosaigh Discord',
        ],
      ],
      faqHeading: 'Ceisteanna coitianta',
      faqs: [
        {
          q: 'Cén fáth a ngearrann Discord amach fuaim mo chláir fuaime?',
          a: 'Cumasaíonn Discord cosc torainn Krisp mar réamhshocrú, a chaitheann le ceol, memes agus maisíochtaí fuaime mar thorann cúlra agus a scagann amach iad. Oscail Discord → Socruithe Úsáideora → Guth & Físeán agus socraigh Cosc Torainn ar Dada.',
        },
        {
          q: 'An gcloiseann mo chairde mo ghlór faoi dhó agus Soundpad á úsáid agam ar Discord?',
          a: 'Ní chloiseann. Meascann Soundpad do fhíormhicreafón agus maisíochtaí fuaime in aon sruth amháin Soundpad Virtual Mic agus coinníonn sé an gléas fíorúil amach ó aschur áitiúil do chluasán, rud a choisceann macalla agus guth dúbailte.',
        },
        {
          q: 'An oibríonn aicearraí domhanda agus cluichí lánscáileáin á n-imirt ar Mac?',
          a: 'Oibríonn. Nuair a thugann tú cead Inrochtaineachta i Socruithe an Chórais → Príobháideacht & Slándáil → Inrochtaineacht ar macOS, seinnfidh d’aicearraí fuaimeanna fiú nuair a bhíonn Discord nó cluiche i bhfócas.',
        },
        {
          q: 'An féidir liom Soundpad a úsáid ar Discord gan Nitro a cheannach?',
          a: 'Is féidir. Seolann Soundpad fuaimeanna go díreach trí do mhicreafón fíorúil, ionas go bhféadfaidh tú líon gan teorainn de ghearrthóga MP3, WAV, FLAC, M4A agus OGG a sheinm in aon chainéal gutha nó glao príobháideach gan teorainneacha Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Micreafón Fíorúil ar Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Seinn fuaimeanna trí do mhicreafón ar macOS gan Audio MIDI Setup ná ceadúnais íoctha Loopback. Foghlaim conas a oibríonn Soundpad Virtual Mic taobh le BlackHole.',
      keywords:
        'micreafón fíorúil mac, seinn fuaim trí mhicreafón mac, soundpad virtual mic, rogha eile blackhole mac, macos micreafón fíorúil discord zoom',
      breadcrumb: 'Micreafón Fíorúil ar Mac',
      h1: 'Micreafón Fíorúil ar Mac: Ródú Ionsuite vs BlackHole',
      lead: 'Ní thagann macOS le micreafón fíorúil ionsuite chun maisíochtaí fuaime a chur i gcomhrá gutha. Seo mar a réitíonn tiománaí CoreAudio atá san áireamh le Soundpad é in aon chlic amháin — gan eochracha airde fuaime macOS a bhriseadh ná teacht salach ar BlackHole.',
      articleHeadline: 'Micreafón Fíorúil ar Mac do Chláir Fuaime: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Conas a dhéanann Soundpad fuaim a ródú ar macOS',
      howIntro:
        'Nuair a sheinneann tú gearrthóg fuaime in Soundpad, díchódaíonn inneall fuaime Rust an comhad i bhfíor-am agus seolann sé dhá shruth neamhspleácha:',
      howBullets: [
        {
          label: 'Sruth monatóireachta áitiúil:',
          body: 'seinte chuig do chluasáin nó cainteoirí roghnaithe (ní chloiseann tú ach an ghearrthóg fuaime, ní do ghlór féin riamh).',
        },
        {
          label: 'Sruth an mhicreafóin fhíorúil:',
          body: 'meascann sé do mhicreafón fisiciúil le gearrthóga gníomhacha an chláir fuaime agus scríobhann sé an comhartha comhcheangailte isteach i Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Feiceann gach aip ghutha — Discord, Zoom, Microsoft Teams, Slack, FaceTime, OBS, nó cluichí macOS — Soundpad Virtual Mic mar ghnáthmhicreafón córais.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Gné', 'Soundpad Virtual Mic', 'BlackHole (láimhe)', 'Loopback'],
      compareRows: [
        ['Praghas', 'Saor in aisce (MIT)', 'Saor in aisce (GPL)', 'Íoctha ($99+)'],
        ['Audio MIDI Setup ag teastáil', 'Ní hea — suiteáil 1 chlic', 'Sea (Multi-Output + Aggregate)', 'Ní hea'],
        ['Oibríonn eochracha airde fuaime macOS fós', 'Sea', 'Díchumasaithe ar Multi-Output Device', 'Sea'],
        ['Clár fuaime ionsuite + aicearraí domhanda', 'Sea', 'Ní hea (tiománaí ródaigh amháin)', 'Ní hea (aip ródaigh amháin)'],
        ['Comhoibríonn le socrú BlackHole atá ann cheana', 'Sea', '—', 'Sea'],
      ],
      ossHeading: 'Tógtha ar bhunsraith foinse oscailte',
      ossBody:
        'Tá Soundpad Virtual Mic díorthaithe ó BlackHole le Existential Audio, tiomsaithe faoina aitheantóir tiománaí féin ionas nach gcuireann sé isteach riamh ar shuiteáil BlackHole atá ann cheana. Ritheann gach rud go háitiúil ar do Mac gan aon seirbhísí néil, gan teiliméadracht, agus le húsáid íosta LAP.',
      faqHeading: 'Ceisteanna coitianta',
      faqs: [
        {
          q: 'An gá dom BlackHole a shuiteáil ar leithligh chun Soundpad a úsáid ar Mac?',
          a: 'Ní gá. Tá a thiománaí CoreAudio tiomnaithe féin ag Soundpad darb ainm Soundpad Virtual Mic, a shuiteáiltear le cliceáil amháin laistigh den aip.',
        },
        {
          q: 'An dtagann Soundpad Virtual Mic salach ar BlackHole 2ch nó Loopback?',
          a: 'Ní thagann. Úsáideann Soundpad Virtual Mic a aitheantóir beartáin tiománaí agus ainm gléis uathúil féin, mar sin suíonn sé go glan taobh le BlackHole, Loopback, nó gléasanna Rogue Amoeba.',
        },
        {
          q: 'Cén fáth go bhfuil micreafón fíorúil tiomnaithe níos éasca ná Multi-Output Devices?',
          a: 'Le BlackHole amháin bíonn ort Aggregate Devices agus Multi-Output Devices a chumrú in Audio MIDI Setup de ghnáth, rud a mhúchann eochracha airde fuaime macOS agus a fhéadann lúba aiseolais a chruthú go héasca. Ródaíonn Soundpad do fhíormhicreafón agus do ghearrthóga go díreach i Rust le rialtáin airde ar leith.',
        },
        {
          q: 'Conas a dhíshuiteálaim Soundpad Virtual Mic?',
          a: 'Is féidir leat an tiománaí a bhaint go díreach ó Socruithe in Soundpad nó /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver a scriosadh agus coreaudiod a atosú.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Rogha Eile in áit Soundpad do Mac — Clár Fuaime Dúchasach Saor in Aisce & Foinse Oscailte',
      metaDescription:
        'Ag lorg Soundpad ar Mac? Is clár fuaime macOS dúchasach, saor in aisce agus foinse oscailte é Soundpad do Mac le micreafón fíorúil ionsuite, aicearraí domhanda, seinmliostaí, agus iompórtáil YouTube.',
      keywords:
        'rogha eile soundpad mac, soundpad do mac, soundpad macos saor in aisce, clár fuaime is fearr do mac, windows soundpad mac',
      breadcrumb: 'Rogha Eile in áit Soundpad do Mac',
      h1: 'An Rogha Eile Dhúchasach Saor in Aisce in áit Soundpad do Mac',
      lead: 'Bíonn úsáideoirí Windows ag brath le fada ar Soundpad chun maisíochtaí fuaime a sheinm i gcomhrá gutha, ach níor eisíodh Soundpad ar Steam riamh do macOS. Tugann Soundpad do Mac an sreabhadh oibre mear céanna go dúchasach chuig ríomhairí Mac le Apple silicon agus Intel — saor in aisce.',
      articleHeadline: 'An Rogha Eile is Fearr Saor in Aisce in áit Soundpad do Mac (Clár Fuaime Dúchasach macOS)',
      whyHeading: 'Cén fáth a mbraitheann úsáideoirí ó Windows Soundpad ar a suaimhneas láithreach',
      whyBullets: [
        {
          label: 'Gan aipeanna ródaithe fuaime seachtracha:',
          body: 'suiteáiltear tiománaí an mhicreafóin fhíorúil le cliceáil amháin laistigh de Soundpad.',
        },
        {
          label: 'Aicearraí domhanda i ngach áit:',
          body: 'brúigh aicearra laistigh de chluichí, Discord, Zoom, nó Teams chun aon ghearrthóg a sheinm ar an toirt.',
        },
        {
          label: 'Cloiseann tusa agus do chairde an fhuaim:',
          body: 'ligeann airde cainteoirí agus airde micreafóin fhíorúil ar leith duit an t-athsheinm a mhionchoigeartú gan cluasa aon duine a shárú.',
        },
        {
          label: 'Seinmliostaí, amhairc deilbhíní agus liosta, agus cuardach láithreach:',
          body: 'eagraigh pacáistí meme, maisíochtaí RPG boird, nó fuaimeanna srutha díreach cosúil le haip dhúchasach Mac.',
        },
        {
          label: 'Bearradh neamh-millteach & airde in aghaidh na fuaime:',
          body: 'gearr tús nó cothromaigh gearrthóga arda gan na comhaid fuaime bunaidh a athrú.',
        },
        {
          label: 'Iompórtáil ó chomhaid nó ó naisc URL:',
          body: 'tacaíonn sé le MP3, WAV, FLAC, M4A, OGG, AIFF, Opus, agus naisc dhíreacha trí yt-dlp.',
        },
      ],
      compareHeading: 'Conas a chuirtear Soundpad do Mac i gcomparáid',
      compareHeaders: ['Cumas', 'Soundpad do Mac', 'Windows Soundpad (Steam)', 'Cláir Fuaime Gréasáin / Nitro'],
      compareRows: [
        ['Ritheann go dúchasach ar macOS', 'Sea (Apple silicon & Intel)', 'Ní hea (Windows amháin)', 'Brabhsálaí / Discord amháin'],
        ['Praghas & teorainn ghearrthóg', 'Saor in aisce, gearrthóga gan teorainn', 'Íoctha (teorainn taispeána 10 bhfuaim)', 'Síntiús / teorainneacha sliotáin'],
        ['Oibríonn i Zoom, Teams, Slack & cluichí', 'Sea (micreafón fíorúil córais)', 'Sea (Windows)', 'Ní hea (aip amháin)'],
        ['Foinse oscailte & as líne', 'Sea (MIT)', 'Foinse dhúnta', 'Óstáilte sa néal'],
        ['Teangacha comhéadain', '40 teanga', '~20 teanga', 'Athraíonn sé'],
      ],
      faqHeading: 'Ceisteanna coitianta',
      faqs: [
        {
          q: 'An bhfuil Steam Soundpad ar fáil do Mac?',
          a: 'Níl. Ní oibríonn Leppsoft Soundpad ar Steam ach ar Windows toisc go mbraitheann sé ar chrúcaí fuaime Windows WASAPI. Is aip macOS neamhspleách, saor in aisce agus foinse oscailte é Soundpad do Mac a tógadh go sonrach timpeall ar CoreAudio.',
        },
        {
          q: 'An bhfuil teorainn fuaime nó marc uisce trialach ar Soundpad do Mac?',
          a: 'Níl. Tá Soundpad do Mac go hiomlán saor in aisce faoin gceadúnas MIT — gan teorainn taispeána 10 bhfuaim, gan síntiús, gan chuntas, agus gan fógraí.',
        },
        {
          q: 'An féidir liom roinnt fuaimeanna forluiteacha a sheinm ag an am céanna?',
          a: 'Is féidir. Is féidir leat aistriú idir an ghearrthóg reatha a athsholáthar nó roinnt gearrthóg a shraith-sheinm le chéile ó Socruithe.',
        },
        {
          q: 'Cé na haipeanna macOS a oibríonn le Soundpad do Mac?',
          a: 'Aon aip a ligeann duit ionchur micreafóin a roghnú: Discord, Zoom, Microsoft Teams, Slack, Google Meet (i Safari/Chrome/Firefox), FaceTime, OBS Studio, agus cluichí macOS.',
        },
      ],
    },
  },

  mt: {
    ui: {
      homeBreadcrumb: 'Soundpad għal Mac',
      downloadCtaPrefix: 'Niżżel Soundpad',
      updatedLabel: 'Aġġornat',
      discordMetaSuffix: 'B’xejn u open-source MIT · Apple silicon u Intel',
      virtualMicMetaSuffix: 'Magna tal-awdjo nattiva Rust · Driver CoreAudio HAL open-source',
      alternativeMetaSuffix: 'Open-source MIT · SwiftUI + Rust nattiv',
      relatedHeading: 'Gwidi relatati',
      homeCardTitle: 'Paġna Ewlenija ta’ Soundpad għal Mac',
      homeCardDesc: 'Lista sħiħa ta’ karatteristiċi, screenshots, 40 lingwa, u tniżżil dirett.',
    },
    cards: {
      discord: {
        title: 'Discord Soundboard fuq Mac',
        description:
          'Gwida pass b’pass għal Discord, soluzzjoni għat-tnaqqis tal-istorbju Krisp, u prevenzjoni ta’ eku jew vuċi doppja.',
      },
      virtualMic: {
        title: 'Mikrofonu Virtwali Inkorporat vs BlackHole',
        description:
          'Kif Soundpad Virtual Mic jaħdem b’mod nattiv fuq macOS u jikkoeżisti bla problemi ma’ BlackHole jew Loopback.',
      },
      alternative: {
        title: 'Alternattiva ta’ Soundpad għal Mac',
        description:
          'Alternattiva nattiva ta’ macOS għal Windows Soundpad b’shortcuts globali, playlists, u mingħajr ħlas.',
      },
    },
    discord: {
      metaTitle: 'Discord Soundboard għal Mac — Gwida B’Xejn (Mingħajr Nitro, Mingħajr BlackHole)',
      metaDescription:
        'Kif tissettja Discord soundboard b’xejn fuq Mac permezz ta’ Soundpad. Setup tal-mikrofonu virtwali pass b’pass, soluzzjoni għal Krisp, shortcuts globali, u prevenzjoni tal-eku.',
      keywords:
        'discord soundboard mac, mac soundboard għal discord, discord soundboard b xejn macos, daqq ħoss mill mikrofonu discord mac, krisp soundboard soluzzjoni',
      breadcrumb: 'Discord Soundboard fuq Mac',
      h1: 'Kif Tissettja Discord Soundboard B’Xejn fuq Mac',
      lead: 'Daqq numru bla limitu ta’ ħsejjes MP3, WAV, FLAC, M4A, u OGG fi kwalunkwe kanal tal-vuċi f’Discord fuq macOS — b’shortcuts globali, mingħajr ħlas ta’ Nitro, u mingħajr setup separat ta’ BlackHole.',
      stepsHeading: 'Setup ta’ Discord pass b’pass',
      steps: [
        {
          title: 'Installa Soundpad u l-mikrofonu virtwali inkorporat',
          body: 'Niżżel l-aħħar verżjoni ta’ Soundpad, mexxi Soundpad.app ġo Applikazzjonijiet, iftaħha, u agħfas Installa fuq il-banner tal-mikrofonu virtwali. macOS jistaqsik il-password darba biex jirreġistra Soundpad Virtual Mic.',
        },
        {
          title: 'Agħżel il-mikrofonu reali tiegħek ġo Soundpad',
          body: 'Iftaħ Issettjar ġo Soundpad, ikkonferma li l-mikrofonu fiżiku tiegħek (mikrofonu tal-MacBook, mikrofonu USB, jew headset) huwa magħżul għall-vuċi tiegħek, u agħżel il-headphones jew speakers għall-ħoss lokali.',
        },
        {
          title: 'Ibdel l-Apparat tad-Dħul f’Discord',
          body: 'F’Discord, iftaħ Issettjar tal-Utent → Vuċi u Vidjow u ssettja Apparat tad-Dħul għal Soundpad Virtual Mic. Ħalli Apparat tal-Ħruġ fuq il-headphones jew speakers tas-soltu tiegħek.',
        },
        {
          title: 'Itfi t-tnaqqis tal-istorbju Krisp',
          body: 'Skrollja ’l isfel għal Ipproċessar tal-Vuċi u biddel Tnaqqis tal-Istorbju minn Krisp għal Xejn. Krisp huwa mħarreġ biex iżomm biss il-vuċi umana u jaqta’ b’mod aggressiv mużika, airhorns, u clips tal-memes.',
        },
        {
          title: 'Aġġusta s-sensittività tad-dħul jekk ikun hemm bżonn',
          body: 'Jekk clips baxxi ma jiftħux il-kanali tal-vuċi, itfi Iddetermina s-sensittività tad-dħul awtomatikament f’Discord u niżżel is-slider ftit, jew uża Push-to-Talk.',
        },
      ],
      tipLabel: 'Parir għal min juża headphones:',
      tipBody:
        'Soundpad jifred awtomatikament il-volum tal-speakers mill-volum tal-mikrofonu virtwali, sabiex tkun tista’ tisma’ l-clips b’mod komdu f’widnejk waqt li tibgħat awdjo ċar u konsistenti lil Discord.',
      clipsHeading: 'Użu ta’ clips minn YouTube u fajls lokali',
      clipsBody:
        'Soundpad iħallik tkaxkar fajls lokali, timporta folders sħaħ, jew tippejstja link minn YouTube, SoundCloud, TikTok, jew siti oħra appoġġjati minn yt-dlp biex issalva l-clips direttament fil-librerija tiegħek. Uża l-editur integrat biex tqassar introduzzjonijiet jew silenzji mingħajr ma tibdel il-fajl oriġinali qabel tassenja shortcut.',
      troubleHeading: 'Soluzzjoni ta’ problemi għal Discord soundboard',
      troubleHeaders: ['Sintomu', 'Kawża probabbli', 'Soluzzjoni'],
      troubleRows: [
        [
          'Il-ħsejjes jinstemgħu mitfija jew imqattgħin għal sħabek',
          'Discord Krisp qed jiffiltra awdjo li mhux vuċi',
          'Issettja Vuċi u Vidjow → Tnaqqis tal-Istorbju għal Xejn',
        ],
        [
          'Sħabek jisimgħu l-ħsejjes, imma mhux leħnek',
          'It-taħlit tal-mikrofonu huwa mute jew intgħażel il-mikrofonu fiżiku ħażin',
          'Iċċekkja l-ikona tal-mikrofonu fuq il-bar ta’ Soundpad u agħżel il-mikrofonu fiżiku tiegħek fl-Issettjar',
        ],
        [
          'Is-shortcuts ma jaħdmux waqt il-logħob',
          'Il-permess tal-Aċċessibbiltà mhux mogħti',
          'Ippermetti Soundpad f’Issettjar tas-Sistema → Privatezza u Sigurtà → Aċċessibbiltà',
        ],
        [
          'Il-mikrofonu virtwali ma jidhirx f’Discord',
          'CoreAudio ma ġiex aġġornat jew id-driver mhux installat',
          'Installa d-driver mill-Issettjar ta’ Soundpad, imbagħad erġa’ iftaħ Discord',
        ],
      ],
      faqHeading: 'Mistoqsijiet frekwenti',
      faqs: [
        {
          q: 'Għaliex Discord jaqta’ l-awdjo tas-soundboard tiegħi?',
          a: 'Discord jixgħel it-tnaqqis tal-istorbju Krisp b’mod awtomatiku, li jqis il-mużika, il-memes u l-effetti tal-ħoss bħala storbju fl-isfond u jiffiltrahom barra. Iftaħ Discord → Issettjar tal-Utent → Vuċi u Vidjow u ssettja Tnaqqis tal-Istorbju għal Xejn.',
        },
        {
          q: 'Sħabi jisimgħu leħni darbtejn meta nuża Soundpad fuq Discord?',
          a: 'Le. Soundpad iħallat il-mikrofonu reali tiegħek u l-effetti tal-ħoss fi stream wieħed ta’ Soundpad Virtual Mic u jżomm l-apparat virtwali barra mill-headphones lokali tiegħek, u b’hekk jipprevjeni l-eku u l-vuċi doppja.',
        },
        {
          q: 'Is-shortcuts globali jaħdmu waqt li tilgħab logħob full-screen fuq Mac?',
          a: 'Iva. Ladarba tagħti l-permess tal-Aċċessibbiltà f’Issettjar tas-Sistema → Privatezza u Sigurtà → Aċċessibbiltà fuq macOS, is-shortcuts tiegħek idoqqu l-ħsejjes anke meta Discord jew logħba tkun fil-fokus.',
        },
        {
          q: 'Nista’ nuża Soundpad fuq Discord mingħajr ma nixtri Nitro?',
          a: 'Iva. Soundpad jibgħat il-ħsejjes direttament mill-mikrofonu virtwali tiegħek, sabiex tkun tista’ ddoqq numru bla limitu ta’ clips MP3, WAV, FLAC, M4A u OGG fi kwalunkwe kanal tal-vuċi jew sejħa privata mingħajr limiti ta’ Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mikrofonu Virtwali fuq Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Daqq ħsejjes mill-mikrofonu tiegħek fuq macOS mingħajr Audio MIDI Setup jew liċenzji mħallsa ta’ Loopback. Tgħallem kif Soundpad Virtual Mic jaħdem flimkien ma’ BlackHole.',
      keywords:
        'mikrofonu virtwali mac, daqq awdjo mill mikrofonu mac, soundpad virtual mic, alternattiva blackhole soundboard mac, macos mikrofonu virtwali discord zoom',
      breadcrumb: 'Mikrofonu Virtwali fuq Mac',
      h1: 'Mikrofonu Virtwali fuq Mac: Routing Inkorporat vs BlackHole',
      lead: 'macOS ma jiġix b’mikrofonu virtwali inkorporat biex iddaħħal effetti tal-ħoss f’sejħiet bil-vuċi. Hawn kif id-driver CoreAudio inkluż f’Soundpad isolvi dan bi klikk waħda — mingħajr ma jwaqqaf il-buttuni tal-volum ta’ macOS u mingħajr kunflitt ma’ BlackHole.',
      articleHeadline: 'Mikrofonu Virtwali fuq Mac għal Soundboards: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Kif Soundpad jidderieġi l-awdjo fuq macOS',
      howIntro:
        'Meta ddoqq clip tal-ħoss ġo Soundpad, il-magna tal-awdjo f’Rust tiddekodifika l-fajl f’ħin reali u tibgħat żewġ streams indipendenti:',
      howBullets: [
        {
          label: 'Stream ta’ smigħ lokali:',
          body: 'jindaqq fil-headphones jew speakers magħżula tiegħek (tisma’ biss il-clip tal-ħoss, qatt leħnek stess).',
        },
        {
          label: 'Stream tal-mikrofonu virtwali:',
          body: 'iħallat il-mikrofonu fiżiku tiegħek mal-clips attivi tas-soundboard u jikteb is-sinjal magħqud ġo Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Kull app tal-vuċi — Discord, Zoom, Microsoft Teams, Slack, FaceTime, OBS, jew logħob ta’ macOS — tara Soundpad Virtual Mic bħala mikrofonu standard tas-sistema.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Karatteristika', 'Soundpad Virtual Mic', 'BlackHole (manwali)', 'Loopback'],
      compareRows: [
        ['Prezz', 'B’xejn (MIT)', 'B’xejn (GPL)', 'Bi ħlas ($99+)'],
        ['Meħtieġ Audio MIDI Setup', 'Le — installazzjoni bi klikk 1', 'Iva (Multi-Output + Aggregate)', 'Le'],
        ['Il-buttuni tal-volum ta’ macOS jibqgħu jaħdmu', 'Iva', 'Mitfija fuq Multi-Output Device', 'Iva'],
        ['Soundboard inkorporat + shortcuts globali', 'Iva', 'Le (driver tar-routing biss)', 'Le (app tar-routing biss)'],
        ['Jaħdem flimkien ma’ setup eżistenti ta’ BlackHole', 'Iva', '—', 'Iva'],
      ],
      ossHeading: 'Mibni fuq sisien open-source',
      ossBody:
        'Soundpad Virtual Mic huwa derivat minn BlackHole ta’ Existential Audio, ikkumpilat taħt l-identifikatur tad-driver tiegħu stess sabiex qatt ma jaħbat ma’ installazzjoni eżistenti ta’ BlackHole. Kollox jaħdem lokalment fuq il-Mac tiegħek mingħajr servizzi cloud, mingħajr telemetrija, u b’użu minimu tas-CPU.',
      faqHeading: 'Mistoqsijiet frekwenti',
      faqs: [
        {
          q: 'Għandi bżonn ninstalla BlackHole separatament biex nuża Soundpad fuq Mac?',
          a: 'Le. Soundpad jinkludi d-driver CoreAudio dedikat tiegħu msejjaħ Soundpad Virtual Mic, li jiġi installat bi klikk waħda minn ġewwa l-app.',
        },
        {
          q: 'Soundpad Virtual Mic joħloq kunflitt ma’ BlackHole 2ch jew Loopback?',
          a: 'Le. Soundpad Virtual Mic juża l-identifikatur uniku tad-driver u l-isem tal-apparat tiegħu stess, għalhekk jaħdem nadif maġenb BlackHole, Loopback, jew apparati Rogue Amoeba.',
        },
        {
          q: 'Għaliex mikrofonu virtwali dedikat għal soundboard huwa eħfef minn Multi-Output Devices?',
          a: 'Ma’ BlackHole waħdu normalment trid tikkonfigura Aggregate Devices u Multi-Output Devices f’Audio MIDI Setup, li jitfi l-buttuni tal-volum ta’ macOS u jista’ faċilment joħloq feedback loops. Soundpad jidderieġi l-mikrofonu reali u l-clips direttament f’Rust b’kontrolli separati għall-volum lokali u tal-mikrofonu.',
        },
        {
          q: 'Kif inneħħi Soundpad Virtual Mic?',
          a: 'Tista’ tneħħi d-driver direttament mill-Issettjar ta’ Soundpad jew tħassar /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver u terġa’ tixgħel coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternattiva ta’ Soundpad għal Mac — Soundboard Nattiv B’Xejn u Open-Source',
      metaDescription:
        'Qed tfittex Soundpad fuq Mac? Soundpad għal Mac huwa soundboard nattiv ta’ macOS, b’xejn u open-source, b’mikrofonu virtwali inkorporat, shortcuts globali, playlists, u importazzjoni minn YouTube.',
      keywords:
        'alternattiva soundpad mac, soundpad għal mac, soundpad macos b xejn, l aħjar soundboard għal mac, windows soundpad mac',
      breadcrumb: 'Alternattiva ta’ Soundpad għal Mac',
      h1: 'L-Alternattiva Nattiva B’Xejn ta’ Soundpad għal Mac',
      lead: 'L-utenti ta’ Windows ilhom jiddependu fuq Soundpad biex idoqqu effetti tal-ħoss f’voice chat, iżda Soundpad fuq Steam qatt ma ħareġ għal macOS. Soundpad għal Mac iġib l-istess fluss tax-xogħol immedjat b’mod nattiv fuq Macs b’Apple silicon u Intel — b’xejn.',
      articleHeadline: 'L-Aħjar Alternattiva B’Xejn ta’ Soundpad għal Mac (Soundboard Nattiv ta’ macOS)',
      whyHeading: 'Għaliex dawk li jaqilbu minn Windows Soundpad iħossuhom komdi mill-ewwel',
      whyBullets: [
        {
          label: 'L-ebda app esterna għar-routing tal-awdjo:',
          body: 'id-driver tal-mikrofonu virtwali jiġi installat bi klikk waħda minn ġewwa Soundpad.',
        },
        {
          label: 'Shortcuts globali kullimkien:',
          body: 'agħfas shortcut minn ġewwa logħob, Discord, Zoom, jew Teams biex iddoqq kwalunkwe clip istantanjament.',
        },
        {
          label: 'Int u sħabek t-tnejn tisimgħu l-awdjo:',
          body: 'volum separat għall-speakers u għall-mikrofonu virtwali jħallik tirregola l-ħoss mingħajr ma jkun għoli wisq għal ħadd.',
        },
        {
          label: 'Playlists, veduti tal-ikoni u tal-lista, u tfittxija immedjata:',
          body: 'organizza pakketti tal-memes, effetti għal tabletop RPG, jew ħsejjes għal streams bħal app nattiva ta’ Mac.',
        },
        {
          label: 'Tqassir mhux distruttiv u volum għal kull ħoss:',
          body: 'aqta’ introduzzjonijiet jew ibbilanċja clips għoljin mingħajr ma tbiddel il-fajls oriġinali tal-awdjo.',
        },
        {
          label: 'Importazzjoni minn fajls jew URLs:',
          body: 'jappoġġja MP3, WAV, FLAC, M4A, OGG, AIFF, Opus, u links diretti permezz ta’ yt-dlp.',
        },
      ],
      compareHeading: 'Kif Soundpad għal Mac jitqabbel ma’ oħrajn',
      compareHeaders: ['Kapaċità', 'Soundpad għal Mac', 'Windows Soundpad (Steam)', 'Soundboards Web / Nitro'],
      compareRows: [
        ['Jaħdem b’mod nattiv fuq macOS', 'Iva (Apple silicon u Intel)', 'Le (Windows biss)', 'Browser / Discord biss'],
        ['Prezz u limitu tal-clips', 'B’xejn, clips bla limitu', 'Bi ħlas (limitu demo ta’ 10 ħsejjes)', 'Abbonament / limiti ta’ slots'],
        ['Jaħdem f’Zoom, Teams, Slack u logħob', 'Iva (mikrofonu virtwali tas-sistema)', 'Iva (Windows)', 'Le (app waħda biss)'],
        ['Open-source u offline', 'Iva (MIT)', 'Sors magħluq', 'Fuq il-cloud'],
        ['Lingwi tal-interfaċċja', '40 lingwa', '~20 lingwa', 'Ivarja'],
      ],
      faqHeading: 'Mistoqsijiet frekwenti',
      faqs: [
        {
          q: 'Steam Soundpad huwa disponibbli għal Mac?',
          a: 'Le. Leppsoft Soundpad fuq Steam huwa għal Windows biss għax jiddependi fuq hooks tal-awdjo Windows WASAPI. Soundpad għal Mac hija app ta’ macOS indipendenti, b’xejn u open-source mibnija speċifikament madwar CoreAudio.',
        },
        {
          q: 'Soundpad għal Mac għandu limitu ta’ ħsejjes jew restrizzjonijiet ta’ prova?',
          a: 'Le. Soundpad għal Mac huwa kompletament b’xejn taħt il-liċenzja MIT — mingħajr limitu demo ta’ 10 ħsejjes, mingħajr abbonament, mingħajr kont, u mingħajr reklami.',
        },
        {
          q: 'Nista’ ndoqq diversi ħsejjes fl-istess ħin?',
          a: 'Iva. Tista’ taqleb bejn li tissostitwixxi l-clip kurrenti jew li ddoqq diversi clips fuq xulxin fl-istess ħin mill-Issettjar.',
        },
        {
          q: 'Liema apps ta’ macOS jaħdmu ma’ Soundpad għal Mac?',
          a: 'Kull app li tħallik tagħżel input ta’ mikrofonu: Discord, Zoom, Microsoft Teams, Slack, Google Meet (f’Safari/Chrome/Firefox), FaceTime, OBS Studio, u logħob ta’ macOS.',
        },
      ],
    },
  },
};
