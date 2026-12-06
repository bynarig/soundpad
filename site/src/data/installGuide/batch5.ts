import type { InstallGuideCopy } from './types';

export const INSTALL_GUIDE_BATCH5: Record<string, InstallGuideCopy> = {
  hr: {
    easyHeading: 'Najbrži način: instalirajte jednom naredbom (bez macOS upozorenja)',
    easySubtitle:
      'Nikada prije niste koristili Terminal? Nema problema — samo pratite ova 3 koraka. Traje 30 sekundi i potpuno preskače macOS upozorenje „Nije otvoreno“.',
    terminalSteps: [
      'Pritisnite ⌘ + razmaknicu na tipkovnici da biste otvorili pretragu Spotlight.',
      'Upišite Terminal i pritisnite Return (Enter) — otvorit će se mali tekstualni prozor.',
      'Kliknite na naredbu ispod da je označite, kopirajte je (⌘C), zalijepite u Terminal (⌘V) i pritisnite Return.',
    ],
    curlLabel: 'Opcija A — Odmah radi na svakom računalu Mac (preporučeno za početnike)',
    curlHint:
      'Preuzima službenu Soundpad .zip datoteku s platforme GitHub, provjerava njezin SHA-256 otisak i instalira Soundpad u mapu Aplikacije (Applications). Ništa dodatno nije potrebno.',
    viewScriptLink: 'Prvo pročitajte instalacijsku skriptu',
    brewLabel: 'Opcija B — Instalacija putem Homebrew Cask',
    brewHint:
      'Ako već koristite Homebrew (popularni upravitelj aplikacija za Mac), pokrenite ovu naredbu u aplikaciji Terminal. Homebrew automatski provjerava SHA-256 i uredno instalira Soundpad.',
    brewNewSummary: 'Još nemate Homebrew? Kliknite ovdje za postavljanje u 1 koraku',
    brewNewBody:
      'Homebrew je besplatan i pouzdan upravitelj aplikacija za macOS (brew.sh). Da biste ga prvo instalirali, zalijepite službenu naredbu ispod u Terminal, pritisnite Return i unesite lozinku za svoj Mac kada se to zatraži (znakovi ostaju nevidljivi dok tipkate — to je normalno). Zatim pokrenite gornju Homebrew naredbu za Soundpad. Ili jednostavno upotrijebite Opciju A iznad — za nju ne trebate ništa unaprijed instalirano!',
    viewCaskLink: 'Pregledajte Homebrew Cask recept',
    trustHeading: 'Je li ovo sigurno? Hoću li preuzeti virus?',
    trustPoints: [
      {
        label: 'Zašto Apple prikazuje upozorenje za .zip datoteku:',
        body: 'Apple naplaćuje razvojnim programerima $99 godišnje za oznaku ovjere (notarizacije). Soundpad je 100% besplatan projekt otvorenog koda, pa macOS prikazuje to općenito upozorenje za svaku besplatnu neovisnu aplikaciju — ne zato što je pronašao virus.',
      },
      {
        label: 'Provjereno s više od 66 antivirusnih alata:',
        body: 'Svako izdanje prije objave automatski skeniraju ClamAV i VirusTotal (0/66 detekcija), a poveznica na javno izvješće nalazi se odmah ispod gumba za preuzimanje.',
      },
      {
        label: 'Automatska sigurnosna provjera SHA-256:',
        body: 'I Opcija A i Homebrew matematički provjeravaju službeni SHA-256 otisak datoteke prije instalacije. Ako je izmijenjen makar jedan jedini bajt, instalacija se odmah zaustavlja.',
      },
      {
        label: '100% otvoreno i čitljivo:',
        body: 'Cjelokupni izvorni kod za Soundpad, kratka skripta install.sh i Homebrew Cask dostupni su kao običan tekst na platformi GitHub pa ih svatko može pročitati prije pokretanja.',
      },
    ],
    manualHeading: 'Ili ručno preuzmite i instalirajte .zip datoteku',
  },

  sl: {
    easyHeading: 'Najhitrejši način: namestitev z 1 ukazom (brez pojavnega opozorila macOS)',
    easySubtitle:
      'Še nikoli niste uporabljali aplikacije Terminal? Brez skrbi — sledite le tem 3 korakom. Vzame 30 sekund in popolnoma preskoči macOS opozorilo »Ni mogoče odpreti«.',
    terminalSteps: [
      'Na tipkovnici pritisnite ⌘ + preslednico, da odprete iskanje Spotlight.',
      'Vtipkajte Terminal in pritisnite Return (Enter) — odprlo se bo majhno besedilno okno.',
      'Kliknite spodnji ukaz, da ga izberete, ga kopirajte (⌘C), prilepite v Terminal (⌘V) in pritisnite Return.',
    ],
    curlLabel: 'Možnost A — Takoj deluje na vsakem računalniku Mac (priporočeno za začetnike)',
    curlHint:
      'Prenese uradni Soundpad zip s platforme GitHub, preveri njegov prstni odtis SHA-256 in namesti Soundpad v mapo Aplikacije (Applications). Nič dodatnega ni potrebno.',
    viewScriptLink: 'Najprej si oglejte namestitveno skripto',
    brewLabel: 'Možnost B — Namestitev prek Homebrew Cask',
    brewHint:
      'Če že uporabljate Homebrew (priljubljeni upravitelj aplikacij za Mac), zaženite ta ukaz v aplikaciji Terminal. Homebrew samodejno preveri SHA-256 in čisto namesti Soundpad.',
    brewNewSummary: 'Še nimate Homebrew? Kliknite tukaj za namestitev v 1 koraku',
    brewNewBody:
      'Homebrew je brezplačen in zaupanja vreden upravitelj aplikacij za macOS (brew.sh). Če ga želite najprej namestiti, prilepite spodnji uradni ukaz v Terminal, pritisnite Return in ob pozivu vnesite geslo za svoj Mac (znaki med tipkanjem ostanejo nevidni — to je povsem običajno). Nato zaženite zgornji Homebrew ukaz za Soundpad. Lahko pa preprosto uporabite Možnost A zgoraj — zanjo ne potrebujete ničesar vnaprej nameščenega!',
    viewCaskLink: 'Preglejte recept Homebrew Cask',
    trustHeading: 'Ali je to varno? Lahko s tem prenesem virus?',
    trustPoints: [
      {
        label: 'Zakaj Apple prikaže opozorilo pri datoteki .zip:',
        body: 'Apple razvijalcem zaračuna $99 na leto za oznako overitve (notarizacije). Soundpad je 100% brezplačen odprtokodni projekt, zato macOS to splošno opozorilo prikaže za vsako brezplačno neodvisno aplikacijo — ne zato, ker bi našel virus.',
      },
      {
        label: 'Preverjeno z več kot 66 protivirusnimi programi:',
        body: 'Vsako izdajo pred objavo samodejno pregledata ClamAV in VirusTotal (0/66 zaznav), povezava do javnega poročila pa je takoj pod gumbom za prenos.',
      },
      {
        label: 'Samodejno varnostno preverjanje SHA-256:',
        body: 'Tako Možnost A kot Homebrew pred namestitvijo matematično preverita uradni prstni odtis SHA-256 datoteke. Če je spremenjen le en sam bajt, se namestitev takoj ustavi.',
      },
      {
        label: '100% odprto in berljivo:',
        body: 'Celotna izvorna koda za Soundpad, kratka skripta install.sh in Homebrew Cask so na voljo kot navadno besedilo na platformi GitHub, kjer si jih lahko pred zagonom prebere vsakdo.',
      },
    ],
    manualHeading: 'Ali pa ročno prenesite in namestite datoteko .zip',
  },

  lt: {
    easyHeading: 'Greičiausias būdas: įdiekite 1 komanda (be macOS įspėjimo lango)',
    easySubtitle:
      'Dar niekada nenaudojote Terminal? Jokių problemų — tiesiog atlikite šiuos 3 veiksmus. Tai užtruks 30 sekundžių ir visiškai apeis macOS įspėjimą „Neatverta“.',
    terminalSteps: [
      'Klaviatūroje paspauskite ⌘ + tarpo klavišą (Space), kad atidarytumėte Spotlight paiešką.',
      'Įveskite Terminal ir paspauskite Return (Enter) — atsivers nedidelis tekstinis langas.',
      'Spustelėkite žemiau esančią komandą, kad ją pažymėtumėte, nukopijuokite ją (⌘C), įklijuokite į Terminal (⌘V) ir paspauskite Return.',
    ],
    curlLabel: 'A variantas — Iš karto veikia kiekviename Mac kompiuteryje (rekomenduojama pradedantiesiems)',
    curlHint:
      'Atsisiunčia oficialų Soundpad zip archyvą iš GitHub, patikrina jo SHA-256 kontrolinę sumą ir įdiegia Soundpad į aplanką „Applications“. Nieko papildomo nereikia.',
    viewScriptLink: 'Pirmiausia perskaitykite diegimo scenarijų',
    brewLabel: 'B variantas — Įdiegti naudojant Homebrew Cask',
    brewHint:
      'Jei jau naudojate Homebrew (populiarią Mac programų tvarkyklę), paleiskite šią komandą programoje Terminal. Homebrew automatiškai patikrina SHA-256 ir tvarkingai įdiegia Soundpad.',
    brewNewSummary: 'Dar neturite Homebrew? Spustelėkite čia, kad įdiegtumėte 1 žingsniu',
    brewNewBody:
      'Homebrew yra nemokama, patikima macOS programų tvarkyklė (brew.sh). Norėdami ją įdiegti pirmiausia, įklijuokite žemiau esančią oficialią komandą į Terminal, paspauskite Return ir paprašius įveskite savo Mac slaptažodį (renkant simboliai lieka nematomi — tai normalu). Tada paleiskite aukščiau esančią Soundpad Homebrew komandą. Arba tiesiog naudokite A variantą viršuje — jam nereikia nieko įdiegti iš anksto!',
    viewCaskLink: 'Peržiūrėkite Homebrew Cask aprašą',
    trustHeading: 'Ar tai saugu? Ar neatsisiųsiu viruso?',
    trustPoints: [
      {
        label: 'Kodėl Apple rodo įspėjimą dėl .zip failo:',
        body: 'Apple ima iš kūrėjų $99 per metus už patvirtinimo (notarizavimo) ženkliuką. Soundpad yra 100 % nemokamas atvirojo kodo projektas, todėl macOS rodo tą įprastą įspėjimą kiekvienai nemokamai nepriklausomai programai — ne todėl, kad rado virusą.',
      },
      {
        label: 'Patikrinta daugiau nei 66 antivirusinėmis sistemomis:',
        body: 'Kiekvieną leidimą prieš paskelbiant automatiškai patikrina ClamAV ir VirusTotal (0/66 aptikimų), o nuoroda į viešą ataskaitą pateikta iškart po atsisiuntimo mygtuku.',
      },
      {
        label: 'Automatinė SHA-256 saugumo patikra:',
        body: 'Tiek A variantas, tiek Homebrew prieš diegdami matematiškai patikrina oficialų failo SHA-256 kontrolinį kodą. Jei buvo pakeistas nors vienas baitas, diegimas iškart sustabdomas.',
      },
      {
        label: '100 % atviras ir skaitomas kodas:',
        body: 'Visas Soundpad išeities kodas, trumpas install.sh scenarijus ir Homebrew Cask yra pateikti kaip paprastas tekstas GitHub platformoje — kiekvienas gali juos perskaityti prieš paleidžiant.',
      },
    ],
    manualHeading: 'Arba atsisiųskite ir įdiekite .zip failą rankiniu būdu',
  },

  lv: {
    easyHeading: 'Ātrākais veids: instalējiet ar 1 komandu (bez macOS brīdinājuma loga)',
    easySubtitle:
      'Nekad agrāk neesat izmantojuši Terminal? Nekādu problēmu — vienkārši veiciet šīs 3 darbības. Tas aizņem 30 sekundes un pilnībā izlaiž macOS brīdinājumu “Netika atvērta”.',
    terminalSteps: [
      'Nospiediet uz tastatūras ⌘ + atstarpes taustiņu (Space), lai atvērtu Spotlight meklēšanu.',
      'Ierakstiet Terminal un nospiediet Return (Enter) — atvērsies neliels teksta logs.',
      'Noklikšķiniet uz komandas zemāk, lai to iezīmētu, nokopējiet to (⌘C), ielīmējiet programmā Terminal (⌘V) un nospiediet Return.',
    ],
    curlLabel: 'A variants — Uzreiz darbojas jebkurā Mac datorā (ieteicams iesācējiem)',
    curlHint:
      'Lejupielādē oficiālo Soundpad zip failu no GitHub, pārbauda tā SHA-256 kontrolsummu un instalē Soundpad mapē Applications. Nekas papildu nav nepieciešams.',
    viewScriptLink: 'Vispirms apskatiet instalēšanas skriptu',
    brewLabel: 'B variants — Instalēt ar Homebrew Cask',
    brewHint:
      'Ja jau izmantojat Homebrew (populāro Mac lietotņu pārvaldnieku), palaidiet šo komandu programmā Terminal. Homebrew automātiski pārbauda SHA-256 un kārtīgi instalē Soundpad.',
    brewNewSummary: 'Vēl nav Homebrew? Noklikšķiniet šeit, lai uzstādītu 1 solī',
    brewNewBody:
      'Homebrew ir bezmaksas, uzticams lietotņu pārvaldnieks operētājsistēmai macOS (brew.sh). Lai to vispirms instalētu, ielīmējiet zemāk esošo oficiālo komandu programmā Terminal, nospiediet Return un pēc pieprasījuma ievadiet sava Mac paroli (rakstīšanas laikā simboli nav redzami — tas ir normāli). Pēc tam palaidiet augstāk esošo Soundpad Homebrew komandu. Vai arī vienkārši izmantojiet A variantu augstāk — tam iepriekš nekas nav jāinstalē!',
    viewCaskLink: 'Apskatīt Homebrew Cask recepti',
    trustHeading: 'Vai tas ir droši? Vai es nelejupielādēšu vīrusu?',
    trustPoints: [
      {
        label: 'Kāpēc Apple rāda brīdinājumu par .zip failu:',
        body: 'Apple iekasē no izstrādātājiem $99 gadā par notariālas apstiprināšanas zīmi. Soundpad ir 100% bezmaksas atvērtā pirmkoda projekts, tāpēc macOS rāda šo vispārīgo brīdinājumu katrai bezmaksas neatkarīgai lietotnei — nevis tāpēc, ka būtu atradis vīrusu.',
      },
      {
        label: 'Pārbaudīts ar vairāk nekā 66 antivīrusa dzinējiem:',
        body: 'Katru laidienu pirms publicēšanas automātiski pārbauda ClamAV un VirusTotal (0/66 konstatējumu), un saite uz publisko pārskatu ir redzama tieši zem lejupielādes pogas.',
      },
      {
        label: 'Automātiska SHA-256 drošības pārbaude:',
        body: 'Gan A variants, gan Homebrew pirms instalēšanas matemātiski pārbauda faila oficiālo SHA-256 nospiedumu. Ja ir mainīts kaut viens vienīgs baits, instalēšana nekavējoties apstājas.',
      },
      {
        label: '100% atvērts un lasāms:',
        body: 'Viss Soundpad pirmkods, īsais install.sh skripts un Homebrew Cask ir pieejami kā vienkāršs teksts vietnē GitHub, un ikviens tos var izlasīt pirms palaišanas.',
      },
    ],
    manualHeading: 'Vai lejupielādējiet un instalējiet .zip failu manuāli',
  },

  et: {
    easyHeading: 'Kiireim viis: paigalda 1 käsuga (ilma macOS hoiatusaknata)',
    easySubtitle:
      'Pole kunagi varem programmi Terminal kasutanud? Pole hullu — tee lihtsalt need 3 sammu. See võtab 30 sekundit ja jätab macOS hoiatuse „Ei avatud“ täielikult vahele.',
    terminalSteps: [
      'Vajuta klaviatuuril ⌘ + tühikuklahvi (Space), et avada Spotlight otsing.',
      'Kirjuta Terminal ja vajuta Return (Enter) — avaneb väike tekstiaken.',
      'Klõpsa alloleval käsul, et see valida, kopeeri see (⌘C), kleebi programmi Terminal (⌘V) ja vajuta Return.',
    ],
    curlLabel: 'Variant A — Töötab igas Mac arvutis kohe (soovitatav algajatele)',
    curlHint:
      'Laeb GitHub keskkonnast alla ametliku Soundpad zip-faili, kontrollib selle SHA-256 sõrmejälge ja paigaldab Soundpad rakenduse kausta Applications. Midagi muud pole vaja.',
    viewScriptLink: 'Loe enne paigaldusskripti',
    brewLabel: 'Variant B — Paigalda Homebrew Cask kaudu',
    brewHint:
      'Kui kasutad juba programmi Homebrew (populaarne Mac rakenduste haldur), käivita see käsk programmis Terminal. Homebrew kontrollib SHA-256 väärtust automaatselt ja paigaldab Soundpad rakenduse puhtalt.',
    brewNewSummary: 'Sul pole veel programmi Homebrew? Klõpsa siia 1-sammuliseks seadistuseks',
    brewNewBody:
      'Homebrew on tasuta ja usaldusväärne rakenduste haldur süsteemile macOS (brew.sh). Selle esmalt paigaldamiseks kleebi allolev ametlik käsk programmi Terminal, vajuta Return ja sisesta küsimisel oma Mac parool (märgid jäävad tippimisel nähtamatuks — see on täiesti normaalne). Seejärel käivita ülalolev Soundpad Homebrew käsk. Või kasuta lihtsalt ülalolevat Varianti A — selleks ei pea midagi eelnevalt paigaldatud olema!',
    viewCaskLink: 'Vaata Homebrew Cask retsepti',
    trustHeading: 'Kas see on turvaline? Kas ma laen alla viiruse?',
    trustPoints: [
      {
        label: 'Miks Apple näitab .zip-faili puhul hoiatust:',
        body: 'Apple küsib arendajatelt kinnituse (notariseerimise) märgise eest $99 aastas. Soundpad on 100% tasuta avatud lähtekoodiga projekt, mistõttu näitab macOS seda üldist hoiatust iga tasuta sõltumatu rakenduse puhul — mitte sellepärast, et oleks leidnud viiruse.',
      },
      {
        label: 'Kontrollitud enam kui 66 viirusetõrjemootoriga:',
        body: 'Iga versioon skannitakse enne avaldamist automaatselt teenustega ClamAV ja VirusTotal (0/66 tuvastust) ning avaliku aruande link on kohe allalaadimisnupu all.',
      },
      {
        label: 'Automaatne SHA-256 turvakontroll:',
        body: 'Nii Variant A kui ka Homebrew kontrollivad enne paigaldamist matemaatiliselt faili ametlikku SHA-256 sõrmejälge. Kui muudetud on kas või üksainus bait, peatub paigaldamine kohe.',
      },
      {
        label: '100% avatud ja loetav:',
        body: 'Kogu Soundpad lähtekood, lühike install.sh skript ja Homebrew Cask on veebilehel GitHub lihttekstina nähtavad — igaüks saab need enne käivitamist üle vaadata.',
      },
    ],
    manualHeading: 'Või lae .zip-fail alla ja paigalda see käsitsi',
  },

  ga: {
    easyHeading: 'An bealach is tapúla: suiteáil le 1 ordú (gan fhógra rabhaidh macOS)',
    easySubtitle:
      'Nár úsáid tú Terminal riamh roimhe seo? Fadhb ar bith — lean na 3 chéim seo. Tógann sé 30 soicind agus seachnaíonn sé rabhadh "Níor Osclaíodh" macOS go hiomlán.',
    terminalSteps: [
      'Brúigh ⌘ + Spás ar do mhéarchlár chun cuardach Spotlight a oscailt.',
      'Clóscríobh Terminal agus brúigh Return (Enter) — osclófar fuinneog bheag téacs.',
      'Cliceáil ar ordú thíos chun é a roghnú, cóipeáil é (⌘C), greamaigh isteach in Terminal é (⌘V), agus brúigh Return.',
    ],
    curlLabel: 'Rogha A — Oibríonn láithreach ar gach Mac (molta do thosaitheoirí)',
    curlHint:
      'Íoslódálann an comhad oifigiúil .zip do Soundpad ó GitHub, deimhníonn a mhéarlorg SHA-256, agus suiteálann Soundpad i bhfillteán na bhFeidhmchlár (Applications). Níl aon rud breise ag teastáil.',
    viewScriptLink: 'Léigh an script suiteála ar dtús',
    brewLabel: 'Rogha B — Suiteáil trí Homebrew Cask',
    brewHint:
      'Má úsáideann tú Homebrew cheana féin (an bainisteoir feidhmchlár coitianta do Mac), rith an t-ordú seo in Terminal. Deimhníonn Homebrew an SHA-256 go huathoibríoch agus suiteálann sé Soundpad go glan.',
    brewNewSummary: 'Nach bhfuil Homebrew agat fós? Cliceáil anseo chun é a shocrú in 1 chéim',
    brewNewBody:
      'Is bainisteoir feidhmchlár saor in aisce iontaofa do macOS é Homebrew (brew.sh). Chun é a shuiteáil ar dtús, greamaigh an t-ordú oifigiúil thíos isteach in Terminal, brúigh Return, agus cuir isteach do phasfhocal Mac nuair a iarrfar é (fanann na carachtair dofheicthe agus tú ag clóscríobh — is gnáthrud é sin). Ansin rith an t-ordú Homebrew do Soundpad thuas. Nó bain úsáid as Rogha A thuas — ní gá aon rud a bheith réamhshuiteáilte chuige!',
    viewCaskLink: 'Scrúdaigh oideas Homebrew Cask',
    trustHeading: 'An bhfuil sé seo sábháilte? An íoslódálfaidh mé víreas?',
    trustPoints: [
      {
        label: 'Cén fáth a dtaispeánann Apple rabhadh ar an gcomhad .zip:',
        body: 'Gearrann Apple $99 sa bhliain ar fhorbróirí as suaitheantas nótaireachta. Is tionscadal foinse oscailte 100% saor in aisce é Soundpad, mar sin taispeánann macOS an rabhadh ginearálta sin do gach feidhmchlár neamhspleách saor in aisce — ní toisc gur aimsigh sé víreas.',
      },
      {
        label: 'Seiceáilte ag 66+ inneall frithvíris:',
        body: 'Déanann ClamAV agus VirusTotal scanadh uathoibríoch ar gach eisiúint (0/66 braite) sula bhfoilsítear í, le nasc chuig an tuairisc phoiblí díreach faoin gcnaipe Íoslódála.',
      },
      {
        label: 'Seiceáil slándála uathoibríoch SHA-256:',
        body: 'Deimhníonn Rogha A agus Homebrew araon méarlorg oifigiúil SHA-256 an chomhaid go matamaiticiúil roimh shuiteáil. Má athraíodh fiú beart amháin, stopann an tsuiteáil láithreach.',
      },
      {
        label: '100% oscailte agus inléite:',
        body: 'Tá cód foinse iomlán Soundpad, an script ghearr install.sh, agus an Homebrew Cask ar fáil mar ghnáththéacs ar GitHub ar féidir le duine ar bith a léamh sula ritheann siad iad.',
      },
    ],
    manualHeading: 'Nó íoslódáil agus suiteáil an .zip de láimh',
  },

  mt: {
    easyHeading: 'L-iktar mod mgħaġġel: installa b’kmand 1 (mingħajr messaġġ ta’ twissija ta’ macOS)',
    easySubtitle:
      'Qatt ma użajt Terminal qabel? Ebda problema — sempliċement segwi dawn it-3 passi. Tieħu 30 sekonda u taqbeż kompletament it-twissija ta’ macOS "Ma nfetħitx".',
    terminalSteps: [
      'Agħfas ⌘ + Space fuq it-tastiera tiegħek biex tiftaħ it-tfittxija Spotlight.',
      'Ikteb Terminal u agħfas Return (Enter) — tinfetaħ tieqa żgħira tat-test.',
      'Ikklikkja fuq kmand hawn taħt biex tagħżlu, ikkopjah (⌘C), waħħlu ġewwa Terminal (⌘V), u agħfas Return.',
    ],
    curlLabel: 'Għażla A — Taħdem immedjatament fuq kull Mac (rakkomandata għal min għadu jibda)',
    curlHint:
      'Tniżżel il-fajl zip uffiċjali ta’ Soundpad minn GitHub, tivverifika l-marka diġitali SHA-256 tiegħu, u tinstalla Soundpad fil-folder Applications. M’hemm bżonn xejn iktar.',
    viewScriptLink: 'Aqra l-iskript tal-installazzjoni l-ewwel',
    brewLabel: 'Għażla B — Installa permezz ta’ Homebrew Cask',
    brewHint:
      'Jekk diġà tuża Homebrew (il-maniġer popolari tal-apps għal Mac), ħaddem dan il-kmand ġewwa Terminal. Homebrew jiċċekkja SHA-256 awtomatikament u jinstalla Soundpad b’mod nadif.',
    brewNewSummary: 'Għad m’għandekx Homebrew? Ikklikkja hawn għal setup f’pass 1',
    brewNewBody:
      'Homebrew huwa maniġer tal-apps b’xejn u fdat għal macOS (brew.sh). Biex tinstallah l-ewwel, waħħal il-kmand uffiċjali hawn taħt ġewwa Terminal, agħfas Return, u daħħal il-password tal-kompjuter Mac tiegħek meta tintalab (il-karattri jibqgħu inviżibbli waqt li tikteb — dan huwa normali). Imbagħad ħaddem il-kmand ta’ Homebrew għal Soundpad hawn fuq. Jew sempliċement uża l-Għażla A hawn fuq — m’għandha bżonn xejn installat minn qabel!',
    viewCaskLink: 'Spezzjona r-riċetta ta’ Homebrew Cask',
    trustHeading: 'Dan huwa sigur? Se nniżżel virus?',
    trustPoints: [
      {
        label: 'Għaliex Apple turi twissija fuq il-fajl .zip:',
        body: 'Apple titlob $99 fis-sena lill-iżviluppaturi għal ċertifikat ta’ notarizzazzjoni. Soundpad huwa proġett open-source 100% b’xejn, għalhekk macOS juri dik it-twissija ġenerika għal kull app indipendenti b’xejn — mhux għax sab virus.',
      },
      {
        label: 'Iċċekkjat minn 66+ sistema tal-antivirus:',
        body: 'Kull verżjoni tiġi skennjata awtomatikament minn ClamAV u VirusTotal (0/66 sejbiet) qabel ma tiġi ppubblikata, b’link għar-rapport pubbliku eżatt taħt il-buttuna tat-Tniżżil.',
      },
      {
        label: 'Verifika awtomatika tas-sigurtà SHA-256:',
        body: 'Kemm l-Għażla A kif ukoll Homebrew jivverifikaw matematikament il-marka diġitali uffiċjali SHA-256 tal-fajl qabel l-installazzjoni. Jekk inbidel saħansitra byte wieħed biss, l-installazzjoni tieqaf immedjatament.',
      },
      {
        label: '100% miftuħ u jinqara:',
        body: 'Il-kodiċi sors kollu ta’ Soundpad, l-iskript qasir install.sh, u Homebrew Cask huma f’test sempliċi fuq GitHub li kulħadd jista’ jaqra qabel ma jħaddimhom.',
      },
    ],
    manualHeading: 'Jew niżżel u installa l-fajl .zip manwalment',
  },
};
