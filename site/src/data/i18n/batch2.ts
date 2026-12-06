import type { LandingCopy } from './types';

export const BATCH2: Record<string, LandingCopy> = {
  'pt-br': {
    title: 'Soundpad para Mac – Soundboard Grátis para Discord, Zoom e Jogos',
    description:
      'Soundpad é um soundboard gratuito e de código aberto para Mac. Toque sons no Discord, Zoom, Teams e jogos com atalhos de teclado usando o microfone virtual integrado.',
    keywords:
      'soundboard para mac, soundpad mac, soundpad para mac, soundboard discord mac, mesa de som mac, microfone virtual mac, efeitos sonoros discord, atalhos de teclado, soundboard grátis mac',
    ogImageAlt: 'Soundpad para Mac: soundboard gratuito para Discord, Zoom, Teams e jogos',
    softwareDescription:
      'Soundboard gratuito e de código aberto para Mac. Toque sons no Discord, Zoom, Microsoft Teams e jogos com atalhos globais, através de um microfone virtual integrado, e ouça você mesmo ao vivo.',
    nav: {
      features: 'Recursos',
      guides: 'Guias',
      faq: 'Perguntas',
      languageLabel: 'Idioma',
    },
    hero: {
      iconAlt: 'Ícone do aplicativo soundboard Soundpad para Mac',
      h1: 'Soundpad para Mac',
      lead: 'Um soundboard gratuito para Mac. Toque sons no Discord, Zoom, Teams e jogos — e ouça também nos seus fones — com um único atalho.',
      downloadPrefix: 'Baixar',
      metaMacOS: 'macOS 26 ou posterior',
      metaArch: 'Apple Silicon e Intel',
      metaOpenSource: 'Código aberto',
      scanLink: 'Verificado contra vírus antes de cada lançamento',
      keyAirhorn: 'buzina',
      keyApplause: 'aplausos',
      heroShotAlt:
        'Janela do Soundpad no modo de ícones: sons exibidos como capas de álbum com seus atalhos, barra lateral de playlists e controles de reprodução tocando uma faixa',
    },
    sections: {
      features: 'Recursos',
      screenshots: 'Capturas de tela',
      install: 'Instalação',
      guides: 'Guias',
      faq: 'Perguntas frequentes',
    },
    features: [
      {
        title: 'Atalhos globais',
        description: 'Defina um atalho para cada som. Funciona em segundo plano, até no meio da partida.',
      },
      {
        title: 'Microfone virtual integrado',
        description: 'Outros aplicativos ouvem o Soundpad direto. Nada extra para instalar.',
      },
      {
        title: 'Sua voz junto',
        description: 'Seu microfone real é mixado com os sons — com proteção automática contra eco.',
      },
      {
        title: 'Dois volumes',
        description: 'Ajuste separadamente o volume para você e para quem está na chamada.',
      },
      {
        title: 'Playlists',
        description: 'Arraste uma pasta do Finder para criar uma playlist, ou solte arquivos em qualquer lista.',
      },
      {
        title: 'Ícones ou lista',
        description: 'Veja seus sons como capas grandes de álbum ou em lista compacta, igual ao Finder.',
      },
      {
        title: 'Ordene e filtre',
        description: 'Por nome, duração ou data de adição. Encontre o som certo em um segundo.',
      },
      {
        title: 'Controles de reprodução',
        description: 'Pause, avance na barra, pule ±10 s, repita um som ou toque uma playlist inteira.',
      },
      {
        title: 'Quase qualquer formato',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF e CAF. Mesmo mixes de uma hora continuam leves.',
      },
      {
        title: '40 idiomas',
        description: 'Segue automaticamente o idioma do seu Mac.',
      },
      {
        title: 'Baixe por links',
        description: 'Opcional: cole um link do YouTube, SoundCloud ou Spotify para adicionar o áudio.',
      },
      {
        title: 'Atualizações em segundo plano',
        description: 'Novas versões baixam sozinhas. Você decide quando reiniciar.',
      },
      {
        title: 'Privacidade total',
        description: 'Sem conta, sem anúncios, sem rastreamento. Gratuito e de código aberto.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad no modo de lista com controles de ordenação e filtro, atalhos e durações',
      listCaption: 'Modo de lista com ordenação e filtros',
      settingsAlt: 'Ajustes do Soundpad: alto-falantes, microfone virtual, mixagem de microfone e opções de reprodução',
      settingsCaption: 'Ajustes',
    },
    install: {
      steps: [
        {
          title: 'Baixe e descompacte',
          body: 'Baixe o zip mais recente do Soundpad no GitHub Releases e arraste o Soundpad para Aplicativos.',
        },
        {
          title: 'Autorize uma vez',
          body: 'Na primeira abertura, o macOS avisa que “Soundpad” não foi aberto. Clique em Concluído, vá em Ajustes do Sistema → Privacidade e Segurança e clique em Abrir Mesmo Assim.',
        },
        {
          title: 'Instale o microfone virtual',
          body: 'Clique em Instalar no aviso laranja dentro do Soundpad. O macOS pedirá sua senha uma única vez.',
        },
        {
          title: 'Selecione no app de voz',
          body: 'Escolha Soundpad Virtual Mic como microfone no Discord, Zoom, Teams ou no seu jogo.',
        },
      ],
      tipLabel: 'Dica:',
      tipBody:
        'se os sons cortarem ou ficarem baixos para os outros, desative a supressão de ruído do app de voz (no Discord ela se chama Krisp).',
    },
    faqs: [
      {
        question: 'Meus amigos não ouvem os sons.',
        answer:
          'Confira se o microfone do seu app de voz está definido como Soundpad Virtual Mic e se o controle 🎙 no Soundpad não está no zero nem silenciado.',
      },
      {
        question: 'Eles ouvem os sons, mas não a minha voz.',
        answer:
          'Nos Ajustes, defina Mixar meu microfone para o seu microfone real e permita o acesso em Ajustes do Sistema → Privacidade e Segurança → Microfone.',
      },
      {
        question: 'Já uso BlackHole ou Loopback.',
        answer:
          'Eles funcionam juntos sem conflito. O Soundpad nunca toma o lugar do BlackHole sozinho. Se preferir enviar o áudio para o BlackHole, selecione-o em Ajustes → Microfone virtual.',
      },
      {
        question: 'De onde vêm as capas dos sons?',
        answer:
          'Da imagem embutida no próprio arquivo de áudio ou de um arquivo cover.jpg ou folder.jpg na mesma pasta. Sons sem capa recebem um bloco colorido.',
      },
      {
        question: 'Um atalho não funciona.',
        answer: 'Outro aplicativo já pode estar usando essa combinação. Escolha outro atalho.',
      },
      {
        question: 'O aplicativo coleta algum dado?',
        answer:
          'Não. Sem contas, sem anúncios, sem telemetria. Ele só acessa a internet para verificar atualizações, e você pode desativar isso.',
      },
      {
        question: 'Como funcionam as atualizações?',
        answer:
          'Sempre que o Soundpad abre, ele verifica se há uma versão nova e faz o download em segundo plano. Quando ficar pronto, aparece o botão Reiniciar para atualizar — nada muda até você clicar. Sem internet? Ele tenta de novo na próxima vez. Você pode desativar isso em Ajustes → Atualizações.',
      },
      {
        question: 'É seguro? Passa por verificação de vírus?',
        answer:
          'Cada versão é analisada automaticamente no GitHub antes de ser publicada, com o ClamAV e os mecanismos antivírus do VirusTotal. Qualquer detecção bloqueia o lançamento. Os resultados, o link para o relatório completo do VirusTotal e o checksum SHA-256 do zip ficam no rodapé das notas de cada versão. Além disso, o Soundpad é open source, então qualquer pessoa pode inspecionar o código.',
      },
      {
        question: 'Como faço para desinstalar?',
        answer:
          'Abra Ajustes → Soundpad Virtual Mic → Gerenciar → Desinstalar e depois arraste o Soundpad de Aplicativos para o Lixo.',
      },
      {
        question: 'Prefere usar o Terminal na primeira abertura?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Gratuito e de código aberto sob a',
      mitLicense: 'Licença MIT',
      createdBy: 'Criado por bynarig e Claude.',
      virtualMicPrefix: 'Microfone virtual baseado no',
      byExistential: 'da Existential Audio.',
      reportIssue: 'Relatar um problema',
      languagesHeading: 'Idiomas',
    },
  },

  'pt-pt': {
    title: 'Soundpad para Mac – Soundboard Gratuito para Discord, Zoom e Jogos',
    description:
      'O Soundpad é um soundboard gratuito e de código aberto para Mac. Reproduza sons no Discord, Zoom, Teams e jogos com atalhos de teclado através de um microfone virtual integrado.',
    keywords:
      'soundboard para mac, soundpad mac, soundpad para mac, mesa de sons mac, soundboard discord mac, microfone virtual mac, efeitos sonoros, atalhos de teclado, soundboard gratuito mac',
    ogImageAlt: 'Soundpad para Mac: soundboard gratuito para Discord, Zoom, Teams e jogos',
    softwareDescription:
      'Soundboard gratuito e de código aberto para Mac. Reproduza sons no Discord, Zoom, Microsoft Teams e jogos com atalhos globais, através de um microfone virtual integrado, ouvindo-os também nos seus auscultadores.',
    nav: {
      features: 'Funcionalidades',
      guides: 'Guias',
      faq: 'Perguntas',
      languageLabel: 'Idioma',
    },
    hero: {
      iconAlt: 'Ícone da aplicação de soundboard Soundpad para Mac',
      h1: 'Soundpad para Mac',
      lead: 'Um soundboard gratuito para Mac. Reproduza sons no Discord, Zoom, Teams e jogos — e oiça-os também — com apenas uma tecla.',
      downloadPrefix: 'Transferir',
      metaMacOS: 'macOS 26 ou posterior',
      metaArch: 'Apple Silicon e Intel',
      metaOpenSource: 'Código aberto',
      scanLink: 'Verificado contra vírus antes de cada versão',
      keyAirhorn: 'buzina',
      keyApplause: 'aplausos',
      heroShotAlt:
        'Janela do Soundpad em vista de ícones: sons apresentados como capas de álbum com os respetivos atalhos, barra lateral de listas de reprodução e barra do leitor a reproduzir uma faixa',
    },
    sections: {
      features: 'Funcionalidades',
      screenshots: 'Capturas de ecrã',
      install: 'Instalação',
      guides: 'Guias',
      faq: 'Perguntas frequentes',
    },
    features: [
      {
        title: 'Atalhos globais',
        description: 'Atribua um atalho a cada som. Funciona em segundo plano, mesmo durante um jogo.',
      },
      {
        title: 'Microfone virtual integrado',
        description: 'As outras aplicações ouvem o Soundpad diretamente. Sem software adicional para instalar.',
      },
      {
        title: 'A sua voz incluída',
        description: 'O seu microfone real é misturado com os sons — com proteção automática contra eco.',
      },
      {
        title: 'Dois controlos de volume',
        description: 'Defina em separado o volume para si e para todos os outros na chamada.',
      },
      {
        title: 'Listas de reprodução',
        description: 'Arraste uma pasta do Finder para criar uma lista ou largue ficheiros em qualquer lista.',
      },
      {
        title: 'Ícones ou lista',
        description: 'Explore os sons como capas de álbum grandes ou numa lista compacta, tal como no Finder.',
      },
      {
        title: 'Ordenar e filtrar',
        description: 'Por nome, duração ou data de adição. Encontre o som certo num instante.',
      },
      {
        title: 'Controlos do leitor',
        description: 'Pausa, procura na faixa, avanço/recuo de ±10 s, repetição de um som ou reprodução de toda a lista.',
      },
      {
        title: 'Quase todos os formatos',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF e CAF. Até misturas de uma hora permanecem leves.',
      },
      {
        title: '40 idiomas',
        description: 'Acompanha automaticamente o idioma do seu Mac.',
      },
      {
        title: 'Transferir a partir de ligações',
        description: 'Opcional: cole uma ligação do YouTube, SoundCloud ou Spotify para adicionar o áudio.',
      },
      {
        title: 'Atualizações em segundo plano',
        description: 'As novas versões são transferidas automaticamente. Decide quando quer reiniciar.',
      },
      {
        title: 'Privado',
        description: 'Sem contas, sem anúncios, sem rastreio. Gratuito e de código aberto.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad em vista de lista com controlos de ordenação e filtragem, atalhos e durações',
      listCaption: 'Vista de lista com ordenação e filtros',
      settingsAlt: 'Definições do Soundpad: altifalantes, microfone virtual, mistura de microfone e opções de reprodução',
      settingsCaption: 'Definições',
    },
    install: {
      steps: [
        {
          title: 'Transferir e descomprimir',
          body: 'Obtenha o ficheiro zip mais recente do Soundpad no GitHub Releases e arraste o Soundpad para Aplicações.',
        },
        {
          title: 'Permitir uma vez',
          body: 'Na primeira execução, o macOS apresenta “Soundpad” Não Foi Aberto. Clique em OK, abra Definições do Sistema → Privacidade e Segurança e clique em Abrir mesmo assim.',
        },
        {
          title: 'Instalar o microfone virtual',
          body: 'Clique em Instalar na faixa laranja dentro do Soundpad. O macOS pede a sua palavra-passe uma única vez.',
        },
        {
          title: 'Escolher na aplicação de voz',
          body: 'Selecione Soundpad Virtual Mic como microfone no Discord, Zoom, Teams ou no seu jogo.',
        },
      ],
      tipLabel: 'Dica:',
      tipBody:
        'se os sons ficarem cortados ou demasiado baixos para os outros, desative a supressão de ruído na aplicação de voz (no Discord chama-se Krisp).',
    },
    faqs: [
      {
        question: 'Os meus amigos não ouvem os sons.',
        answer:
          'Verifique se o microfone da aplicação de voz está definido como Soundpad Virtual Mic e se o controlo 🎙 no Soundpad não está a zero nem sem som.',
      },
      {
        question: 'Ouvem os sons, mas não ouvem a minha voz.',
        answer:
          'Nas Definições, selecione o seu microfone real em Misturar o meu microfone e autorize o acesso em Definições do Sistema → Privacidade e Segurança → Microfone.',
      },
      {
        question: 'Já utilizo o BlackHole ou o Loopback.',
        answer:
          'Funcionam lado a lado sem problemas. O Soundpad nunca assume o controlo do BlackHole por iniciativa própria. Se preferir encaminhar o áudio para o BlackHole, selecione-o em Definições → Microfone virtual.',
      },
      {
        question: 'De onde vêm as capas dos álbuns?',
        answer:
          'Da imagem guardada no próprio ficheiro de música ou de um ficheiro cover.jpg ou folder.jpg na mesma pasta. Os sons sem imagem recebem um mosaico colorido.',
      },
      {
        question: 'Um atalho não funciona.',
        answer: 'Outra aplicação poderá já estar a utilizar essa combinação. Escolha outra.',
      },
      {
        question: 'A aplicação recolhe dados?',
        answer:
          'Não. Sem contas, sem anúncios, sem analítica. Só acede à internet para verificar atualizações, opção que pode desativar.',
      },
      {
        question: 'Como funcionam as atualizações?',
        answer:
          'Sempre que o Soundpad inicia, verifica se existe uma nova versão e transfere-a em segundo plano. Quando estiver pronta, surge o botão Reiniciar para atualizar e nada muda até clicar nele. Sem ligação? Tenta novamente da próxima vez. Pode desativar isto em Definições → Atualizações.',
      },
      {
        question: 'É seguro? É verificado contra vírus?',
        answer:
          'Cada versão é analisada automaticamente no GitHub antes da publicação com o ClamAV e os motores antivírus do VirusTotal. Qualquer deteção interrompe o lançamento. Os resultados, a ligação para o relatório completo do VirusTotal e a soma de verificação SHA-256 do zip estão no final das notas de cada versão. Além disso, o Soundpad é de código aberto, pelo que qualquer pessoa pode consultar o código.',
      },
      {
        question: 'Como posso desinstalar?',
        answer:
          'Abra Definições → Soundpad Virtual Mic → Gerir → Desinstalar e, em seguida, arraste o Soundpad de Aplicações para o Lixo.',
      },
      {
        question: 'Prefere o Terminal para a primeira execução?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Gratuito e de código aberto sob a',
      mitLicense: 'Licença MIT',
      createdBy: 'Criado por bynarig e Claude.',
      virtualMicPrefix: 'Microfone virtual desenvolvido a partir do',
      byExistential: 'da Existential Audio.',
      reportIssue: 'Reportar um problema',
      languagesHeading: 'Idiomas',
    },
  },

  nl: {
    title: 'Soundpad voor Mac – Gratis Soundboard voor Discord, Zoom & Games',
    description:
      'Soundpad is een gratis open-source soundboard voor Mac. Speel geluiden af in Discord, Zoom, Teams en games met sneltoetsen via een ingebouwde virtuele microfoon.',
    keywords:
      'soundboard voor mac, mac soundboard, soundpad mac, discord soundboard mac, virtuele microfoon mac, geluidseffecten, sneltoetsen, gratis soundboard mac',
    ogImageAlt: 'Soundpad voor Mac: gratis soundboard voor Discord, Zoom, Teams en games',
    softwareDescription:
      'Gratis open-source soundboard voor Mac. Speel geluiden af in Discord, Zoom, Microsoft Teams en games met globale sneltoetsen via een ingebouwde virtuele microfoon, terwijl je ze zelf ook hoort.',
    nav: {
      features: 'Functies',
      guides: 'Handleidingen',
      faq: 'Veelgestelde vragen',
      languageLabel: 'Taal',
    },
    hero: {
      iconAlt: 'App-icoon van Soundpad soundboard voor Mac',
      h1: 'Soundpad voor Mac',
      lead: 'Een gratis soundboard voor Mac. Speel geluiden af in Discord, Zoom, Teams en games — en hoor ze zelf ook — met één druk op de toets.',
      downloadPrefix: 'Download',
      metaMacOS: 'macOS 26 of nieuwer',
      metaArch: 'Apple Silicon en Intel',
      metaOpenSource: 'Open source',
      scanLink: 'Gescand op virussen vóór elke release',
      keyAirhorn: 'luchthoorn',
      keyApplause: 'applaus',
      heroShotAlt:
        'Soundpad-venster in symboolweergave: geluiden als albumhoezen met hun sneltoetsen, een afspeellijst-zijbalk en de spelerbalk die een nummer afspeelt',
    },
    sections: {
      features: 'Functies',
      screenshots: 'Schermafbeeldingen',
      install: 'Installeren',
      guides: 'Handleidingen',
      faq: 'Vragen',
    },
    features: [
      {
        title: 'Globale sneltoetsen',
        description: 'Geef elk geluid een eigen sneltoets. Werkt op de achtergrond, zelfs midden in een game.',
      },
      {
        title: 'Ingebouwde virtuele microfoon',
        description: 'Andere apps horen Soundpad direct. Geen extra software nodig.',
      },
      {
        title: 'Inclusief jouw stem',
        description: 'Je echte microfoon wordt met de geluiden gemixt — met automatische anti-echobescherming.',
      },
      {
        title: 'Twee volumes',
        description: 'Stel apart in hoe luid het klinkt voor jou en voor iedereen in het gesprek.',
      },
      {
        title: 'Afspeellijsten',
        description: 'Sleep een map vanuit Finder om een afspeellijst te maken, of sleep bestanden naar een lijst.',
      },
      {
        title: 'Symbolen of lijst',
        description: 'Blader door geluiden als grote albumhoezen of een compacte lijst, net als in Finder.',
      },
      {
        title: 'Sorteren en filteren',
        description: 'Op naam, duur of toevoegdatum. Vind het juiste geluid binnen een seconde.',
      },
      {
        title: 'Afspeelbediening',
        description: 'Pauzeren, spoelen, ±10 s springen, één geluid herhalen of een hele lijst afspelen.',
      },
      {
        title: 'Vrijwel elk formaat',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF en CAF. Zelfs mixen van een uur blijven licht.',
      },
      {
        title: '40 talen',
        description: 'Volgt automatisch de taal van je Mac.',
      },
      {
        title: 'Downloaden via links',
        description: 'Optioneel: plak een YouTube-, SoundCloud- of Spotify-link om de audio toe te voegen.',
      },
      {
        title: 'Updates op de achtergrond',
        description: 'Nieuwe versies worden vanzelf gedownload. Jij kiest wanneer je herstart.',
      },
      {
        title: 'Privacyvriendelijk',
        description: 'Geen accounts, geen advertenties, geen tracking. Gratis en open source.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad in lijstweergave met sorteer- en filteropties, sneltoetsen en speelduur',
      listCaption: 'Lijstweergave met sorteren en filters',
      settingsAlt: 'Soundpad-instellingen: luidsprekers, virtuele microfoon, microfoonmix en afspeelopties',
      settingsCaption: 'Instellingen',
    },
    install: {
      steps: [
        {
          title: 'Downloaden en uitpakken',
          body: 'Download het nieuwste Soundpad-zipbestand via GitHub Releases en sleep Soundpad naar Apps.',
        },
        {
          title: 'Eenmalig toestaan',
          body: 'Bij de eerste keer openen meldt macOS “Soundpad” niet geopend. Klik op Gereed, ga naar Systeeminstellingen → Privacy en beveiliging en klik op Open toch.',
        },
        {
          title: 'Virtuele microfoon installeren',
          body: 'Klik op Installeren in de oranje balk in Soundpad. macOS vraagt één keer om je wachtwoord.',
        },
        {
          title: 'Kies hem in je chat-app',
          body: 'Selecteer Soundpad Virtual Mic als microfoon in Discord, Zoom, Teams of je game.',
        },
      ],
      tipLabel: 'Tip:',
      tipBody:
        'vallen geluiden weg of klinken ze zacht bij anderen? Zet dan de ruisonderdrukking van je chat-app uit (in Discord heet dit Krisp).',
    },
    faqs: [
      {
        question: 'Mijn vrienden horen de geluiden niet.',
        answer:
          'Controleer of de microfoon in je chat-app op Soundpad Virtual Mic staat en of de 🎙-schuifregelaar in Soundpad niet op nul of gedempt staat.',
      },
      {
        question: 'Ze horen wel de geluiden, maar mijn stem niet.',
        answer:
          'Kies in Instellingen je echte microfoon bij Mijn microfoon meemixen en geef microfoontoegang via Systeeminstellingen → Privacy en beveiliging → Microfoon.',
      },
      {
        question: 'Ik gebruik al BlackHole of Loopback.',
        answer:
          'Ze werken probleemloos naast elkaar. Soundpad neemt BlackHole nooit uit zichzelf over. Wil je liever via BlackHole routeren? Kies dat dan bij Instellingen → Virtuele microfoon.',
      },
      {
        question: 'Waar komen de albumhoezen vandaan?',
        answer:
          'Uit de afbeelding in het audiobestand zelf, of uit een cover.jpg of folder.jpg in dezelfde map. Geluiden zonder hoes krijgen een gekleurde tegel.',
      },
      {
        question: 'Een sneltoets werkt niet.',
        answer: 'Een andere app gebruikt die toetscombinatie mogelijk al. Kies een andere combinatie.',
      },
      {
        question: 'Verzamelt de app gegevens?',
        answer:
          'Nee. Geen accounts, geen advertenties, geen analytics. De app maakt alleen verbinding om op updates te controleren, en dat kun je uitschakelen.',
      },
      {
        question: 'Hoe werken updates?',
        answer:
          'Elke keer dat Soundpad opstart, controleert het op een nieuwe versie en downloadt die op de achtergrond. Zodra de update klaarstaat verschijnt een knop Herstart om bij te werken, en er verandert niets totdat je daarop klikt. Offline? Dan probeert de app het de volgende keer opnieuw. Je kunt dit uitzetten via Instellingen → Updates.',
      },
      {
        question: 'Is het veilig? Wordt het op virussen gecontroleerd?',
        answer:
          'Elke release wordt vóór publicatie automatisch op GitHub gescand met ClamAV en de antivirusscanners van VirusTotal. Bij een detectie wordt de release gestopt. De resultaten, een link naar het volledige VirusTotal-rapport en de SHA-256-checksum van de zip staan onderaan de release-opmerkingen. Soundpad is bovendien open source, dus iedereen kan de broncode inzien.',
      },
      {
        question: 'Hoe verwijder ik Soundpad?',
        answer:
          'Open Instellingen → Soundpad Virtual Mic → Beheren → Verwijderen en sleep Soundpad daarna vanuit Apps naar de Prullenmand.',
      },
      {
        question: 'Liever via Terminal bij de eerste start?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Gratis en open source onder de',
      mitLicense: 'MIT-licentie',
      createdBy: 'Gemaakt door bynarig en Claude.',
      virtualMicPrefix: 'Virtuele microfoon gebouwd op',
      byExistential: 'van Existential Audio.',
      reportIssue: 'Probleem melden',
      languagesHeading: 'Talen',
    },
  },

  tr: {
    title: 'Mac için Soundpad – Discord, Zoom ve Oyunlar için Ücretsiz Soundboard',
    description:
      'Soundpad, Mac için ücretsiz ve açık kaynaklı bir soundboard uygulamasıdır. Dahili sanal mikrofon ve kısayollarla Discord, Zoom, Teams ve oyunlarda ses efektleri çalın.',
    keywords:
      'mac için soundboard, soundpad mac, mac soundboard, discord soundboard mac, sanal mikrofon mac, ses efektleri, klavye kısayolları, ücretsiz soundboard mac, ses tahtası mac',
    ogImageAlt: 'Mac için Soundpad: Discord, Zoom, Teams ve oyunlar için ücretsiz soundboard',
    softwareDescription:
      'Mac için ücretsiz ve açık kaynaklı soundboard. Dahili sanal mikrofon üzerinden genel kısayollarla Discord, Zoom, Microsoft Teams ve oyunlara ses gönderin ve aynı anda kendiniz de duyun.',
    nav: {
      features: 'Özellikler',
      guides: 'Rehberler',
      faq: 'SSS',
      languageLabel: 'Dil',
    },
    hero: {
      iconAlt: 'Mac için Soundpad soundboard uygulama simgesi',
      h1: 'Mac için Soundpad',
      lead: 'Mac için ücretsiz bir soundboard. Tek bir tuşa basarak Discord, Zoom, Teams ve oyunlara ses gönderin — ve aynı anda kendiniz de duyun.',
      downloadPrefix: 'İndir',
      metaMacOS: 'macOS 26 veya üzeri',
      metaArch: 'Apple Silicon ve Intel',
      metaOpenSource: 'Açık kaynak',
      scanLink: 'Her sürümden önce virüs taramasından geçer',
      keyAirhorn: 'havalı korna',
      keyApplause: 'alkış',
      heroShotAlt:
        'Simge görünümünde Soundpad penceresi: kısayollarıyla birlikte albüm kapağı olarak gösterilen sesler, çalma listesi kenar çubuğu ve bir parçayı oynatan oynatıcı çubuğu',
    },
    sections: {
      features: 'Özellikler',
      screenshots: 'Ekran görüntüleri',
      install: 'Kurulum',
      guides: 'Rehberler',
      faq: 'Sorular',
    },
    features: [
      {
        title: 'Genel kısayollar',
        description: 'Her sese bir kısayol atayın. Oyun ortasında bile arka planda sorunsuz çalışır.',
      },
      {
        title: 'Dahili sanal mikrofon',
        description: 'Diğer uygulamalar Soundpad sesini doğrudan alır. Ekstra yazılım kurmanıza gerek yok.',
      },
      {
        title: 'Kendi sesiniz de dahil',
        description: 'Gerçek mikrofonunuz seslerle birlikte mikslenir — otomatik yankı önleme korumasıyla.',
      },
      {
        title: 'İki ayrı ses seviyesi',
        description: 'Sizin duyduğunuz ses ile karşı tarafın duyduğu sesi ayrı ayrı ayarlayın.',
      },
      {
        title: 'Çalma listeleri',
        description: 'Finder’dan bir klasörü sürükleyip çalma listesine dönüştürün ya da dosyaları doğrudan listeye bırakın.',
      },
      {
        title: 'Simge veya liste görünümü',
        description: 'Seslere tıpkı Finder’daki gibi büyük albüm kapakları veya kompakt liste halinde göz atın.',
      },
      {
        title: 'Sıralama ve filtreleme',
        description: 'Ada, süreye veya eklenme tarihine göre sıralayın. Aradığınız sesi saniyesinde bulun.',
      },
      {
        title: 'Oynatıcı kontrolleri',
        description: 'Duraklatın, ileri-geri sarın, ±10 sn atlayın, tek bir sesi yineleyin veya tüm listeyi çalın.',
      },
      {
        title: 'Neredeyse her format',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF ve CAF. Bir saatlik miksler bile hafif kalır.',
      },
      {
        title: '40 dil',
        description: 'Mac’inizin diline otomatik olarak uyum sağlar.',
      },
      {
        title: 'Bağlantıdan ses indirme',
        description: 'İsteğe bağlı: YouTube, SoundCloud veya Spotify bağlantısı yapıştırıp sesini ekleyin.',
      },
      {
        title: 'Arka planda güncellemeler',
        description: 'Yeni sürümler kendiliğinden indirilir. Ne zaman yeniden başlatacağınıza siz karar verirsiniz.',
      },
      {
        title: 'Gizlilik odaklı',
        description: 'Hesap yok, reklam yok, takip yok. Ücretsiz ve açık kaynaklı.',
      },
    ],
    screenshots: {
      listAlt: 'Sıralama ve filtreleme kontrolleri, kısayollar ve sürelerle liste görünümünde Soundpad',
      listCaption: 'Sıralama ve filtrelerle liste görünümü',
      settingsAlt: 'Soundpad Ayarları: hoparlörler, sanal mikrofon, mikrofon miksi ve oynatma seçenekleri',
      settingsCaption: 'Ayarlar',
    },
    install: {
      steps: [
        {
          title: 'İndirin ve arşivden çıkarın',
          body: 'GitHub Releases sayfasından en güncel Soundpad zip dosyasını indirin ve Soundpad’i Uygulamalar klasörüne sürükleyin.',
        },
        {
          title: 'Bir kez izin verin',
          body: 'İlk açılışta macOS “Soundpad” Açılmadı uyarısı gösterir. Bitti’ye tıklayın, ardından Sistem Ayarları → Gizlilik ve Güvenlik bölümüne gidip Yine de Aç’a tıklayın.',
        },
        {
          title: 'Sanal mikrofonu kurun',
          body: 'Soundpad içindeki turuncu şeritte Yükle’ye tıklayın. macOS sizden yalnızca bir kez parolanızı ister.',
        },
        {
          title: 'Sohbet uygulamanızda seçin',
          body: 'Discord, Zoom, Teams veya oyununuzda mikrofon olarak Soundpad Virtual Mic’i seçin.',
        },
      ],
      tipLabel: 'İpucu:',
      tipBody:
        'sesler karşı tarafa kesik veya kısık gidiyorsa sohbet uygulamanızdaki gürültü engellemeyi kapatın (Discord’da adı Krisp’tir).',
    },
    faqs: [
      {
        question: 'Arkadaşlarım sesleri duymuyor.',
        answer:
          'Sohbet uygulamanızda mikrofonun Soundpad Virtual Mic olarak seçili olduğundan ve Soundpad içindeki 🎙 kaydırıcısının sıfırda veya sessizde olmadığından emin olun.',
      },
      {
        question: 'Ses efektlerini duyuyorlar ama benim sesimi duymuyorlar.',
        answer:
          'Ayarlar’da Mikrofonumu miksle seçeneğini gerçek mikrofonunuza ayarlayın ve Sistem Ayarları → Gizlilik ve Güvenlik → Mikrofon üzerinden erişime izin verin.',
      },
      {
        question: 'Zaten BlackHole veya Loopback kullanıyorum.',
        answer:
          'Birlikte sorunsuz çalışırlar. Soundpad kendi kendine BlackHole’un yerini almaz. Sesi BlackHole’a yönlendirmek isterseniz Ayarlar → Sanal mikrofon bölümünden seçebilirsiniz.',
      },
      {
        question: 'Albüm kapakları nereden geliyor?',
        answer:
          'Ses dosyasının içine gömülü görselden veya aynı klasördeki cover.jpg ya da folder.jpg dosyasından alınır. Kapağı olmayan seslere renkli bir karo atanır.',
      },
      {
        question: 'Bir kısayol çalışmıyor.',
        answer: 'Başka bir uygulama o tuş kombinasyonunu kullanıyor olabilir. Farklı bir kombinasyon seçin.',
      },
      {
        question: 'Herhangi bir veri topluyor mu?',
        answer:
          'Hayır. Hesap yok, reklam yok, analitik yok. Yalnızca güncellemeleri denetlemek için internete bağlanır ve bunu da kapatabilirsiniz.',
      },
      {
        question: 'Güncellemeler nasıl çalışıyor?',
        answer:
          'Soundpad her açılışta yeni sürüm olup olmadığını kontrol eder ve arka planda indirir. Hazır olduğunda Güncellemek İçin Yeniden Başlat düğmesi görünür; siz tıklayana kadar hiçbir şey değişmez. Çevrimdışıysanız bir sonraki açılışta tekrar dener. Bunu Ayarlar → Güncellemeler bölümünden kapatabilirsiniz.',
      },
      {
        question: 'Güvenli mi? Virüs kontrolünden geçiyor mu?',
        answer:
          'Her sürüm yayınlanmadan önce GitHub üzerinde ClamAV ve VirusTotal’ın antivirüs motorlarıyla otomatik olarak taranır. Herhangi bir tehdit algılanırsa sürüm durdurulur. Sonuçlar, tam VirusTotal raporunun bağlantısı ve zip dosyasının SHA-256 sağlama toplamı her sürüm notunun altında yer alır. Ayrıca Soundpad açık kaynaklıdır, yani dileyen herkes kaynak kodunu inceleyebilir.',
      },
      {
        question: 'Nasıl kaldırırım?',
        answer:
          'Ayarlar → Soundpad Virtual Mic → Yönet → Kaldır yolunu izleyin, ardından Soundpad’i Uygulamalar klasöründen Çöp Sepeti’ne sürükleyin.',
      },
      {
        question: 'İlk açılışta Terminal kullanmayı mı tercih edersiniz?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Ücretsiz ve açık kaynaklı —',
      mitLicense: 'MIT Lisansı',
      createdBy: 'bynarig ve Claude tarafından geliştirildi.',
      virtualMicPrefix: 'Sanal mikrofon,',
      byExistential: 'temel alınarak geliştirildi (Existential Audio).',
      reportIssue: 'Sorun bildir',
      languagesHeading: 'Diller',
    },
  },

  ru: {
    title: 'Soundpad для Mac – Бесплатный саундборд для Discord, Zoom и игр',
    description:
      'Soundpad — бесплатный саундборд с открытым исходным кодом для Mac. Запускайте звуки в Discord, Zoom, Teams и играх по горячим клавишам через встроенный виртуальный микрофон.',
    keywords:
      'саундпад для mac, саундборд для mac, soundpad mac, саундпад для discord mac, виртуальный микрофон mac, звуковые эффекты, горячие клавиши, бесплатный саундборд mac',
    ogImageAlt: 'Soundpad для Mac: бесплатный саундборд для Discord, Zoom, Teams и игр',
    softwareDescription:
      'Бесплатный саундборд с открытым исходным кодом для Mac. Воспроизводите звуки в Discord, Zoom, Microsoft Teams и играх с помощью глобальных горячих клавиш через встроенный виртуальный микрофон и слышьте их сами.',
    nav: {
      features: 'Возможности',
      guides: 'Руководства',
      faq: 'Вопросы',
      languageLabel: 'Язык',
    },
    hero: {
      iconAlt: 'Иконка приложения Soundpad для Mac',
      h1: 'Soundpad для Mac',
      lead: 'Бесплатный саундборд для Mac. Включайте звуки в Discord, Zoom, Teams и играх — и слушайте их сами — одним нажатием клавиши.',
      downloadPrefix: 'Скачать',
      metaMacOS: 'macOS 26 и новее',
      metaArch: 'Apple Silicon и Intel',
      metaOpenSource: 'Открытый код',
      scanLink: 'Проверяется на вирусы перед каждым релизом',
      keyAirhorn: 'гудок',
      keyApplause: 'аплодисменты',
      heroShotAlt:
        'Окно Soundpad в режиме значков: звуки показаны как обложки альбомов с горячими клавишами, боковая панель плейлистов и панель плеера с играющим треком',
    },
    sections: {
      features: 'Возможности',
      screenshots: 'Скриншоты',
      install: 'Установка',
      guides: 'Руководства',
      faq: 'Вопросы и ответы',
    },
    features: [
      {
        title: 'Глобальные горячие клавиши',
        description: 'Назначьте сочетание клавиш каждому звуку. Работает в фоне — даже посреди игры.',
      },
      {
        title: 'Встроенный виртуальный микрофон',
        description: 'Другие приложения слышат Soundpad напрямую. Никаких лишних программ ставить не нужно.',
      },
      {
        title: 'Вместе с вашим голосом',
        description: 'Ваш настоящий микрофон подмешивается к звукам — с автоматической защитой от эха.',
      },
      {
        title: 'Две громкости',
        description: 'Настраивайте отдельно громкость для себя и для всех остальных в звонке.',
      },
      {
        title: 'Плейлисты',
        description: 'Перетащите папку из Finder, чтобы создать плейлист, или перетаскивайте файлы в любой список.',
      },
      {
        title: 'Значки или список',
        description: 'Просматривайте звуки как крупные обложки альбомов или компактный список, прямо как в Finder.',
      },
      {
        title: 'Сортировка и поиск',
        description: 'По названию, длительности или дате добавления. Нужный звук находится за секунду.',
      },
      {
        title: 'Управление плеером',
        description: 'Пауза, перемотка, шаг ±10 с, повтор одного звука или воспроизведение всего плейлиста.',
      },
      {
        title: 'Почти любые форматы',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF и CAF. Даже часовые миксы почти не нагружают систему.',
      },
      {
        title: '40 языков',
        description: 'Автоматически подстраивается под язык вашего Mac.',
      },
      {
        title: 'Загрузка по ссылкам',
        description: 'По желанию: вставьте ссылку на YouTube, SoundCloud или Spotify, чтобы добавить аудио.',
      },
      {
        title: 'Обновления в фоне',
        description: 'Новые версии скачиваются сами. Когда перезапустить приложение — решаете вы.',
      },
      {
        title: 'Приватность',
        description: 'Без аккаунтов, рекламы и слежки. Бесплатно и с открытым исходным кодом.',
      },
    ],
    screenshots: {
      listAlt: 'Soundpad в режиме списка с сортировкой, фильтрами, горячими клавишами и длительностью',
      listCaption: 'Режим списка с сортировкой и фильтрами',
      settingsAlt: 'Настройки Soundpad: динамики, виртуальный микрофон, подмешивание микрофона и параметры воспроизведения',
      settingsCaption: 'Настройки',
    },
    install: {
      steps: [
        {
          title: 'Скачайте и распакуйте',
          body: 'Скачайте последний zip-архив Soundpad на GitHub Releases и перетащите Soundpad в папку «Программы».',
        },
        {
          title: 'Разрешите один раз',
          body: 'При первом запуске macOS покажет сообщение «Soundpad» не открыто. Нажмите «Готово», откройте Системные настройки → Конфиденциальность и безопасность и нажмите «Всё равно открыть».',
        },
        {
          title: 'Установите виртуальный микрофон',
          body: 'Нажмите «Установить» на оранжевой панели внутри Soundpad. macOS запросит ваш пароль один раз.',
        },
        {
          title: 'Выберите его в голосовом приложении',
          body: 'Укажите Soundpad Virtual Mic в качестве микрофона в Discord, Zoom, Teams или в игре.',
        },
      ],
      tipLabel: 'Совет:',
      tipBody:
        'если звуки обрываются или слышны собеседникам слишком тихо, отключите шумоподавление в приложении для звонков (в Discord оно называется Krisp).',
    },
    faqs: [
      {
        question: 'Друзья не слышат звуки.',
        answer:
          'Проверьте, что в приложении для звонков выбран микрофон Soundpad Virtual Mic, а ползунок 🎙 в Soundpad не выкручен в ноль и не выключен.',
      },
      {
        question: 'Они слышат звуки, но не мой голос.',
        answer:
          'В Настройках выберите свой настоящий микрофон в пункте «Подмешивать мой микрофон» и разрешите доступ в Системные настройки → Конфиденциальность и безопасность → Микрофон.',
      },
      {
        question: 'Я уже пользуюсь BlackHole или Loopback.',
        answer:
          'Они спокойно работают вместе. Soundpad никогда не перехватывает BlackHole сам по себе. Если хотите выводить звук именно в BlackHole, выберите его в Настройках → Виртуальный микрофон.',
      },
      {
        question: 'Откуда берутся обложки?',
        answer:
          'Из изображения внутри самого аудиофайла либо из файла cover.jpg или folder.jpg в той же папке. Звукам без обложки назначается цветная плитка.',
      },
      {
        question: 'Не работает горячая клавиша.',
        answer: 'Возможно, это сочетание уже занято другим приложением. Выберите другую комбинацию.',
      },
      {
        question: 'Приложение собирает какие-то данные?',
        answer:
          'Нет. Никаких аккаунтов, рекламы и аналитики. В сеть оно выходит только для проверки обновлений, и это можно отключить.',
      },
      {
        question: 'Как работают обновления?',
        answer:
          'При каждом запуске Soundpad проверяет наличие новой версии и скачивает её в фоне. Когда всё готово, появляется кнопка «Перезапустить для обновления» — до нажатия ничего не меняется. Нет интернета? Приложение просто проверит в следующий раз. Отключить автопроверку можно в Настройках → Обновления.',
      },
      {
        question: 'Это безопасно? Файлы проверяются на вирусы?',
        answer:
          'Каждый релиз перед публикацией автоматически проверяется на GitHub с помощью ClamAV и антивирусных движков VirusTotal. Любое срабатывание останавливает выпуск. Результаты, ссылка на полный отчёт VirusTotal и контрольная сумма SHA-256 архива указаны в конце описания каждого релиза. Кроме того, код Soundpad открыт — любой может его проверить.',
      },
      {
        question: 'Как удалить приложение?',
        answer:
          'Откройте Настройки → Soundpad Virtual Mic → Управление → Удалить, затем перетащите Soundpad из «Программ» в Корзину.',
      },
      {
        question: 'Предпочитаете Terminal для первого запуска?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: 'Бесплатно и с открытым исходным кодом под',
      mitLicense: 'лицензией MIT',
      createdBy: 'Создано bynarig и Claude.',
      virtualMicPrefix: 'Виртуальный микрофон создан на основе',
      byExistential: 'от Existential Audio.',
      reportIssue: 'Сообщить о проблеме',
      languagesHeading: 'Языки',
    },
  },

  ja: {
    title: 'Mac用 Soundpad – Discord・Zoom・ゲーム向け無料サウンドボード',
    description:
      'SoundpadはMac向けの無料・オープンソースのサウンドボードです。内蔵の仮想マイクとショートカットキーで、Discord・Zoom・Teams・ゲームに効果音を再生できます。',
    keywords:
      'Mac サウンドボード, Soundpad Mac, サウンドパッド Mac, Discord サウンドボード Mac, Mac 仮想マイク, 効果音 ショートカットキー, 無料 サウンドボード Mac, 効果音アプリ Mac',
    ogImageAlt: 'Mac用 Soundpad：Discord・Zoom・Teams・ゲーム向けの無料サウンドボード',
    softwareDescription:
      'Mac向けの無料・オープンソースのサウンドボード。内蔵仮想マイクとグローバルショートカットを使い、Discord・Zoom・Microsoft Teams・ゲームへ効果音を流しながら自分でも聴けます。',
    nav: {
      features: '機能',
      guides: 'ガイド',
      faq: 'よくある質問',
      languageLabel: '言語',
    },
    hero: {
      iconAlt: 'Mac用サウンドボードアプリ Soundpad のアイコン',
      h1: 'Mac用 Soundpad',
      lead: 'Mac向けの無料サウンドボード。キーを1回押すだけで、Discord・Zoom・Teams・ゲームに効果音を流し、自分でも聴けます。',
      downloadPrefix: 'ダウンロード',
      metaMacOS: 'macOS 26以降',
      metaArch: 'Appleシリコン & Intel',
      metaOpenSource: 'オープンソース',
      scanLink: 'すべてのリリース前にウイルススキャン済み',
      keyAirhorn: 'エアホーン',
      keyApplause: '拍手',
      heroShotAlt:
        'アイコン表示のSoundpadウィンドウ：ショートカット付きのアルバムアートワークとして並ぶサウンド、プレイリストのサイドバー、トラックを再生中のプレーヤーバー',
    },
    sections: {
      features: '機能',
      screenshots: 'スクリーンショット',
      install: 'インストール',
      guides: 'ガイド',
      faq: 'よくある質問',
    },
    features: [
      {
        title: 'グローバルショートカット',
        description: 'すべての効果音にショートカットを設定。ゲーム中でもバックグラウンドで反応します。',
      },
      {
        title: '仮想マイク内蔵',
        description: '他のアプリがSoundpadの音声をそのまま受信。追加ソフトのインストールは不要です。',
      },
      {
        title: '自分の声も一緒に',
        description: '普段のマイク音声と効果音を自動でミックス。エコー防止機能も備えています。',
      },
      {
        title: '2系統の音量調整',
        description: '自分に聞こえる音量と相手に届く音量を別々にコントロールできます。',
      },
      {
        title: 'プレイリスト',
        description: 'Finderからフォルダをドラッグするだけでプレイリスト作成。ファイルの追加もドロップするだけ。',
      },
      {
        title: 'アイコン表示・リスト表示',
        description: 'Finderのように、大きなアルバムアートワークでもコンパクトなリストでも一覧できます。',
      },
      {
        title: '並び替えと絞り込み',
        description: '名前・長さ・追加日で並び替え。鳴らしたい音が1秒で見つかります。',
      },
      {
        title: '再生コントロール',
        description: '一時停止、シーク、±10秒スキップ、1曲リピート、プレイリスト連続再生に対応。',
      },
      {
        title: 'ほぼすべての音声形式',
        description: 'MP3・WAV・FLAC・OGG・AAC/M4A・AIFF・CAFに対応。1時間のミックスでも軽快に動作します。',
      },
      {
        title: '40言語に対応',
        description: 'Macのシステム言語に自動で切り替わります。',
      },
      {
        title: 'リンクから音声を追加',
        description: 'オプション機能：YouTube・SoundCloud・SpotifyのURLを貼り付けて音声を取り込めます。',
      },
      {
        title: 'バックグラウンド更新',
        description: '新バージョンを自動でダウンロード。再起動のタイミングは自分で選べます。',
      },
      {
        title: 'プライバシー重視',
        description: 'アカウント不要、広告なし、トラッキングなし。完全無料・オープンソースです。',
      },
    ],
    screenshots: {
      listAlt: '並び替え・フィルター・ショートカット・再生時間が表示されたリスト表示のSoundpad',
      listCaption: '並び替えとフィルターを備えたリスト表示',
      settingsAlt: 'Soundpadの設定画面：スピーカー、仮想マイク、マイクミックス、再生オプション',
      settingsCaption: '設定',
    },
    install: {
      steps: [
        {
          title: 'ダウンロードして解凍',
          body: 'GitHub Releasesから最新のSoundpad zipをダウンロードし、Soundpadをアプリケーションフォルダにドラッグします。',
        },
        {
          title: '初回のみ起動を許可',
          body: '初回起動時にmacOSが「“Soundpad”は開けませんでした」と表示します。「完了」をクリックし、システム設定 → プライバシーとセキュリティ を開いて「このまま開く」をクリックしてください。',
        },
        {
          title: '仮想マイクをインストール',
          body: 'Soundpad内のオレンジ色のバナーにある「インストール」をクリックします。macOSのパスワード入力は一度だけです。',
        },
        {
          title: '通話アプリで選択',
          body: 'Discord・Zoom・Teamsやゲームのマイク入力に「Soundpad Virtual Mic」を選びます。',
        },
      ],
      tipLabel: 'ヒント：',
      tipBody:
        '相手に届く音が途切れたり小さく聞こえる場合は、通話アプリのノイズ抑制機能をオフにしてください（Discordでは「Krisp」です）。',
    },
    faqs: [
      {
        question: '通話相手に効果音が聞こえません。',
        answer:
          '通話アプリの入力マイクが「Soundpad Virtual Mic」になっていること、そしてSoundpadの 🎙 スライダーが0やミュートになっていないことを確認してください。',
      },
      {
        question: '効果音は聞こえるのに、自分の声が届きません。',
        answer:
          '設定の「自分のマイクをミックス」で普段使っているマイクを選び、システム設定 → プライバシーとセキュリティ → マイク でアクセスを許可してください。',
      },
      {
        question: 'すでにBlackHoleやLoopbackを使っています。',
        answer:
          '問題なく共存できます。Soundpadが勝手にBlackHoleを上書きすることはありません。BlackHole経由で出力したい場合は、設定 → 仮想マイク から選択できます。',
      },
      {
        question: 'カバーアートはどこから読み込まれますか？',
        answer:
          '音声ファイルに埋め込まれた画像、または同じフォルダ内の cover.jpg・folder.jpg から読み込みます。画像がない効果音にはカラータイルが表示されます。',
      },
      {
        question: 'ショートカットキーが反応しません。',
        answer: '他のアプリがすでに同じキーの組み合わせを使っている可能性があります。別のショートカットを割り当ててください。',
      },
      {
        question: '個人データなどは収集されますか？',
        answer:
          'いいえ。アカウントも広告も解析ツールもありません。通信するのはアップデート確認時のみで、設定からオフにすることもできます。',
      },
      {
        question: 'アップデートはどのように行われますか？',
        answer:
          'Soundpadの起動時に新バージョンを確認し、バックグラウンドでダウンロードします。準備ができると「再起動してアップデート」ボタンが表示され、クリックするまで何も変わりません。オフライン時は次回起動時に再試行します。設定 → アップデート からオフにできます。',
      },
      {
        question: '安全性は大丈夫ですか？ウイルスチェックはされていますか？',
        answer:
          'すべてのリリースは公開前にGitHub上でClamAVおよびVirusTotalの複数アンチウイルスエンジンによって自動スキャンされます。1件でも検出されればリリースは停止されます。スキャン結果、VirusTotalの詳細レポートへのリンク、zipファイルのSHA-256チェックサムは各リリースノートの下部に掲載しています。オープンソースのため、誰でもソースコードを確認できます。',
      },
      {
        question: 'アンインストール方法を教えてください。',
        answer:
          '設定 → Soundpad Virtual Mic → 管理 → アンインストール を実行したあと、アプリケーションフォルダからSoundpadをゴミ箱へ移動してください。',
      },
      {
        question: '初回起動をターミナルで行いたい場合は？',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: '無料・オープンソース：',
      mitLicense: 'MITライセンス',
      createdBy: 'bynarig と Claude が制作。',
      virtualMicPrefix: '仮想マイクは',
      byExistential: '（Existential Audio製）をベースに構築。',
      reportIssue: '問題を報告',
      languagesHeading: '言語',
    },
  },

  ko: {
    title: 'Mac용 Soundpad – Discord·Zoom·게임용 무료 사운드보드',
    description:
      'Soundpad는 Mac용 무료 오픈소스 사운드보드입니다. 내장 가상 마이크와 단축키로 Discord, Zoom, Teams 및 게임에서 효과음을 바로 재생하세요.',
    keywords:
      '맥 사운드보드, Mac 사운드보드, Soundpad Mac, 사운드패드 맥, 디스코드 사운드보드 맥, 맥 가상 마이크, 효과음 단축키, 무료 사운드보드 Mac',
    ogImageAlt: 'Mac용 Soundpad: Discord, Zoom, Teams 및 게임을 위한 무료 사운드보드',
    softwareDescription:
      'Mac용 무료 오픈소스 사운드보드. 내장 가상 마이크와 전역 단축키를 통해 Discord, Zoom, Microsoft Teams 및 게임에서 효과음을 재생하고 본인도 함께 들을 수 있습니다.',
    nav: {
      features: '기능',
      guides: '가이드',
      faq: '자주 묻는 질문',
      languageLabel: '언어',
    },
    hero: {
      iconAlt: 'Mac용 사운드보드 앱 Soundpad 아이콘',
      h1: 'Mac용 Soundpad',
      lead: 'Mac을 위한 무료 사운드보드. 키 한 번으로 Discord, Zoom, Teams 및 게임에 효과음을 보내고 본인도 함께 들으세요.',
      downloadPrefix: '다운로드',
      metaMacOS: 'macOS 26 이상',
      metaArch: 'Apple Silicon 및 Intel',
      metaOpenSource: '오픈소스',
      scanLink: '모든 릴리스 전 바이러스 검사 완료',
      keyAirhorn: '에어혼',
      keyApplause: '박수',
      heroShotAlt:
        '아이콘 보기의 Soundpad 창: 단축키가 표시된 앨범 커버 형태의 사운드 목록, 재생목록 사이드바 및 트랙을 재생 중인 플레이어 바',
    },
    sections: {
      features: '기능',
      screenshots: '스크린샷',
      install: '설치',
      guides: '가이드',
      faq: '질문',
    },
    features: [
      {
        title: '전역 단축키',
        description: '모든 효과음에 단축키를 지정하세요. 게임 중에도 백그라운드에서 바로 작동합니다.',
      },
      {
        title: '내장 가상 마이크',
        description: '다른 앱이 Soundpad 소리를 바로 인식합니다. 별도 프로그램을 설치할 필요가 없습니다.',
      },
      {
        title: '내 목소리도 함께',
        description: '실제 마이크 음성이 효과음과 자연스럽게 믹스되며 자동 에코 방지 기능도 지원합니다.',
      },
      {
        title: '이중 볼륨 조절',
        description: '내가 듣는 볼륨과 상대방에게 들리는 볼륨을 따로 조절할 수 있습니다.',
      },
      {
        title: '재생목록',
        description: 'Finder에서 폴더를 끌어다 놓으면 재생목록이 만들어지고, 파일을 원하는 목록에 바로 추가할 수 있습니다.',
      },
      {
        title: '아이콘 또는 목록 보기',
        description: 'Finder처럼 큰 앨범 커버나 깔끔한 목록 보기로 사운드를 탐색하세요.',
      },
      {
        title: '정렬 및 필터',
        description: '이름, 재생 시간, 추가된 날짜별로 정리해 원하는 효과음을 1초 만에 찾으세요.',
      },
      {
        title: '플레이어 컨트롤',
        description: '일시 정지, 탐색, ±10초 이동, 한 곡 반복 또는 전체 목록 재생을 지원합니다.',
      },
      {
        title: '거의 모든 오디오 형식',
        description: 'MP3, WAV, FLAC, OGG, AAC/M4A, AIFF, CAF 지원. 1시간짜리 믹스도 가볍게 재생됩니다.',
      },
      {
        title: '40개 언어 지원',
        description: 'Mac의 시스템 언어를 자동으로 따릅니다.',
      },
      {
        title: '링크에서 오디오 추가',
        description: '선택 기능: YouTube, SoundCloud 또는 Spotify 링크를 붙여넣어 오디오를 바로 가져오세요.',
      },
      {
        title: '백그라운드 업데이트',
        description: '새 버전이 자동으로 다운로드됩니다. 재시작 시점은 직접 선택하세요.',
      },
      {
        title: '철저한 개인정보 보호',
        description: '계정 없음, 광고 없음, 추적 없음. 무료 오픈소스입니다.',
      },
    ],
    screenshots: {
      listAlt: '정렬 및 필터 컨트롤, 단축키, 재생 시간이 표시된 목록 보기의 Soundpad',
      listCaption: '정렬과 필터를 지원하는 목록 보기',
      settingsAlt: 'Soundpad 설정: 스피커, 가상 마이크, 마이크 믹스 및 재생 옵션',
      settingsCaption: '설정',
    },
    install: {
      steps: [
        {
          title: '다운로드 및 압축 해제',
          body: 'GitHub Releases에서 최신 Soundpad zip 파일을 받아 압축을 풀고 Soundpad를 응용 프로그램 폴더로 드래그하세요.',
        },
        {
          title: '최초 1회 실행 허용',
          body: '처음 실행하면 macOS에 “Soundpad”이(가) 열리지 않음 알림이 뜹니다. 완료를 누른 뒤 시스템 설정 → 개인정보 보호 및 보안으로 이동해 확인 없이 열기를 클릭하세요.',
        },
        {
          title: '가상 마이크 설치',
          body: 'Soundpad 상단의 주황색 배너에서 설치를 클릭하세요. macOS가 비밀번호를 한 번만 요청합니다.',
        },
        {
          title: '음성 채팅 앱에서 선택',
          body: 'Discord, Zoom, Teams 또는 게임의 마이크 설정에서 Soundpad Virtual Mic을 선택하세요.',
        },
      ],
      tipLabel: '팁:',
      tipBody:
        '상대방에게 효과음이 끊기거나 작게 들린다면 음성 채팅 앱의 잡음 제거 기능을 꺼주세요(Discord에서는 Krisp입니다).',
    },
    faqs: [
      {
        question: '친구들에게 효과음이 들리지 않아요.',
        answer:
          '음성 채팅 앱의 마이크가 Soundpad Virtual Mic으로 설정되어 있는지, 그리고 Soundpad의 🎙 슬라이더가 0이거나 음소거되어 있지 않은지 확인하세요.',
      },
      {
        question: '효과음은 들리는데 제 목소리가 안 들려요.',
        answer:
          '설정에서 내 마이크 믹스 항목을 실제 마이크로 지정하고, 시스템 설정 → 개인정보 보호 및 보안 → 마이크에서 접근 권한을 허용해 주세요.',
      },
      {
        question: '이미 BlackHole이나 Loopback을 쓰고 있어요.',
        answer:
          '함께 문제없이 사용할 수 있습니다. Soundpad는 BlackHole을 임의로 점유하지 않습니다. BlackHole로 출력하고 싶다면 설정 → 가상 마이크에서 직접 선택하세요.',
      },
      {
        question: '앨범 커버 이미지는 어디서 가져오나요?',
        answer:
          '오디오 파일에 포함된 커버 이미지나 같은 폴더의 cover.jpg 또는 folder.jpg 파일을 사용합니다. 이미지가 없는 효과음에는 컬러 타일이 표시됩니다.',
      },
      {
        question: '단축키가 작동하지 않아요.',
        answer: '다른 앱이 이미 해당 키 조합을 사용 중일 수 있습니다. 다른 단축키를 지정해 보세요.',
      },
      {
        question: '사용자 데이터를 수집하나요?',
        answer:
          '아니요. 계정, 광고, 분석 도구 모두 없습니다. 업데이트 확인을 위해서만 인터넷에 연결하며 이 기능도 끌 수 있습니다.',
      },
      {
        question: '업데이트는 어떻게 진행되나요?',
        answer:
          'Soundpad를 실행할 때마다 새 버전을 확인해 백그라운드에서 다운로드합니다. 준비가 끝나면 업데이트를 위해 재시작 버튼이 나타나며, 클릭하기 전까지는 아무것도 바뀌지 않습니다. 오프라인이라면 다음 실행 시 다시 시도합니다. 설정 → 업데이트에서 끌 수 있습니다.',
      },
      {
        question: '안전한가요? 바이러스 검사를 거치나요?',
        answer:
          '모든 릴리스는 배포 전 GitHub에서 ClamAV와 VirusTotal의 안티바이러스 엔진으로 자동 검사됩니다. 탐지 항목이 하나라도 있으면 배포가 중단됩니다. 검사 결과, 전체 VirusTotal 리포트 링크 및 zip 파일의 SHA-256 체크섬은 각 릴리스 노트 하단에 공개됩니다. 또한 오픈소스이므로 누구나 소스 코드를 직접 확인할 수 있습니다.',
      },
      {
        question: '어떻게 삭제하나요?',
        answer:
          '설정 → Soundpad Virtual Mic → 관리 → 제거를 실행한 다음, 응용 프로그램 폴더에서 Soundpad를 휴지통으로 드래그하세요.',
      },
      {
        question: '첫 실행을 터미널로 처리하고 싶다면?',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: '무료 오픈소스 —',
      mitLicense: 'MIT 라이선스',
      createdBy: 'bynarig와 Claude가 만들었습니다.',
      virtualMicPrefix: '가상 마이크는',
      byExistential: '(Existential Audio)를 기반으로 제작되었습니다.',
      reportIssue: '문제 신고',
      languagesHeading: '언어',
    },
  },

  'zh-hans': {
    title: 'Soundpad Mac版 – 适用于 Discord、Zoom 和游戏的免费音效板',
    description:
      'Soundpad 是一款免费开源的 Mac 音效板。通过内置虚拟麦克风和全局快捷键，在 Discord、Zoom、Teams 和游戏中一键播放音效。',
    keywords:
      'Mac 音效板, Soundpad Mac, Mac 语音包, Discord 音效板 Mac, Mac 虚拟麦克风, 音效软件 Mac, 快捷键播放音效, 免费 Mac 音效板',
    ogImageAlt: 'Soundpad Mac版：适用于 Discord、Zoom、Teams 和游戏的免费音效板',
    softwareDescription:
      '免费开源的 Mac 音效板。通过内置虚拟麦克风与全局快捷键，在 Discord、Zoom、Microsoft Teams 和游戏中实时播放音效，同时自己也能清晰听到。',
    nav: {
      features: '功能特性',
      guides: '使用指南',
      faq: '常见问题',
      languageLabel: '语言',
    },
    hero: {
      iconAlt: 'Mac 音效板应用 Soundpad 图标',
      h1: 'Soundpad Mac版',
      lead: '一款免费开源的 Mac 音效板。按一下快捷键，就能把音效放进 Discord、Zoom、Teams 和游戏里，同时自己也能听到。',
      downloadPrefix: '下载',
      metaMacOS: 'macOS 26 及更高版本',
      metaArch: 'Apple 芯片与 Intel',
      metaOpenSource: '开源免费',
      scanLink: '每个版本发布前均经病毒扫描',
      keyAirhorn: '气笛',
      keyApplause: '掌声',
      heroShotAlt:
        '图标视图下的 Soundpad 窗口：带快捷键的专辑封面音效网格、播放列表侧边栏以及正在播放音轨的播放器栏',
    },
    sections: {
      features: '功能特性',
      screenshots: '界面截图',
      install: '安装步骤',
      guides: '使用指南',
      faq: '常见问题',
    },
    features: [
      {
        title: '全局快捷键',
        description: '为每个音效设置专属快捷键。后台随时触发，游戏激战中也能秒放。',
      },
      {
        title: '内置虚拟麦克风',
        description: '其他应用可直接接收 Soundpad 声音，无需安装任何第三方驱动或插件。',
      },
      {
        title: '保留你的声音',
        description: '将真实麦克风与音效混音输出，并自带防回声保护。',
      },
      {
        title: '双路独立音量',
        description: '分别调节自己听到的音量与对方听到的音量，互不干扰。',
      },
      {
        title: '播放列表',
        description: '从 Finder 拖入文件夹即可生成列表，也可直接把音频文件拖进任意列表。',
      },
      {
        title: '图标或列表视图',
        description: '像 Finder 一样，在大图专辑封面与紧凑列表之间随心切换。',
      },
      {
        title: '排序与筛选',
        description: '按名称、时长或添加日期快速整理，一秒找到想要的音效。',
      },
      {
        title: '完整播放控制',
        description: '支持暂停、拖动进度、快进/快退 ±10 秒、单曲循环以及整表连播。',
      },
      {
        title: '支持几乎所有格式',
        description: 'MP3、WAV、FLAC、OGG、AAC/M4A、AIFF 与 CAF 全支持，一小时长混音也轻快流畅。',
      },
      {
        title: '40 种语言',
        description: '自动跟随你的 Mac 系统语言。',
      },
      {
        title: '链接直接导入',
        description: '可选功能：粘贴 YouTube、SoundCloud 或 Spotify 链接即可添加音频。',
      },
      {
        title: '后台静默更新',
        description: '新版本自动在后台下载，何时重启更新完全由你决定。',
      },
      {
        title: '注重隐私',
        description: '无需账号、无广告、无数据追踪，永久免费且完全开源。',
      },
    ],
    screenshots: {
      listAlt: '列表视图下的 Soundpad，展示排序与筛选控件、快捷键及音频时长',
      listCaption: '支持排序与筛选的列表视图',
      settingsAlt: 'Soundpad 设置界面：扬声器、虚拟麦克风、麦克风混音与播放选项',
      settingsCaption: '设置',
    },
    install: {
      steps: [
        {
          title: '下载并解压',
          body: '从 GitHub Releases 下载最新的 Soundpad 压缩包，解压后将 Soundpad 拖入“应用程序”文件夹。',
        },
        {
          title: '首次运行授权',
          body: '首次打开时，macOS 会提示未能打开“Soundpad”。点击“完成”，然后前往系统设置 → 隐私与安全性，点击“仍要打开”。',
        },
        {
          title: '安装虚拟麦克风',
          body: '点击 Soundpad 内橙色横幅上的“安装”，macOS 仅会请求一次你的密码。',
        },
        {
          title: '在语音应用中选用',
          body: '在 Discord、Zoom、Teams 或游戏的麦克风设置中选择 Soundpad Virtual Mic。',
        },
      ],
      tipLabel: '提示：',
      tipBody:
        '如果对方听到的音效断断续续或声音偏小，请关闭语音软件的噪声抑制功能（Discord 中称为 Krisp）。',
    },
    faqs: [
      {
        question: '朋友们听不到我放的音效。',
        answer:
          '请检查语音软件的输入设备是否已设为 Soundpad Virtual Mic，并确认 Soundpad 中的 🎙 音量滑块没有归零或静音。',
      },
      {
        question: '他们能听到音效，但听不到我说话。',
        answer:
          '请在“设置”中将“混入我的麦克风”选为你的真实麦克风，并在系统设置 → 隐私与安全性 → 麦克风 中授予访问权限。',
      },
      {
        question: '我已经在用 BlackHole 或 Loopback 了。',
        answer:
          '它们可以和平共存，Soundpad 绝不会擅自接管 BlackHole。如果你更希望将声音路由到 BlackHole，可在设置 → 虚拟麦克风 中手动选择。',
      },
      {
        question: '封面图是从哪里来的？',
        answer:
          '来自音频文件内嵌的封面图片，或同目录下的 cover.jpg / folder.jpg。没有封面的音效会自动显示彩色色块。',
      },
      {
        question: '某个快捷键没有反应。',
        answer: '该组合键可能已被其他应用占用，换一组快捷键即可。',
      },
      {
        question: '会收集任何数据吗？',
        answer:
          '不会。没有账号、没有广告、也没有统计追踪。程序仅在检查更新时联网，你也可以随时关闭。',
      },
      {
        question: '更新是如何工作的？',
        answer:
          '每次启动 Soundpad 时，它都会检查新版本并在后台下载。准备就绪后会出现“重启以更新”按钮，在你点击之前不会做任何改动。离线时则会在下次启动时重试。你可以在设置 → 更新 中关闭此功能。',
      },
      {
        question: '安全吗？会做病毒检测吗？',
        answer:
          '每个版本在发布前都会在 GitHub 上自动通过 ClamAV 和 VirusTotal 的多款杀毒引擎扫描，一旦发现异常就会中止发布。扫描结果、完整的 VirusTotal 报告链接以及压缩包的 SHA-256 校验值都附在每个版本的发布说明底部。Soundpad 同时也是开源项目，任何人都可以审查其源代码。',
      },
      {
        question: '如何卸载？',
        answer:
          '打开设置 → Soundpad Virtual Mic → 管理 → 卸载，然后将 Soundpad 从“应用程序”文件夹拖入废纸篓即可。',
      },
      {
        question: '想通过终端完成首次放行？',
        answer: 'xattr -dr com.apple.quarantine /Applications/Soundpad.app',
      },
    ],
    footer: {
      licensePrefix: '免费开源，基于',
      mitLicense: 'MIT 许可证',
      createdBy: '由 bynarig 与 Claude 打造。',
      virtualMicPrefix: '虚拟麦克风基于',
      byExistential: '（Existential Audio 出品）构建。',
      reportIssue: '反馈问题',
      languagesHeading: '语言',
    },
  },
};
