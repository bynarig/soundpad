import type { InstallGuideCopy } from './types';

export const INSTALL_GUIDE_BATCH1: Record<string, InstallGuideCopy> = {
  uk: {
    easyHeading: 'Найшвидший спосіб: встановлення однією командою (без попередження macOS)',
    easySubtitle:
      'Ніколи раніше не користувалися Terminal? Без проблем — просто виконайте 3 прості кроки. Це займе 30 секунд і повністю омине попередження macOS «Не відкрито».',
    terminalSteps: [
      'Натисніть ⌘ + Пробіл на клавіатурі, щоб відкрити пошук Spotlight.',
      'Введіть Terminal і натисніть Return (Enter) — відкриється невелике текстове вікно.',
      'Натисніть на команду нижче, щоб виділити її, скопіюйте (⌘C), вставте в Terminal (⌘V) і натисніть Return.',
    ],
    curlLabel: 'Варіант A — Працює на кожному Mac одразу (рекомендовано для початківців)',
    curlHint:
      'Завантажує офіційний zip-архів Soundpad з GitHub, перевіряє його відбиток SHA-256 і встановлює Soundpad у Програми. Нічого додаткового не потрібно.',
    viewScriptLink: 'Спершу переглянути скрипт встановлення',
    brewLabel: 'Варіант B — Встановлення через Homebrew Cask',
    brewHint:
      'Якщо ви вже користуєтеся Homebrew (популярним менеджером програм для Mac), виконайте цю команду в Terminal. Homebrew автоматично перевірить SHA-256 і чисто встановить Soundpad.',
    brewNewSummary: 'Ще не маєте Homebrew? Натисніть тут для встановлення за 1 крок',
    brewNewBody:
      'Homebrew — це безкоштовний і надійний менеджер програм для macOS (brew.sh). Щоб встановити його спершу, вставте офіційну команду нижче в Terminal, натисніть Return і введіть пароль від свого Mac, коли система попросить (символи під час введення не відображаються — це нормально). Потім виконайте команду Homebrew для Soundpad вище. Або просто скористайтеся Варіантом A вище — він не вимагає нічого попередньо встановленого!',
    viewCaskLink: 'Переглянути рецепт Homebrew Cask',
    trustHeading: 'Чи це безпечно? Я не підхоплю вірус?',
    trustPoints: [
      {
        label: 'Чому Apple показує попередження для .zip-файлу:',
        body: 'Apple бере з розробників $99 на рік за позначку нотаризації. Soundpad — це 100% безкоштовний проєкт із відкритим кодом, тому macOS показує це стандартне попередження для кожної безкоштовної незалежної програми, а не тому, що знайшла вірус.',
      },
      {
        label: 'Перевірено 66+ антивірусами:',
        body: 'Кожен реліз перед публікацією автоматично сканується за допомогою ClamAV та VirusTotal (0/66 виявлень), а посилання на відкритий звіт є прямо під кнопкою завантаження.',
      },
      {
        label: 'Автоматична перевірка безпеки SHA-256:',
        body: 'І Варіант A, і Homebrew математично звіряють офіційний відбиток SHA-256 файлу перед встановленням. Якщо змінено хоча б один байт, встановлення негайно зупиниться.',
      },
      {
        label: '100% відкритий і зрозумілий код:',
        body: 'Увесь вихідний код Soundpad, короткий скрипт install.sh і Homebrew Cask доступні у вигляді звичайного тексту на GitHub — будь-хто може прочитати їх перед запуском.',
      },
    ],
    manualHeading: 'Або завантажте та встановіть .zip вручну',
  },

  cs: {
    easyHeading: 'Nejrychlejší způsob: instalace 1 příkazem (bez varovného okna macOS)',
    easySubtitle:
      'Nikdy jste Terminal nepoužívali? Nevadí — stačí 3 jednoduché kroky. Zabere to 30 sekund a úplně obejde varování macOS „Nelze otevřít“.',
    terminalSteps: [
      'Stiskněte na klávesnici ⌘ + mezerník pro otevření vyhledávání Spotlight.',
      'Napište Terminal a stiskněte Return (Enter) — otevře se malé textové okno.',
      'Kliknutím na příkaz níže jej označte, zkopírujte (⌘C), vložte do aplikace Terminal (⌘V) a stiskněte Return.',
    ],
    curlLabel: 'Možnost A — Funguje okamžitě na každém počítači Mac (doporučeno pro začátečníky)',
    curlHint:
      'Stáhne oficiální zip soubor Soundpad ze služby GitHub, ověří jeho otisk SHA-256 a nainstaluje Soundpad do Aplikací. Nic dalšího není potřeba.',
    viewScriptLink: 'Nejdříve si zobrazit instalační skript',
    brewLabel: 'Možnost B — Instalace přes Homebrew Cask',
    brewHint:
      'Pokud už používáte Homebrew (oblíbený správce aplikací pro Mac), spusťte tento příkaz v aplikaci Terminal. Homebrew automaticky ověří SHA-256 a Soundpad čistě nainstaluje.',
    brewNewSummary: 'Ještě nemáte Homebrew? Klikněte sem pro instalaci v 1 kroku',
    brewNewBody:
      'Homebrew je bezplatný a důvěryhodný správce aplikací pro macOS (brew.sh). Chcete-li jej nejprve nainstalovat, vložte oficiální příkaz níže do aplikace Terminal, stiskněte Return a po vyzvání zadejte heslo k počítači Mac (znaky při psaní nejsou vidět — to je normální). Poté spusťte výše uvedený příkaz Homebrew pro Soundpad. Nebo jednoduše použijte Možnost A výše — nevyžaduje nic předem nainstalovaného!',
    viewCaskLink: 'Zobrazit recept Homebrew Cask',
    trustHeading: 'Je to bezpečné? Nestáhnu si virus?',
    trustPoints: [
      {
        label: 'Proč Apple u souboru .zip zobrazuje varování:',
        body: 'Apple účtuje vývojářům $99 ročně za notářské ověření. Soundpad je 100% bezplatný open-source projekt, takže macOS toto obecné varování ukazuje u každé bezplatné nezávislé aplikace — ne proto, že by našel virus.',
      },
      {
        label: 'Prověřeno více než 66 antiviry:',
        body: 'Každé vydání před zveřejněním automaticky kontrolují ClamAV a VirusTotal (0/66 detekcí) a odkaz na veřejnou zprávu najdete přímo pod tlačítkem Stáhnout.',
      },
      {
        label: 'Automatická bezpečnostní kontrola SHA-256:',
        body: 'Možnost A i Homebrew před instalací matematicky ověří oficiální otisk SHA-256 souboru. Pokud by byl změněn byť jen jediný bajt, instalace se okamžitě zastaví.',
      },
      {
        label: '100% otevřené a čitelné:',
        body: 'Celý zdrojový kód Soundpad, krátký skript install.sh i Homebrew Cask jsou dostupné jako prostý text na platformě GitHub, takže si je může kdokoli před spuštěním přečíst.',
      },
    ],
    manualHeading: 'Nebo si .zip stáhněte a nainstalujte ručně',
  },

  sk: {
    easyHeading: 'Najrýchlejší spôsob: inštalácia 1 príkazom (bez varovného okna macOS)',
    easySubtitle:
      'Nikdy ste Terminal nepoužívali? Žiadny problém — stačia 3 jednoduché kroky. Zaberie to 30 sekúnd a úplne obíde varovanie macOS „Nedá sa otvoriť“.',
    terminalSteps: [
      'Stlačte na klávesnici ⌘ + medzerník, čím otvoríte vyhľadávanie Spotlight.',
      'Napíšte Terminal a stlačte Return (Enter) — otvorí sa malé textové okno.',
      'Kliknutím na príkaz nižšie ho označte, skopírujte (⌘C), vložte do aplikácie Terminal (⌘V) a stlačte Return.',
    ],
    curlLabel: 'Možnosť A — Funguje okamžite na každom počítači Mac (odporúčané pre začiatočníkov)',
    curlHint:
      'Stiahne oficiálny zip súbor Soundpad zo služby GitHub, overí jeho odtlačok SHA-256 a nainštaluje Soundpad do Aplikácií. Nič navyše netreba.',
    viewScriptLink: 'Najprv si prezrieť inštalačný skript',
    brewLabel: 'Možnosť B — Inštalácia cez Homebrew Cask',
    brewHint:
      'Ak už používate Homebrew (obľúbený správca aplikácií pre Mac), spustite tento príkaz v aplikácii Terminal. Homebrew automaticky overí SHA-256 a Soundpad čisto nainštaluje.',
    brewNewSummary: 'Ešte nemáte Homebrew? Kliknite sem pre nastavenie v 1 kroku',
    brewNewBody:
      'Homebrew je bezplatný a dôveryhodný správca aplikácií pre macOS (brew.sh). Ak ho chcete najprv nainštalovať, vložte oficiálny príkaz nižšie do aplikácie Terminal, stlačte Return a po výzve zadajte heslo k počítaču Mac (znaky pri písaní nevidno — je to normálne). Potom spustite vyššie uvedený príkaz Homebrew pre Soundpad. Alebo jednoducho použite Možnosť A vyššie — nevyžaduje nič predinštalované!',
    viewCaskLink: 'Prezrieť recept Homebrew Cask',
    trustHeading: 'Je to bezpečné? Nestiahnem si vírus?',
    trustPoints: [
      {
        label: 'Prečo Apple pri súbore .zip zobrazuje varovanie:',
        body: 'Apple účtuje vývojárom $99 ročne za notársky odznak. Soundpad je 100% bezplatný open-source projekt, takže macOS zobrazuje toto všeobecné varovanie pri každej bezplatnej nezávislej aplikácii — nie preto, že by našiel vírus.',
      },
      {
        label: 'Overené viac ako 66 antivírusmi:',
        body: 'Každé vydanie pred zverejnením automaticky skenujú ClamAV a VirusTotal (0/66 detekcií), pričom odkaz na verejnú správu nájdete priamo pod tlačidlom Stiahnuť.',
      },
      {
        label: 'Automatická bezpečnostná kontrola SHA-256:',
        body: 'Možnosť A aj Homebrew pred inštaláciou matematicky overia oficiálny odtlačok SHA-256 súboru. Ak bol zmenený čo i len jediný bajt, inštalácia sa okamžite zastaví.',
      },
      {
        label: '100% otvorené a čitateľné:',
        body: 'Celý zdrojový kód Soundpad, krátky skript install.sh aj Homebrew Cask sú obyčajným textom na platforme GitHub, takže si ich môže ktokoľvek pred spustením prečítať.',
      },
    ],
    manualHeading: 'Alebo si .zip stiahnite a nainštalujte ručne',
  },

  pl: {
    easyHeading: 'Najszybszy sposób: instalacja 1 poleceniem (bez ostrzeżenia macOS)',
    easySubtitle:
      'Nigdy wcześniej nie używałeś aplikacji Terminal? Żaden problem — wystarczą 3 proste kroki. Zajmie to 30 sekund i całkowicie ominie ostrzeżenie macOS „Nie można otworzyć”.',
    terminalSteps: [
      'Naciśnij ⌘ + Spacja na klawiaturze, aby otworzyć wyszukiwanie Spotlight.',
      'Wpisz Terminal i naciśnij Return (Enter) — otworzy się małe okno tekstowe.',
      'Kliknij poniższe polecenie, aby je zaznaczyć, skopiuj je (⌘C), wklej do aplikacji Terminal (⌘V) i naciśnij Return.',
    ],
    curlLabel: 'Opcja A — Działa od razu na każdym komputerze Mac (zalecana dla początkujących)',
    curlHint:
      'Pobiera oficjalny plik zip Soundpad z serwisu GitHub, weryfikuje jego odcisk SHA-256 i instaluje Soundpad w folderze Aplikacje. Nie potrzeba nic więcej.',
    viewScriptLink: 'Najpierw przeczytaj skrypt instalacyjny',
    brewLabel: 'Opcja B — Instalacja przez Homebrew Cask',
    brewHint:
      'Jeśli korzystasz już z Homebrew (popularnego menedżera aplikacji dla komputerów Mac), uruchom to polecenie w aplikacji Terminal. Homebrew automatycznie sprawdzi SHA-256 i czysto zainstaluje Soundpad.',
    brewNewSummary: 'Nie masz jeszcze Homebrew? Kliknij tutaj, aby zainstalować w 1 kroku',
    brewNewBody:
      'Homebrew to darmowy i zaufany menedżer aplikacji dla macOS (brew.sh). Aby zainstalować go najpierw, wklej poniższe oficjalne polecenie do aplikacji Terminal, naciśnij Return i wpisz hasło do komputera Mac, gdy zostaniesz poproszony (znaki pozostają niewidoczne podczas pisania — to normalne). Następnie uruchom powyższe polecenie Homebrew dla Soundpad. Możesz też po prostu wybrać Opcję A powyżej — nie wymaga niczego wcześniej zainstalowanego!',
    viewCaskLink: 'Sprawdź recepturę Homebrew Cask',
    trustHeading: 'Czy to bezpieczne? Czy pobiorę wirusa?',
    trustPoints: [
      {
        label: 'Dlaczego Apple wyświetla ostrzeżenie dla pliku .zip:',
        body: 'Apple pobiera od twórców $99 rocznie za certyfikat notarialny. Soundpad to w 100% darmowy projekt open-source, więc macOS wyświetla to ogólne ostrzeżenie dla każdej darmowej niezależnej aplikacji — nie dlatego, że wykrył wirusa.',
      },
      {
        label: 'Sprawdzone przez ponad 66 silników antywirusowych:',
        body: 'Każde wydanie przed publikacją jest automatycznie skanowane przez ClamAV i VirusTotal (0/66 wykryć), a link do publicznego raportu znajdziesz tuż pod przyciskiem Pobierz.',
      },
      {
        label: 'Automatyczna weryfikacja bezpieczeństwa SHA-256:',
        body: 'Zarówno Opcja A, jak i Homebrew matematycznie sprawdzają oficjalny odcisk SHA-256 pliku przed instalacją. Jeśli zmieniono choćby jeden bajt, instalacja zostanie natychmiast przerwana.',
      },
      {
        label: '100% otwarte i czytelne:',
        body: 'Cały kod źródłowy Soundpad, krótki skrypt install.sh oraz Homebrew Cask są zwykłym tekstem w serwisie GitHub, który każdy może przeczytać przed uruchomieniem.',
      },
    ],
    manualHeading: 'Lub pobierz i zainstaluj plik .zip ręcznie',
  },

  de: {
    easyHeading: 'Schnellster Weg: Mit 1 Befehl installieren (ohne macOS-Warnmeldung)',
    easySubtitle:
      'Noch nie Terminal benutzt? Kein Problem — folge einfach diesen 3 einfachen Schritten. Es dauert 30 Sekunden und umgeht die macOS-Warnung „Nicht geöffnet“ komplett.',
    terminalSteps: [
      'Drücke ⌘ + Leertaste auf deiner Tastatur, um die Spotlight-Suche zu öffnen.',
      'Tippe Terminal ein und drücke Return (Enter) — ein kleines Textfenster öffnet sich.',
      'Klicke unten auf einen Befehl, um ihn auszuwählen, kopiere ihn (⌘C), füge ihn in Terminal ein (⌘V) und drücke Return.',
    ],
    curlLabel: 'Option A — Funktioniert sofort auf jedem Mac (empfohlen für Einsteiger)',
    curlHint:
      'Lädt die offizielle Soundpad-ZIP-Datei von GitHub herunter, prüft ihren SHA-256-Fingerabdruck und installiert Soundpad in Programme. Nichts weiter nötig.',
    viewScriptLink: 'Installationsskript zuerst ansehen',
    brewLabel: 'Option B — Über Homebrew Cask installieren',
    brewHint:
      'Wenn du bereits Homebrew (den beliebten App-Manager für Mac) nutzt, führe diesen Befehl in Terminal aus. Homebrew prüft SHA-256 automatisch und installiert Soundpad sauber.',
    brewNewSummary: 'Noch kein Homebrew? Hier klicken für die Einrichtung in 1 Schritt',
    brewNewBody:
      'Homebrew ist ein kostenloser, vertrauenswürdiger App-Manager für macOS (brew.sh). Um ihn zuerst zu installieren, füge den offiziellen Befehl unten in Terminal ein, drücke Return und gib dein Mac-Passwort ein, wenn du danach gefragt wirst (die Zeichen bleiben beim Tippen unsichtbar — das ist normal). Führe danach den Soundpad-Befehl für Homebrew oben aus. Oder nutze einfach Option A oben — dafür muss nichts vorinstalliert sein!',
    viewCaskLink: 'Rezept für Homebrew Cask ansehen',
    trustHeading: 'Ist das sicher? Lade ich mir einen Virus herunter?',
    trustPoints: [
      {
        label: 'Warum Apple bei der .zip-Datei eine Warnung anzeigt:',
        body: 'Apple verlangt von Entwicklern $99 pro Jahr für ein Notarisierungs-Siegel. Soundpad ist ein 100% kostenloses Open-Source-Projekt, weshalb macOS diese allgemeine Warnung bei jeder kostenlosen unabhängigen App anzeigt — nicht, weil ein Virus gefunden wurde.',
      },
      {
        label: 'Von 66+ Antiviren-Engines geprüft:',
        body: 'Jede Version wird vor der Veröffentlichung automatisch von ClamAV und VirusTotal (0/66 Funde) gescannt; ein öffentlicher Bericht ist direkt unter dem Download-Button verlinkt.',
      },
      {
        label: 'Automatische SHA-256-Sicherheitsprüfung:',
        body: 'Sowohl Option A als auch Homebrew überprüfen vor der Installation mathematisch den offiziellen SHA-256-Fingerabdruck der Datei. Wird auch nur ein einziges Byte verändert, bricht die Installation sofort ab.',
      },
      {
        label: '100% offen und lesbar:',
        body: 'Der gesamte Quellcode von Soundpad, das kurze Skript install.sh und der Homebrew Cask liegen als Klartext auf GitHub und können von jedem vor dem Ausführen gelesen werden.',
      },
    ],
    manualHeading: 'Oder die .zip-Datei manuell herunterladen und installieren',
  },

  fr: {
    easyHeading: 'Méthode la plus rapide : installer en 1 commande (sans alerte macOS)',
    easySubtitle:
      'Vous n’avez jamais utilisé Terminal ? Aucun souci — suivez simplement ces 3 étapes faciles. Cela prend 30 secondes et évite complètement l’alerte macOS « Non ouvert ».',
    terminalSteps: [
      'Appuyez sur ⌘ + Espace sur votre clavier pour ouvrir la recherche Spotlight.',
      'Tapez Terminal puis appuyez sur Entrée (Return) — une petite fenêtre de texte s’ouvre.',
      'Cliquez sur une commande ci-dessous pour la sélectionner, copiez-la (⌘C), collez-la dans Terminal (⌘V) et appuyez sur Entrée.',
    ],
    curlLabel: 'Option A — Fonctionne immédiatement sur tous les Mac (recommandé pour débuter)',
    curlHint:
      'Télécharge l’archive zip officielle de Soundpad depuis GitHub, vérifie son empreinte SHA-256 et installe Soundpad dans Applications. Rien d’autre n’est nécessaire.',
    viewScriptLink: 'Lire d’abord le script d’installation',
    brewLabel: 'Option B — Installer via Homebrew Cask',
    brewHint:
      'Si vous utilisez déjà Homebrew (le gestionnaire d’apps populaire sur Mac), lancez cette commande dans Terminal. Homebrew vérifie automatiquement le SHA-256 et installe Soundpad proprement.',
    brewNewSummary: 'Vous n’avez pas encore Homebrew ? Cliquez ici pour l’installer en 1 étape',
    brewNewBody:
      'Homebrew est un gestionnaire d’applications gratuit et reconnu pour macOS (brew.sh). Pour l’installer d’abord, collez la commande officielle ci-dessous dans Terminal, appuyez sur Entrée et saisissez le mot de passe de votre Mac lorsqu’il est demandé (les caractères restent invisibles pendant la frappe — c’est normal). Exécutez ensuite la commande Homebrew de Soundpad ci-dessus. Ou utilisez simplement l’Option A ci-dessus — rien n’a besoin d’être préinstallé !',
    viewCaskLink: 'Inspecter la recette Homebrew Cask',
    trustHeading: 'Est-ce sûr ? Vais-je télécharger un virus ?',
    trustPoints: [
      {
        label: 'Pourquoi Apple affiche un avertissement pour le fichier .zip :',
        body: 'Apple facture $99 par an aux développeurs pour un badge de notarisation. Soundpad est un projet open-source 100 % gratuit : macOS affiche donc cet avertissement générique pour chaque app gratuite indépendante, et non parce qu’un virus a été détecté.',
      },
      {
        label: 'Vérifié par plus de 66 antivirus :',
        body: 'Chaque version est analysée automatiquement par ClamAV et VirusTotal (0/66 détections) avant publication, avec un lien vers le rapport public juste sous le bouton Télécharger.',
      },
      {
        label: 'Vérification automatique SHA-256 :',
        body: 'L’Option A comme Homebrew vérifient mathématiquement l’empreinte SHA-256 officielle du fichier avant l’installation. Si un seul octet a été modifié, l’installation s’arrête immédiatement.',
      },
      {
        label: '100 % ouvert et lisible :',
        body: 'Tout le code source de Soundpad, le court script install.sh et le Homebrew Cask sont en texte clair sur GitHub : chacun peut les lire avant de les exécuter.',
      },
    ],
    manualHeading: 'Ou téléchargez et installez le .zip manuellement',
  },

  es: {
    easyHeading: 'La forma más rápida: instala con 1 comando (sin aviso emergente de macOS)',
    easySubtitle:
      '¿Nunca has usado Terminal? No pasa nada: solo sigue estos 3 sencillos pasos. Lleva 30 segundos y evita por completo el aviso de macOS «No se puede abrir».',
    terminalSteps: [
      'Pulsa ⌘ + Espacio en tu teclado para abrir la búsqueda de Spotlight.',
      'Escribe Terminal y pulsa Intro (Return): se abrirá una pequeña ventana de texto.',
      'Haz clic en un comando de abajo para seleccionarlo, cópialo (⌘C), pégalo en Terminal (⌘V) y pulsa Intro.',
    ],
    curlLabel: 'Opción A — Funciona al instante en cualquier Mac (recomendada para principiantes)',
    curlHint:
      'Descarga el archivo zip oficial de Soundpad desde GitHub, verifica su huella SHA-256 e instala Soundpad en Aplicaciones. No necesitas nada adicional.',
    viewScriptLink: 'Leer primero el script de instalación',
    brewLabel: 'Opción B — Instalar mediante Homebrew Cask',
    brewHint:
      'Si ya usas Homebrew (el popular gestor de apps para Mac), ejecuta este comando en Terminal. Homebrew comprueba SHA-256 automáticamente e instala Soundpad de forma limpia.',
    brewNewSummary: '¿Aún no tienes Homebrew? Haz clic aquí para instalarlo en 1 paso',
    brewNewBody:
      'Homebrew es un gestor de aplicaciones gratuito y de confianza para macOS (brew.sh). Para instalarlo primero, pega el comando oficial de abajo en Terminal, pulsa Intro e introduce la contraseña de tu Mac cuando te la pida (los caracteres no se muestran al escribir; es completamente normal). Después ejecuta el comando de Homebrew para Soundpad de arriba. ¡O usa directamente la Opción A de arriba, que no requiere nada preinstalado!',
    viewCaskLink: 'Revisar la receta de Homebrew Cask',
    trustHeading: '¿Es seguro? ¿Me voy a descargar un virus?',
    trustPoints: [
      {
        label: 'Por qué Apple muestra un aviso con el archivo .zip:',
        body: 'Apple cobra $99 al año a los desarrolladores por el sello de notarización. Soundpad es un proyecto de código abierto 100 % gratuito, por lo que macOS muestra ese aviso genérico en todas las apps independientes gratuitas, no porque haya encontrado un virus.',
      },
      {
        label: 'Analizado por más de 66 antivirus:',
        body: 'Cada versión se analiza automáticamente con ClamAV y VirusTotal (0/66 detecciones) antes de publicarse, con un enlace al informe público justo debajo del botón Descargar.',
      },
      {
        label: 'Comprobación automática de seguridad SHA-256:',
        body: 'Tanto la Opción A como Homebrew verifican matemáticamente la huella SHA-256 oficial del archivo antes de instalarlo. Si se hubiera alterado un solo byte, la instalación se detiene de inmediato.',
      },
      {
        label: '100 % abierto y legible:',
        body: 'Todo el código fuente de Soundpad, el breve script install.sh y el Homebrew Cask están en texto plano en GitHub para que cualquiera pueda leerlos antes de ejecutarlos.',
      },
    ],
    manualHeading: 'O descarga e instala el .zip manualmente',
  },

  it: {
    easyHeading: 'Il modo più veloce: installa con 1 comando (senza avviso di macOS)',
    easySubtitle:
      'Non hai mai usato Terminal? Nessun problema: segui questi 3 semplici passaggi. Ci vogliono 30 secondi e salti del tutto l’avviso «Non aperto» di macOS.',
    terminalSteps: [
      'Premi ⌘ + Spazio sulla tastiera per aprire la ricerca Spotlight.',
      'Digita Terminal e premi Invio (Return): si aprirà una piccola finestra di testo.',
      'Fai clic su un comando qui sotto per selezionarlo, copialo (⌘C), incollalo in Terminal (⌘V) e premi Invio.',
    ],
    curlLabel: 'Opzione A — Funziona subito su qualsiasi Mac (consigliata per iniziare)',
    curlHint:
      'Scarica il file zip ufficiale di Soundpad da GitHub, verifica la sua impronta SHA-256 e installa Soundpad in Applicazioni. Non serve nient’altro.',
    viewScriptLink: 'Leggi prima lo script di installazione',
    brewLabel: 'Opzione B — Installa tramite Homebrew Cask',
    brewHint:
      'Se usi già Homebrew (il popolare gestore di app per Mac), esegui questo comando in Terminal. Homebrew verifica automaticamente SHA-256 e installa Soundpad in modo pulito.',
    brewNewSummary: 'Non hai ancora Homebrew? Fai clic qui per installarlo in 1 passaggio',
    brewNewBody:
      'Homebrew è un gestore di app gratuito e affidabile per macOS (brew.sh). Per installarlo prima, incolla il comando ufficiale qui sotto in Terminal, premi Invio e inserisci la password del tuo Mac quando richiesto (i caratteri restano invisibili mentre digiti: è normale). Poi esegui il comando Homebrew di Soundpad qui sopra. Oppure usa semplicemente l’Opzione A qui sopra: non richiede nulla di preinstallato!',
    viewCaskLink: 'Esamina la ricetta Homebrew Cask',
    trustHeading: 'È sicuro? Scaricherò un virus?',
    trustPoints: [
      {
        label: 'Perché Apple mostra un avviso sul file .zip:',
        body: 'Apple chiede agli sviluppatori $99 all’anno per il badge di notarizzazione. Soundpad è un progetto open-source gratuito al 100%, quindi macOS mostra questo avviso generico per ogni app indipendente gratuita, non perché abbia trovato un virus.',
      },
      {
        label: 'Controllato da oltre 66 motori antivirus:',
        body: 'Ogni versione viene scansionata automaticamente da ClamAV e VirusTotal (0/66 rilevamenti) prima della pubblicazione, con il link al report pubblico proprio sotto il pulsante Scarica.',
      },
      {
        label: 'Verifica automatica di sicurezza SHA-256:',
        body: 'Sia l’Opzione A sia Homebrew verificano matematicamente l’impronta SHA-256 ufficiale del file prima dell’installazione. Se anche un solo byte fosse stato modificato, l’installazione si interrompe subito.',
      },
      {
        label: '100% aperto e leggibile:',
        body: 'L’intero codice sorgente di Soundpad, il breve script install.sh e il Homebrew Cask sono in testo semplice su GitHub e chiunque può leggerli prima di eseguirli.',
      },
    ],
    manualHeading: 'Oppure scarica e installa il .zip manualmente',
  },
};
