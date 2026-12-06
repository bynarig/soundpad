import type { LandingCopy } from './types';

export const BATCH5: Record<string, LandingCopy> = {
  hr: {
    title: 'Soundpad za Mac – Besplatni soundboard za Discord, Zoom i igre',
    description:
      'Soundpad je besplatni soundboard otvorenog koda za Mac. Puštajte zvukove u Discord, Zoom, Teams i igre pomoću tipkovničkih prečaca kroz ugrađeni virtualni mikrofon.',
    keywords:
      'soundboard za mac, mac soundboard, soundpad mac, discord soundboard mac, virtualni mikrofon mac, zvučni efekti, prečaci, besplatni soundboard',
    ogImageAlt: 'Soundpad za Mac: besplatni soundboard za Discord, Zoom, Teams i igre',
    softwareDescription:
      'Besplatni soundboard otvorenog koda za Mac. Puštajte zvukove u Discord, Zoom, Microsoft Teams i igre pomoću globalnih prečaca, kroz ugrađeni virtualni mikrofon, i slušajte ih i sami.',
    nav: {
      features: 'Značajke',
      guides: 'Vodiči',
      faq: 'Česta pitanja',
      languageLabel: 'Jezik',
    },
    hero: {
      iconAlt: 'Ikona aplikacije Soundpad soundboard za Mac',
      h1: 'Soundpad za Mac',
      lead: 'Besplatni soundboard za Mac. Puštajte zvukove u Discord, Zoom, Teams i igre te ih slušajte i sami, jednim pritiskom tipke.',
      downloadPrefix: 'Preuzmi',
      metaMacOS: 'macOS 26 ili noviji',
      metaArch: 'Apple silicon i Intel',
      metaOpenSource: 'Otvoreni kod',
      scanLink: 'Provjereno na viruse prije svakog izdanja',
      keyAirhorn: 'truba',
      keyApplause: 'pljesak',
      heroShotAlt:
        'Prozor aplikacije Soundpad u prikazu ikona: zvukovi prikazani kao omoti albuma sa svojim prečacima, bočna traka s popisima za reprodukciju i traka reproduktora koja pušta zapis',
    },
    sections: {
      features: 'Značajke',
      screenshots: 'Snimke zaslona',
      install: 'Instalacija',
      guides: 'Vodiči',
      faq: 'Pitanja',
    },
    features: [
      {
        title: 'Globalni prečaci',
        description: 'Dodijelite prečac svakom zvuku. Radi u pozadini, čak i usred igre.',
      },
      {
        title: 'Ugrađeni virtualni mikrofon',
        description: 'Druge aplikacije izravno čuju Soundpad. Nije potrebno instalirati dodatni softver.',
      },
      {
        title: 'I vaš glas',
        description: 'Vaš pravi mikrofon miješa se sa zvukovima — uz automatsku zaštitu od jeke.',
      },
      {
        title: 'Dvije razine glasnoće',
        description: 'Odvojeno podesite koliko glasno zvuči vama, a koliko svima ostalima.',
      },
      {
        title: 'Popisi za reprodukciju',
        description: 'Povucite mapu iz Findera da je pretvorite u popis ili ispustite datoteke na bilo koji popis.',
      },
      {
        title: 'Ikone ili popis',
        description: 'Pregledavajte zvukove kao velike omote albuma ili kompaktan popis, baš kao u Finderu.',
      },
      {
        title: 'Sortiranje i filtriranje',
        description: 'Po nazivu, trajanju ili datumu dodavanja. Pronađite pravi zvuk u trenu.',
      },
      {
        title: 'Kontrole reproduktora',
        description: 'Pauzirajte, premotavajte, preskačite ±10 s, ponavljajte jedan zvuk ili pustite cijeli popis.',
      },
      {
        title: 'Gotovo svaki format',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF i CAF. Čak i sat vremena dugi miksevi troše malo resursa.',
      },
      {
        title: '40 jezika',
        description: 'Automatski se prilagođava jeziku vašeg Maca.',
      },
      {
        title: 'Preuzimanje putem poveznica',
        description: 'Opcionalno: zalijepite poveznicu s YouTubea, SoundClouda ili Spotifya da dodate njezin zvuk.',
      },
      {
        title: 'Ažuriranja u pozadini',
        description: 'Nove verzije preuzimaju se same. Vi birate kada ćete ponovno pokrenuti aplikaciju.',
      },
      {
        title: 'Privatno',
        description: 'Bez računa, bez oglasa, bez praćenja. Besplatno i otvorenog koda.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad u prikazu popisa s kontrolama sortiranja i filtriranja, prečacima i trajanjima',
      listCaption: 'Prikaz popisa sa sortiranjem i filtrima',
      settingsAlt: 'Postavke aplikacije Soundpad: zvučnici, virtualni mikrofon, miks mikrofona i opcije reprodukcije',
      settingsCaption: 'Postavke',
    },
    install: {
      steps: [
        {
          title: 'Preuzmite i raspakirajte',
          body: 'Preuzmite najnoviji Soundpad zip s GitHub Releases i povucite Soundpad u mapu Aplikacije.',
        },
        {
          title: 'Dopustite jednom',
          body: 'Pri prvom pokretanju macOS prikazuje „Soundpad“ nije otvoren. Kliknite Gotovo, zatim otvorite Postavke sustava → Privatnost i sigurnost i kliknite Ipak otvori.',
        },
        {
          title: 'Instalirajte virtualni mikrofon',
          body: 'Kliknite Instaliraj na narančastoj traci unutar Soundpada. macOS će jednom zatražiti vašu lozinku.',
        },
        {
          title: 'Odaberite ga u aplikaciji za razgovor',
          body: 'Odaberite Soundpad Virtual Mic kao mikrofon u Discordu, Zoomu, Teamsu ili svojoj igri.',
        },
      ],
      tipLabel: 'Savjet:',
      tipBody:
        'ako se zvukovi prekidaju ili zvuče tiho drugima, isključite potiskivanje buke u aplikaciji za razgovor (u Discordu se zove Krisp).',
    },
    faqs: [
      {
        question: 'Moji prijatelji ne čuju zvukove.',
        answer:
          'Provjerite je li u vašoj aplikaciji za razgovor mikrofon postavljen na Soundpad Virtual Mic te da klizač 🎙 u Soundpadu nije na nuli ili utišan.',
      },
      {
        question: 'Čuju zvukove, ali ne i moj glas.',
        answer:
          'U Postavkama postavite opciju Umiješaj moj mikrofon na vaš stvarni mikrofon i dopustite pristup mikrofonu u Postavke sustava → Privatnost i sigurnost → Mikrofon.',
      },
      {
        question: 'Već koristim BlackHole ili Loopback.',
        answer:
          'Rade jedan uz drugog bez problema. Soundpad nikada sam ne preuzima BlackHole. Ako radije želite usmjeriti zvuk kroz BlackHole, odaberite ga u Postavke → Virtualni mikrofon.',
      },
      {
        question: 'Odakle dolaze omoti albuma?',
        answer:
          'Iz slike spremljene u samoj glazbenoj datoteci ili iz datoteke cover.jpg odnosno folder.jpg u istoj mapi. Zvukovi bez slike dobivaju obojenu pločicu.',
      },
      {
        question: 'Tipkovnički prečac ne radi.',
        answer: 'Možda druga aplikacija već koristi tu kombinaciju tipki. Odaberite drugu.',
      },
      {
        question: 'Prikuplja li aplikacija ikakve podatke?',
        answer:
          'Ne. Bez računa, bez oglasa, bez analitike. Na internet se spaja samo radi provjere ažuriranja, a i to možete isključiti.',
      },
      {
        question: 'Kako funkcioniraju ažuriranja?',
        answer:
          'Svaki put kad se Soundpad pokrene, provjerava postoji li nova verzija i preuzima je u pozadini. Kada je spremna, pojavljuje se gumb Ponovno pokreni za ažuriranje i ništa se ne mijenja dok ga ne kliknete. Nema interneta? Jednostavno će pokušati ponovno sljedeći put. To možete isključiti u Postavke → Ažuriranja.',
      },
      {
        question: 'Je li sigurno? Provjerava li se na viruse?',
        answer:
          'Svako izdanje automatski se skenira na GitHubu prije objave: pomoću alata ClamAV i antivirusnih mehanizama servisa VirusTotal. Svaka detekcija zaustavlja objavu. Rezultati, poveznica na cjelovito izvješće VirusTotal i SHA-256 kontrolni zbroj zip arhive nalaze se na dnu bilješki svakog izdanja. Soundpad je također otvorenog koda, pa svatko može pregledati izvorni kod iz kojeg je izrađen.',
      },
      {
        question: 'Kako da ga deinstaliram?',
        answer:
          'Otvorite Postavke → Soundpad Virtual Mic → Upravljaj → Deinstaliraj, zatim povucite Soundpad iz mape Aplikacije u Smeće.',
      },
      {
        question: 'Radije biste koristili Terminal za prvo pokretanje?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Besplatno i otvorenog koda pod',
      mitLicense: 'MIT licencom',
      createdBy: 'Izradili bynarig i Claude.',
      virtualMicPrefix: 'Virtualni mikrofon temeljen na',
      byExistential: 'od Existential Audio.',
      reportIssue: 'Prijavi problem',
      languagesHeading: 'Jezici',
    },
  },

  sl: {
    title: 'Soundpad za Mac – Brezplačen soundboard za Discord, Zoom in igre',
    description:
      'Soundpad je brezplačen, odprtokoden soundboard za Mac. Predvajajte zvoke v Discord, Zoom, Teams in igre z bližnjicami prek vgrajenega virtualnega mikrofona.',
    keywords:
      'soundboard za mac, mac soundboard, soundpad mac, discord soundboard mac, virtualni mikrofon mac, zvočni učinki, bližnjice, brezplačen soundboard',
    ogImageAlt: 'Soundpad za Mac: brezplačen soundboard za Discord, Zoom, Teams in igre',
    softwareDescription:
      'Brezplačen, odprtokoden soundboard za Mac. Predvajajte zvoke v Discord, Zoom, Microsoft Teams in igre s splošnimi bližnjicami prek vgrajenega virtualnega mikrofona in jih slišite tudi sami.',
    nav: {
      features: 'Funkcije',
      guides: 'Vodniki',
      faq: 'Pogosta vprašanja',
      languageLabel: 'Jezik',
    },
    hero: {
      iconAlt: 'Ikona aplikacije Soundpad soundboard za Mac',
      h1: 'Soundpad za Mac',
      lead: 'Brezplačen soundboard za Mac. Predvajajte zvoke v Discord, Zoom, Teams in igre ter jih slišite tudi sami, z enim samim pritiskom tipke.',
      downloadPrefix: 'Prenesi',
      metaMacOS: 'macOS 26 ali novejši',
      metaArch: 'Apple silicon in Intel',
      metaOpenSource: 'Odprta koda',
      scanLink: 'Pregledano za viruse pred vsako izdajo',
      keyAirhorn: 'hupa',
      keyApplause: 'aplavz',
      heroShotAlt:
        'Okno Soundpad v pogledu ikon: zvoki prikazani kot naslovnice albumov z njihovimi bližnjicami, stranska vrstica s seznami predvajanja in predvajalna vrstica med predvajanjem posnetka',
    },
    sections: {
      features: 'Funkcije',
      screenshots: 'Posnetki zaslona',
      install: 'Namestitev',
      guides: 'Vodniki',
      faq: 'Vprašanja',
    },
    features: [
      {
        title: 'Splošne bližnjice',
        description: 'Vsakemu zvoku dodelite bližnjico. Deluje v ozadju, tudi sredi igre.',
      },
      {
        title: 'Vgrajen virtualni mikrofon',
        description: 'Druge aplikacije slišijo Soundpad neposredno. Dodatne programske opreme ni treba nameščati.',
      },
      {
        title: 'Tudi vaš glas',
        description: 'Vaš pravi mikrofon se združi z zvoki — s samodejno zaščito pred odmevom.',
      },
      {
        title: 'Dve glasnosti',
        description: 'Ločeno nastavite, kako glasno zveni za vas in kako glasno za vse ostale.',
      },
      {
        title: 'Seznami predvajanja',
        description: 'Povlecite mapo iz Finderja, da jo spremenite v seznam, ali spustite datoteke na poljuben seznam.',
      },
      {
        title: 'Ikone ali seznam',
        description: 'Brskajte po zvokih kot po velikih naslovnicah albumov ali strnjenem seznamu, tako kot v Finderju.',
      },
      {
        title: 'Razvrščanje in filtriranje',
        description: 'Po imenu, dolžini ali datumu dodajanja. Pravi zvok najdete v trenutku.',
      },
      {
        title: 'Nadzor predvajalnika',
        description: 'Premor, pomikanje, skok ±10 s, ponavljanje enega zvoka ali predvajanje celotnega seznama.',
      },
      {
        title: 'Skoraj vsak format',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF in CAF. Tudi enourni miksi ostanejo lahki za sistem.',
      },
      {
        title: '40 jezikov',
        description: 'Samodejno sledi jeziku vašega Maca.',
      },
      {
        title: 'Prenos iz povezav',
        description: 'Izbirno: prilepite povezavo z YouTuba, SoundClouda ali Spotifya, da dodate njen zvok.',
      },
      {
        title: 'Posodobitve v ozadju',
        description: 'Nove različice se prenesejo same. Sami izberete, kdaj boste aplikacijo znova zagnali.',
      },
      {
        title: 'Zasebno',
        description: 'Brez računov, brez oglasov, brez sledenja. Brezplačno in odprtokodno.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad v pogledu seznama z orodji za razvrščanje in filtriranje, bližnjicami in dolžinami',
      listCaption: 'Pogled seznama z razvrščanjem in filtri',
      settingsAlt: 'Nastavitve aplikacije Soundpad: zvočniki, virtualni mikrofon, mešanje mikrofona in možnosti predvajanja',
      settingsCaption: 'Nastavitve',
    },
    install: {
      steps: [
        {
          title: 'Prenesite in razpakirajte',
          body: 'Prenesite najnovejši Soundpad zip iz GitHub Releases in povlecite Soundpad v mapo Aplikacije.',
        },
        {
          title: 'Enkrat dovolite',
          body: 'Ob prvem zagonu macOS prikaže »Soundpad« ni bil odprt. Kliknite Dokončano, nato odprite Nastavitve sistema → Zasebnost in varnost ter kliknite Vseeno odpri.',
        },
        {
          title: 'Namestite virtualni mikrofon',
          body: 'Kliknite Namesti v oranžni pasici znotraj Soundpada. macOS vas bo enkrat vprašal za geslo.',
        },
        {
          title: 'Izberite ga v aplikaciji za klepet',
          body: 'Izberite Soundpad Virtual Mic kot mikrofon v Discordu, Zoomu, Teamsu ali svoji igri.',
        },
      ],
      tipLabel: 'Nasvet:',
      tipBody:
        'če se zvoki prekinjajo ali se za druge slišijo potiho, izklopite odpravljanje šumov v aplikaciji za klepet (v Discordu se imenuje Krisp).',
    },
    faqs: [
      {
        question: 'Prijatelji ne slišijo zvokov.',
        answer:
          'Preverite, ali je mikrofon v aplikaciji za klepet nastavljen na Soundpad Virtual Mic in ali drsnik 🎙 v Soundpadu ni na ničli oziroma utišan.',
      },
      {
        question: 'Slišijo zvoke, ne pa mojega glasu.',
        answer:
          'V Nastavitvah nastavite Vmešaj moj mikrofon na vaš pravi mikrofon in dovolite dostop do mikrofona v Nastavitve sistema → Zasebnost in varnost → Mikrofon.',
      },
      {
        question: 'Že uporabljam BlackHole ali Loopback.',
        answer:
          'Brez težav delujeta vzporedno. Soundpad nikoli sam ne prevzame BlackHole. Če zvok raje usmerite v BlackHole, ga izberite v Nastavitve → Virtualni mikrofon.',
      },
      {
        question: 'Od kod prihajajo naslovnice albumov?',
        answer:
          'Iz slike, shranjene v glasbeni datoteki, ali iz datoteke cover.jpg oziroma folder.jpg v isti mapi. Zvoki brez slike dobijo barvno ploščico.',
      },
      {
        question: 'Bližnjica ne deluje.',
        answer: 'Morda to kombinacijo že uporablja druga aplikacija. Izberite drugo.',
      },
      {
        question: 'Ali zbira kakršne koli podatke?',
        answer:
          'Ne. Brez računov, brez oglasov, brez analitike. Z internetom se poveže le za preverjanje posodobitev, kar lahko tudi izklopite.',
      },
      {
        question: 'Kako delujejo posodobitve?',
        answer:
          'Ob vsakem zagonu Soundpad preveri, ali je na voljo nova različica, in jo prenese v ozadju. Ko je pripravljena, se prikaže gumb Znova zaženi za posodobitev in nič se ne spremeni, dokler ga ne kliknete. Brez povezave? Preprosto poskusi znova naslednjič. To lahko izklopite v Nastavitve → Posodobitve.',
      },
      {
        question: 'Ali je varno? Ali je pregledano za viruse?',
        answer:
          'Vsaka izdaja se pred objavo samodejno pregleda na GitHubu: s programom ClamAV in protivirusnimi mehanizmi VirusTotal. Vsaka zaznava ustavi objavo. Rezultati, povezava do celotnega poročila VirusTotal in kontrolna vsota SHA-256 zip datoteke so na dnu opomb vsake izdaje. Soundpad je tudi odprtokoden, zato lahko vsakdo pregleda kodo, iz katere je zgrajen.',
      },
      {
        question: 'Kako ga odstranim?',
        answer:
          'Odprite Nastavitve → Soundpad Virtual Mic → Upravljaj → Odstrani, nato povlecite Soundpad iz mape Aplikacije v Koš.',
      },
      {
        question: 'Raje uporabite Terminal za prvi zagon?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Brezplačno in odprtokodno pod',
      mitLicense: 'licenco MIT',
      createdBy: 'Ustvarila bynarig in Claude.',
      virtualMicPrefix: 'Virtualni mikrofon, zgrajen na osnovi',
      byExistential: 'podjetja Existential Audio.',
      reportIssue: 'Prijavi težavo',
      languagesHeading: 'Jeziki',
    },
  },

  lt: {
    title: 'Soundpad skirtas Mac – Nemokama garsų lenta Discord, Zoom ir žaidimams',
    description:
      'Soundpad – nemokama, atvirojo kodo garsų lenta (soundboard) Mac kompiuteriams. Leiskite garsus į Discord, Zoom, Teams ir žaidimus sparčiaisiais klavišais per integruotą virtualų mikrofoną.',
    keywords:
      'soundboard mac, garsų lenta mac, soundpad mac, discord soundboard mac, virtualus mikrofonas mac, garso efektai, spartieji klavišai, nemokama garsų lenta',
    ogImageAlt: 'Soundpad skirtas Mac: nemokama garsų lenta Discord, Zoom, Teams ir žaidimams',
    softwareDescription:
      'Nemokama, atvirojo kodo garsų lenta Mac kompiuteriams. Leiskite garsus į Discord, Zoom, Microsoft Teams ir žaidimus pasauliniais sparčiaisiais klavišais per integruotą virtualų mikrofoną ir girdėkite juos patys.',
    nav: {
      features: 'Funkcijos',
      guides: 'Gidai',
      faq: 'DUK',
      languageLabel: 'Kalba',
    },
    hero: {
      iconAlt: 'Soundpad garsų lentos programėlės piktograma Mac kompiuteriui',
      h1: 'Soundpad skirtas Mac',
      lead: 'Nemokama garsų lenta Mac kompiuteriams. Leiskite garsus į Discord, Zoom, Teams ir žaidimus bei girdėkite juos patys vienu klavišo paspaudimu.',
      downloadPrefix: 'Atsisiųsti',
      metaMacOS: 'macOS 26 arba naujesnė',
      metaArch: 'Apple silicon ir Intel',
      metaOpenSource: 'Atvirasis kodas',
      scanLink: 'Patikrinta dėl virusų prieš kiekvieną leidimą',
      keyAirhorn: 'sirena',
      keyApplause: 'plojimai',
      heroShotAlt:
        'Soundpad langas piktogramų rodinyje: garsai rodomi kaip albumų viršeliai su sparčiaisiais klavišais, grojaraščių šoninė juosta ir grotuvo juosta su grojančiu įrašu',
    },
    sections: {
      features: 'Funkcijos',
      screenshots: 'Ekrano nuotraukos',
      install: 'Diegimas',
      guides: 'Gidai',
      faq: 'Klausimai',
    },
    features: [
      {
        title: 'Pasauliniai spartieji klavišai',
        description: 'Priskirkite spartųjį klavišą kiekvienam garsui. Veikia fone, net viduryje žaidimo.',
      },
      {
        title: 'Integruotas virtualus mikrofonas',
        description: 'Kitos programos girdi Soundpad tiesiogiai. Nereikia diegti jokių papildomų programų.',
      },
      {
        title: 'Ir jūsų balsas',
        description: 'Jūsų tikrasis mikrofonas suliejamas su garsais – su automatine apsauga nuo aido.',
      },
      {
        title: 'Du garsumo lygiai',
        description: 'Atskirai nustatykite, kaip garsiai girdite jūs ir kaip garsiai girdi visi kiti.',
      },
      {
        title: 'Grojaraščiai',
        description: 'Vilkite aplanką iš Finder, kad paverstumėte jį grojaraščiu, arba meskite failus į bet kurį sąrašą.',
      },
      {
        title: 'Piktogramos arba sąrašas',
        description: 'Naršykite garsus kaip didelius albumų viršelius arba kompaktišką sąrašą – visai kaip Finder programoje.',
      },
      {
        title: 'Rūšiavimas ir filtravimas',
        description: 'Pagal pavadinimą, trukmę arba pridėjimo datą. Raskite reikiamą garsą per sekundę.',
      },
      {
        title: 'Grotuvo valdikliai',
        description: 'Pristabdykite, prasukite, peršokite ±10 s, kartokite vieną garsą arba paleiskite visą sąrašą.',
      },
      {
        title: 'Beveik bet koks formatas',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF ir CAF. Net valandos trukmės miksai neapkrauna sistemos.',
      },
      {
        title: '40 kalbų',
        description: 'Automatiškai prisitaiko prie jūsų Mac kalbos.',
      },
      {
        title: 'Atsisiuntimas iš nuorodų',
        description: 'Pasirinktinai: įklijuokite YouTube, SoundCloud ar Spotify nuorodą ir pridėkite jos garso takelį.',
      },
      {
        title: 'Atnaujinimai fone',
        description: 'Naujos versijos atsisiunčiamos pačios. Jūs sprendžiate, kada paleisti iš naujo.',
      },
      {
        title: 'Privatu',
        description: 'Jokių paskyrų, jokių reklamų, jokio sekimo. Nemokama ir atvirojo kodo.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad sąrašo rodinyje su rūšiavimo ir filtravimo valdikliais, sparčiaisiais klavišais ir trukmėmis',
      listCaption: 'Sąrašo rodinys su rūšiavimu ir filtrais',
      settingsAlt: 'Soundpad nustatymai: garsiakalbiai, virtualus mikrofonas, mikrofono maišymas ir atkūrimo parinktys',
      settingsCaption: 'Nustatymai',
    },
    install: {
      steps: [
        {
          title: 'Atsisiųskite ir išskleiskite',
          body: 'Atsisiųskite naujausią Soundpad zip failą iš GitHub Releases ir vilkite Soundpad į aplanką Programos.',
        },
        {
          title: 'Leiskite vieną kartą',
          body: 'Pirmą kartą paleidus macOS praneša „Soundpad“ neatidaryta. Spustelėkite Atlikta, tada eikite į Sistemos nustatymai → Privatumas ir saugumas ir spustelėkite Vis tiek atidaryti.',
        },
        {
          title: 'Įdiekite virtualų mikrofoną',
          body: 'Spustelėkite Įdiegti oranžinėje juostoje programoje Soundpad. macOS vieną kartą paprašys jūsų slaptažodžio.',
        },
        {
          title: 'Pasirinkite pokalbių programoje',
          body: 'Pasirinkite Soundpad Virtual Mic kaip mikrofoną Discord, Zoom, Teams programose arba savo žaidime.',
        },
      ],
      tipLabel: 'Patarimas:',
      tipBody:
        'jei garsai nutrūksta arba kitiems skamba tyliai, išjunkite triukšmo slopinimą pokalbių programoje (Discord programoje jis vadinasi Krisp).',
    },
    faqs: [
      {
        question: 'Draugai negirdi mano leidžiamų garsų.',
        answer:
          'Patikrinkite, ar pokalbių programoje kaip mikrofonas pasirinktas Soundpad Virtual Mic, ir ar 🎙 slankiklis programoje Soundpad nėra ties nuliu arba nutildytas.',
      },
      {
        question: 'Jie girdi garsus, bet negirdi mano balso.',
        answer:
          'Nustatymuose parinktyje Įmaišyti mano mikrofoną pasirinkite savo tikrąjį mikrofoną ir suteikite prieigą prie mikrofono skiltyje Sistemos nustatymai → Privatumas ir saugumas → Mikrofonas.',
      },
      {
        question: 'Jau naudoju BlackHole arba Loopback.',
        answer:
          'Jie puikiai veikia kartu. Soundpad niekada pats neperima BlackHole. Jei mieliau nukreiptumėte garsą į BlackHole, pasirinkite jį skiltyje Nustatymai → Virtualus mikrofonas.',
      },
      {
        question: 'Iš kur atsiranda viršelių paveikslėliai?',
        answer:
          'Iš paveikslėlio, įterpto pačiame muzikos faile, arba iš cover.jpg ar folder.jpg failo tame pačiame aplanke. Garsai be paveikslėlio gauna spalvotą plytelę.',
      },
      {
        question: 'Neveikia spartusis klavišas.',
        answer: 'Gali būti, kad šį derinį jau naudoja kita programa. Pasirinkite kitą.',
      },
      {
        question: 'Ar programa renka kokius nors duomenis?',
        answer:
          'Ne. Jokių paskyrų, jokių reklamų, jokios analitikos. Prie interneto ji jungiasi tik tikrindama atnaujinimus, o ir tai galite išjungti.',
      },
      {
        question: 'Kaip veikia atnaujinimai?',
        answer:
          'Kiekvieną kartą paleidus Soundpad, programa patikrina, ar yra nauja versija, ir atsisiunčia ją fone. Kai ji paruošta, pasirodo mygtukas Paleisti iš naujo ir atnaujinti, ir niekas nesikeičia, kol jo nepaspaudžiate. Nėra interneto? Programa tiesiog pabandys kitą kartą. Tai galite išjungti skiltyje Nustatymai → Atnaujinimai.',
      },
      {
        question: 'Ar ji saugi? Ar tikrinama dėl virusų?',
        answer:
          'Kiekvienas leidimas prieš paskelbimą automatiškai nuskenuojamas GitHub platformoje naudojant ClamAV ir VirusTotal antivirusinius variklius. Bet koks aptikimas sustabdo leidimą. Rezultatai, nuoroda į visą VirusTotal ataskaitą ir zip failo SHA-256 kontrolinė suma pateikiami kiekvieno leidimo aprašo apačioje. Soundpad taip pat yra atvirojo kodo, todėl kiekvienas gali peržiūrėti kodą, iš kurio programa sukurta.',
      },
      {
        question: 'Kaip ją pašalinti?',
        answer:
          'Atidarykite Nustatymai → Soundpad Virtual Mic → Tvarkyti → Pašalinti, tada vilkite Soundpad iš aplanko Programos į Šiukšlinę.',
      },
      {
        question: 'Pirmam paleidimui mieliau renkatės Terminalą?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Nemokama ir atvirojo kodo pagal',
      mitLicense: 'MIT licenciją',
      createdBy: 'Sukūrė bynarig ir Claude.',
      virtualMicPrefix: 'Virtualus mikrofonas sukurtas pagal',
      byExistential: 'iš Existential Audio.',
      reportIssue: 'Pranešti apie klaidą',
      languagesHeading: 'Kalbos',
    },
  },

  lv: {
    title: 'Soundpad priekš Mac – Bezmaksas skaņu panelis Discord, Zoom un spēlēm',
    description:
      'Soundpad ir bezmaksas atvērtā pirmkoda skaņu panelis (soundboard) Mac datoriem. Atskaņojiet skaņas Discord, Zoom, Teams un spēlēs ar īsinājumtaustiņiem caur iebūvēto virtuālo mikrofonu.',
    keywords:
      'soundboard mac, skaņu panelis mac, soundpad mac, discord soundboard mac, virtuālais mikrofons mac, skaņas efekti, īsinājumtaustiņi, bezmaksas soundboard',
    ogImageAlt: 'Soundpad priekš Mac: bezmaksas skaņu panelis Discord, Zoom, Teams un spēlēm',
    softwareDescription:
      'Bezmaksas atvērtā pirmkoda skaņu panelis Mac datoriem. Atskaņojiet skaņas Discord, Zoom, Microsoft Teams un spēlēs ar globāliem īsinājumtaustiņiem caur iebūvēto virtuālo mikrofonu un dzirdiet tās arī paši.',
    nav: {
      features: 'Iespējas',
      guides: 'Pamācības',
      faq: 'BUJ',
      languageLabel: 'Valoda',
    },
    hero: {
      iconAlt: 'Soundpad skaņu paneļa lietotnes ikona Mac datoram',
      h1: 'Soundpad priekš Mac',
      lead: 'Bezmaksas skaņu panelis Mac datoriem. Atskaņojiet skaņas Discord, Zoom, Teams un spēlēs, un dzirdiet tās arī paši, ar vienu taustiņa spiedienu.',
      downloadPrefix: 'Lejupielādēt',
      metaMacOS: 'macOS 26 vai jaunāka',
      metaArch: 'Apple silicon un Intel',
      metaOpenSource: 'Atvērtais pirmkods',
      scanLink: 'Pārbaudīts pret vīrusiem pirms katra laidiena',
      keyAirhorn: 'taure',
      keyApplause: 'aplausi',
      heroShotAlt:
        'Soundpad logs ikonu skatā: skaņas parādītas kā albumu vāciņi ar īsinājumtaustiņiem, atskaņošanas sarakstu sānjosla un atskaņotāja josla ar skanošu ierakstu',
    },
    sections: {
      features: 'Iespējas',
      screenshots: 'Ekrānuzņēmumi',
      install: 'Instalēšana',
      guides: 'Pamācības',
      faq: 'Jautājumi',
    },
    features: [
      {
        title: 'Globālie īsinājumtaustiņi',
        description: 'Piešķiriet īsinājumtaustiņu katrai skaņai. Darbojas fonā, pat spēles vidū.',
      },
      {
        title: 'Iebūvēts virtuālais mikrofons',
        description: 'Citas lietotnes dzird Soundpad tieši. Nav jāinstalē papildu programmatūra.',
      },
      {
        title: 'Arī jūsu balss',
        description: 'Jūsu īstais mikrofons tiek sapludināts ar skaņām — ar automātisku aizsardzību pret atbalsi.',
      },
      {
        title: 'Divi skaļuma līmeņi',
        description: 'Atsevišķi iestatiet, cik skaļi tas skan jums un cik skaļi visiem pārējiem.',
      },
      {
        title: 'Atskaņošanas saraksti',
        description: 'Ievelciet mapi no Finder, lai pārvērstu to sarakstā, vai nometiet failus jebkurā sarakstā.',
      },
      {
        title: 'Ikonas vai saraksts',
        description: 'Pārlūkojiet skaņas kā lielus albumu vāciņus vai kompaktu sarakstu, gluži kā Finder.',
      },
      {
        title: 'Kārtošana un filtrēšana',
        description: 'Pēc nosaukuma, garuma vai pievienošanas datuma. Atrodiet īsto skaņu vienā mirklī.',
      },
      {
        title: 'Atskaņotāja vadība',
        description: 'Pauzējiet, pārtiniet, pārleciet ±10 s, atkārtojiet vienu skaņu vai atskaņojiet visu sarakstu.',
      },
      {
        title: 'Gandrīz jebkurš formāts',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF un CAF. Pat stundu gari miksi saglabā vieglu darbību.',
      },
      {
        title: '40 valodas',
        description: 'Automātiski pielāgojas jūsu Mac valodai.',
      },
      {
        title: 'Lejupielāde no saitēm',
        description: 'Pēc izvēles: ielīmējiet YouTube, SoundCloud vai Spotify saiti, lai pievienotu tās audio.',
      },
      {
        title: 'Atjauninājumi fonā',
        description: 'Jaunas versijas lejupielādējas pašas. Jūs izvēlaties, kad restartēt lietotni.',
      },
      {
        title: 'Privāti',
        description: 'Bez kontiem, bez reklāmām, bez izsekošanas. Bezmaksas un atvērtā pirmkoda.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad saraksta skatā ar kārtošanas un filtrēšanas vadīklām, īsinājumtaustiņiem un garumiem',
      listCaption: 'Saraksta skats ar kārtošanu un filtriem',
      settingsAlt: 'Soundpad iestatījumi: skaļruņi, virtuālais mikrofons, mikrofona miksēšana un atskaņošanas opcijas',
      settingsCaption: 'Iestatījumi',
    },
    install: {
      steps: [
        {
          title: 'Lejupielādējiet un atzipojiet',
          body: 'Iegūstiet jaunāko Soundpad zip failu no GitHub Releases un ievelciet Soundpad mapē Lietotnes.',
        },
        {
          title: 'Atļaujiet vienu reizi',
          body: 'Pirmajā palaišanā macOS parāda “Soundpad” netika atvērta. Noklikšķiniet Gatavs, tad atveriet Sistēmas iestatījumi → Konfidencialitāte un drošība un noklikšķiniet Tomēr atvērt.',
        },
        {
          title: 'Instalējiet virtuālo mikrofonu',
          body: 'Noklikšķiniet Instalēt oranžajā joslā lietotnē Soundpad. macOS vienu reizi pieprasīs jūsu paroli.',
        },
        {
          title: 'Izvēlieties tērzēšanas lietotnē',
          body: 'Izvēlieties Soundpad Virtual Mic kā mikrofonu lietotnēs Discord, Zoom, Teams vai savā spēlē.',
        },
      ],
      tipLabel: 'Padoms:',
      tipBody:
        'ja skaņas pārtrūkst vai citiem izklausās klusas, izslēdziet trokšņu slāpēšanu tērzēšanas lietotnē (lietotnē Discord to sauc par Krisp).',
    },
    faqs: [
      {
        question: 'Draugi nedzird skaņas.',
        answer:
          'Pārbaudiet, vai tērzēšanas lietotnes mikrofons ir iestatīts uz Soundpad Virtual Mic un vai 🎙 slīdnis lietotnē Soundpad nav uz nulles vai izslēgts.',
      },
      {
        question: 'Viņi dzird skaņas, bet ne manu balsi.',
        answer:
          'Iestatījumos iestatiet Piejaukt manu mikrofonu uz savu īsto mikrofonu un atļaujiet piekļuvi mikrofonam sadaļā Sistēmas iestatījumi → Konfidencialitāte un drošība → Mikrofons.',
      },
      {
        question: 'Es jau izmantoju BlackHole vai Loopback.',
        answer:
          'Tie darbojas līdzās bez konfliktiem. Soundpad nekad pats nepārņem BlackHole. Ja vēlaties novirzīt skaņu uz BlackHole, izvēlieties to sadaļā Iestatījumi → Virtuālais mikrofons.',
      },
      {
        question: 'No kurienes rodas vāciņu attēli?',
        answer:
          'No attēla, kas saglabāts mūzikas failā, vai no cover.jpg vai folder.jpg tajā pašā mapē. Skaņām bez attēla tiek piešķirta krāsaina flīze.',
      },
      {
        question: 'Īsinājumtaustiņš nedarbojas.',
        answer: 'Iespējams, šo kombināciju jau izmanto cita lietotne. Izvēlieties citu.',
      },
      {
        question: 'Vai lietotne vāc kādus datus?',
        answer:
          'Nē. Bez kontiem, bez reklāmām, bez analītikas. Tā pieslēdzas internetam tikai, lai pārbaudītu atjauninājumus, un arī to varat izslēgt.',
      },
      {
        question: 'Kā darbojas atjauninājumi?',
        answer:
          'Katru reizi, kad Soundpad tiek palaists, tas pārbauda jaunu versiju un lejupielādē to fonā. Kad tā ir gatava, parādās poga Restartēt, lai atjauninātu, un nekas nemainās, līdz to nenoklikšķināt. Nav interneta? Lietotne vienkārši mēģinās vēlreiz nākamreiz. To var izslēgt sadaļā Iestatījumi → Atjauninājumi.',
      },
      {
        question: 'Vai tā ir droša? Vai tiek pārbaudīta pret vīrusiem?',
        answer:
          'Katrs laidiens pirms publicēšanas tiek automātiski skenēts GitHub platformā ar ClamAV un VirusTotal pretvīrusu dzinējiem. Jebkurš atradums aptur laidienu. Rezultāti, saite uz pilnu VirusTotal pārskatu un zip faila SHA-256 kontrolsumma atrodama katra laidiena piezīmju apakšā. Soundpad ir arī atvērtā pirmkoda, tāpēc ikviens var izlasīt kodu, no kura tas veidots.',
      },
      {
        question: 'Kā to atinstalēt?',
        answer:
          'Atveriet Iestatījumi → Soundpad Virtual Mic → Pārvaldīt → Atinstalēt, tad ievelciet Soundpad no mapes Lietotnes Atkritnē.',
      },
      {
        question: 'Pirmajai palaišanai dodat priekšroku Terminālim?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Bezmaksas un atvērtā pirmkoda ar',
      mitLicense: 'MIT licenci',
      createdBy: 'Izveidoja bynarig un Claude.',
      virtualMicPrefix: 'Virtuālais mikrofons balstīts uz',
      byExistential: 'no Existential Audio.',
      reportIssue: 'Ziņot par kļūdu',
      languagesHeading: 'Valodas',
    },
  },

  et: {
    title: 'Soundpad Macile – Tasuta helipult Discordi, Zoomi ja mängude jaoks',
    description:
      'Soundpad on tasuta avatud lähtekoodiga helipult (soundboard) Macile. Esita helisid Discordis, Zoomis, Teamsis ja mängudes kiirklahvidega läbi sisseehitatud virtuaalse mikrofoni.',
    keywords:
      'soundboard mac, helipult mac, soundpad mac, discord soundboard mac, virtuaalne mikrofon mac, heliefektid, kiirklahvid, tasuta helipult',
    ogImageAlt: 'Soundpad Macile: tasuta helipult Discordi, Zoomi, Teamsi ja mängude jaoks',
    softwareDescription:
      'Tasuta avatud lähtekoodiga helipult Macile. Esita helisid Discordis, Zoomis, Microsoft Teamsis ja mängudes globaalsete kiirklahvidega läbi sisseehitatud virtuaalse mikrofoni ja kuule neid ka ise.',
    nav: {
      features: 'Funktsioonid',
      guides: 'Juhendid',
      faq: 'KKK',
      languageLabel: 'Keel',
    },
    hero: {
      iconAlt: 'Soundpad helipuldi rakenduse ikoon Macile',
      h1: 'Soundpad Macile',
      lead: 'Tasuta helipult Macile. Esita helisid Discordis, Zoomis, Teamsis ja mängudes ning kuule neid ka ise ühe klahvivajutusega.',
      downloadPrefix: 'Laadi alla',
      metaMacOS: 'macOS 26 või uuem',
      metaArch: 'Apple silicon ja Intel',
      metaOpenSource: 'Avatud lähtekood',
      scanLink: 'Viiruskontrollitud enne iga väljaannet',
      keyAirhorn: 'pasun',
      keyApplause: 'aplaus',
      heroShotAlt:
        'Soundpad aken ikoonivaates: helid suurte albumikaantena koos kiirklahvidega, esitusloendite külgriba ja mängija riba pala esitamisel',
    },
    sections: {
      features: 'Funktsioonid',
      screenshots: 'Kuvatõmmised',
      install: 'Paigaldamine',
      guides: 'Juhendid',
      faq: 'Küsimused',
    },
    features: [
      {
        title: 'Globaalsed kiirklahvid',
        description: 'Määra igale helile kiirklahv. Töötab taustal, isegi keset mängu.',
      },
      {
        title: 'Sisseehitatud virtuaalne mikrofon',
        description: 'Teised rakendused kuulevad Soundpadi otse. Lisatarkvara pole vaja paigaldada.',
      },
      {
        title: 'Ka sinu hääl',
        description: 'Sinu päris mikrofon segatakse helidega kokku — koos automaatse kajakaitsega.',
      },
      {
        title: 'Kaks helitugevust',
        description: 'Määra eraldi, kui valjult see kostab sulle ja kui valjult kõigile teistele.',
      },
      {
        title: 'Esitusloendid',
        description: 'Lohista kaust Finderist, et muuta see esitusloendiks, või kukuta failid mis tahes loendisse.',
      },
      {
        title: 'Ikoonid või loend',
        description: 'Sirvi helisid suurte albumikaantena või kompaktse loendina, täpselt nagu Finderis.',
      },
      {
        title: 'Sortimine ja filtreerimine',
        description: 'Nime, kestuse või lisamiskuupäeva järgi. Leia õige heli sekundiga.',
      },
      {
        title: 'Mängija juhtnupud',
        description: 'Peata, keri, hüppa ±10 s, korda ühte heli või esita terve loend.',
      },
      {
        title: 'Peaaegu iga vorming',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF ja CAF. Ka tunnised miksid jäävad kergeks.',
      },
      {
        title: '40 keelt',
        description: 'Järgib automaatselt sinu Maci keelt.',
      },
      {
        title: 'Laadimine linkidelt',
        description: 'Valikuline: kleebi YouTube’i, SoundCloudi või Spotify link, et lisada selle heli.',
      },
      {
        title: 'Taustauuendused',
        description: 'Uued versioonid laaditakse alla iseseisvalt. Sina otsustad, millal taaskäivitada.',
      },
      {
        title: 'Privaatne',
        description: 'Ei kontosid, ei reklaame, ei jälgimist. Tasuta ja avatud lähtekoodiga.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad loendivaates sortimise ja filtreerimise juhtnuppude, kiirklahvide ja kestustega',
      listCaption: 'Loendivaade sortimise ja filtritega',
      settingsAlt: 'Soundpad seaded: kõlarid, virtuaalne mikrofon, mikrofoni miksimine ja esitusvalikud',
      settingsCaption: 'Seaded',
    },
    install: {
      steps: [
        {
          title: 'Laadi alla ja paki lahti',
          body: 'Hangi uusim Soundpad zip lehelt GitHub Releases ja lohista Soundpad kausta Rakendused.',
        },
        {
          title: 'Luba üks kord',
          body: 'Esimesel käivitamisel ütleb macOS „Soundpad“ ei avanenud. Klõpsa Valmis, seejärel ava Süsteemiseaded → Privaatsus ja turvalisus ning klõpsa Ava ikkagi.',
        },
        {
          title: 'Paigalda virtuaalne mikrofon',
          body: 'Klõpsa Soundpadis oranžil ribal nuppu Paigalda. macOS küsib korra sinu parooli.',
        },
        {
          title: 'Vali see oma suhtlusrakenduses',
          body: 'Vali mikrofoniks Soundpad Virtual Mic Discordis, Zoomis, Teamsis või oma mängus.',
        },
      ],
      tipLabel: 'Nipp:',
      tipBody:
        'kui helid katkevad või kostavad teistele vaikselt, lülita suhtlusrakenduse mürasummutus välja (Discordis kannab see nime Krisp).',
    },
    faqs: [
      {
        question: 'Mu sõbrad ei kuule helisid.',
        answer:
          'Kontrolli, et sinu suhtlusrakenduses oleks mikrofoniks valitud Soundpad Virtual Mic ja et 🎙 liugur Soundpadis poleks nullis ega vaigistatud.',
      },
      {
        question: 'Nad kuulevad helisid, aga mitte minu häält.',
        answer:
          'Määra Seadetes valik Sega minu mikrofon oma päris mikrofonile ning luba mikrofoni kasutus kohas Süsteemiseaded → Privaatsus ja turvalisus → Mikrofon.',
      },
      {
        question: 'Kasutan juba BlackHole’i või Loopbacki.',
        answer:
          'Need töötavad kenasti kõrvuti. Soundpad ei võta BlackHole’i kunagi ise üle. Kui eelistad suunata heli BlackHole’i, vali see kohas Seaded → Virtuaalne mikrofon.',
      },
      {
        question: 'Kust tulevad kaanepildid?',
        answer:
          'Muusikafaili sees olevast pildist või samas kaustas asuvast failist cover.jpg või folder.jpg. Ilma pildita helid saavad värvilise plaadi.',
      },
      {
        question: 'Kiirklahv ei tööta.',
        answer: 'Mõni teine rakendus võib seda kombinatsiooni juba kasutada. Vali teine kombinatsioon.',
      },
      {
        question: 'Kas see kogub mingeid andmeid?',
        answer:
          'Ei. Ei kontosid, ei reklaame, ei analüütikat. See läheb internetti vaid uuenduste kontrollimiseks ja ka selle saab välja lülitada.',
      },
      {
        question: 'Kuidas uuendused toimivad?',
        answer:
          'Iga kord, kui Soundpad käivitub, kontrollib see uue versiooni olemasolu ja laadib selle taustal alla. Kui see on valmis, ilmub nupp Taaskäivita uuendamiseks ja midagi ei muutu enne, kui sellele klõpsad. Pole võrgus? Proovib lihtsalt järgmisel korral uuesti. Selle saab välja lülitada kohas Seaded → Uuendused.',
      },
      {
        question: 'Kas see on turvaline? Kas seda kontrollitakse viiruste suhtes?',
        answer:
          'Iga väljaanne skannitakse enne avaldamist GitHubis automaatselt ClamAV-i ja VirusTotali viirusetõrjemootoritega. Igasugune tuvastus peatab väljaande. Tulemused, link täielikule VirusTotali aruandele ja zip-faili SHA-256 kontrollsumma on iga väljaande märkmete lõpus. Soundpad on ka avatud lähtekoodiga, nii et igaüks saab lugeda koodi, millest see on loodud.',
      },
      {
        question: 'Kuidas ma selle eemaldan?',
        answer:
          'Ava Seaded → Soundpad Virtual Mic → Halda → Eemalda, seejärel lohista Soundpad kaustast Rakendused Prügikasti.',
      },
      {
        question: 'Eelistad esimesel käivitamisel Terminali?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Tasuta ja avatud lähtekoodiga',
      mitLicense: 'MIT-litsentsi all',
      createdBy: 'Loonud bynarig ja Claude.',
      virtualMicPrefix: 'Virtuaalne mikrofon põhineb',
      byExistential: 'lahendusel, autor Existential Audio.',
      reportIssue: 'Teata veast',
      languagesHeading: 'Keeled',
    },
  },

  ga: {
    title: 'Soundpad do Mac – Clár Fuaime Saor in Aisce do Discord, Zoom agus Cluichí',
    description:
      'Is clár fuaime saor in aisce agus foinse oscailte do Mac é Soundpad. Seinn fuaimeanna i Discord, Zoom, Teams agus cluichí le aicearraí méarchláir trí mhicreafón fíorúil ionsuite.',
    keywords:
      'clár fuaime mac, soundboard mac, soundpad mac, discord soundboard mac, micreafón fíorúil mac, maisíochtaí fuaime, aicearraí méarchláir',
    ogImageAlt: 'Soundpad do Mac: clár fuaime saor in aisce do Discord, Zoom, Teams agus cluichí',
    softwareDescription:
      'Clár fuaime saor in aisce agus foinse oscailte do Mac. Seinn fuaimeanna i Discord, Zoom, Microsoft Teams agus cluichí le aicearraí domhanda trí mhicreafón fíorúil ionsuite, agus clois iad tú féin.',
    nav: {
      features: 'Gnéithe',
      guides: 'Treoracha',
      faq: 'Ceisteanna',
      languageLabel: 'Teanga',
    },
    hero: {
      iconAlt: 'Deilbhín aip clár fuaime Soundpad do Mac',
      h1: 'Soundpad do Mac',
      lead: 'Clár fuaime saor in aisce do Mac. Seinn fuaimeanna i Discord, Zoom, Teams agus cluichí, agus clois iad tú féin, le brú eochrach amháin.',
      downloadPrefix: 'Íoslódáil',
      metaMacOS: 'macOS 26 nó níos déanaí',
      metaArch: 'Apple silicon agus Intel',
      metaOpenSource: 'Foinse oscailte',
      scanLink: 'Scanta ar víris roimh gach eisiúint',
      keyAirhorn: 'adharc',
      keyApplause: 'bualadh bos',
      heroShotAlt:
        'Fuinneog Soundpad in amharc deilbhíní: fuaimeanna taispeánta mar chlúdaigh albaim lena n-aicearraí, barra taoibh seinmliostaí agus barra an tseinnteora ag seinm riain',
    },
    sections: {
      features: 'Gnéithe',
      screenshots: 'Gabhálacha scáileáin',
      install: 'Suiteáil',
      guides: 'Treoracha',
      faq: 'Ceisteanna',
    },
    features: [
      {
        title: 'Aicearraí domhanda',
        description: 'Tabhair aicearra do gach fuaim. Oibríonn sé sa chúlra, fiú i lár cluiche.',
      },
      {
        title: 'Micreafón fíorúil ionsuite',
        description: 'Cloiseann aipeanna eile Soundpad go díreach. Ní gá aon bhogearraí breise a shuiteáil.',
      },
      {
        title: 'Do ghuth féin freisin',
        description: 'Meascann do fhíormhicreafón isteach leis na fuaimeanna — le cosaint uathoibríoch in aghaidh macalla.',
      },
      {
        title: 'Dhá leibhéal airde',
        description: 'Socraigh ar leithligh cé chomh hard is atá sé duitse agus do gach duine eile.',
      },
      {
        title: 'Seinmliostaí',
        description: 'Tarraing fillteán ó Finder chun seinmliosta a dhéanamh de, nó scaoil comhaid ar aon liosta.',
      },
      {
        title: 'Deilbhíní nó liosta',
        description: 'Brabhsáil fuaimeanna mar chlúdaigh mhóra albaim nó mar liosta dlúth, díreach cosúil le Finder.',
      },
      {
        title: 'Sórtáil agus scagadh',
        description: 'De réir ainm, faid nó dáta curtha leis. Aimsigh an fhuaim cheart ar an toirt.',
      },
      {
        title: 'Rialtáin an tseinnteora',
        description: 'Cuir ar sos, bog tríd, léim ±10 s, athsheinn fuaim amháin nó seinn liosta iomlán.',
      },
      {
        title: 'Beagnach aon fhormáid',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF agus CAF. Fanann meascáin uair an chloig éadrom.',
      },
      {
        title: '40 teanga',
        description: 'Leanann sé teanga do Mac go huathoibríoch.',
      },
      {
        title: 'Íoslódáil ó naisc',
        description: 'Roghnach: greamaigh nasc YouTube, SoundCloud nó Spotify chun a fhuaim a chur leis.',
      },
      {
        title: 'Nuashonruithe sa chúlra',
        description: 'Íoslódálann leaganacha nua leo féin. Roghnaíonn tú féin cathain is mian leat atosú.',
      },
      {
        title: 'Príobháideach',
        description: 'Gan chuntais, gan fhógraí, gan rianú. Saor in aisce agus foinse oscailte.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad in amharc liosta le rialtáin sórtála agus scagtha, aicearraí agus faid',
      listCaption: 'Amharc liosta le sórtáil agus scagairí',
      settingsAlt: 'Socruithe Soundpad: callairí, micreafón fíorúil, meascadh micreafóin agus roghanna athsheanma',
      settingsCaption: 'Socruithe',
    },
    install: {
      steps: [
        {
          title: 'Íoslódáil agus dízipáil',
          body: 'Faigh an zip is déanaí de Soundpad ó GitHub Releases agus tarraing Soundpad isteach i bhFeidhmchláir.',
        },
        {
          title: 'Ceadaigh uair amháin é',
          body: 'Ar an gcéad seoladh deir macOS Níor Osclaíodh “Soundpad”. Cliceáil Déanta, ansin téigh chuig Socruithe an Chórais → Príobháideacht & Slándáil agus cliceáil Oscail Mar Sin Féin.',
        },
        {
          title: 'Suiteáil an micreafón fíorúil',
          body: 'Cliceáil Suiteáil sa bhrat oráiste taobh istigh de Soundpad. Iarrfaidh macOS do phasfhocal uair amháin.',
        },
        {
          title: 'Roghnaigh i d’aip chomhrá é',
          body: 'Roghnaigh Soundpad Virtual Mic mar an micreafón i Discord, Zoom, Teams nó i do chluiche.',
        },
      ],
      tipLabel: 'Leid:',
      tipBody:
        'má ghearrtar fuaimeanna amach nó má chloistear go ciúin do dhaoine eile iad, múch cosc torainn d’aip chomhrá (Krisp a thugtar air i Discord).',
    },
    faqs: [
      {
        question: 'Ní chloiseann mo chairde na fuaimeanna.',
        answer:
          'Seiceáil go bhfuil micreafón d’aip chomhrá socraithe ar Soundpad Virtual Mic, agus nach bhfuil an sleamhnán 🎙 i Soundpad ag náid ná balbhaithe.',
      },
      {
        question: 'Cloiseann siad na fuaimeanna ach ní chloiseann siad mo ghuth.',
        answer:
          'Sna Socruithe, socraigh Measc isteach mo mhicreafón ar do fhíormhicreafón, agus ceadaigh rochtain ar an micreafón i Socruithe an Chórais → Príobháideacht & Slándáil → Micreafón.',
      },
      {
        question: 'Tá BlackHole nó Loopback in úsáid agam cheana féin.',
        answer:
          'Oibríonn siad taobh le taobh. Ní ghlacann Soundpad seilbh ar BlackHole leis féin riamh. Más fearr leat ródú isteach i BlackHole, roghnaigh é i Socruithe → Micreafón fíorúil.',
      },
      {
        question: 'Cén áit a dtagann an ealaín chlúdaigh as?',
        answer:
          'Ón bpictiúr atá stóráilte sa chomhad ceoil, nó ó cover.jpg nó folder.jpg sa bhfillteán céanna. Faigheann fuaimeanna gan cheann acu tíl dhaite.',
      },
      {
        question: 'Ní oibríonn aicearra méarchláir.',
        answer: 'Seans go bhfuil aip eile ag baint úsáide as an teaglaim sin cheana féin. Roghnaigh ceann eile.',
      },
      {
        question: 'An mbailíonn sé aon sonraí?',
        answer:
          'Ní bhailíonn. Gan chuntais, gan fhógraí, gan anailísíocht. Ní théann sé ar líne ach chun nuashonruithe a sheiceáil, agus is féidir leat é sin a mhúchadh.',
      },
      {
        question: 'Conas a oibríonn nuashonruithe?',
        answer:
          'Gach uair a thosaíonn Soundpad, seiceálann sé an bhfuil leagan nua ann agus íoslódálann sé sa chúlra é. Nuair a bhíonn sé réidh, feictear cnaipe Atosaigh chun Nuashonrú agus ní athraíonn aon rud go dtí go gcliceálann tú air. As líne? Déanfaidh sé iarracht arís an chéad uair eile. Is féidir leat é seo a mhúchadh i Socruithe → Nuashonruithe.',
      },
      {
        question: 'An bhfuil sé sábháilte? An seiceáiltear ar víris é?',
        answer:
          'Déantar gach eisiúint a scanadh go huathoibríoch ar GitHub sula bhfoilsítear í: le ClamAV agus le hinnill frithvíris VirusTotal. Cuireann aon bhrath stop leis an eisiúint. Tá na torthaí, nasc chuig an tuairisc iomlán VirusTotal agus suim sheiceála SHA-256 an chomhaid zip ag bun nótaí gach eisiúna. Tá Soundpad foinse oscailte freisin, ionas gur féidir le duine ar bith an cód as a dtógtar é a léamh.',
      },
      {
        question: 'Conas a dhíshuiteálaim é?',
        answer:
          'Oscail Socruithe → Soundpad Virtual Mic → Bainistigh → Díshuiteáil, ansin tarraing Soundpad ó Feidhmchláir go dtí an Bruscar.',
      },
      {
        question: 'An fearr leat Terminal don chéad seoladh?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Saor in aisce agus foinse oscailte faoin',
      mitLicense: 'gCeadúnas MIT',
      createdBy: 'Cruthaithe ag bynarig agus Claude.',
      virtualMicPrefix: 'Micreafón fíorúil tógtha ó',
      byExistential: 'le Existential Audio.',
      reportIssue: 'Tuairiscigh fadhb',
      languagesHeading: 'Teangacha',
    },
  },

  mt: {
    title: 'Soundpad għal Mac – Soundboard B’Xejn għal Discord, Zoom u Logħob',
    description:
      'Soundpad huwa soundboard b’xejn u open-source għal Mac. Daqq ħsejjes f’Discord, Zoom, Teams u logħob permezz ta’ shortcuts tat-tastiera b’mikrofonu virtwali inkorporat.',
    keywords:
      'soundboard għal mac, mac soundboard, soundpad mac, discord soundboard mac, mikrofonu virtwali mac, effetti tal-ħoss, shortcuts, soundboard b’xejn',
    ogImageAlt: 'Soundpad għal Mac: soundboard b’xejn għal Discord, Zoom, Teams u logħob',
    softwareDescription:
      'Soundboard b’xejn u open-source għal Mac. Daqq ħsejjes f’Discord, Zoom, Microsoft Teams u logħob b’shortcuts globali, permezz ta’ mikrofonu virtwali inkorporat, u ismagħhom int ukoll.',
    nav: {
      features: 'Karatteristiċi',
      guides: 'Gwidi',
      faq: 'Mistoqsijiet',
      languageLabel: 'Lingwa',
    },
    hero: {
      iconAlt: 'Ikona tal-app Soundpad soundboard għal Mac',
      h1: 'Soundpad għal Mac',
      lead: 'Soundboard b’xejn għal Mac. Daqq ħsejjes f’Discord, Zoom, Teams u logħob, u ismagħhom int ukoll, b’għafsa waħda ta’ buttuna.',
      downloadPrefix: 'Niżżel',
      metaMacOS: 'macOS 26 jew aktar ġdid',
      metaArch: 'Apple silicon u Intel',
      metaOpenSource: 'Sors miftuħ',
      scanLink: 'Skennjat għall-viruses qabel kull rilaxx',
      keyAirhorn: 'ħorn',
      keyApplause: 'ċapċip',
      heroShotAlt:
        'Tieqa ta’ Soundpad fil-vista tal-ikoni: ħsejjes murija bħala qoxra ta’ albums bis-shortcuts tagħhom, sidebar tal-playlists u l-istrixxa tal-player li qed iddoqq track',
    },
    sections: {
      features: 'Karatteristiċi',
      screenshots: 'Ritratti tal-iskrin',
      install: 'Installazzjoni',
      guides: 'Gwidi',
      faq: 'Mistoqsijiet',
    },
    features: [
      {
        title: 'Shortcuts globali',
        description: 'Agħti shortcut lil kull ħoss. Jaħdem fl-isfond, anke f’nofs logħba.',
      },
      {
        title: 'Mikrofonu virtwali inkorporat',
        description: 'Apps oħra jisimgħu lil Soundpad direttament. M’hemmx bżonn tinstalla softwer ieħor.',
      },
      {
        title: 'Leħnek ukoll',
        description: 'Il-mikrofonu reali tiegħek jitħallat mal-ħsejjes — bi protezzjoni awtomatika kontra l-eku.',
      },
      {
        title: 'Żewġ volumi',
        description: 'Issettja separatament kemm jinstema’ għoli għalik u kemm għal kulħadd ieħor.',
      },
      {
        title: 'Playlists',
        description: 'Kaxkar folder minn Finder biex tibdlu fi playlist, jew itfa’ fajls fuq kwalunkwe lista.',
      },
      {
        title: 'Ikoni jew lista',
        description: 'Fittex il-ħsejjes bħala qoxra kbar ta’ albums jew bħala lista kompatta, bħal f’Finder.',
      },
      {
        title: 'Issortja u ffiltra',
        description: 'Skont l-isem, it-tul jew id-data meta ġew miżjuda. Sib il-ħoss it-tajjeb f’sekonda.',
      },
      {
        title: 'Kontrolli tal-player',
        description: 'Waqqaf, mexxi ’l quddiem jew lura, aqbeż ±10 s, irrepeti ħoss wieħed jew daqq lista sħiħa.',
      },
      {
        title: 'Kważi kull format',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF u CAF. Anke taħlitiet twal siegħa jibqgħu ħfief.',
      },
      {
        title: '40 lingwa',
        description: 'Isegwi l-lingwa tal-Mac tiegħek awtomatikament.',
      },
      {
        title: 'Niżżel minn links',
        description: 'Opzjonali: waħħal link ta’ YouTube, SoundCloud jew Spotify biex iżżid l-awdjo tiegħu.',
      },
      {
        title: 'Aġġornamenti fl-isfond',
        description: 'Verżjonijiet ġodda jitniżżlu waħedhom. Int tagħżel meta terġa’ tiftħu.',
      },
      {
        title: 'Privat',
        description: 'L-ebda kontijiet, l-ebda reklami, l-ebda traċċar. B’xejn u b’sors miftuħ.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad fil-vista tal-lista bil-kontrolli tal-issortjar u l-filtri, shortcuts u tul tal-ħsejjes',
      listCaption: 'Vista tal-lista b’issortjar u filtri',
      settingsAlt: 'Issettjar ta’ Soundpad: speakers, mikrofonu virtwali, taħlit tal-mikrofonu u għażliet tad-daqq',
      settingsCaption: 'Issettjar',
    },
    install: {
      steps: [
        {
          title: 'Niżżel u iftaħ il-zip',
          body: 'Niżżel l-aħħar zip ta’ Soundpad minn GitHub Releases u kaxkar Soundpad fil-folder Applikazzjonijiet.',
        },
        {
          title: 'Ippermettih darba',
          body: 'Fl-ewwel ftuħ macOS jgħid “Soundpad” Ma Nfetaħx. Agħfas Lest, imbagħad mur Issettjar tas-Sistema → Privatezza u Sigurtà u agħfas Iftaħ Xorta Waħda.',
        },
        {
          title: 'Installa l-mikrofonu virtwali',
          body: 'Agħfas Installa fil-banner oranġjo ġewwa Soundpad. macOS jistaqsik għall-password tiegħek darba.',
        },
        {
          title: 'Agħżlu fl-app taċ-chat tiegħek',
          body: 'Agħżel Soundpad Virtual Mic bħala l-mikrofonu f’Discord, Zoom, Teams jew fil-logħba tiegħek.',
        },
      ],
      tipLabel: 'Parir:',
      tipBody:
        'jekk il-ħsejjes jinqatgħu jew jinstemgħu baxxi għal ħaddieħor, itfi t-tnaqqis tal-istorbju tal-app taċ-chat (f’Discord jissejjaħ Krisp).',
    },
    faqs: [
      {
        question: 'Sħabi ma jisimgħux il-ħsejjes.',
        answer:
          'Iċċekkja li l-mikrofonu fl-app taċ-chat tiegħek ikun issettjat għal Soundpad Virtual Mic, u li l-islider 🎙 f’Soundpad ma jkunx fuq żero jew sieket.',
      },
      {
        question: 'Jisimgħu l-ħsejjes imma mhux leħni.',
        answer:
          'Fl-Issettjar, issettja Ħallat il-mikrofonu tiegħi għall-mikrofonu reali tiegħek, u ippermetti l-aċċess għall-mikrofonu f’Issettjar tas-Sistema → Privatezza u Sigurtà → Mikrofonu.',
      },
      {
        question: 'Diġà nuża BlackHole jew Loopback.',
        answer:
          'Jaħdmu tajjeb flimkien. Soundpad qatt ma jieħu post BlackHole waħdu. Jekk tippreferi tibgħat l-awdjo lejn BlackHole, agħżlu f’Issettjar → Mikrofonu virtwali.',
      },
      {
        question: 'Minn fejn tiġi l-qoxra tal-album?',
        answer:
          'Mill-istampa maħżuna fil-fajl tal-mużika, jew minn cover.jpg jew folder.jpg fl-istess folder. Ħsejjes mingħajr stampa jieħdu kaxxa kkulurita.',
      },
      {
        question: 'Shortcut mhux qed taħdem.',
        answer: 'Jista’ jkun li app oħra diġà qed tuża dik il-kombinazzjoni. Agħżel waħda oħra.',
      },
      {
        question: 'Jiġbor xi dejta?',
        answer:
          'Le. L-ebda kontijiet, l-ebda reklami, l-ebda analitika. Jaqbad mal-internet biss biex jiċċekkja għal aġġornamenti, u tista’ titfi dan ukoll.',
      },
      {
        question: 'Kif jaħdmu l-aġġornamenti?',
        answer:
          'Kull darba li Soundpad jinfetaħ, jiċċekkja għal verżjoni ġdida u jniżżilha fl-isfond. Meta tkun lesta, tidher buttuna Erġa’ Iftaħ biex Taġġorna, u xejn ma jinbidel qabel tagħfasha. Mingħajr internet? Sempliċement jerġa’ jipprova d-darba li jmiss. Tista’ titfi dan f’Issettjar → Aġġornamenti.',
      },
      {
        question: 'Huwa sigur? Jiġi ċċekkjat għall-viruses?',
        answer:
          'Kull rilaxx jiġi skennjat awtomatikament fuq GitHub qabel ma jiġi ppubblikat: b’ClamAV, u bil-magni antivirus ta’ VirusTotal. Kwalunkwe sejbien iwaqqaf ir-rilaxx. Ir-riżultati, link għar-rapport sħiħ ta’ VirusTotal u ċ-checksum SHA-256 tal-zip jinsabu f’qiegħ in-noti ta’ kull rilaxx. Soundpad huwa wkoll b’sors miftuħ, għalhekk kulħadd jista’ jaqra l-kodiċi li nbena minnu.',
      },
      {
        question: 'Kif inneħħih?',
        answer:
          'Iftaħ Issettjar → Soundpad Virtual Mic → Immaniġġja → Neħħi, imbagħad kaxkar Soundpad minn Applikazzjonijiet għat-Trash.',
      },
      {
        question: 'Tippreferi Terminal għall-ewwel ftuħ?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'B’xejn u b’sors miftuħ taħt',
      mitLicense: 'il-Liċenzja MIT',
      createdBy: 'Maħluq minn bynarig u Claude.',
      virtualMicPrefix: 'Mikrofonu virtwali mibni minn',
      byExistential: 'ta’ Existential Audio.',
      reportIssue: 'Irrapporta problema',
      languagesHeading: 'Lingwi',
    },
  },
};
