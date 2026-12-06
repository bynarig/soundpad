import type { InstallGuideCopy } from './types';

export const INSTALL_GUIDE_BATCH2: Record<string, InstallGuideCopy> = {
  'pt-br': {
    easyHeading: 'Jeito mais rápido: instale com 1 comando (sem aviso do macOS)',
    easySubtitle:
      'Nunca usou o Terminal antes? Sem problema — são só 3 passos simples. Leva 30 segundos e pula completamente o aviso "Não Aberto" do macOS.',
    terminalSteps: [
      'Pressione ⌘ + Espaço no teclado para abrir a busca do Spotlight.',
      'Digite Terminal e aperte Return (Enter) — vai abrir uma pequena janela de texto.',
      'Clique em um comando abaixo para selecioná-lo, copie (⌘C), cole no Terminal (⌘V) e aperte Return.',
    ],
    curlLabel: 'Opção A — Funciona na hora em qualquer Mac (recomendado para iniciantes)',
    curlHint:
      'Baixa o arquivo zip oficial do Soundpad direto do GitHub, verifica a assinatura SHA-256 e instala o Soundpad na pasta Aplicativos. Não precisa instalar mais nada.',
    viewScriptLink: 'Ler o script de instalação primeiro',
    brewLabel: 'Opção B — Instalar via Homebrew Cask',
    brewHint:
      'Se você já usa o Homebrew (o famoso gerenciador de apps do Mac), execute este comando no Terminal. O Homebrew verifica o SHA-256 automaticamente e instala o Soundpad sem complicação.',
    brewNewSummary: 'Ainda não tem o Homebrew? Clique aqui para instalar em 1 passo',
    brewNewBody:
      'O Homebrew é um gerenciador de aplicativos gratuito e confiável para macOS (brew.sh). Para instalá-lo primeiro, cole o comando oficial abaixo no Terminal, aperte Return e digite a senha do seu Mac quando solicitado (os caracteres não aparecem enquanto você digita — isso é normal). Depois, execute o comando Homebrew do Soundpad acima. Ou use direto a Opção A acima — ela não exige nada pré-instalado!',
    viewCaskLink: 'Ver a receita do Homebrew Cask',
    trustHeading: 'É seguro? Não tem risco de baixar vírus?',
    trustPoints: [
      {
        label: 'Por que a Apple mostra um aviso no arquivo .zip:',
        body: 'A Apple cobra $99/ano dos desenvolvedores por um selo de notarização. O Soundpad é um projeto 100% gratuito e de código aberto, então o macOS exibe esse aviso genérico para todo app independente gratuito — não porque encontrou algum vírus.',
      },
      {
        label: 'Verificado por mais de 66 mecanismos de antivírus:',
        body: 'Cada versão passa automaticamente pelo ClamAV e pelo VirusTotal (0/66 detecções) antes de ser publicada, com um link público para o relatório logo abaixo do botão de download.',
      },
      {
        label: 'Verificação automática de segurança SHA-256:',
        body: 'Tanto a Opção A quanto o Homebrew validam matematicamente a impressão digital SHA-256 oficial do arquivo antes de instalar. Se um único byte tiver sido alterado, a instalação para na hora.',
      },
      {
        label: '100% aberto e transparente:',
        body: 'Todo o código-fonte do Soundpad, o pequeno script install.sh e o Homebrew Cask estão em texto simples no GitHub para qualquer pessoa ler antes de executar.',
      },
    ],
    manualHeading: 'Ou baixe e instale o .zip manualmente',
  },

  'pt-pt': {
    easyHeading: 'Forma mais rápida: instale com 1 comando (sem aviso do macOS)',
    easySubtitle:
      'Nunca usou o Terminal antes? Não faz mal — basta seguir estes 3 passos simples. Demora 30 segundos e evita por completo o aviso "Não Aberto" do macOS.',
    terminalSteps: [
      'Prima ⌘ + Espaço no teclado para abrir a pesquisa do Spotlight.',
      'Escreva Terminal e prima Return (Enter) — vai abrir uma pequena janela de texto.',
      'Clique num comando abaixo para o selecionar, copie-o (⌘C), cole-o no Terminal (⌘V) e prima Return.',
    ],
    curlLabel: 'Opção A — Funciona de imediato em qualquer Mac (recomendado para principiantes)',
    curlHint:
      'Descarrega o ficheiro zip oficial do Soundpad a partir do GitHub, valida a impressão digital SHA-256 e instala o Soundpad em Aplicações. Não precisa de mais nada.',
    viewScriptLink: 'Ler primeiro o script de instalação',
    brewLabel: 'Opção B — Instalar através de Homebrew Cask',
    brewHint:
      'Se já utiliza o Homebrew (o popular gestor de aplicações para Mac), execute este comando no Terminal. O Homebrew verifica o SHA-256 automaticamente e instala o Soundpad de forma limpa.',
    brewNewSummary: 'Ainda não tem o Homebrew? Clique aqui para o configurar em 1 passo',
    brewNewBody:
      'O Homebrew é um gestor de aplicações gratuito e fiável para macOS (brew.sh). Para o instalar primeiro, cole o comando oficial abaixo no Terminal, prima Return e introduza a palavra-passe do seu Mac quando lhe for pedida (os caracteres ficam invisíveis enquanto escreve — é normal). Depois, execute o comando do Soundpad para o Homebrew acima. Ou utilize simplesmente a Opção A acima — não requer nada pré-instalado!',
    viewCaskLink: 'Inspecionar a receita do Homebrew Cask',
    trustHeading: 'É seguro? Posso apanhar algum vírus?',
    trustPoints: [
      {
        label: 'Porque é que a Apple mostra um aviso no ficheiro .zip:',
        body: 'A Apple cobra $99/ano aos programadores por um selo de notarização. O Soundpad é um projeto 100% gratuito e de código aberto, pelo que o macOS mostra esse aviso genérico em todas as aplicações independentes gratuitas — não por ter detetado um vírus.',
      },
      {
        label: 'Analisado por mais de 66 motores de antivírus:',
        body: 'Cada versão é verificada automaticamente pelo ClamAV e pelo VirusTotal (0/66 deteções) antes de ser publicada, com uma ligação pública para o relatório logo abaixo do botão de transferência.',
      },
      {
        label: 'Verificação automática de segurança SHA-256:',
        body: 'Tanto a Opção A como o Homebrew verificam matematicamente a impressão digital SHA-256 oficial do ficheiro antes da instalação. Se um único byte tiver sido alterado, a instalação é interrompida de imediato.',
      },
      {
        label: '100% aberto e legível:',
        body: 'Todo o código-fonte do Soundpad, o pequeno script install.sh e o Homebrew Cask estão disponíveis em texto simples no GitHub para qualquer pessoa ler antes de executar.',
      },
    ],
    manualHeading: 'Ou descarregue e instale o .zip manualmente',
  },

  nl: {
    easyHeading: 'Snelste manier: installeer met 1 commando (zonder macOS-waarschuwing)',
    easySubtitle:
      'Nog nooit Terminal gebruikt? Geen probleem — volg gewoon deze 3 korte stappen. Het kost 30 seconden en slaat de macOS-melding "Niet geopend" volledig over.',
    terminalSteps: [
      'Druk op ⌘ + Spatie op je toetsenbord om Spotlight te openen.',
      'Typ Terminal en druk op Return (Enter) — er opent een klein tekstvenster.',
      'Klik op een commando hieronder om het te selecteren, kopieer het (⌘C), plak het in Terminal (⌘V) en druk op Return.',
    ],
    curlLabel: 'Optie A — Werkt direct op elke Mac (aanbevolen voor beginners)',
    curlHint:
      'Downloadt het officiële Soundpad-zipbestand van GitHub, controleert de SHA-256-vingerafdruk en zet Soundpad in Programma’s. Je hebt verder niets nodig.',
    viewScriptLink: 'Bekijk eerst het installatiescript',
    brewLabel: 'Optie B — Installeren via Homebrew Cask',
    brewHint:
      'Gebruik je Homebrew (de populaire app-beheerder voor Mac) al? Voer dit commando dan uit in Terminal. Homebrew controleert SHA-256 automatisch en installeert Soundpad netjes.',
    brewNewSummary: 'Heb je nog geen Homebrew? Klik hier voor installatie in 1 stap',
    brewNewBody:
      'Homebrew is een gratis, betrouwbare app-beheerder voor macOS (brew.sh). Om het eerst te installeren, plak je het officiële commando hieronder in Terminal, druk je op Return en typ je je Mac-wachtwoord wanneer daarom wordt gevraagd (je ziet geen tekens tijdens het typen — dat hoort zo). Voer daarna het Soundpad-commando voor Homebrew hierboven uit. Of kies gewoon Optie A hierboven — daarvoor hoeft niets vooraf geïnstalleerd te zijn!',
    viewCaskLink: 'Bekijk het Homebrew Cask-recept',
    trustHeading: 'Is dit veilig? Haal ik geen virus binnen?',
    trustPoints: [
      {
        label: 'Waarom Apple een waarschuwing toont bij het .zip-bestand:',
        body: 'Apple vraagt ontwikkelaars $99/jaar voor een notarisatiekeurmerk. Soundpad is een 100% gratis open-sourceproject, dus macOS toont die standaardwaarschuwing bij elke gratis onafhankelijke app — niet omdat er een virus is gevonden.',
      },
      {
        label: 'Gecontroleerd door 66+ antivirusscanners:',
        body: 'Elke release wordt vóór publicatie automatisch gescand door ClamAV en VirusTotal (0/66 meldingen), met een openbare link naar het rapport direct onder de downloadknop.',
      },
      {
        label: 'Automatische SHA-256-beveiligingscontrole:',
        body: 'Zowel Optie A als Homebrew controleert vóór de installatie wiskundig de officiële SHA-256-vingerafdruk van het bestand. Als er ook maar één byte is gewijzigd, stopt de installatie meteen.',
      },
      {
        label: '100% open en leesbaar:',
        body: 'De volledige broncode van Soundpad, het korte install.sh-script en de Homebrew Cask staan als gewone tekst op GitHub, zodat iedereen ze eerst kan bekijken.',
      },
    ],
    manualHeading: 'Of download en installeer het .zip-bestand handmatig',
  },

  tr: {
    easyHeading: 'En hızlı yol: 1 komutla kurun (macOS uyarı penceresi çıkmadan)',
    easySubtitle:
      'Daha önce hiç Terminal kullanmadınız mı? Hiç sorun değil — sadece bu 3 adımı takip edin. 30 saniye sürer ve macOS "Açılamadı" uyarısını tamamen atlar.',
    terminalSteps: [
      'Spotlight aramasını açmak için klavyenizde ⌘ + Boşluk tuşlarına basın.',
      'Terminal yazıp Return (Enter) tuşuna basın — küçük bir metin penceresi açılacak.',
      'Aşağıdaki bir komuta tıklayıp seçin, kopyalayın (⌘C), Terminal penceresine yapıştırın (⌘V) ve Return tuşuna basın.',
    ],
    curlLabel: 'Seçenek A — Her Mac üzerinde hemen çalışır (yeni başlayanlar için önerilir)',
    curlHint:
      'Resmi Soundpad zip dosyasını GitHub üzerinden indirir, SHA-256 parmak izini doğrular ve Soundpad uygulamasını Uygulamalar klasörüne kurar. Ekstra hiçbir şey gerekmez.',
    viewScriptLink: 'Önce kurulum betiğini incele',
    brewLabel: 'Seçenek B — Homebrew Cask ile kur',
    brewHint:
      'Homebrew (popüler Mac uygulama yöneticisi) kullanıyorsanız bu komutu Terminal içinde çalıştırın. Homebrew, SHA-256 doğrulamasını otomatik yapar ve Soundpad uygulamasını temizce kurar.',
    brewNewSummary: 'Henüz Homebrew kurulu değil mi? 1 adımlık kurulum için buraya tıklayın',
    brewNewBody:
      'Homebrew, macOS için ücretsiz ve güvenilir bir uygulama yöneticisidir (brew.sh). Önce onu kurmak için aşağıdaki resmi komutu Terminal penceresine yapıştırıp Return tuşuna basın ve istendiğinde Mac parolanızı girin (yazarken karakterler görünmez — bu tamamen normaldir). Ardından yukarıdaki Soundpad Homebrew komutunu çalıştırın. Ya da doğrudan yukarıdaki Seçenek A yolunu kullanın — önceden kurulu hiçbir şey gerektirmez!',
    viewCaskLink: 'Homebrew Cask tarifini incele',
    trustHeading: 'Bu güvenli mi? Virüs indirir miyim?',
    trustPoints: [
      {
        label: 'Apple neden .zip dosyasında uyarı gösteriyor:',
        body: 'Apple, noter onayı rozeti için geliştiricilerden yıllık $99 ücret alır. Soundpad %100 ücretsiz ve açık kaynaklı bir projedir; bu yüzden macOS, virüs bulduğu için değil, her ücretsiz bağımsız uygulamada gösterdiği genel uyarıyı gösterir.',
      },
      {
        label: '66+ antivirüs motoruyla tarandı:',
        body: 'Her sürüm yayınlanmadan önce ClamAV ve VirusTotal (0/66 tespit) ile otomatik olarak taranır; herkese açık rapor bağlantısı doğrudan İndir düğmesinin altında yer alır.',
      },
      {
        label: 'Otomatik SHA-256 güvenlik kontrolü:',
        body: 'Hem Seçenek A hem de Homebrew, kurulumdan önce dosyanın resmi SHA-256 parmak izini matematiksel olarak doğrular. Tek bir bayt bile değiştirilmişse kurulum anında durur.',
      },
      {
        label: '%100 açık ve okunabilir:',
        body: 'Soundpad kaynak kodunun tamamı, kısa install.sh betiği ve Homebrew Cask dosyası GitHub üzerinde düz metin olarak durur; çalıştırmadan önce herkes okuyabilir.',
      },
    ],
    manualHeading: 'Veya .zip dosyasını indirip elle kurun',
  },

  ru: {
    easyHeading: 'Самый быстрый способ: установка одной командой (без предупреждения macOS)',
    easySubtitle:
      'Никогда не пользовались Terminal? Ничего страшного — просто выполните 3 простых шага. Это займёт 30 секунд и полностью обойдёт предупреждение macOS «Не открыто».',
    terminalSteps: [
      'Нажмите ⌘ + Пробел на клавиатуре, чтобы открыть поиск Spotlight.',
      'Введите Terminal и нажмите Return (Enter) — откроется небольшое текстовое окно.',
      'Нажмите на команду ниже, чтобы выделить её, скопируйте (⌘C), вставьте в Terminal (⌘V) и нажмите Return.',
    ],
    curlLabel: 'Вариант A — Сразу работает на любом Mac (рекомендуется для новичков)',
    curlHint:
      'Скачивает официальный zip-архив Soundpad с GitHub, проверяет его контрольную сумму SHA-256 и устанавливает Soundpad в «Программы». Ничего дополнительного не требуется.',
    viewScriptLink: 'Сначала посмотреть скрипт установки',
    brewLabel: 'Вариант B — Установка через Homebrew Cask',
    brewHint:
      'Если вы уже пользуетесь Homebrew (популярным менеджером приложений для Mac), выполните эту команду в Terminal. Homebrew сам проверит SHA-256 и аккуратно установит Soundpad.',
    brewNewSummary: 'Ещё нет Homebrew? Нажмите здесь для установки в 1 шаг',
    brewNewBody:
      'Homebrew — это бесплатный и проверенный менеджер приложений для macOS (brew.sh). Чтобы установить его, вставьте официальную команду ниже в Terminal, нажмите Return и введите пароль от вашего Mac по запросу (при вводе символы не отображаются — это нормально). Затем выполните команду Homebrew для Soundpad выше. Или просто выберите Вариант A — для него вообще ничего не нужно ставить заранее!',
    viewCaskLink: 'Посмотреть рецепт Homebrew Cask',
    trustHeading: 'Это безопасно? Я не скачаю вирус?',
    trustPoints: [
      {
        label: 'Почему Apple показывает предупреждение для .zip-файла:',
        body: 'Apple берёт с разработчиков $99 в год за значок нотаризации. Soundpad — полностью бесплатный проект с открытым исходным кодом, поэтому macOS показывает это стандартное предупреждение для любого бесплатного независимого приложения, а не потому, что нашла вирус.',
      },
      {
        label: 'Проверено более чем 66 антивирусами:',
        body: 'Каждый релиз перед публикацией автоматически сканируется через ClamAV и VirusTotal (0/66 обнаружений), а ссылка на публичный отчёт находится прямо под кнопкой скачивания.',
      },
      {
        label: 'Автоматическая проверка безопасности SHA-256:',
        body: 'И Вариант A, и Homebrew перед установкой математически сверяют официальный отпечаток SHA-256 файла. Если изменён хотя бы один байт, установка мгновенно остановится.',
      },
      {
        label: '100% открыто и прозрачно:',
        body: 'Весь исходный код Soundpad, короткий скрипт install.sh и рецепт Homebrew Cask лежат в открытом виде на GitHub — их может прочитать любой желающий перед запуском.',
      },
    ],
    manualHeading: 'Или скачайте и установите .zip вручную',
  },

  ja: {
    easyHeading: 'いちばん簡単な方法：コマンド1つでインストール（macOSの警告なし）',
    easySubtitle:
      'Terminalを使ったことがなくても大丈夫です。たった3ステップ、30秒で完了し、macOSの「開けません」警告も表示されません。',
    terminalSteps: [
      'キーボードで ⌘ + Space を押して、Spotlight検索を開きます。',
      '「Terminal」と入力して Return（Enter）キーを押すと、小さな文字入力ウィンドウが開きます。',
      '下のコマンドをクリックして選択し、コピー（⌘C）してTerminalに貼り付け（⌘V）、Returnキーを押します。',
    ],
    curlLabel: '方法A — どのMacでも今すぐ使える（初心者におすすめ）',
    curlHint:
      'GitHubから公式のSoundpadのzipをダウンロードし、SHA-256のフィンガープリントを検証してから「アプリケーション」フォルダにSoundpadをインストールします。事前の準備は不要です。',
    viewScriptLink: '先にインストールスクリプトの中身を見る',
    brewLabel: '方法B — Homebrew Cask でインストール',
    brewHint:
      '定番のMac用アプリ管理ツール「Homebrew」をすでにお使いなら、このコマンドをTerminalで実行するだけです。Homebrewが自動でSHA-256を検証し、Soundpadをきれいにインストールします。',
    brewNewSummary: 'Homebrewをまだお持ちでないですか？1ステップで導入する方法はこちら',
    brewNewBody:
      'Homebrewは無料で信頼されているmacOS向けのアプリ管理ツール（brew.sh）です。先に導入するには、下の公式コマンドをTerminalに貼り付けてReturnを押し、求められたらMacのパスワードを入力してください（入力中に文字は表示されませんが正常です）。その後、上のSoundpad用Homebrewコマンドを実行します。事前準備がいらない上の方法Aをそのまま使うのも簡単です！',
    viewCaskLink: 'Homebrew Cask のレシピを確認する',
    trustHeading: '本当に安全ですか？ウイルスが入っていませんか？',
    trustPoints: [
      {
        label: 'Appleが .zip ファイルに警告を出す理由：',
        body: 'Appleは公証バッジの取得に年間$99の開発者料金を課しています。Soundpadは完全無料のオープンソースプロジェクトのため、ウイルスが見つかったからではなく、無料の個人開発アプリ全般に出る一般的な警告をmacOSが表示しているだけです。',
      },
      {
        label: '66種類以上のウイルス対策エンジンで検査済み：',
        body: 'すべてのリリースは公開前にClamAVとVirusTotal（検出数 0/66）で自動スキャンされており、ダウンロードボタンのすぐ下に公開レポートへのリンクがあります。',
      },
      {
        label: 'SHA-256による自動セキュリティ検証：',
        body: '方法AもHomebrewも、インストール前にファイルの公式SHA-256フィンガープリントを数学的に照合します。1バイトでも改ざんされていれば、インストールは即座に中止されます。',
      },
      {
        label: '100%オープンで中身を確認可能：',
        body: 'Soundpadの全ソースコード、短いinstall.shスクリプト、そしてHomebrew CaskはすべてGitHub上で平文公開されており、実行前に誰でも確認できます。',
      },
    ],
    manualHeading: 'または .zip を手動でダウンロードしてインストール',
  },

  ko: {
    easyHeading: '가장 빠른 방법: 명령어 1개로 설치하기 (macOS 경고 팝업 없음)',
    easySubtitle:
      'Terminal을 처음 써보셔도 괜찮아요. 딱 3단계만 따라 하면 30초 만에 끝나고, macOS의 "열 수 없음" 경고도 완전히 건너뛸 수 있어요.',
    terminalSteps: [
      '키보드에서 ⌘ + Space를 눌러 Spotlight 검색을 여세요.',
      'Terminal을 입력하고 Return(Enter) 키를 누르면 작은 텍스트 창이 열려요.',
      '아래 명령어를 클릭해 선택한 뒤 복사(⌘C)하고, Terminal에 붙여넣고(⌘V) Return 키를 누르세요.',
    ],
    curlLabel: '방법 A — 모든 Mac에서 바로 작동 (초보자 추천)',
    curlHint:
      'GitHub에서 공식 Soundpad zip 파일을 내려받고 SHA-256 지문을 검증한 뒤, 응용 프로그램 폴더에 Soundpad를 설치해요. 따로 준비할 것이 전혀 없어요.',
    viewScriptLink: '설치 스크립트 먼저 읽어보기',
    brewLabel: '방법 B — Homebrew Cask로 설치',
    brewHint:
      '이미 Homebrew(인기 Mac 앱 관리자)를 쓰고 있다면 Terminal에서 이 명령어를 실행하세요. Homebrew가 자동으로 SHA-256을 확인하고 Soundpad를 깔끔하게 설치해 줘요.',
    brewNewSummary: '아직 Homebrew가 없나요? 여기를 눌러 1단계로 설치하기',
    brewNewBody:
      'Homebrew는 믿고 쓸 수 있는 무료 macOS 앱 관리자(brew.sh)예요. 먼저 설치하려면 아래 공식 명령어를 Terminal에 붙여넣고 Return을 누른 뒤, 요청 시 Mac 비밀번호를 입력하세요(입력하는 동안 글자가 보이지 않지만 정상이에요). 그다음 위의 Soundpad용 Homebrew 명령어를 실행하면 됩니다. 미리 설치할 것이 필요 없는 위의 방법 A를 바로 쓰셔도 좋아요!',
    viewCaskLink: 'Homebrew Cask 레시피 살펴보기',
    trustHeading: '안전한가요? 바이러스에 걸리지는 않을까요?',
    trustPoints: [
      {
        label: 'Apple이 .zip 파일에 경고를 띄우는 이유:',
        body: 'Apple은 공증 배지를 받으려면 개발자에게 매년 $99를 요구해요. Soundpad는 100% 무료 오픈소스 프로젝트이기 때문에, 바이러스가 발견되어서가 아니라 모든 무료 독립 앱에 표시되는 일반 경고가 macOS에 뜨는 거예요.',
      },
      {
        label: '66개 이상의 백신 엔진으로 검사 완료:',
        body: '모든 릴리스는 배포 전 ClamAV와 VirusTotal(0/66 탐지)로 자동 검사되며, 다운로드 버튼 바로 아래에서 공개 리포트 링크를 확인할 수 있어요.',
      },
      {
        label: '자동 SHA-256 보안 검증:',
        body: '방법 A와 Homebrew 모두 설치 전에 파일의 공식 SHA-256 지문을 수학적으로 확인해요. 단 1바이트라도 바뀌었다면 설치가 즉시 중단돼요.',
      },
      {
        label: '100% 공개 및 투명한 코드:',
        body: 'Soundpad의 전체 소스 코드, 짧은 install.sh 스크립트, 그리고 Homebrew Cask 모두 GitHub에 일반 텍스트로 공개되어 있어 실행 전에 누구나 직접 읽어볼 수 있어요.',
      },
    ],
    manualHeading: '또는 .zip 파일을 직접 내려받아 수동 설치',
  },

  'zh-hans': {
    easyHeading: '最快方式：1 条命令完成安装（无 macOS 警告弹窗）',
    easySubtitle:
      '没用过 Terminal？完全没关系——跟着这 3 个简单步骤走就行。只需 30 秒，就能彻底跳过 macOS 的“无法打开”提示。',
    terminalSteps: [
      '按下键盘上的 ⌘ + 空格键，打开 Spotlight 搜索。',
      '输入 Terminal 并按 Return（回车键），此时会打开一个小文字窗口。',
      '点击下方任意一条命令选中它，复制（⌘C）后粘贴到 Terminal（⌘V），再按 Return 即可。',
    ],
    curlLabel: '方式 A — 每台 Mac 都能直接用（推荐新手）',
    curlHint:
      '从 GitHub 下载官方 Soundpad 压缩包，校验其 SHA-256 指纹，并将 Soundpad 安装到“应用程序”中。无需提前安装任何工具。',
    viewScriptLink: '先查看安装脚本内容',
    brewLabel: '方式 B — 通过 Homebrew Cask 安装',
    brewHint:
      '如果你已经在用 Homebrew（广受欢迎的 Mac 应用管理工具），只需在 Terminal 运行这条命令即可。Homebrew 会自动校验 SHA-256 并干净地安装 Soundpad。',
    brewNewSummary: '还没有安装 Homebrew？点击这里一步搞定',
    brewNewBody:
      'Homebrew 是一款免费、值得信赖的 macOS 应用管理工具（brew.sh）。要安装它，只需把下方官方命令粘贴到 Terminal，按 Return，并在提示时输入你的 Mac 密码（输入时屏幕上不会显示字符，这是正常现象）。完成后再运行上方的 Soundpad Homebrew 命令即可。或者直接使用上面的方式 A——无需预装任何东西！',
    viewCaskLink: '查看 Homebrew Cask 配方',
    trustHeading: '这安全吗？会不会下载到病毒？',
    trustPoints: [
      {
        label: '为什么 Apple 会对 .zip 文件弹出警告：',
        body: 'Apple 每年向开发者收取 $99 的公证徽章费用。Soundpad 是 100% 免费的开源项目，所以 macOS 会像对待所有免费独立应用一样显示通用提示，并不是检测到了病毒。',
      },
      {
        label: '通过 66+ 款杀毒引擎检测：',
        body: '每个版本在发布前都会由 ClamAV 和 VirusTotal 自动扫描（0/66 检出），下载按钮下方就附有公开检测报告链接。',
      },
      {
        label: '自动 SHA-256 安全校验：',
        body: '方式 A 和 Homebrew 在安装前都会用数学方式核对文件的官方 SHA-256 指纹。哪怕只有一个字节被改动，安装都会立即中止。',
      },
      {
        label: '100% 开源且可读：',
        body: 'Soundpad 的全部源代码、简短的 install.sh 脚本以及 Homebrew Cask 都以纯文本形式公开在 GitHub 上，任何人运行前都可以先审阅。',
      },
    ],
    manualHeading: '或者手动下载并安装 .zip',
  },
};
