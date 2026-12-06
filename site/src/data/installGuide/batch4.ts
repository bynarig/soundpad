import type { InstallGuideCopy } from './types';

export const INSTALL_GUIDE_BATCH4: Record<string, InstallGuideCopy> = {
  th: {
    easyHeading: 'วิธีที่เร็วที่สุด: ติดตั้งด้วยคำสั่งเดียว (ไม่มีหน้าต่างแจ้งเตือนของ macOS)',
    easySubtitle:
      'ไม่เคยใช้ Terminal มาก่อนใช่ไหม? ไม่ต้องกังวล แค่ทำตาม 3 ขั้นตอนง่ายๆ นี้ ใช้เวลาแค่ 30 วินาที และข้ามหน้าต่างแจ้งเตือน "ไม่ได้เปิด" ของ macOS ไปได้เลย',
    terminalSteps: [
      'กด ⌘ + Space บนแป้นพิมพ์เพื่อเปิดการค้นหา Spotlight',
      'พิมพ์ Terminal แล้วกด Return (Enter) — หน้าต่างข้อความเล็กๆ จะเปิดขึ้นมา',
      'คลิกที่คำสั่งด้านล่างเพื่อเลือก คัดลอก (⌘C) วางลงใน Terminal (⌘V) แล้วกด Return',
    ],
    curlLabel: 'วิธี A — ใช้ได้กับ Mac ทุกเครื่องทันที (แนะนำสำหรับมือใหม่)',
    curlHint:
      'ดาวน์โหลดไฟล์ zip อย่างเป็นทางการของ Soundpad จาก GitHub ตรวจสอบลายนิ้วมือ SHA-256 และติดตั้ง Soundpad ลงในโฟลเดอร์ Applications ให้เลย ไม่ต้องติดตั้งอะไรเพิ่ม',
    viewScriptLink: 'อ่านสคริปต์ติดตั้งก่อนใช้งาน',
    brewLabel: 'วิธี B — ติดตั้งผ่าน Homebrew Cask',
    brewHint:
      'หากคุณใช้ Homebrew (ตัวจัดการแอปยอดนิยมบน Mac) อยู่แล้ว ให้รันคำสั่งนี้ใน Terminal โดย Homebrew จะตรวจสอบ SHA-256 โดยอัตโนมัติและติดตั้ง Soundpad ให้อย่างเรียบร้อย',
    brewNewSummary: 'ยังไม่มี Homebrew ใช่ไหม? คลิกที่นี่เพื่อดูวิธีติดตั้งในขั้นตอนเดียว',
    brewNewBody:
      'Homebrew คือตัวจัดการแอปฟรีและเชื่อถือได้สำหรับ macOS (brew.sh) หากต้องการติดตั้งก่อน ให้วางคำสั่งอย่างเป็นทางการด้านล่างลงใน Terminal กด Return แล้วพิมพ์รหัสผ่าน Mac ของคุณเมื่อระบบถาม (ตอนพิมพ์จะไม่เห็นตัวอักษรปรากฏ ซึ่งเป็นเรื่องปกติ) จากนั้นค่อยรันคำสั่ง Homebrew ของ Soundpad ด้านบน หรือใช้วิธี A ด้านบนได้เลย — ไม่ต้องติดตั้งอะไรล่วงหน้า!',
    viewCaskLink: 'ตรวจสอบสูตร Homebrew Cask',
    trustHeading: 'ปลอดภัยไหม? จะติดไวรัสหรือเปล่า?',
    trustPoints: [
      {
        label: 'ทำไม Apple ถึงแสดงคำเตือนกับไฟล์ .zip:',
        body: 'Apple คิดค่าธรรมเนียมจากนักพัฒนา $99/ปี สำหรับตรารับรองแอป (Notarization) แต่ Soundpad เป็นโปรเจกต์โอเพนซอร์สฟรี 100% ดังนั้น macOS จึงแสดงคำเตือนทั่วไปนี้กับแอปอิสระฟรีทุกตัว ไม่ใช่เพราะตรวจพบไวรัส',
      },
      {
        label: 'ตรวจสอบด้วยโปรแกรมสแกนไวรัสกว่า 66+ ตัว:',
        body: 'ทุกเวอร์ชันจะถูกสแกนอัตโนมัติด้วย ClamAV และ VirusTotal (พบ 0/66 รายการ) ก่อนเผยแพร่ พร้อมลิงก์รายงานแบบสาธารณะอยู่ใต้ปุ่มดาวน์โหลดโดยตรง',
      },
      {
        label: 'ตรวจสอบความปลอดภัย SHA-256 อัตโนมัติ:',
        body: 'ทั้งวิธี A และ Homebrew จะตรวจสอบลายนิ้วมือ SHA-256 อย่างเป็นทางการของไฟล์ทางคณิตศาสตร์ก่อนติดตั้ง หากมีข้อมูลเปลี่ยนไปแม้แต่ไบต์เดียว การติดตั้งจะหยุดลงทันที',
      },
      {
        label: 'เปิดเผยและอ่านได้ 100%:',
        body: 'ซอร์สโค้ดทั้งหมดของ Soundpad สคริปต์ install.sh สั้นๆ และสูตร Homebrew Cask เป็นไฟล์ข้อความธรรมดาบน GitHub ที่ทุกคนสามารถเปิดอ่านได้ก่อนรัน',
      },
    ],
    manualHeading: 'หรือดาวน์โหลดและติดตั้งไฟล์ .zip ด้วยตัวเอง',
  },
  sv: {
    easyHeading: 'Snabbaste sättet: installera med 1 kommando (utan varningsruta i macOS)',
    easySubtitle:
      'Aldrig använt Terminal förut? Inga problem — följ bara dessa 3 enkla steg. Det tar 30 sekunder och hoppar över macOS-varningen "Öppnades inte" helt.',
    terminalSteps: [
      'Tryck på ⌘ + mellanslag på tangentbordet för att öppna Spotlight.',
      'Skriv Terminal och tryck på Retur (Enter) — ett litet textfönster öppnas.',
      'Klicka på ett kommando nedan för att markera det, kopiera (⌘C), klistra in i Terminal (⌘V) och tryck på Retur.',
    ],
    curlLabel: 'Alternativ A — Fungerar direkt på alla Mac-datorer (rekommenderas för nybörjare)',
    curlHint:
      'Hämtar den officiella Soundpad-zipfilen från GitHub, kontrollerar dess SHA-256-fingeravtryck och installerar Soundpad i Program. Inget extra behövs.',
    viewScriptLink: 'Läs installationsskriptet först',
    brewLabel: 'Alternativ B — Installera via Homebrew Cask',
    brewHint:
      'Om du redan använder Homebrew (den populära apphanteraren för Mac) kör du bara det här kommandot i Terminal. Homebrew kontrollerar SHA-256 automatiskt och installerar Soundpad snyggt och rent.',
    brewNewSummary: 'Har du inte Homebrew än? Klicka här för 1-stegsinstallation',
    brewNewBody:
      'Homebrew är en kostnadsfri och pålitlig apphanterare för macOS (brew.sh). För att installera den först klistrar du in det officiella kommandot nedan i Terminal, trycker på Retur och anger ditt Mac-lösenord när du blir tillfrågad (inga tecken syns medan du skriver — det är helt normalt). Kör sedan Soundpad-kommandot för Homebrew ovan. Eller använd bara Alternativ A ovan — det kräver inget förinstallerat!',
    viewCaskLink: 'Granska Homebrew Cask-receptet',
    trustHeading: 'Är det här säkert? Kommer jag ladda ner ett virus?',
    trustPoints: [
      {
        label: 'Varför Apple visar en varning för .zip-filen:',
        body: 'Apple tar $99/år av utvecklare för en notariseringssymbol. Soundpad är ett 100% kostnadsfritt projekt med öppen källkod, så macOS visar den här allmänna varningen för varje gratis fristående app — inte för att något virus hittats.',
      },
      {
        label: 'Kontrollerad av 66+ antivirusmotorer:',
        body: 'Varje utgåva skannas automatiskt av ClamAV och VirusTotal (0/66 träffar) innan den publiceras, med en publik rapportlänk direkt under hämtningsknappen.',
      },
      {
        label: 'Automatisk SHA-256-säkerhetskontroll:',
        body: 'Både Alternativ A och Homebrew verifierar filens officiella SHA-256-fingeravtryck matematiskt före installation. Om ens en enda byte har ändrats avbryts installationen direkt.',
      },
      {
        label: '100% öppen och läsbar:',
        body: 'Hela källkoden för Soundpad, det korta skriptet install.sh och vår Homebrew Cask finns i klartext på GitHub så att vem som helst kan läsa dem innan de körs.',
      },
    ],
    manualHeading: 'Eller hämta och installera .zip-filen manuellt',
  },
  da: {
    easyHeading: 'Hurtigste metode: installér med 1 kommando (uden advarsel i macOS)',
    easySubtitle:
      'Aldrig brugt Terminal før? Intet problem — følg bare disse 3 nemme trin. Det tager 30 sekunder og springer helt over macOS-advarslen "Ikke åbnet".',
    terminalSteps: [
      'Tryk på ⌘ + mellemrum på tastaturet for at åbne Spotlight.',
      'Skriv Terminal og tryk på Retur (Enter) — der åbnes et lille tekstvindue.',
      'Klik på en kommando nedenfor for at markere den, kopiér den (⌘C), indsæt den i Terminal (⌘V), og tryk på Retur.',
    ],
    curlLabel: 'Mulighed A — Virker med det samme på enhver Mac (anbefales til begyndere)',
    curlHint:
      'Downloader den officielle Soundpad-zipfil fra GitHub, tjekker dens SHA-256-fingeraftryk og installerer Soundpad i Programmer. Intet ekstra kræves.',
    viewScriptLink: 'Læs installationsscriptet først',
    brewLabel: 'Mulighed B — Installér via Homebrew Cask',
    brewHint:
      'Hvis du allerede bruger Homebrew (den populære Mac-appstyring), skal du blot køre denne kommando i Terminal. Homebrew kontrollerer automatisk SHA-256 og installerer Soundpad rent og sikkert.',
    brewNewSummary: 'Har du ikke Homebrew endnu? Klik her for 1-trins opsætning',
    brewNewBody:
      'Homebrew er en gratis og betroet appstyring til macOS (brew.sh). For at installere den først indsætter du den officielle kommando nedenfor i Terminal, trykker på Retur og indtaster din Mac-adgangskode, når du bliver spurgt (tegnene forbliver usynlige, mens du skriver — det er helt normalt). Kør derefter Homebrew-kommandoen til Soundpad ovenfor. Eller brug bare Mulighed A ovenfor — den kræver intet forudinstalleret!',
    viewCaskLink: 'Gennemgå Homebrew Cask-opskriften',
    trustHeading: 'Er det her sikkert? Får jeg en virus?',
    trustPoints: [
      {
        label: 'Hvorfor Apple viser en advarsel på .zip-filen:',
        body: 'Apple opkræver $99/år fra udviklere for et notariseringscertifikat. Soundpad er et 100% gratis open source-projekt, så macOS viser den generelle advarsel for enhver gratis uafhængig app — ikke fordi der er fundet en virus.',
      },
      {
        label: 'Tjekket af 66+ antivirusmotorer:',
        body: 'Hver udgivelse scannes automatisk af ClamAV og VirusTotal (0/66 fund) før offentliggørelse, med et offentligt rapportlink lige under Download-knappen.',
      },
      {
        label: 'Automatisk SHA-256-sikkerhedstjek:',
        body: 'Både Mulighed A og Homebrew verificerer filens officielle SHA-256-fingeraftryk matematisk før installation. Hvis bare en enkelt byte er ændret, stopper installationen med det samme.',
      },
      {
        label: '100% åben og læsbar:',
        body: 'Hele kildekoden til Soundpad, det korte install.sh-script og vores Homebrew Cask ligger i ren tekst på GitHub, så alle kan læse dem før brug.',
      },
    ],
    manualHeading: 'Eller download og installér .zip-filen manuelt',
  },
  fi: {
    easyHeading: 'Nopein tapa: asenna yhdellä komennolla (ei macOS-varoitusikkunaa)',
    easySubtitle:
      'Etkö ole koskaan käyttänyt Terminal-sovellusta? Ei hätää — seuraa vain näitä 3 helppoa vaihetta. Se vie 30 sekuntia ja ohittaa macOS:n "Ei avattu" -varoituksen kokonaan.',
    terminalSteps: [
      'Paina näppäimistöltä ⌘ + välilyönti avataksesi Spotlight-haun.',
      'Kirjoita Terminal ja paina Return (Enter) — pieni teksti-ikkuna avautuu.',
      'Valitse jokin alla olevista komennoista klikkaamalla, kopioi se (⌘C), liitä Terminal-ikkunaan (⌘V) ja paina Return.',
    ],
    curlLabel: 'Vaihtoehto A — Toimii heti jokaisella Mac-tietokoneella (suositellaan aloittelijoille)',
    curlHint:
      'Lataa virallisen Soundpad-zip-paketin GitHub-palvelusta, tarkistaa sen SHA-256-tunnisteen ja asentaa Soundpad-sovelluksen Apit-kansioon. Mitään muuta ei tarvita.',
    viewScriptLink: 'Lue asennusskripti ensin',
    brewLabel: 'Vaihtoehto B — Asenna Homebrew Cask -paketilla',
    brewHint:
      'Jos käytät jo Homebrew-sovellustenhallintaa (suosittu työkalu Mac-käyttäjille), suorita tämä komento Terminal-ikkunassa. Homebrew tarkistaa SHA-256-tunnisteen automaattisesti ja asentaa Soundpad-sovelluksen siististi.',
    brewNewSummary: 'Eikö sinulla vielä ole Homebrew-työkalua? Klikkaa tästä 1 vaiheen asennukseen',
    brewNewBody:
      'Homebrew on ilmainen ja luotettu sovellustenhallinta macOS-järjestelmälle (brew.sh). Asentaaksesi sen ensin liitä alla oleva virallinen komento Terminal-ikkunaan, paina Return ja syötä Mac-salasanasi kysyttäessä (merkit eivät näy kirjoitettaessa — se on täysin normaalia). Suorita sitten yllä oleva Soundpad-asennuskomento Homebrew-työkalulla. Tai käytä suoraan Vaihtoehtoa A yllä — se ei vaadi mitään valmiiksi asennettua!',
    viewCaskLink: 'Tarkastele Homebrew Cask -reseptiä',
    trustHeading: 'Onko tämä turvallista? Lataanko viruksen?',
    trustPoints: [
      {
        label: 'Miksi Apple näyttää varoituksen .zip-tiedostosta:',
        body: 'Apple veloittaa kehittäjiltä $99/vuosi notarointimerkistä. Soundpad on 100% ilmainen avoimen lähdekoodin projekti, joten macOS näyttää tämän yleisen varoituksen kaikille ilmaisille itsenäisille sovelluksille — ei siksi, että se olisi löytänyt viruksen.',
      },
      {
        label: 'Yli 66+ virustorjuntamoottorin tarkistama:',
        body: 'Jokainen julkaisu tarkistetaan automaattisesti ClamAV- ja VirusTotal-palveluilla (0/66 havaintoa) ennen julkaisua, ja julkinen raporttilinkki löytyy suoraan latauspainikkeen alta.',
      },
      {
        label: 'Automaattinen SHA-256-turvatarkistus:',
        body: 'Sekä Vaihtoehto A että Homebrew tarkistavat tiedoston virallisen SHA-256-tunnisteen matemaattisesti ennen asennusta. Jos yksikin tavu on muuttunut, asennus keskeytyy välittömästi.',
      },
      {
        label: '100% avoin ja luettavissa:',
        body: 'Koko Soundpad-lähdekoodi, lyhyt install.sh-skripti sekä Homebrew Cask -määrittely ovat selkokielisenä tekstinä GitHub-palvelussa, jotta kuka tahansa voi tarkistaa ne ennen suorittamista.',
      },
    ],
    manualHeading: 'Tai lataa ja asenna .zip-tiedosto manuaalisesti',
  },
  hu: {
    easyHeading: 'Leggyorsabb mód: telepítés 1 paranccsal (macOS figyelmeztetés nélkül)',
    easySubtitle:
      'Még sosem használtad a Terminal alkalmazást? Semmi gond — csak kövesd ezt a 3 egyszerű lépést. Mindössze 30 másodperc, és teljesen kikerüli a macOS „Nem lett megnyitva” figyelmeztetését.',
    terminalSteps: [
      'Nyomd meg a ⌘ + Szóköz billentyűket a Spotlight kereső megnyitásához.',
      'Írd be, hogy Terminal, majd nyomd meg a Return (Enter) billentyűt — megnyílik egy kis szöveges ablak.',
      'Kattints az alábbi parancsok egyikére a kijelöléshez, másold ki (⌘C), illeszd be a Terminal ablakba (⌘V), majd nyomd meg a Return billentyűt.',
    ],
    curlLabel: 'A opció — Azonnal működik minden Mac gépen (kezdőknek ajánlott)',
    curlHint:
      'Letölti a hivatalos Soundpad zip fájlt a GitHub oldaláról, ellenőrzi a SHA-256 ujjlenyomatát, és telepíti a Soundpad alkalmazást az Alkalmazások mappába. Semmi extra nem kell hozzá.',
    viewScriptLink: 'Telepítő szkript megtekintése előre',
    brewLabel: 'B opció — Telepítés Homebrew Cask segítségével',
    brewHint:
      'Ha már használod a Homebrew eszközt (a népszerű Mac alkalmazáskezelőt), egyszerűen futtasd ezt a parancsot a Terminal ablakban. A Homebrew automatikusan ellenőrzi a SHA-256 értéket, és tisztán telepíti a Soundpad programot.',
    brewNewSummary: 'Még nincs telepítve a Homebrew? Kattints ide az 1 lépéses beállításhoz',
    brewNewBody:
      'A Homebrew egy ingyenes, megbízható alkalmazáskezelő macOS rendszerre (brew.sh). A telepítéséhez illeszd be az alábbi hivatalos parancsot a Terminal ablakba, nyomd meg a Return billentyűt, majd add meg a Mac jelszavadat, amikor kéri (gépelés közben nem látszanak a karakterek — ez teljesen normális). Ezután futtasd a fenti Soundpad Homebrew parancsot. Vagy egyszerűen használd a fenti A opciót — ahhoz semmi előre telepített eszköz nem kell!',
    viewCaskLink: 'Homebrew Cask recept megtekintése',
    trustHeading: 'Biztonságos ez? Nem töltök le vírust?',
    trustPoints: [
      {
        label: 'Miért jelenít meg figyelmeztetést az Apple a .zip fájlnál:',
        body: 'Az Apple évi $99 díjat kér a fejlesztőktől a közjegyzői hitelesítési jelvényért. A Soundpad egy 100%-ban ingyenes, nyílt forráskódú projekt, ezért a macOS minden ingyenes, független alkalmazásnál megmutatja ezt az általános figyelmeztetést — nem azért, mert vírust talált.',
      },
      {
        label: '66+ vírusirtó motorral ellenőrizve:',
        body: 'Minden kiadást automatikusan átvizsgál a ClamAV és a VirusTotal (0/66 találat) a közzététel előtt, a nyilvános jelentés linkje pedig közvetlenül a letöltés gomb alatt található.',
      },
      {
        label: 'Automatikus SHA-256 biztonsági ellenőrzés:',
        body: 'Mind az A opció, mind a Homebrew matematikailag ellenőrzi a fájl hivatalos SHA-256 ujjlenyomatát telepítés előtt. Ha akár egyetlen bájt is megváltozott, a telepítés azonnal leáll.',
      },
      {
        label: '100%-ban nyílt és olvasható:',
        body: 'A Soundpad teljes forráskódja, a rövid install.sh szkript és a Homebrew Cask is egyszerű szövegként elérhető a GitHub oldalán, így bárki elolvashatja őket futtatás előtt.',
      },
    ],
    manualHeading: 'Vagy töltsd le és telepítsd a .zip fájlt kézzel',
  },
  ro: {
    easyHeading: 'Cea mai rapidă metodă: instalează cu 1 comandă (fără fereastra de avertizare macOS)',
    easySubtitle:
      'Nu ai mai folosit Terminal până acum? Nicio problemă — urmează acești 3 pași simpli. Durează 30 de secunde și evită complet avertizarea macOS „Nu a fost deschis”.',
    terminalSteps: [
      'Apasă ⌘ + Spațiu pe tastatură pentru a deschide căutarea Spotlight.',
      'Tastează Terminal și apasă Return (Enter) — se va deschide o mică fereastră de text.',
      'Fă clic pe o comandă de mai jos pentru a o selecta, copiaz-o (⌘C), lipește-o în Terminal (⌘V) și apasă Return.',
    ],
    curlLabel: 'Opțiunea A — Funcționează imediat pe orice Mac (recomandată pentru începători)',
    curlHint:
      'Descarcă arhiva zip oficială Soundpad de pe GitHub, îi verifică amprenta SHA-256 și instalează Soundpad în Aplicații. Nu ai nevoie de nimic în plus.',
    viewScriptLink: 'Citește mai întâi scriptul de instalare',
    brewLabel: 'Opțiunea B — Instalează prin Homebrew Cask',
    brewHint:
      'Dacă folosești deja Homebrew (popularul manager de aplicații pentru Mac), rulează această comandă în Terminal. Homebrew verifică automat SHA-256 și instalează Soundpad curat.',
    brewNewSummary: 'Nu ai încă Homebrew? Fă clic aici pentru configurare într-un singur pas',
    brewNewBody:
      'Homebrew este un manager de aplicații gratuit și de încredere pentru macOS (brew.sh). Pentru a-l instala mai întâi, lipește comanda oficială de mai jos în Terminal, apasă Return și introdu parola de Mac când ți se cere (caracterele rămân invizibile în timp ce tastezi — este complet normal). Apoi rulează comanda Homebrew pentru Soundpad de mai sus. Sau folosește pur și simplu Opțiunea A de mai sus — nu necesită nimic preinstalat!',
    viewCaskLink: 'Inspectează rețeta Homebrew Cask',
    trustHeading: 'Este sigur? Risc să descarc un virus?',
    trustPoints: [
      {
        label: 'De ce afișează Apple o avertizare pentru fișierul .zip:',
        body: 'Apple le percepe dezvoltatorilor $99/an pentru certificatul de notarizare. Soundpad este un proiect 100% gratuit și open-source, așa că macOS afișează această avertizare generică pentru orice aplicație independentă gratuită — nu pentru că a detectat un virus.',
      },
      {
        label: 'Verificat cu peste 66+ motoare antivirus:',
        body: 'Fiecare versiune este scanată automat cu ClamAV și VirusTotal (0/66 detecții) înainte de publicare, iar linkul către raportul public se află chiar sub butonul de descărcare.',
      },
      {
        label: 'Verificare automată de securitate SHA-256:',
        body: 'Atât Opțiunea A, cât și Homebrew verifică matematic amprenta oficială SHA-256 a fișierului înainte de instalare. Dacă a fost modificat chiar și un singur octet, instalarea se oprește imediat.',
      },
      {
        label: '100% deschis și ușor de citit:',
        body: 'Întregul cod sursă al Soundpad, scurtul script install.sh și rețeta Homebrew Cask sunt în text simplu pe GitHub, astfel încât oricine le poate citi înainte de rulare.',
      },
    ],
    manualHeading: 'Sau descarcă și instalează manual fișierul .zip',
  },
  el: {
    easyHeading: 'Ο πιο γρήγορος τρόπος: εγκατάσταση με 1 εντολή (χωρίς προειδοποίηση του macOS)',
    easySubtitle:
      'Δεν έχετε χρησιμοποιήσει ποτέ το Terminal; Κανένα πρόβλημα — απλώς ακολουθήστε αυτά τα 3 απλά βήματα. Παίρνει 30 δευτερόλεπτα και παρακάμπτει εντελώς την προειδοποίηση «Δεν ανοίχτηκε» του macOS.',
    terminalSteps: [
      'Πατήστε ⌘ + Space στο πληκτρολόγιό σας για να ανοίξετε την αναζήτηση Spotlight.',
      'Πληκτρολογήστε Terminal και πατήστε Return (Enter) — θα ανοίξει ένα μικρό παράθυρο κειμένου.',
      'Κάντε κλικ σε μία από τις παρακάτω εντολές για να την επιλέξετε, αντιγράψτε την (⌘C), επικολλήστε την στο Terminal (⌘V) και πατήστε Return.',
    ],
    curlLabel: 'Επιλογή A — Λειτουργεί αμέσως σε κάθε Mac (προτείνεται για αρχάριους)',
    curlHint:
      'Κατεβάζει το επίσημο αρχείο zip του Soundpad από το GitHub, επαληθεύει το αποτύπωμα SHA-256 και εγκαθιστά το Soundpad στον φάκελο Εφαρμογές. Δεν χρειάζεται τίποτα επιπλέον.',
    viewScriptLink: 'Διαβάστε πρώτα το σενάριο εγκατάστασης',
    brewLabel: 'Επιλογή B — Εγκατάσταση μέσω Homebrew Cask',
    brewHint:
      'Αν χρησιμοποιείτε ήδη το Homebrew (τον δημοφιλή διαχειριστή εφαρμογών για Mac), εκτελέστε αυτή την εντολή στο Terminal. Το Homebrew ελέγχει αυτόματα το SHA-256 και εγκαθιστά καθαρά το Soundpad.',
    brewNewSummary: 'Δεν έχετε ακόμη το Homebrew; Κάντε κλικ εδώ για ρύθμιση σε 1 βήμα',
    brewNewBody:
      'Το Homebrew είναι ένας δωρεάν και αξιόπιστος διαχειριστής εφαρμογών για macOS (brew.sh). Για να το εγκαταστήσετε πρώτα, επικολλήστε την επίσημη εντολή παρακάτω στο Terminal, πατήστε Return και πληκτρολογήστε τον κωδικό του Mac σας όταν ζητηθεί (οι χαρακτήρες δεν φαίνονται καθώς πληκτρολογείτε — αυτό είναι απολύτως φυσιολογικό). Έπειτα εκτελέστε την παραπάνω εντολή Homebrew για το Soundpad. Ή απλώς χρησιμοποιήστε την Επιλογή A παραπάνω — δεν απαιτεί τίποτα προεγκατεστημένο!',
    viewCaskLink: 'Επιθεωρήστε τη συνταγή Homebrew Cask',
    trustHeading: 'Είναι ασφαλές; Υπάρχει κίνδυνος να κατεβάσω ιό;',
    trustPoints: [
      {
        label: 'Γιατί η Apple εμφανίζει προειδοποίηση για το αρχείο .zip:',
        body: 'Η Apple χρεώνει τους προγραμματιστές $99/έτος για τη σήμανση πιστοποίησης (notarization). Το Soundpad είναι ένα 100% δωρεάν έργο ανοιχτού κώδικα, οπότε το macOS εμφανίζει αυτή τη γενική προειδοποίηση για κάθε δωρεάν ανεξάρτητη εφαρμογή — όχι επειδή εντόπισε ιό.',
      },
      {
        label: 'Ελεγμένο από 66+ μηχανές antivirus:',
        body: 'Κάθε έκδοση σαρώνεται αυτόματα από ClamAV και VirusTotal (0/66 ανιχνεύσεις) πριν από τη δημοσίευση, με δημόσιο σύνδεσμο αναφοράς ακριβώς κάτω από το κουμπί λήψης.',
      },
      {
        label: 'Αυτόματος έλεγχος ασφαλείας SHA-256:',
        body: 'Τόσο η Επιλογή A όσο και το Homebrew επαληθεύουν μαθηματικά το επίσημο αποτύπωμα SHA-256 του αρχείου πριν από την εγκατάσταση. Αν έχει αλλοιωθεί έστω και ένα byte, η εγκατάσταση σταματά αμέσως.',
      },
      {
        label: '100% ανοιχτό και ευανάγνωστο:',
        body: 'Ολόκληρος ο πηγαίος κώδικας του Soundpad, το σύντομο σενάριο install.sh και το Homebrew Cask βρίσκονται σε απλό κείμενο στο GitHub, ώστε να μπορεί ο καθένας να τα διαβάσει πριν τα εκτελέσει.',
      },
    ],
    manualHeading: 'Ή κατεβάστε και εγκαταστήστε χειροκίνητα το αρχείο .zip',
  },
  bg: {
    easyHeading: 'Най-бързият начин: инсталиране с 1 команда (без предупреждение от macOS)',
    easySubtitle:
      'Никога не сте ползвали Terminal? Няма проблем — просто следвайте тези 3 лесни стъпки. Отнема 30 секунди и напълно заобикаля предупреждението „Не е отворено“ на macOS.',
    terminalSteps: [
      'Натиснете ⌘ + Space на клавиатурата си, за да отворите търсенето Spotlight.',
      'Напишете Terminal и натиснете Return (Enter) — ще се отвори малък текстов прозорец.',
      'Кликнете върху някоя от командите по-долу, за да я маркирате, копирайте я (⌘C), поставете я в Terminal (⌘V) и натиснете Return.',
    ],
    curlLabel: 'Вариант A — Работи веднага на всеки Mac (препоръчва се за начинаещи)',
    curlHint:
      'Изтегля официалния zip файл на Soundpad от GitHub, проверява неговия SHA-256 отпечатък и инсталира Soundpad в Приложения. Не е нужно нищо допълнително.',
    viewScriptLink: 'Прочетете първо инсталационния скрипт',
    brewLabel: 'Вариант B — Инсталиране чрез Homebrew Cask',
    brewHint:
      'Ако вече използвате Homebrew (популярния мениджър на приложения за Mac), просто изпълнете тази команда в Terminal. Homebrew автоматично проверява SHA-256 и инсталира Soundpad чисто.',
    brewNewSummary: 'Още нямате Homebrew? Кликнете тук за инсталиране в 1 стъпка',
    brewNewBody:
      'Homebrew е безплатен и надежден мениджър на приложения за macOS (brew.sh). За да го инсталирате първо, поставете официалната команда по-долу в Terminal, натиснете Return и въведете паролата на вашия Mac, когато системата я поиска (символите остават невидими, докато пишете — това е напълно нормално). След това изпълнете горната Homebrew команда за Soundpad. Или просто използвайте Вариант A по-горе — не изисква нищо предварително инсталирано!',
    viewCaskLink: 'Разгледайте рецептата за Homebrew Cask',
    trustHeading: 'Безопасно ли е? Няма ли да изтегля вирус?',
    trustPoints: [
      {
        label: 'Защо Apple показва предупреждение за .zip файла:',
        body: 'Apple таксува разработчиците по $99/година за значка за нотаризация. Soundpad е 100% безплатен проект с отворен код, затова macOS показва това общо предупреждение за всяко безплатно независимо приложение — не защото е открил вирус.',
      },
      {
        label: 'Проверено от 66+ антивирусни програми:',
        body: 'Всяка версия се сканира автоматично от ClamAV и VirusTotal (0/66 засечени заплахи) преди публикуване, а връзката към публичния отчет е точно под бутона за изтегляне.',
      },
      {
        label: 'Автоматична SHA-256 проверка за сигурност:',
        body: 'И Вариант A, и Homebrew математически проверяват официалния SHA-256 отпечатък на файла преди инсталиране. Ако е променен дори един-единствен байт, инсталацията спира веднага.',
      },
      {
        label: '100% отворено и четливо:',
        body: 'Целият изходен код на Soundpad, краткият скрипт install.sh и Homebrew Cask са публикувани като обикновен текст в GitHub, така че всеки може да ги прочете преди стартиране.',
      },
    ],
    manualHeading: 'Или изтеглете и инсталирайте .zip файла ръчно',
  },
};
