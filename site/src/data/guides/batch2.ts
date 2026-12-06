import type { LocaleGuidesBundle } from './types';

export const GUIDES_BATCH2: Record<string, LocaleGuidesBundle> = {
  'pt-br': {
    ui: {
      homeBreadcrumb: 'Soundpad para Mac',
      downloadCtaPrefix: 'Baixar Soundpad',
      updatedLabel: 'Atualizado em',
      discordMetaSuffix: 'Grátis e código aberto MIT · Apple silicon e Intel',
      virtualMicMetaSuffix: 'Motor de áudio nativo em Rust · Driver CoreAudio HAL de código aberto',
      alternativeMetaSuffix: 'Código aberto MIT · SwiftUI nativo + Rust',
      relatedHeading: 'Guias relacionados',
      homeCardTitle: 'Página inicial do Soundpad para Mac',
      homeCardDesc: 'Lista completa de recursos, capturas de tela, 40 idiomas e download direto.',
    },
    cards: {
      discord: {
        title: 'Soundboard para Discord no Mac',
        description:
          'Configuração passo a passo no Discord, correção da supressão de ruído Krisp e como evitar eco de voz dupla.',
      },
      virtualMic: {
        title: 'Microfone virtual integrado vs BlackHole',
        description:
          'Como o Soundpad Virtual Mic funciona nativamente no macOS e convive sem conflitos com BlackHole ou Loopback.',
      },
      alternative: {
        title: 'Alternativa ao Soundpad para Mac',
        description:
          'Alternativa nativa no macOS ao Soundpad do Windows com atalhos globais, playlists e zero custos.',
      },
    },
    discord: {
      metaTitle: 'Soundboard para Discord no Mac — Guia grátis (Sem Nitro, Sem BlackHole)',
      metaDescription:
        'Como configurar um soundboard grátis para Discord no Mac com o Soundpad. Passo a passo do microfone virtual, correção do Krisp, atalhos globais e prevenção de eco.',
      keywords:
        'soundboard discord mac, mesa de som discord mac, soundboard gratis macos, tocar audio no microfone discord mac, corrigir krisp soundboard',
      breadcrumb: 'Soundboard para Discord no Mac',
      h1: 'Como configurar um soundboard grátis para Discord no Mac',
      lead: 'Toque áudios personalizados em MP3, WAV, FLAC, M4A e OGG sem limites em qualquer canal de voz do Discord no macOS — com atalhos globais, sem precisar de Nitro e sem configurar o BlackHole à parte.',
      stepsHeading: 'Configuração passo a passo no Discord',
      steps: [
        {
          title: 'Instale o Soundpad e o microfone virtual integrado',
          body: 'Baixe a versão mais recente do Soundpad, mova o Soundpad.app para Aplicativos, abra o app e clique em Instalar no aviso do microfone virtual. O macOS pedirá sua senha uma única vez para registrar o Soundpad Virtual Mic.',
        },
        {
          title: 'Escolha seu microfone físico dentro do Soundpad',
          body: 'Abra os Ajustes do Soundpad, confirme se o seu microfone físico (microfone do MacBook, microfone USB ou headset) está selecionado para repasse de voz e escolha seus fones de ouvido ou alto-falantes para retorno local.',
        },
        {
          title: 'Altere o Dispositivo de Entrada do Discord',
          body: 'No Discord, abra Configurações de Usuário → Voz e Vídeo e defina Dispositivo de Entrada como Soundpad Virtual Mic. Deixe o Dispositivo de Saída nos seus fones de ouvido ou alto-falantes normais.',
        },
        {
          title: 'Desative a supressão de ruído Krisp',
          body: 'Role até Processamento de Voz e altere Supressão de Ruído de Krisp para Nenhum. O Krisp foi treinado para manter apenas voz humana e corta músicas, buzinas e memes de forma agressiva.',
        },
        {
          title: 'Ajuste a sensibilidade de entrada, se necessário',
          body: 'Se clipes mais baixos não ativarem a detecção de voz, desative Determinar automaticamente a sensibilidade de entrada no Discord e reduza um pouco o controle deslizante, ou use Aperte para Falar.',
        },
      ],
      tipLabel: 'Dica para quem usa fones de ouvido:',
      tipBody:
        'O Soundpad separa automaticamente o volume dos alto-falantes e o volume do microfone virtual, permitindo manter o som confortável nos seus ouvidos enquanto envia áudio limpo e consistente para o Discord.',
      clipsHeading: 'Usando clipes do YouTube e arquivos locais',
      clipsBody:
        'No Soundpad você pode arrastar arquivos locais, importar pastas inteiras ou colar um link do YouTube, SoundCloud, TikTok ou outros sites compatíveis com yt-dlp para salvar clipes direto na sua biblioteca. Use o editor de corte integrado para remover introduções ou silêncios de forma não destrutiva antes de definir um atalho.',
      troubleHeading: 'Solução de problemas do soundboard no Discord',
      troubleHeaders: ['Sintoma', 'Causa provável', 'Solução'],
      troubleRows: [
        [
          'Os sons chegam mudos ou cortados para os amigos',
          'O Krisp do Discord está filtrando áudio que não é voz',
          'Defina Voz e Vídeo → Supressão de Ruído como Nenhum',
        ],
        [
          'Os amigos ouvem os sons, mas não a sua voz',
          'Mixagem do microfone silenciada ou microfone físico errado selecionado',
          'Verifique o ícone do microfone na barra do Soundpad e selecione seu microfone físico nos Ajustes',
        ],
        [
          'Os atalhos não funcionam dentro de jogos',
          'Permissão de Acessibilidade não concedida',
          'Ative o Soundpad em Ajustes do Sistema → Privacidade e Segurança → Acessibilidade',
        ],
        [
          'O microfone virtual não aparece no Discord',
          'CoreAudio não atualizado ou driver não instalado',
          'Instale o driver nos Ajustes do Soundpad e reinicie o Discord',
        ],
      ],
      faqHeading: 'Perguntas frequentes',
      faqs: [
        {
          q: 'Por que o Discord corta o áudio do meu soundboard?',
          a: 'O Discord ativa a supressão de ruído Krisp por padrão, tratando músicas, memes e efeitos sonoros como ruído de fundo e removendo-os. Abra Discord → Configurações de Usuário → Voz e Vídeo e mude Supressão de Ruído para Nenhum.',
        },
        {
          q: 'Meus amigos vão ouvir minha voz duplicada ao usar o Soundpad no Discord?',
          a: 'Não. O Soundpad mistura seu microfone real e os efeitos sonoros em um único sinal no Soundpad Virtual Mic e mantém o dispositivo virtual fora dos seus fones locais, evitando eco e voz dupla.',
        },
        {
          q: 'Os atalhos globais funcionam em jogos em tela cheia no Mac?',
          a: 'Sim. Depois de conceder permissão em Ajustes do Sistema → Privacidade e Segurança → Acessibilidade no macOS, seus atalhos disparam sons mesmo com o Discord ou um jogo em primeiro plano.',
        },
        {
          q: 'Posso usar o Soundpad no Discord sem assinar o Nitro?',
          a: 'Sim. O Soundpad envia os sons diretamente pelo microfone virtual, então você pode tocar clipes personalizados em MP3, WAV, FLAC, M4A e OGG sem limites em qualquer canal de voz ou mensagem direta, sem as restrições do Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Microfone virtual no Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Toque sons pelo microfone no macOS sem configurar o Audio MIDI Setup nem pagar pelo Loopback. Veja como o Soundpad Virtual Mic funciona ao lado do BlackHole.',
      keywords:
        'microfone virtual mac, tocar audio no microfone mac, soundpad virtual mic, alternativa blackhole soundboard mac, microfone virtual macos discord zoom',
      breadcrumb: 'Microfone virtual no Mac',
      h1: 'Microfone virtual no Mac: roteamento integrado vs BlackHole',
      lead: 'O macOS não traz um microfone virtual nativo para injetar efeitos sonoros em chamadas de voz. Veja como o driver CoreAudio embutido no Soundpad resolve isso com um clique — sem quebrar as teclas de volume do macOS nem entrar em conflito com o BlackHole.',
      articleHeadline: 'Microfone virtual no Mac para soundboards: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Como o Soundpad roteia áudio no macOS',
      howIntro:
        'Quando você toca um clipe no Soundpad, o motor de áudio em Rust decodifica o arquivo em tempo real e envia dois fluxos independentes:',
      howBullets: [
        {
          label: 'Fluxo de retorno local:',
          body: 'enviado para seus fones de ouvido ou alto-falantes escolhidos (você ouve apenas o clipe de áudio, nunca a sua própria voz).',
        },
        {
          label: 'Fluxo do microfone virtual:',
          body: 'mistura seu microfone físico com os clipes ativos do soundboard e envia o sinal combinado para o Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Todos os apps de voz — Discord, Zoom, Microsoft Teams, reuniões do Slack, FaceTime, OBS ou jogos no macOS — reconhecem o Soundpad Virtual Mic como um microfone padrão do sistema.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Recurso', 'Soundpad Virtual Mic', 'BlackHole (manual)', 'Loopback'],
      compareRows: [
        ['Preço', 'Grátis (MIT)', 'Grátis (GPL)', 'Pago (US$ 99+)'],
        ['Exige Audio MIDI Setup', 'Não — instalação em 1 clique', 'Sim (Saída Múltipla + Agregado)', 'Não'],
        ['Teclas de volume do macOS continuam funcionando', 'Sim', 'Desativadas em Dispositivo de Saída Múltipla', 'Sim'],
        ['Soundboard integrado + atalhos globais', 'Sim', 'Não (apenas driver de roteamento)', 'Não (apenas app de roteamento)'],
        ['Convive com instalação existente do BlackHole', 'Sim', '—', 'Sim'],
      ],
      ossHeading: 'Baseado em código aberto',
      ossBody:
        'O Soundpad Virtual Mic deriva do BlackHole da Existential Audio, compilado com seu próprio identificador de driver para nunca colidir com uma instalação existente do BlackHole. Tudo roda localmente no seu Mac sem serviços na nuvem, sem telemetria e com uso mínimo de CPU.',
      faqHeading: 'Perguntas frequentes',
      faqs: [
        {
          q: 'Preciso instalar o BlackHole separadamente para usar o Soundpad no Mac?',
          a: 'Não. O Soundpad já vem com seu próprio driver CoreAudio dedicado chamado Soundpad Virtual Mic, instalado com um clique diretamente pelo app.',
        },
        {
          q: 'O Soundpad Virtual Mic entra em conflito com o BlackHole 2ch ou o Loopback?',
          a: 'Não. O Soundpad Virtual Mic usa um identificador de pacote e um nome de dispositivo exclusivos, convivendo perfeitamente ao lado do BlackHole, do Loopback ou de outros dispositivos da Rogue Amoeba.',
        },
        {
          q: 'Por que um microfone virtual dedicado é mais simples do que Dispositivos de Saída Múltipla?',
          a: 'Com o BlackHole puro, normalmente é preciso criar Dispositivos Agregados e Dispositivos de Saída Múltipla no Audio MIDI Setup, o que desativa as teclas de volume do macOS e facilita loops de microfonia. O Soundpad roteia seu microfone real e os clipes diretamente em Rust, com controles de volume separados para você e para o microfone.',
        },
        {
          q: 'Como desinstalo o Soundpad Virtual Mic?',
          a: 'Você pode remover o driver diretamente nos Ajustes do Soundpad ou apagar /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver e reiniciar o coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternativa ao Soundpad para Mac — Soundboard nativo, grátis e código aberto',
      metaDescription:
        'Procurando o Soundpad para Mac? O Soundpad para Mac é um soundboard nativo de código aberto para macOS com microfone virtual integrado, atalhos globais, playlists e importação do YouTube.',
      keywords:
        'alternativa soundpad mac, soundpad para mac, soundpad macos gratis, melhor soundboard mac, equivalente soundpad windows mac',
      breadcrumb: 'Alternativa ao Soundpad para Mac',
      h1: 'A alternativa nativa e grátis ao Soundpad para Mac',
      lead: 'Usuários de Windows há anos contam com o Soundpad para tocar efeitos sonoros em chamadas de voz, mas o Soundpad da Steam nunca chegou ao macOS. O Soundpad para Mac traz o mesmo fluxo instantâneo de forma nativa para Macs Apple silicon e Intel — de graça.',
      articleHeadline: 'Melhor alternativa grátis ao Soundpad para Mac (soundboard nativo para macOS)',
      whyHeading: 'Por que quem vem do Soundpad no Windows se sente em casa',
      whyBullets: [
        {
          label: 'Zero apps externos de roteamento:',
          body: 'o driver de microfone virtual é instalado em um clique dentro do próprio Soundpad.',
        },
        {
          label: 'Atalhos globais em qualquer lugar:',
          body: 'pressione um atalho dentro de jogos, Discord, Zoom ou Microsoft Teams para disparar qualquer clipe na hora.',
        },
        {
          label: 'Você e seus amigos ouvem o áudio:',
          body: 'volumes separados para alto-falantes e microfone virtual permitem ajustar a reprodução sem estourar os ouvidos de ninguém.',
        },
        {
          label: 'Playlists, visualização em ícones ou lista e busca instantânea:',
          body: 'organize pacotes de memes, efeitos para RPG de mesa ou vinhetas de live como em um app nativo do Mac.',
        },
        {
          label: 'Corte não destrutivo e volume por som:',
          body: 'remova introduções ou equilibre clipes altos sem alterar os arquivos de áudio originais.',
        },
        {
          label: 'Importe arquivos ou links:',
          body: 'compatível com MP3, WAV, FLAC, M4A, OGG, AIFF, Opus e links diretos via yt-dlp.',
        },
      ],
      compareHeading: 'Como o Soundpad para Mac se compara',
      compareHeaders: ['Recurso', 'Soundpad para Mac', 'Soundpad Windows (Steam)', 'Soundboards Web / Nitro'],
      compareRows: [
        ['Roda nativamente no macOS', 'Sim (Apple silicon e Intel)', 'Não (somente Windows)', 'Apenas navegador / Discord'],
        ['Preço e limite de clipes', 'Grátis, clipes ilimitados', 'Pago (demo limitada a 10 sons)', 'Assinatura / limite de slots'],
        ['Funciona no Zoom, Microsoft Teams, Slack e jogos', 'Sim (microfone virtual do sistema)', 'Sim (Windows)', 'Não (apenas um app)'],
        ['Código aberto e offline', 'Sim (MIT)', 'Código fechado', 'Hospedado na nuvem'],
        ['Idiomas da interface', '40 idiomas', '~20 idiomas', 'Varia'],
      ],
      faqHeading: 'Perguntas frequentes',
      faqs: [
        {
          q: 'O Soundpad da Steam está disponível para Mac?',
          a: 'Não. O Leppsoft Soundpad na Steam é exclusivo para Windows porque depende dos ganchos de áudio WASAPI do Windows. O Soundpad para Mac é um app independente, grátis e de código aberto para macOS, desenvolvido especificamente para o CoreAudio.',
        },
        {
          q: 'O Soundpad para Mac tem limite de sons ou restrição de versão de teste?',
          a: 'Não. O Soundpad para Mac é totalmente grátis sob a licença MIT — sem limite de 10 sons, sem assinatura, sem conta e sem anúncios.',
        },
        {
          q: 'Posso tocar vários sons sobrepostos ao mesmo tempo?',
          a: 'Sim. Nos Ajustes, você pode alternar entre substituir o clipe atual ou sobrepor vários clipes simultaneamente.',
        },
        {
          q: 'Quais apps do macOS funcionam com o Soundpad para Mac?',
          a: 'Qualquer app que permita escolher uma entrada de microfone: Discord, Zoom, Microsoft Teams, Slack, Google Meet (no Safari, Chrome ou Firefox), FaceTime, OBS Studio e jogos para macOS.',
        },
      ],
    },
  },

  'pt-pt': {
    ui: {
      homeBreadcrumb: 'Soundpad para Mac',
      downloadCtaPrefix: 'Transferir Soundpad',
      updatedLabel: 'Atualizado a',
      discordMetaSuffix: 'Gratuito e código aberto MIT · Apple silicon e Intel',
      virtualMicMetaSuffix: 'Motor de áudio nativo em Rust · Driver CoreAudio HAL de código aberto',
      alternativeMetaSuffix: 'Código aberto MIT · SwiftUI nativo + Rust',
      relatedHeading: 'Guias relacionados',
      homeCardTitle: 'Página inicial do Soundpad para Mac',
      homeCardDesc: 'Lista completa de funcionalidades, capturas de ecrã, 40 idiomas e transferência direta.',
    },
    cards: {
      discord: {
        title: 'Soundboard para Discord no Mac',
        description:
          'Configuração passo a passo no Discord, correção da supressão de ruído Krisp e como evitar eco de voz dupla.',
      },
      virtualMic: {
        title: 'Microfone virtual integrado vs BlackHole',
        description:
          'Como o Soundpad Virtual Mic funciona nativamente no macOS e coexiste sem conflitos com BlackHole ou Loopback.',
      },
      alternative: {
        title: 'Alternativa ao Soundpad para Mac',
        description:
          'Alternativa nativa no macOS ao Soundpad do Windows com atalhos globais, listas de reprodução e zero custos.',
      },
    },
    discord: {
      metaTitle: 'Soundboard para Discord no Mac — Guia gratuito (Sem Nitro, Sem BlackHole)',
      metaDescription:
        'Como configurar um soundboard gratuito para Discord no Mac com o Soundpad. Guia passo a passo do microfone virtual, correção do Krisp, atalhos globais e prevenção de eco.',
      keywords:
        'soundboard discord mac, mesa de som discord mac, soundboard gratuito macos, reproduzir som no microfone discord mac, corrigir krisp soundboard',
      breadcrumb: 'Soundboard para Discord no Mac',
      h1: 'Como configurar um soundboard gratuito para Discord no Mac',
      lead: 'Reproduza sons personalizados em MP3, WAV, FLAC, M4A e OGG sem limites em qualquer canal de voz do Discord no macOS — com atalhos globais, sem pagar Nitro e sem configurar o BlackHole separadamente.',
      stepsHeading: 'Configuração passo a passo no Discord',
      steps: [
        {
          title: 'Instale o Soundpad e o microfone virtual integrado',
          body: 'Transfira a versão mais recente do Soundpad, mova Soundpad.app para Aplicações, abra a aplicação e clique em Instalar na faixa do microfone virtual. O macOS pede a sua palavra-passe uma vez para registar o Soundpad Virtual Mic.',
        },
        {
          title: 'Escolha o seu microfone real no Soundpad',
          body: 'Abra as Definições do Soundpad, confirme que o seu microfone físico (microfone do MacBook, microfone USB ou auscultadores) está selecionado para a passagem de microfone e escolha os seus auscultadores ou colunas para reprodução local.',
        },
        {
          title: 'Altere o Dispositivo de Entrada do Discord',
          body: 'No Discord, abra Definições de Utilizador → Voz e Vídeo e defina Dispositivo de Entrada como Soundpad Virtual Mic. Mantenha o Dispositivo de Saída nos seus auscultadores ou colunas habituais.',
        },
        {
          title: 'Desative a supressão de ruído Krisp',
          body: 'Desloque-se até Processamento de Voz e mude Supressão de Ruído de Krisp para Nenhum. O Krisp foi treinado para preservar apenas voz humana e corta agressivamente música, buzinas e clipes de memes.',
        },
        {
          title: 'Ajuste a sensibilidade de entrada, se necessário',
          body: 'Se os clipes mais baixos não abrirem a porta de voz, desative Determinar automaticamente a sensibilidade de entrada no Discord e desça ligeiramente o cursor, ou utilize Premir para Falar.',
        },
      ],
      tipLabel: 'Dica para utilizadores de auscultadores:',
      tipBody:
        'O Soundpad separa automaticamente o volume das colunas e o volume do microfone virtual, para manter os clipes confortáveis nos seus ouvidos enquanto envia áudio nítido e consistente para o Discord.',
      clipsHeading: 'Utilizar clipes do YouTube e ficheiros locais',
      clipsBody:
        'O Soundpad permite arrastar ficheiros locais, importar pastas inteiras ou colar uma ligação do YouTube, SoundCloud, TikTok ou outros sites suportados por yt-dlp para guardar clipes diretamente na biblioteca. Utilize o editor de corte integrado para remover introduções ou silêncios de forma não destrutiva antes de associar um atalho.',
      troubleHeading: 'Resolução de problemas do soundboard no Discord',
      troubleHeaders: ['Sintoma', 'Causa provável', 'Solução'],
      troubleRows: [
        [
          'Os sons chegam sem som ou cortados aos amigos',
          'O Krisp do Discord está a filtrar áudio que não é voz',
          'Defina Voz e Vídeo → Supressão de Ruído para Nenhum',
        ],
        [
          'Os amigos ouvem os sons, mas não a sua voz',
          'Mistura do microfone silenciada ou microfone físico errado selecionado',
          'Verifique o ícone do microfone na barra do Soundpad e selecione o seu microfone físico nas Definições',
        ],
        [
          'Os atalhos não funcionam dentro de jogos',
          'Permissão de Acessibilidade não concedida',
          'Ative o Soundpad em Definições do Sistema → Privacidade e Segurança → Acessibilidade',
        ],
        [
          'O microfone virtual não aparece no Discord',
          'CoreAudio não atualizado ou driver não instalado',
          'Instale o driver a partir das Definições do Soundpad e reinicie o Discord',
        ],
      ],
      faqHeading: 'Perguntas frequentes',
      faqs: [
        {
          q: 'Porque é que o Discord corta o áudio do meu soundboard?',
          a: 'O Discord ativa por predefinição a supressão de ruído Krisp, que interpreta música, memes e efeitos sonoros como ruído de fundo e os filtra. Abra Discord → Definições de Utilizador → Voz e Vídeo e defina Supressão de Ruído como Nenhum.',
        },
        {
          q: 'Os meus amigos ouvem a minha voz em duplicado ao usar o Soundpad no Discord?',
          a: 'Não. O Soundpad mistura o seu microfone real com os efeitos sonoros num único fluxo Soundpad Virtual Mic e mantém o dispositivo virtual fora da saída local dos seus auscultadores, evitando eco e voz dupla.',
        },
        {
          q: 'Os atalhos globais funcionam enquanto jogo em ecrã completo no Mac?',
          a: 'Sim. Depois de conceder permissão em Definições do Sistema → Privacidade e Segurança → Acessibilidade no macOS, os seus atalhos acionam sons mesmo quando o Discord ou um jogo está em primeiro plano.',
        },
        {
          q: 'Posso usar o Soundpad no Discord sem comprar Nitro?',
          a: 'Sim. O Soundpad envia os sons diretamente pelo microfone virtual, permitindo reproduzir clipes personalizados em MP3, WAV, FLAC, M4A e OGG sem limites em qualquer canal de voz ou mensagem direta, sem limitações do Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Microfone virtual para Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Reproduza sons através do microfone no macOS sem configurar o Audio MIDI Setup nem pagar licenças do Loopback. Saiba como o Soundpad Virtual Mic funciona em conjunto com o BlackHole.',
      keywords:
        'microfone virtual mac, reproduzir audio pelo microfone mac, soundpad virtual mic, alternativa blackhole soundboard mac, microfone virtual macos discord zoom',
      breadcrumb: 'Microfone virtual no Mac',
      h1: 'Microfone virtual no Mac: encaminhamento integrado vs BlackHole',
      lead: 'O macOS não inclui um microfone virtual nativo para injetar efeitos sonoros em chamadas de voz. Veja como o driver CoreAudio incluído no Soundpad resolve isto com um clique — sem desativar as teclas de volume do macOS nem entrar em conflito com o BlackHole.',
      articleHeadline: 'Microfone virtual no Mac para soundboards: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Como o Soundpad encaminha áudio no macOS',
      howIntro:
        'Quando reproduz um clipe no Soundpad, o motor de áudio em Rust descodifica o ficheiro em tempo real e envia dois fluxos independentes:',
      howBullets: [
        {
          label: 'Fluxo de monitorização local:',
          body: 'reproduzido nos auscultadores ou colunas escolhidos (ouve apenas o clipe de som, nunca a sua própria voz).',
        },
        {
          label: 'Fluxo do microfone virtual:',
          body: 'mistura o seu microfone físico com os clipes ativos do soundboard e envia o sinal combinado para o Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Qualquer aplicação de voz — Discord, Zoom, Microsoft Teams, reuniões do Slack, FaceTime, OBS ou jogos no macOS — vê o Soundpad Virtual Mic como um microfone normal do sistema.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Funcionalidade', 'Soundpad Virtual Mic', 'BlackHole (manual)', 'Loopback'],
      compareRows: [
        ['Preço', 'Gratuito (MIT)', 'Gratuito (GPL)', 'Pago ($99+)'],
        ['Requer Audio MIDI Setup', 'Não — instalação num clique', 'Sim (Saída Múltipla + Agregado)', 'Não'],
        ['Teclas de volume do macOS continuam a funcionar', 'Sim', 'Desativadas em Dispositivo de Saída Múltipla', 'Sim'],
        ['Soundboard integrado + atalhos globais', 'Sim', 'Não (apenas driver de encaminhamento)', 'Não (apenas aplicação de encaminhamento)'],
        ['Coexiste com uma instalação existente do BlackHole', 'Sim', '—', 'Sim'],
      ],
      ossHeading: 'Construído sobre código aberto',
      ossBody:
        'O Soundpad Virtual Mic deriva do BlackHole da Existential Audio, compilado com o seu próprio identificador de driver para nunca colidir com uma instalação existente do BlackHole. Tudo corre localmente no seu Mac, sem serviços na nuvem, sem telemetria e com consumo mínimo de CPU.',
      faqHeading: 'Perguntas frequentes',
      faqs: [
        {
          q: 'Preciso de instalar o BlackHole separadamente para usar o Soundpad no Mac?',
          a: 'Não. O Soundpad inclui o seu próprio driver CoreAudio dedicado chamado Soundpad Virtual Mic, instalado com um clique a partir da própria aplicação.',
        },
        {
          q: 'O Soundpad Virtual Mic entra em conflito com o BlackHole 2ch ou o Loopback?',
          a: 'Não. O Soundpad Virtual Mic utiliza o seu próprio identificador de pacote e nome de dispositivo exclusivos, coexistindo sem problemas com o BlackHole, o Loopback ou dispositivos da Rogue Amoeba.',
        },
        {
          q: 'Porque é que um microfone virtual dedicado é mais simples do que Dispositivos de Saída Múltipla?',
          a: 'Com o BlackHole puro, normalmente tem de configurar Dispositivos Agregados e Dispositivos de Saída Múltipla no Audio MIDI Setup, o que desativa as teclas de volume do macOS e pode criar facilmente ciclos de retorno. O Soundpad encaminha o seu microfone real e os clipes diretamente em Rust, com controlos independentes de volume local e de microfone.',
        },
        {
          q: 'Como desinstalo o Soundpad Virtual Mic?',
          a: 'Pode remover o driver diretamente nas Definições do Soundpad ou apagar /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver e reiniciar o coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternativa ao Soundpad para Mac — Soundboard gratuito, nativo e de código aberto',
      metaDescription:
        'Procura o Soundpad para Mac? O Soundpad para Mac é um soundboard nativo, gratuito e de código aberto para macOS com microfone virtual integrado, atalhos globais, listas de reprodução e importação do YouTube.',
      keywords:
        'alternativa soundpad mac, soundpad para mac, soundpad macos gratuito, melhor soundboard mac, equivalente soundpad windows mac',
      breadcrumb: 'Alternativa ao Soundpad para Mac',
      h1: 'A alternativa nativa e gratuita ao Soundpad para Mac',
      lead: 'Os utilizadores de Windows há muito que confiam no Soundpad para acionar efeitos sonoros em chamadas de voz, mas o Soundpad da Steam nunca foi lançado para macOS. O Soundpad para Mac traz o mesmo fluxo imediato de forma nativa para Macs Apple silicon e Intel — gratuitamente.',
      articleHeadline: 'Melhor alternativa gratuita ao Soundpad para Mac (soundboard nativo para macOS)',
      whyHeading: 'Porque quem vem do Soundpad no Windows se sente em casa',
      whyBullets: [
        {
          label: 'Zero aplicações externas de encaminhamento:',
          body: 'o driver de microfone virtual instala-se num só clique dentro do Soundpad.',
        },
        {
          label: 'Atalhos globais em todo o lado:',
          body: 'prima um atalho dentro de jogos, Discord, Zoom ou Microsoft Teams para reproduzir qualquer clipe instantaneamente.',
        },
        {
          label: 'Tanto você como os seus amigos ouvem o áudio:',
          body: 'o volume separado para colunas e microfone virtual permite ajustar a reprodução sem magoar os ouvidos de ninguém.',
        },
        {
          label: 'Listas de reprodução, vistas de ícones e lista, e pesquisa instantânea:',
          body: 'organize pacotes de memes, efeitos para RPG de mesa ou separadores de transmissão como numa aplicação nativa do Mac.',
        },
        {
          label: 'Corte não destrutivo e volume por som:',
          body: 'corte introduções ou equilibre clipes demasiado altos sem modificar os ficheiros de áudio originais.',
        },
        {
          label: 'Importe a partir de ficheiros ou URLs:',
          body: 'suporta MP3, WAV, FLAC, M4A, OGG, AIFF, Opus e ligações diretas através de yt-dlp.',
        },
      ],
      compareHeading: 'Como o Soundpad para Mac se compara',
      compareHeaders: ['Capacidade', 'Soundpad para Mac', 'Soundpad Windows (Steam)', 'Soundboards Web / Nitro'],
      compareRows: [
        ['Corre nativamente no macOS', 'Sim (Apple silicon e Intel)', 'Não (apenas Windows)', 'Apenas navegador / Discord'],
        ['Preço e limite de clipes', 'Gratuito, clipes ilimitados', 'Pago (demo limitada a 10 sons)', 'Subscrição / limites de espaços'],
        ['Funciona no Zoom, Microsoft Teams, Slack e jogos', 'Sim (microfone virtual do sistema)', 'Sim (Windows)', 'Não (apenas uma aplicação)'],
        ['Código aberto e offline', 'Sim (MIT)', 'Código fechado', 'Alojado na nuvem'],
        ['Idiomas da interface', '40 idiomas', '~20 idiomas', 'Varia'],
      ],
      faqHeading: 'Perguntas frequentes',
      faqs: [
        {
          q: 'O Soundpad da Steam está disponível para Mac?',
          a: 'Não. O Leppsoft Soundpad na Steam existe apenas para Windows porque depende dos mecanismos de áudio WASAPI do Windows. O Soundpad para Mac é uma aplicação independente, gratuita e de código aberto para macOS construída especificamente em torno do CoreAudio.',
        },
        {
          q: 'O Soundpad para Mac tem limite de sons ou restrições de avaliação?',
          a: 'Não. O Soundpad para Mac é totalmente gratuito sob a licença MIT — sem limite de 10 sons, sem subscrição, sem conta e sem anúncios.',
        },
        {
          q: 'Posso reproduzir vários sons sobrepostos ao mesmo tempo?',
          a: 'Sim. Pode alternar nas Definições entre substituir o clipe atual ou sobrepor vários clipes em simultâneo.',
        },
        {
          q: 'Que aplicações do macOS funcionam com o Soundpad para Mac?',
          a: 'Qualquer aplicação que permita escolher uma entrada de microfone: Discord, Zoom, Microsoft Teams, Slack, Google Meet (em Safari, Chrome ou Firefox), FaceTime, OBS Studio e jogos para macOS.',
        },
      ],
    },
  },

  nl: {
    ui: {
      homeBreadcrumb: 'Soundpad voor Mac',
      downloadCtaPrefix: 'Soundpad downloaden',
      updatedLabel: 'Bijgewerkt',
      discordMetaSuffix: 'Gratis & MIT-opensource · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Native Rust-audio-engine · Opensource CoreAudio HAL-driver',
      alternativeMetaSuffix: 'MIT-opensource · Native SwiftUI + Rust',
      relatedHeading: 'Gerelateerde handleidingen',
      homeCardTitle: 'Soundpad voor Mac startpagina',
      homeCardDesc: 'Volledige functielijst, screenshots, 40 talen en directe download.',
    },
    cards: {
      discord: {
        title: 'Discord Soundboard op Mac',
        description:
          'Stapsgewijze Discord-instelling, Krisp-ruisonderdrukking oplossen en dubbele stem-echo voorkomen.',
      },
      virtualMic: {
        title: 'Ingebouwde virtuele microfoon vs BlackHole',
        description:
          'Hoe Soundpad Virtual Mic native op macOS werkt en probleemloos samenwerkt naast BlackHole of Loopback.',
      },
      alternative: {
        title: 'Soundpad-alternatief voor Mac',
        description:
          'Native macOS-alternatief voor Windows Soundpad met globale sneltoetsen, afspeellijsten en zonder kosten.',
      },
    },
    discord: {
      metaTitle: 'Discord Soundboard voor Mac — Gratis handleiding (Geen Nitro, Geen BlackHole)',
      metaDescription:
        'Stel gratis een Discord-soundboard in op je Mac met Soundpad. Stapsgewijze installatie van de virtuele microfoon, Krisp-fix, globale sneltoetsen en echo voorkomen.',
      keywords:
        'discord soundboard mac, mac soundboard voor discord, gratis discord soundboard macos, geluid afspelen via microfoon discord mac, krisp soundboard fix',
      breadcrumb: 'Discord Soundboard op Mac',
      h1: 'Zo stel je gratis een Discord-soundboard in op je Mac',
      lead: 'Speel onbeperkt eigen MP3-, WAV-, FLAC-, M4A- en OGG-geluiden af in elk Discord-spraakkanaal op macOS — met globale sneltoetsen, zonder Nitro-paywalls en zonder losse BlackHole-configuratie.',
      stepsHeading: 'Stapsgewijze Discord-instelling',
      steps: [
        {
          title: 'Installeer Soundpad en de ingebouwde virtuele microfoon',
          body: 'Download de nieuwste Soundpad-release, sleep Soundpad.app naar Apps, open de app en klik op Installeren op de banner voor de virtuele microfoon. macOS vraagt eenmalig om je wachtwoord om Soundpad Virtual Mic te registreren.',
        },
        {
          title: 'Kies je echte microfoon in Soundpad',
          body: 'Open de instellingen van Soundpad, controleer of je fysieke microfoon (MacBook-microfoon, USB-microfoon of headset) is geselecteerd voor microfoondoorvoer en kies je koptelefoon of luidsprekers voor lokale weergave.',
        },
        {
          title: 'Wijzig het invoerapparaat in Discord',
          body: 'Ga in Discord naar Gebruikersinstellingen → Spraak en video en zet Invoerapparaat op Soundpad Virtual Mic. Laat Uitvoerapparaat staan op je normale koptelefoon of luidsprekers.',
        },
        {
          title: 'Schakel Krisp-ruisonderdrukking uit',
          body: 'Scrol naar Spraakverwerking en zet Ruisonderdrukking van Krisp op Geen. Krisp is getraind om alleen menselijke spraak door te laten en dempt muziek, toeters en meme-fragmenten agressief.',
        },
        {
          title: 'Pas indien nodig de invoergevoeligheid aan',
          body: 'Als zachte fragmenten de spraakdetectie niet activeren, zet Automatisch invoergevoeligheid bepalen in Discord uit en verlaag de schuifregelaar iets, of gebruik Push-to-Talk.',
        },
      ],
      tipLabel: 'Tip voor koptelefoongebruikers:',
      tipBody:
        'Soundpad scheidt het luidsprekervolume en het volume van de virtuele microfoon automatisch, zodat fragmenten prettig klinken in je eigen oren terwijl je heldere, consistente audio naar Discord stuurt.',
      clipsHeading: 'YouTube-clips en lokale audiobestanden gebruiken',
      clipsBody:
        'In Soundpad kun je lokale bestanden slepen, volledige mappen importeren of een link van YouTube, SoundCloud, TikTok of andere door yt-dlp ondersteunde sites plakken om clips direct in je bibliotheek op te slaan. Gebruik de ingebouwde trim-editor om intro’s of stiltes niet-destructief bij te snijden voordat je een sneltoets toewijst.',
      troubleHeading: 'Probleemoplossing voor Discord-soundboard',
      troubleHeaders: ['Symptoom', 'Waarschijnlijke oorzaak', 'Oplossing'],
      troubleRows: [
        [
          'Geluiden zijn gedempt of haperen voor vrienden',
          'Discord Krisp filtert audio die geen spraak is',
          'Zet Spraak en video → Ruisonderdrukking op Geen',
        ],
        [
          'Vrienden horen wel geluiden, maar niet jouw stem',
          'Microfoonmix gedempt of verkeerde fysieke microfoon geselecteerd',
          'Controleer het microfoonicoon op de afspeelbalk van Soundpad en kies je fysieke microfoon in Instellingen',
        ],
        [
          'Sneltoetsen werken niet tijdens games',
          'Toegankelijkheidsmachtiging niet verleend',
          'Schakel Soundpad in bij Systeeminstellingen → Privacy en beveiliging → Toegankelijkheid',
        ],
        [
          'Virtuele microfoon ontbreekt in Discord',
          'CoreAudio niet vernieuwd of driver niet geïnstalleerd',
          'Installeer de driver via Soundpad-instellingen en herstart Discord',
        ],
      ],
      faqHeading: 'Veelgestelde vragen',
      faqs: [
        {
          q: 'Waarom kapt Discord het geluid van mijn soundboard af?',
          a: 'Discord schakelt standaard Krisp-ruisonderdrukking in, waardoor muziek, memes en geluidseffecten als achtergrondlawaai worden herkend en weggefilterd. Open Discord → Gebruikersinstellingen → Spraak en video en zet Ruisonderdrukking op Geen.',
        },
        {
          q: 'Horen mijn vrienden mijn stem dubbel als ik Soundpad in Discord gebruik?',
          a: 'Nee. Soundpad mixt je echte microfoon en geluidseffecten in één Soundpad Virtual Mic-signaal en houdt het virtuele apparaat buiten je lokale koptelefoonuitgang, wat echo en dubbele stem voorkomt.',
        },
        {
          q: 'Werken globale sneltoetsen tijdens games op volledig scherm op de Mac?',
          a: 'Ja. Zodra je toestemming geeft via Systeeminstellingen → Privacy en beveiliging → Toegankelijkheid op macOS, activeren je sneltoetsen geluiden zelfs wanneer Discord of een game actief is.',
        },
        {
          q: 'Kan ik Soundpad op Discord gebruiken zonder Nitro te kopen?',
          a: 'Ja. Soundpad stuurt geluiden rechtstreeks via je virtuele microfoon, zodat je onbeperkt eigen MP3-, WAV-, FLAC-, M4A- en OGG-clips kunt afspelen in elk spraakkanaal of DM zonder Discord Nitro-limieten.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuele microfoon op Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Speel geluiden af via je microfoon op macOS zonder Audio MIDI Setup of betaalde Loopback-licenties. Ontdek hoe Soundpad Virtual Mic naast BlackHole werkt.',
      keywords:
        'virtuele microfoon mac, audio afspelen via microfoon mac, soundpad virtual mic, blackhole alternatief soundboard mac, macos virtuele microfoon discord zoom',
      breadcrumb: 'Virtuele microfoon op Mac',
      h1: 'Virtuele microfoon op Mac: ingebouwde routing vs BlackHole',
      lead: 'macOS wordt niet standaard geleverd met een virtuele microfoon om geluidseffecten in spraakchat te sturen. Zo lost de meegeleverde CoreAudio-driver van Soundpad dit in één klik op — zonder de volumetoetsen van macOS te breken of te botsen met BlackHole.',
      articleHeadline: 'Virtuele microfoon op Mac voor soundboards: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Hoe Soundpad audio routeert op macOS',
      howIntro:
        'Wanneer je een geluidsfragment afspeelt in Soundpad, decodeert de Rust-audio-engine het bestand in realtime en stuurt twee onafhankelijke stromen uit:',
      howBullets: [
        {
          label: 'Lokale monitorstroom:',
          body: 'afgespeeld op je gekozen koptelefoon of luidsprekers (je hoort alleen het geluidsfragment, nooit je eigen stem).',
        },
        {
          label: 'Virtuele microfoonstroom:',
          body: 'mixt je fysieke microfoon met de actieve soundboard-clips en schrijft het gecombineerde signaal naar Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Elke spraakapp — Discord, Zoom, Microsoft Teams, Slack-huddles, FaceTime, OBS of macOS-games — ziet Soundpad Virtual Mic als een standaard systeemmicrofoon.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Functie', 'Soundpad Virtual Mic', 'BlackHole (handmatig)', 'Loopback'],
      compareRows: [
        ['Prijs', 'Gratis (MIT)', 'Gratis (GPL)', 'Betaald ($99+)'],
        ['Audio MIDI Setup vereist', 'Nee — installatie met 1 klik', 'Ja (Meerdere uitvoer + Gecombineerd)', 'Nee'],
        ['macOS-volumetoetsen blijven werken', 'Ja', 'Uitgeschakeld bij Apparaat met meerdere uitvoer', 'Ja'],
        ['Ingebouwd soundboard + globale sneltoetsen', 'Ja', 'Nee (alleen routing-driver)', 'Nee (alleen routing-app)'],
        ['Werkt naast bestaande BlackHole-installatie', 'Ja', '—', 'Ja'],
      ],
      ossHeading: 'Gebouwd op opensource-fundamenten',
      ossBody:
        'Soundpad Virtual Mic is afgeleid van BlackHole van Existential Audio, gecompileerd onder een eigen driver-ID zodat het nooit botst met een bestaande BlackHole-installatie. Alles draait lokaal op je Mac zonder clouddiensten, zonder telemetrie en met minimale CPU-belasting.',
      faqHeading: 'Veelgestelde vragen',
      faqs: [
        {
          q: 'Moet ik BlackHole apart installeren om Soundpad op Mac te gebruiken?',
          a: 'Nee. Soundpad bundelt zijn eigen dedicated CoreAudio-driver genaamd Soundpad Virtual Mic, die je met één klik vanuit de app installeert.',
        },
        {
          q: 'Botst Soundpad Virtual Mic met BlackHole 2ch of Loopback?',
          a: 'Nee. Soundpad Virtual Mic gebruikt een unieke driver-bundle-ID en apparaatnaam, waardoor het probleemloos naast BlackHole, Loopback of Rogue Amoeba-apparaten staat.',
        },
        {
          q: 'Waarom is een speciale soundboard-microfoon makkelijker dan apparaten met meerdere uitvoer?',
          a: 'Met losse BlackHole moet je doorgaans Gecombineerde apparaten en Apparaten met meerdere uitvoer instellen in Audio MIDI Setup, wat de macOS-volumetoetsen uitschakelt en snel feedbacklussen veroorzaakt. Soundpad routeert je echte microfoon en clips rechtstreeks in Rust met aparte knoppen voor lokaal volume en microfoonvolume.',
        },
        {
          q: 'Hoe verwijder ik Soundpad Virtual Mic?',
          a: 'Je kunt de driver rechtstreeks verwijderen vanuit de Soundpad-instellingen, of /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver verwijderen en coreaudiod herstarten.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad-alternatief voor Mac — Gratis, native & opensource soundboard',
      metaDescription:
        'Op zoek naar Soundpad op Mac? Soundpad voor Mac is een gratis, opensource native macOS-soundboard met ingebouwde virtuele microfoon, globale sneltoetsen, afspeellijsten en YouTube-import.',
      keywords:
        'soundpad alternatief mac, soundpad voor mac, soundpad macos gratis, beste soundboard voor mac, windows soundpad mac alternatief',
      breadcrumb: 'Soundpad-alternatief voor Mac',
      h1: 'Het native gratis Soundpad-alternatief voor Mac',
      lead: 'Windows-gebruikers vertrouwen al jaren op Soundpad om geluidseffecten af te spelen in spraakchat, maar Soundpad van Steam is nooit voor macOS uitgebracht. Soundpad voor Mac brengt dezelfde directe workflow native naar Apple silicon- en Intel-Macs — helemaal gratis.',
      articleHeadline: 'Beste gratis Soundpad-alternatief voor Mac (native macOS-soundboard)',
      whyHeading: 'Waarom overstappers van Windows Soundpad zich meteen thuis voelen',
      whyBullets: [
        {
          label: 'Geen externe audiorouting-apps nodig:',
          body: 'de driver voor de virtuele microfoon installeer je met één klik rechtstreeks vanuit Soundpad.',
        },
        {
          label: 'Globale sneltoetsen overal:',
          body: 'druk op een sneltoets in games, Discord, Zoom of Microsoft Teams om elke clip direct af te spelen.',
        },
        {
          label: 'Zowel jij als je vrienden horen de audio:',
          body: 'aparte regelaars voor luidsprekervolume en virtuele microfoon zorgen voor de ideale balans zonder iemands oren te overbelasten.',
        },
        {
          label: 'Afspeellijsten, pictogram- en lijstweergave en direct zoeken:',
          body: 'organiseer meme-packs, tabletop-RPG-effecten of stream-stingers precies zoals in een native Mac-app.',
        },
        {
          label: 'Niet-destructief bijsnijden & volume per geluid:',
          body: 'knip intro’s weg of balanceer luide clips zonder de originele audiobestanden aan te passen.',
        },
        {
          label: 'Importeren vanaf bestanden of URL’s:',
          body: 'ondersteunt MP3, WAV, FLAC, M4A, OGG, AIFF, Opus en directe links via yt-dlp.',
        },
      ],
      compareHeading: 'Hoe Soundpad voor Mac zich verhoudt',
      compareHeaders: ['Mogelijkheid', 'Soundpad voor Mac', 'Windows Soundpad (Steam)', 'Web / Nitro-soundboards'],
      compareRows: [
        ['Draait native op macOS', 'Ja (Apple silicon & Intel)', 'Nee (alleen Windows)', 'Alleen browser / Discord'],
        ['Prijs & cliplimiet', 'Gratis, onbeperkt aantal clips', 'Betaald (demolimiet van 10 geluiden)', 'Abonnement / slotlimieten'],
        ['Werkt in Zoom, Microsoft Teams, Slack & games', 'Ja (systeem-virtuele microfoon)', 'Ja (Windows)', 'Nee (slechts één app)'],
        ['Opensource & offline', 'Ja (MIT)', 'Gesloten broncode', 'Cloudgehost'],
        ['Interfacetalen', '40 talen', '~20 talen', 'Varieert'],
      ],
      faqHeading: 'Veelgestelde vragen',
      faqs: [
        {
          q: 'Is Steam Soundpad beschikbaar voor Mac?',
          a: 'Nee. Leppsoft Soundpad op Steam is alleen voor Windows omdat het afhankelijk is van Windows WASAPI-audiohooks. Soundpad voor Mac is een onafhankelijke, gratis, opensource macOS-app die speciaal rond CoreAudio is gebouwd.',
        },
        {
          q: 'Heeft Soundpad voor Mac een geluidslimiet of proefbeperking?',
          a: 'Nee. Soundpad voor Mac is volledig gratis onder de MIT-licentie — geen limiet van 10 geluiden, geen abonnement, geen account en geen advertenties.',
        },
        {
          q: 'Kan ik meerdere geluiden tegelijk over elkaar afspelen?',
          a: 'Ja. Je kunt in Instellingen schakelen tussen het vervangen van de huidige clip of het gelijktijdig overlappen van meerdere clips.',
        },
        {
          q: 'Welke macOS-apps werken met Soundpad voor Mac?',
          a: 'Elke app waarin je een microfooningang kunt kiezen: Discord, Zoom, Microsoft Teams, Slack, Google Meet (in Safari/Chrome/Firefox), FaceTime, OBS Studio en macOS-games.',
        },
      ],
    },
  },

  tr: {
    ui: {
      homeBreadcrumb: 'Mac için Soundpad',
      downloadCtaPrefix: 'Soundpad İndir',
      updatedLabel: 'Güncellendi',
      discordMetaSuffix: 'Ücretsiz ve MIT açık kaynak · Apple silicon ve Intel',
      virtualMicMetaSuffix: 'Yerel Rust ses motoru · Açık kaynaklı CoreAudio HAL sürücüsü',
      alternativeMetaSuffix: 'MIT açık kaynak · Yerel SwiftUI + Rust',
      relatedHeading: 'İlgili rehberler',
      homeCardTitle: 'Mac için Soundpad Ana Sayfası',
      homeCardDesc: 'Tüm özellikler, ekran görüntüleri, 40 dil desteği ve doğrudan indirme.',
    },
    cards: {
      discord: {
        title: 'Mac’te Discord Soundboard',
        description:
          'Adım adım Discord kurulumu, Krisp gürültü azaltma çözümü ve çift ses yankısını önleme.',
      },
      virtualMic: {
        title: 'Dahili Sanal Mikrofon vs BlackHole',
        description:
          'Soundpad Virtual Mic’in macOS üzerinde nasıl yerel çalıştığı ve BlackHole veya Loopback ile çakışmadan nasıl bir arada kullanıldığı.',
      },
      alternative: {
        title: 'Mac için Soundpad Alternatifi',
        description:
          'Genel kısayollar, çalma listeleri ve sıfır ücretle Windows Soundpad için yerel macOS alternatifi.',
      },
    },
    discord: {
      metaTitle: 'Mac için Discord Soundboard — Ücretsiz Kurulum Rehberi (Nitro Yok, BlackHole Yok)',
      metaDescription:
        'Soundpad ile Mac’te ücretsiz Discord soundboard nasıl kurulur? Adım adım sanal mikrofon kurulumu, Krisp gürültü azaltma ayarı, genel kısayollar ve yankı önleme.',
      keywords:
        'discord soundboard mac, mac discord ses paneli, ücretsiz discord soundboard macos, mikrofondan ses çalma discord mac, krisp soundboard çözümü',
      breadcrumb: 'Mac’te Discord Soundboard',
      h1: 'Mac’te Ücretsiz Discord Soundboard Nasıl Kurulur?',
      lead: 'macOS üzerindeki herhangi bir Discord ses kanalında sınırsız özel MP3, WAV, FLAC, M4A ve OGG ses klipleri çalın — genel kısayollarla, Nitro ücreti olmadan ve ayrı BlackHole kurulumuna gerek kalmadan.',
      stepsHeading: 'Adım adım Discord kurulumu',
      steps: [
        {
          title: 'Soundpad’i ve dahili sanal mikrofonu yükleyin',
          body: 'En güncel Soundpad sürümünü indirin, Soundpad.app dosyasını Uygulamalar klasörüne taşıyın, uygulamayı açın ve sanal mikrofon uyarısında Yükle’ye tıklayın. macOS, Soundpad Virtual Mic’i kaydetmek için parolanızı bir kez sorar.',
        },
        {
          title: 'Soundpad içinde gerçek mikrofonunuzu seçin',
          body: 'Soundpad Ayarları’nı açın, mikrofon aktarımı için fiziksel mikrofonunuzun (MacBook mikrofonu, USB mikrofon veya kulaklık) seçili olduğunu doğrulayın ve yerel dinleme için kulaklığınızı veya hoparlörünüzü seçin.',
        },
        {
          title: 'Discord’un Giriş Aygıtı’nı değiştirin',
          body: 'Discord’da Kullanıcı Ayarları → Ses ve Görüntü yolunu açın ve Giriş Aygıtı’nı Soundpad Virtual Mic olarak ayarlayın. Çıkış Aygıtı’nı normal kulaklığınızda veya hoparlörünüzde bırakın.',
        },
        {
          title: 'Krisp gürültü azaltmayı kapatın',
          body: 'Ses İşleme bölümüne inin ve Gürültü Azaltma ayarını Krisp yerine Hiçbiri yapın. Krisp yalnızca insan sesini tutacak şekilde eğitilmiştir; müzik, korna ve meme kliplerini sert biçimde keser.',
        },
        {
          title: 'Gerekirse giriş duyarlılığını ayarlayın',
          body: 'Kısık sesli klipler ses kapısını açmıyorsa Discord’da Giriş duyarlılığını otomatik belirle seçeneğini kapatıp kaydırıcıyı biraz düşürün veya Bas-Konuş kullanın.',
        },
      ],
      tipLabel: 'Kulaklık kullanıcıları için ipucu:',
      tipBody:
        'Soundpad hoparlör sesini ve sanal mikrofon sesini otomatik olarak ayırır; böylece klipleri kendi kulağınızda rahat bir seviyede tutarken Discord’a net ve dengeli ses gönderebilirsiniz.',
      clipsHeading: 'YouTube ve yerel ses kliplerini kullanma',
      clipsBody:
        'Soundpad’de yerel dosyaları sürükleyip bırakabilir, tüm klasörleri içe aktarabilir veya YouTube, SoundCloud, TikTok ve yt-dlp destekli diğer sitelerden bağlantı yapıştırarak klipleri doğrudan kitaplığınıza kaydedebilirsiniz. Kısayol atamadan önce dahili kırpma düzenleyicisiyle girişleri veya sessizlikleri dosyayı bozmadan kesebilirsiniz.',
      troubleHeading: 'Discord soundboard sorun giderme',
      troubleHeaders: ['Belirti', 'Olası neden', 'Çözüm'],
      troubleRows: [
        [
          'Sesler arkadaşlara kesik veya sessiz gidiyor',
          'Discord Krisp konuşma dışı sesleri filtreliyor',
          'Ses ve Görüntü → Gürültü Azaltma ayarını Hiçbiri yapın',
        ],
        [
          'Arkadaşlar sesleri duyuyor ama sizin sesinizi duymuyor',
          'Mikrofon miksi kapalı veya yanlış fiziksel mikrofon seçili',
          'Soundpad oynatıcı çubuğundaki mikrofon simgesini kontrol edin ve Ayarlar’dan fiziksel mikrofonunuzu seçin',
        ],
        [
          'Oyun içindeyken kısayollar çalışmıyor',
          'Erişilebilirlik izni verilmemiş',
          'Sistem Ayarları → Gizlilik ve Güvenlik → Erişilebilirlik altından Soundpad’i etkinleştirin',
        ],
        [
          'Sanal mikrofon Discord’da görünmüyor',
          'CoreAudio yenilenmemiş veya sürücü yüklenmemiş',
          'Soundpad Ayarları’ndan sürücüyü yükleyin, ardından Discord’u yeniden başlatın',
        ],
      ],
      faqHeading: 'Sık sorulan sorular',
      faqs: [
        {
          q: 'Discord neden soundboard sesimi kesiyor?',
          a: 'Discord varsayılan olarak Krisp gürültü azaltmayı açar; bu özellik müzik, meme ve ses efektlerini arka plan gürültüsü sanarak filtreler. Discord → Kullanıcı Ayarları → Ses ve Görüntü bölümünden Gürültü Azaltma’yı Hiçbiri yapın.',
        },
        {
          q: 'Discord’da Soundpad kullanırken arkadaşlarım sesimi iki kez mi duyar?',
          a: 'Hayır. Soundpad gerçek mikrofonunuzu ve ses efektlerini tek bir Soundpad Virtual Mic akışında birleştirir ve sanal aygıtı yerel kulaklık çıkışınızdan ayrı tutarak yankıyı ve çift sesi önler.',
        },
        {
          q: 'Mac’te tam ekran oyun oynarken genel kısayollar çalışır mı?',
          a: 'Evet. macOS Sistem Ayarları → Gizlilik ve Güvenlik → Erişilebilirlik altında izin verdiğinizde, Discord veya bir oyun odaktayken bile kısayollarınız sesleri tetikler.',
        },
        {
          q: 'Nitro satın almadan Discord’da Soundpad kullanabilir miyim?',
          a: 'Evet. Soundpad sesleri doğrudan sanal mikrofonunuz üzerinden iletir; böylece Discord Nitro sınırlarına takılmadan herhangi bir ses kanalında veya özel mesajda sınırsız MP3, WAV, FLAC, M4A ve OGG klip çalabilirsiniz.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac’te Sanal Mikrofon: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Audio MIDI Setup ayarlamadan veya ücretli Loopback lisansı almadan macOS’te mikrofonunuzdan ses çalın. Soundpad Virtual Mic’in BlackHole ile birlikte nasıl çalıştığını öğrenin.',
      keywords:
        'sanal mikrofon mac, mikrofondan ses çalma mac, soundpad virtual mic, blackhole alternatifi soundboard mac, macos sanal mikrofon discord zoom',
      breadcrumb: 'Mac’te Sanal Mikrofon',
      h1: 'Mac’te Sanal Mikrofon: Dahili Yönlendirme vs BlackHole',
      lead: 'macOS, sesli sohbete ses efekti göndermek için yerleşik bir sanal mikrofonla gelmez. Soundpad ile birlikte gelen CoreAudio sürücüsünün bunu tek tıkla — macOS ses tuşlarını bozmadan ve BlackHole ile çakışmadan — nasıl çözdüğünü inceleyin.',
      articleHeadline: 'Soundboard’lar için Mac’te Sanal Mikrofon: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Soundpad macOS’te sesi nasıl yönlendirir?',
      howIntro:
        'Soundpad’de bir ses klibi oynattığınızda Rust ses motoru dosyayı gerçek zamanlı çözer ve iki bağımsız akış gönderir:',
      howBullets: [
        {
          label: 'Yerel dinleme akışı:',
          body: 'seçtiğiniz kulaklığa veya hoparlöre çalınır (yalnızca ses klibini duyarsınız, kendi sesinizi asla duymazsınız).',
        },
        {
          label: 'Sanal mikrofon akışı:',
          body: 'fiziksel mikrofonunuzu aktif soundboard klipleriyle miksler ve birleşik sinyali Soundpad Virtual Mic’e yazar.',
        },
      ],
      howOutro:
        'Discord, Zoom, Microsoft Teams, Slack sohbetleri, FaceTime, OBS veya macOS oyunları dahil tüm ses uygulamaları Soundpad Virtual Mic’i standart bir sistem mikrofonu olarak görür.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Özellik', 'Soundpad Virtual Mic', 'BlackHole (manuel)', 'Loopback'],
      compareRows: [
        ['Fiyat', 'Ücretsiz (MIT)', 'Ücretsiz (GPL)', 'Ücretli ($99+)'],
        ['Audio MIDI Setup gerekir mi', 'Hayır — tek tıkla kurulum', 'Evet (Çoklu Çıkış + Birleşik)', 'Hayır'],
        ['macOS donanım ses tuşları çalışmaya devam eder', 'Evet', 'Çoklu Çıkış Aygıtında devre dışı', 'Evet'],
        ['Dahili soundboard + genel kısayollar', 'Evet', 'Hayır (yalnızca yönlendirme sürücüsü)', 'Hayır (yalnızca yönlendirme uygulaması)'],
        ['Mevcut BlackHole kurulumuyla birlikte çalışır', 'Evet', '—', 'Evet'],
      ],
      ossHeading: 'Açık kaynak temelleri üzerine kurulu',
      ossBody:
        'Soundpad Virtual Mic, Existential Audio tarafından geliştirilen BlackHole temel alınarak kendi benzersiz sürücü kimliğiyle derlenmiştir; bu sayede mevcut bir BlackHole kurulumuyla asla çakışmaz. Her şey bulut servisi olmadan, telemetri olmadan ve minimum CPU kullanımıyla tamamen Mac’inizde yerel çalışır.',
      faqHeading: 'Sık sorulan sorular',
      faqs: [
        {
          q: 'Mac’te Soundpad kullanmak için BlackHole’u ayrıca kurmam gerekir mi?',
          a: 'Hayır. Soundpad, uygulama içinden tek tıkla kurulan Soundpad Virtual Mic adlı kendi özel CoreAudio sürücüsüyle birlikte gelir.',
        },
        {
          q: 'Soundpad Virtual Mic, BlackHole 2ch veya Loopback ile çakışır mı?',
          a: 'Hayır. Soundpad Virtual Mic kendine özgü sürücü paket kimliği ve aygıt adı kullanır; bu nedenle BlackHole, Loopback veya Rogue Amoeba aygıtlarının yanında sorunsuz çalışır.',
        },
        {
          q: 'Özel bir soundboard sanal mikrofonu neden Çoklu Çıkış Aygıtlarından daha kolaydır?',
          a: 'Saf BlackHole ile normalde Audio MIDI Setup içinde Birleşik Aygıtlar ve Çoklu Çıkış Aygıtları kurmanız gerekir; bu da macOS ses tuşlarını devre dışı bırakır ve kolayca geri besleme döngüsü oluşturabilir. Soundpad gerçek mikrofonunuzu ve klipleri ayrı yerel ve mikrofon ses kontrolleriyle doğrudan Rust içinde yönlendirir.',
        },
        {
          q: 'Soundpad Virtual Mic nasıl kaldırılır?',
          a: 'Sürücüyü doğrudan Soundpad Ayarları’ndan kaldırabilir veya /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver dosyasını silip coreaudiod servisini yeniden başlatabilirsiniz.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac için Soundpad Alternatifi — Ücretsiz, Yerel ve Açık Kaynak Soundboard',
      metaDescription:
        'Mac’te Soundpad mi arıyorsunuz? Mac için Soundpad; dahili sanal mikrofon, genel kısayollar, çalma listeleri ve YouTube içe aktarma özellikli ücretsiz, açık kaynaklı yerel macOS soundboard uygulamasıdır.',
      keywords:
        'soundpad alternatifi mac, mac için soundpad, soundpad macos ücretsiz, mac en iyi soundboard, windows soundpad mac karşılığı',
      breadcrumb: 'Mac için Soundpad Alternatifi',
      h1: 'Mac için Yerel ve Ücretsiz Soundpad Alternatifi',
      lead: 'Windows kullanıcıları sesli sohbetlerde ses efekti tetiklemek için yıllardır Soundpad kullanıyor, ancak Steam’deki Soundpad hiçbir zaman macOS için çıkmadı. Mac için Soundpad aynı anlık iş akışını Apple silicon ve Intel Mac’lere yerel olarak ve ücretsiz getirir.',
      articleHeadline: 'Mac için En İyi Ücretsiz Soundpad Alternatifi (Yerel macOS Soundboard)',
      whyHeading: 'Windows Soundpad’den geçenler neden yabancılık çekmiyor?',
      whyBullets: [
        {
          label: 'Harici ses yönlendirme uygulaması yok:',
          body: 'sanal mikrofon sürücüsü Soundpad içinden tek tıkla kurulur.',
        },
        {
          label: 'Her yerde çalışan genel kısayollar:',
          body: 'oyunların, Discord’un, Zoom’un veya Microsoft Teams’in içinden tek bir kısayolla herhangi bir klibi anında tetikleyin.',
        },
        {
          label: 'Sesi hem siz hem arkadaşlarınız duyarsınız:',
          body: 'ayrı hoparlör ve sanal mikrofon ses düzeyleri kimsenin kulağını rahatsız etmeden ideal dengeyi kurmanızı sağlar.',
        },
        {
          label: 'Çalma listeleri, simge ve liste görünümleri, anlık arama:',
          body: 'meme paketlerini, masaüstü RPG efektlerini veya yayın geçişlerini tıpkı yerel bir Mac uygulaması gibi düzenleyin.',
        },
        {
          label: 'Kayıpsız kırpma ve ses başına seviye ayarı:',
          body: 'orijinal ses dosyalarını değiştirmeden girişleri kesin veya yüksek sesli klipleri dengeleyin.',
        },
        {
          label: 'Dosyalardan veya URL’lerden içe aktarın:',
          body: 'MP3, WAV, FLAC, M4A, OGG, AIFF, Opus biçimlerini ve yt-dlp üzerinden doğrudan bağlantıları destekler.',
        },
      ],
      compareHeading: 'Mac için Soundpad karşılaştırması',
      compareHeaders: ['Özellik', 'Mac için Soundpad', 'Windows Soundpad (Steam)', 'Web / Nitro Soundboard’lar'],
      compareRows: [
        ['macOS’te yerel çalışır', 'Evet (Apple silicon ve Intel)', 'Hayır (yalnızca Windows)', 'Yalnızca tarayıcı / Discord'],
        ['Fiyat ve klip sınırı', 'Ücretsiz, sınırsız klip', 'Ücretli (10 seslik demo sınırı)', 'Abonelik / yuva sınırları'],
        ['Zoom, Microsoft Teams, Slack ve oyunlarda çalışır', 'Evet (sistem sanal mikrofonu)', 'Evet (Windows)', 'Hayır (yalnızca tek uygulama)'],
        ['Açık kaynak ve çevrimdışı', 'Evet (MIT)', 'Kapalı kaynak', 'Bulut tabanlı'],
        ['Arayüz dilleri', '40 dil', '~20 dil', 'Değişken'],
      ],
      faqHeading: 'Sık sorulan sorular',
      faqs: [
        {
          q: 'Steam Soundpad Mac için mevcut mu?',
          a: 'Hayır. Steam’deki Leppsoft Soundpad, Windows WASAPI ses kancalarına dayandığı için yalnızca Windows’ta çalışır. Mac için Soundpad ise özellikle CoreAudio etrafında geliştirilmiş bağımsız, ücretsiz ve açık kaynaklı bir macOS uygulamasıdır.',
        },
        {
          q: 'Mac için Soundpad’de ses sınırı veya deneme kısıtlaması var mı?',
          a: 'Hayır. Mac için Soundpad MIT lisansı altında tamamen ücretsizdir — 10 seslik demo sınırı, abonelik, hesap zorunluluğu veya reklam yoktur.',
        },
        {
          q: 'Aynı anda birden fazla sesi üst üste çalabilir miyim?',
          a: 'Evet. Ayarlar’dan mevcut klibi değiştirme veya birden fazla klibi aynı anda üst üste oynatma modu arasında geçiş yapabilirsiniz.',
        },
        {
          q: 'Mac için Soundpad hangi macOS uygulamalarıyla çalışır?',
          a: 'Mikrofon girişi seçmenize izin veren tüm uygulamalarla: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safari/Chrome/Firefox), FaceTime, OBS Studio ve macOS oyunları.',
        },
      ],
    },
  },

  ru: {
    ui: {
      homeBreadcrumb: 'Soundpad для Mac',
      downloadCtaPrefix: 'Скачать Soundpad',
      updatedLabel: 'Обновлено',
      discordMetaSuffix: 'Бесплатно и открытый код MIT · Apple silicon и Intel',
      virtualMicMetaSuffix: 'Нативный аудиодвижок на Rust · Открытый драйвер CoreAudio HAL',
      alternativeMetaSuffix: 'Открытый код MIT · Нативный SwiftUI + Rust',
      relatedHeading: 'Похожие руководства',
      homeCardTitle: 'Главная страница Soundpad для Mac',
      homeCardDesc: 'Полный список функций, скриншоты, 40 языков и прямая загрузка.',
    },
    cards: {
      discord: {
        title: 'Саундборд для Discord на Mac',
        description:
          'Пошаговая настройка Discord, отключение шумоподавления Krisp и защита от эха и дублирования голоса.',
      },
      virtualMic: {
        title: 'Встроенный виртуальный микрофон vs BlackHole',
        description:
          'Как Soundpad Virtual Mic работает нативно в macOS и без конфликтов уживается с BlackHole и Loopback.',
      },
      alternative: {
        title: 'Альтернатива Soundpad для Mac',
        description:
          'Нативная альтернатива Windows Soundpad для macOS с глобальными горячими клавишами, плейлистами и без оплаты.',
      },
    },
    discord: {
      metaTitle: 'Саундборд для Discord на Mac — Бесплатная настройка (Без Nitro и BlackHole)',
      metaDescription:
        'Как бесплатно настроить саундборд для Discord на Mac с помощью Soundpad. Пошаговая установка виртуального микрофона, отключение Krisp, горячие клавиши и устранение эха.',
      keywords:
        'саундборд discord mac, soundpad для discord mac, бесплатный саундборд macos, воспроизвести звук в микрофон discord mac, krisp глушит звуки discord',
      breadcrumb: 'Саундборд для Discord на Mac',
      h1: 'Как бесплатно настроить саундборд для Discord на Mac',
      lead: 'Воспроизводите любые собственные звуки в форматах MP3, WAV, FLAC, M4A и OGG в любом голосовом канале Discord на macOS — с глобальными горячими клавишами, без подписки Nitro и без отдельной настройки BlackHole.',
      stepsHeading: 'Пошаговая настройка Discord',
      steps: [
        {
          title: 'Установите Soundpad и встроенный виртуальный микрофон',
          body: 'Скачайте последнюю версию Soundpad, перетащите Soundpad.app в папку Программы, запустите приложение и нажмите «Установить» на баннере виртуального микрофона. macOS один раз запросит пароль для регистрации Soundpad Virtual Mic.',
        },
        {
          title: 'Выберите свой реальный микрофон в Soundpad',
          body: 'Откройте настройки Soundpad, убедитесь, что выбран ваш физический микрофон (встроенный микрофон MacBook, USB-микрофон или гарнитура) для передачи голоса, и укажите наушники или динамики для локального прослушивания.',
        },
        {
          title: 'Переключите устройство ввода в Discord',
          body: 'В Discord откройте Настройки пользователя → Голос и видео и выберите Soundpad Virtual Mic в поле «Устройство ввода». В поле «Устройство вывода» оставьте ваши обычные наушники или динамики.',
        },
        {
          title: 'Отключите шумоподавление Krisp',
          body: 'Прокрутите до раздела «Обработка голоса» и переключите «Шумоподавление» с Krisp на Нет. Krisp обучен пропускать только человеческую речь и агрессивно вырезает музыку, гудки и звуковые мемы.',
        },
        {
          title: 'При необходимости настройте чувствительность ввода',
          body: 'Если тихие клипы не активируют передачу голоса, отключите «Определять чувствительность ввода автоматически» в Discord и немного сдвиньте ползунок влево или используйте «Режим рации».',
        },
      ],
      tipLabel: 'Совет для пользователей наушников:',
      tipBody:
        'Soundpad автоматически разделяет громкость динамиков и громкость виртуального микрофона, чтобы клипы звучали комфортно в ваших ушах, а в Discord уходил чистый и ровный сигнал.',
      clipsHeading: 'Клипы с YouTube и локальные аудиофайлы',
      clipsBody:
        'В Soundpad можно перетаскивать локальные файлы, импортировать целые папки или вставлять ссылки с YouTube, SoundCloud, TikTok и других сайтов, поддерживаемых yt-dlp, сохраняя клипы прямо в библиотеку. Встроенный редактор обрезки позволяет убрать вступление или тишину без изменения исходного файла перед назначением горячей клавиши.',
      troubleHeading: 'Решение проблем с саундбордом в Discord',
      troubleHeaders: ['Проблема', 'Вероятная причина', 'Решение'],
      troubleRows: [
        [
          'Друзья не слышат звуки или они прерываются',
          'Discord Krisp фильтрует неречевой звук',
          'Установите Голос и видео → Шумоподавление → Нет',
        ],
        [
          'Друзья слышат звуки, но не слышат ваш голос',
          'Микрофон в миксе выключен или выбран не тот физический микрофон',
          'Проверьте значок микрофона на панели плеера Soundpad и выберите свой физический микрофон в настройках',
        ],
        [
          'Горячие клавиши не срабатывают в играх',
          'Не выдано разрешение «Универсальный доступ»',
          'Включите Soundpad в Системные настройки → Конфиденциальность и безопасность → Универсальный доступ',
        ],
        [
          'Виртуальный микрофон не отображается в Discord',
          'CoreAudio не обновился или драйвер не установлен',
          'Установите драйвер в настройках Soundpad и перезапустите Discord',
        ],
      ],
      faqHeading: 'Часто задаваемые вопросы',
      faqs: [
        {
          q: 'Почему Discord обрезает или глушит звуки моего саундборда?',
          a: 'По умолчанию в Discord включено шумоподавление Krisp, которое принимает музыку, мемы и звуковые эффекты за фоновый шум и удаляет их. Откройте Discord → Настройки пользователя → Голос и видео и выберите «Нет» в пункте «Шумоподавление».',
        },
        {
          q: 'Будут ли друзья слышать мой голос дважды при использовании Soundpad в Discord?',
          a: 'Нет. Soundpad смешивает ваш реальный микрофон и звуковые эффекты в единый поток Soundpad Virtual Mic и не выводит виртуальное устройство в ваши наушники, полностью исключая эхо и дублирование голоса.',
        },
        {
          q: 'Работают ли глобальные горячие клавиши в полноэкранных играх на Mac?',
          a: 'Да. После выдачи разрешения в Системные настройки → Конфиденциальность и безопасность → Универсальный доступ ваши сочетания клавиш срабатывают даже при активном окне Discord или полноэкранной игры.',
        },
        {
          q: 'Можно ли пользоваться Soundpad в Discord без подписки Nitro?',
          a: 'Да. Soundpad передает звуки напрямую через виртуальный микрофон, поэтому вы можете воспроизводить любые клипы MP3, WAV, FLAC, M4A и OGG без ограничений в любых голосовых каналах и личных звонках без Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Виртуальный микрофон для Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Воспроизводите звуки через микрофон в macOS без настройки Audio MIDI Setup и покупки Loopback. Узнайте, как Soundpad Virtual Mic работает рядом с BlackHole.',
      keywords:
        'виртуальный микрофон mac, воспроизводить звук в микрофон mac, soundpad virtual mic, альтернатива blackhole саундборд mac, виртуальный микрофон macos discord zoom',
      breadcrumb: 'Виртуальный микрофон на Mac',
      h1: 'Виртуальный микрофон на Mac: встроенная маршрутизация vs BlackHole',
      lead: 'В macOS нет встроенного виртуального микрофона для передачи звуковых эффектов в голосовой чат. Вот как комплектный драйвер CoreAudio в Soundpad решает эту задачу в один клик — не ломая клавиши громкости macOS и не конфликтуя с BlackHole.',
      articleHeadline: 'Виртуальный микрофон для саундборда на Mac: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Как Soundpad маршрутизирует звук в macOS',
      howIntro:
        'Когда вы запускаете клип в Soundpad, аудиодвижок на Rust декодирует файл в реальном времени и формирует два независимых потока:',
      howBullets: [
        {
          label: 'Поток локального мониторинга:',
          body: 'воспроизводится в выбранные наушники или динамики (вы слышите только звуковой клип, но не свой собственный голос).',
        },
        {
          label: 'Поток виртуального микрофона:',
          body: 'смешивает ваш физический микрофон с активными клипами саундборда и отправляет объединенный сигнал в Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Любое голосовое приложение — Discord, Zoom, Microsoft Teams, чаты Slack, FaceTime, OBS или игры на macOS — видит Soundpad Virtual Mic как обычный системный микрофон.',
      compareHeading: 'Сравнение Soundpad Virtual Mic, BlackHole и Loopback',
      compareHeaders: ['Параметр', 'Soundpad Virtual Mic', 'BlackHole (вручную)', 'Loopback'],
      compareRows: [
        ['Цена', 'Бесплатно (MIT)', 'Бесплатно (GPL)', 'Платно (от $99)'],
        ['Нужна настройка в Audio MIDI Setup', 'Нет — установка в 1 клик', 'Да (Многовыходное + Агрегатное)', 'Нет'],
        ['Аппаратные клавиши громкости macOS работают', 'Да', 'Отключаются на многовыходном устройстве', 'Да'],
        ['Встроенный саундборд + глобальные хоткеи', 'Да', 'Нет (только драйвер маршрутизации)', 'Нет (только маршрутизация)'],
        ['Совместимость с установленным BlackHole', 'Да', '—', 'Да'],
      ],
      ossHeading: 'Построен на открытом исходном коде',
      ossBody:
        'Soundpad Virtual Mic основан на BlackHole от Existential Audio и скомпилирован с собственным идентификатором драйвера, поэтому никогда не конфликтует с уже установленным BlackHole. Всё работает локально на вашем Mac без облачных сервисов, телеметрии и лишней нагрузки на процессор.',
      faqHeading: 'Часто задаваемые вопросы',
      faqs: [
        {
          q: 'Нужно ли отдельно устанавливать BlackHole для работы Soundpad на Mac?',
          a: 'Нет. В Soundpad уже встроен собственный драйвер CoreAudio под названием Soundpad Virtual Mic, который устанавливается в один клик прямо из приложения.',
        },
        {
          q: 'Конфликтует ли Soundpad Virtual Mic с BlackHole 2ch или Loopback?',
          a: 'Нет. Soundpad Virtual Mic использует уникальный идентификатор пакета драйвера и собственное имя устройства, поэтому спокойно работает одновременно с BlackHole, Loopback и другими устройствами Rogue Amoeba.',
        },
        {
          q: 'Почему специализированный виртуальный микрофон удобнее многовыходных устройств?',
          a: 'При ручной настройке BlackHole обычно приходится создавать агрегатные и многовыходные устройства в Audio MIDI Setup, из-за чего перестают работать клавиши громкости macOS и легко возникает обратная связь. Soundpad смешивает ваш микрофон и клипы напрямую в Rust с раздельными регуляторами громкости.',
        },
        {
          q: 'Как удалить Soundpad Virtual Mic?',
          a: 'Драйвер можно удалить прямо в настройках Soundpad либо вручную удалить /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver и перезапустить coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Альтернатива Soundpad для Mac — Бесплатный нативный саундборд с открытым кодом',
      metaDescription:
        'Ищете Soundpad на Mac? Soundpad для Mac — бесплатный нативный саундборд для macOS с открытым кодом, встроенным виртуальным микрофоном, горячими клавишами, плейлистами и импортом с YouTube.',
      keywords:
        'альтернатива soundpad mac, soundpad для mac, soundpad macos бесплатно, лучший саундборд для mac, аналог soundpad windows на mac',
      breadcrumb: 'Альтернатива Soundpad для Mac',
      h1: 'Нативная бесплатная альтернатива Soundpad для Mac',
      lead: 'Пользователи Windows давно используют Soundpad для запуска звуковых эффектов в голосовом чате, но версия Soundpad из Steam так и не вышла для macOS. Soundpad для Mac переносит тот же мгновенный рабочий процесс нативно на Mac с Apple silicon и Intel — совершенно бесплатно.',
      articleHeadline: 'Лучшая бесплатная альтернатива Soundpad для Mac (нативный саундборд для macOS)',
      whyHeading: 'Почему перешедшие с Windows Soundpad сразу чувствуют себя как дома',
      whyBullets: [
        {
          label: 'Никаких сторонних утилит маршрутизации звука:',
          body: 'драйвер виртуального микрофона устанавливается в один клик прямо из Soundpad.',
        },
        {
          label: 'Глобальные горячие клавиши повсюду:',
          body: 'нажимайте сочетания клавиш прямо в играх, Discord, Zoom или Microsoft Teams для мгновенного запуска любого клипа.',
        },
        {
          label: 'Звук слышите и вы, и ваши друзья:',
          body: 'раздельные регуляторы громкости динамиков и виртуального микрофона позволяют настроить идеальный баланс без перегрузки ушей.',
        },
        {
          label: 'Плейлисты, режимы значков и списка, мгновенный поиск:',
          body: 'упорядочивайте подборки мемов, эффекты для настольных RPG или джинглы для стримов как в нативном приложении Mac.',
        },
        {
          label: 'Недеструктивная обрезка и громкость для каждого звука:',
          body: 'обрезайте тишину и выравнивайте громкие клипы, не изменяя исходные аудиофайлы.',
        },
        {
          label: 'Импорт из файлов и по ссылкам:',
          body: 'поддерживаются MP3, WAV, FLAC, M4A, OGG, AIFF, Opus и прямая загрузка по ссылкам через yt-dlp.',
        },
      ],
      compareHeading: 'Сравнение Soundpad для Mac с аналогами',
      compareHeaders: ['Возможность', 'Soundpad для Mac', 'Windows Soundpad (Steam)', 'Веб / Nitro саундборды'],
      compareRows: [
        ['Нативная работа на macOS', 'Да (Apple silicon и Intel)', 'Нет (только Windows)', 'Только браузер / Discord'],
        ['Цена и лимит клипов', 'Бесплатно, без ограничений', 'Платно (демо до 10 звуков)', 'Подписка / лимит слотов'],
        ['Работа в Zoom, Microsoft Teams, Slack и играх', 'Да (системный виртуальный микрофон)', 'Да (Windows)', 'Нет (только одно приложение)'],
        ['Открытый код и офлайн-работа', 'Да (MIT)', 'Закрытый исходный код', 'Облачный сервис'],
        ['Языки интерфейса', '40 языков', '~20 языков', 'Зависит от сервиса'],
      ],
      faqHeading: 'Часто задаваемые вопросы',
      faqs: [
        {
          q: 'Есть ли Soundpad из Steam для Mac?',
          a: 'Нет. Leppsoft Soundpad в Steam работает только на Windows, поскольку использует аудиоперехваты Windows WASAPI. Soundpad для Mac — это независимое бесплатное приложение с открытым исходным кодом, созданное специально для CoreAudio на macOS.',
        },
        {
          q: 'Есть ли в Soundpad для Mac ограничение на количество звуков или пробный период?',
          a: 'Нет. Soundpad для Mac полностью бесплатен по лицензии MIT — без лимита в 10 звуков, без подписки, без регистрации и без рекламы.',
        },
        {
          q: 'Можно ли воспроизводить несколько звуков одновременно с наложением?',
          a: 'Да. В настройках можно переключаться между заменой текущего клипа и одновременным наложением нескольких клипов.',
        },
        {
          q: 'Какие приложения macOS работают с Soundpad для Mac?',
          a: 'Любые программы, в которых можно выбрать входной микрофон: Discord, Zoom, Microsoft Teams, Slack, Google Meet (в Safari, Chrome и Firefox), FaceTime, OBS Studio и игры на macOS.',
        },
      ],
    },
  },

  ja: {
    ui: {
      homeBreadcrumb: 'Soundpad for Mac',
      downloadCtaPrefix: 'Soundpad をダウンロード',
      updatedLabel: '更新日',
      discordMetaSuffix: '無料 & MIT オープンソース · Apple silicon & Intel 対応',
      virtualMicMetaSuffix: 'ネイティブ Rust オーディオエンジン · オープンソース CoreAudio HAL ドライバ',
      alternativeMetaSuffix: 'MIT オープンソース · ネイティブ SwiftUI + Rust',
      relatedHeading: '関連ガイド',
      homeCardTitle: 'Soundpad for Mac ホーム',
      homeCardDesc: '全機能一覧、スクリーンショット、40言語対応、直接ダウンロード。',
    },
    cards: {
      discord: {
        title: 'Mac で Discord サウンドボードを使う',
        description:
          'Discord の手順別セットアップ、Krisp ノイズ抑制の解除、声の二重エコー防止方法。',
      },
      virtualMic: {
        title: '内蔵仮想マイク vs BlackHole',
        description:
          'Soundpad Virtual Mic が macOS でネイティブ動作する仕組みと、BlackHole や Loopback との共存方法。',
      },
      alternative: {
        title: 'Mac 向け Soundpad 代替アプリ',
        description:
          'グローバルショートカット・プレイリスト対応、完全無料の Windows Soundpad 代替 macOS ネイティブアプリ。',
      },
    },
    discord: {
      metaTitle: 'Mac 用 Discord サウンドボード — 無料設定ガイド（Nitro不要・BlackHole不要）',
      metaDescription:
        'Soundpad を使って Mac で無料の Discord サウンドボードを設定する方法。仮想マイク導入、Krisp ノイズ抑制の対処、グローバルホットキー、エコー防止まで解説。',
      keywords:
        'discord サウンドボード mac, mac 効果音 discord, 無料 サウンドボード macos, マイクから効果音 discord mac, krisp 効果音 途切れる',
      breadcrumb: 'Mac で Discord サウンドボード',
      h1: 'Mac で無料の Discord サウンドボードを設定する方法',
      lead: 'macOS のどの Discord ボイスチャンネルでも、MP3・WAV・FLAC・M4A・OGG のカスタム効果音を無制限に再生できます。グローバルホットキー対応、Nitro 課金不要、別個の BlackHole 設定も不要です。',
      stepsHeading: 'Discord セットアップ手順',
      steps: [
        {
          title: 'Soundpad と内蔵仮想マイクをインストールする',
          body: '最新の Soundpad をダウンロードし、Soundpad.app をアプリケーションフォルダへ移動して起動します。仮想マイクのバナーで「インストール」をクリックすると、Soundpad Virtual Mic 登録のため macOS のパスワード入力が1回だけ求められます。',
        },
        {
          title: 'Soundpad 内で実際のマイクを選択する',
          body: 'Soundpad の設定を開き、マイクパススルー用に物理マイク（MacBook 内蔵マイク、USB マイク、ヘッドセットなど）が選択されていることを確認し、ローカル再生用のヘッドホンまたはスピーカーを選びます。',
        },
        {
          title: 'Discord の入力デバイスを切り替える',
          body: 'Discord で「ユーザー設定」→「音声・ビデオ」を開き、「入力デバイス」を Soundpad Virtual Mic に設定します。「出力デバイス」は普段のヘッドホンまたはスピーカーのままにします。',
        },
        {
          title: 'Krisp ノイズ抑制を無効にする',
          body: '下へスクロールして「音声処理」の「ノイズ抑制」を Krisp から「なし」に変更します。Krisp は人の話し声だけを残すよう学習されているため、BGM や効果音・ミーム音声を強力にカットしてしまいます。',
        },
        {
          title: '必要に応じて入力感度を調整する',
          body: '音量の小さいクリップで音声ゲートが開かない場合は、Discord の「入力感度を自動的に調整」をオフにしてスライダーを少し下げるか、プッシュトゥトークを使用してください。',
        },
      ],
      tipLabel: 'ヘッドホンユーザーへのヒント:',
      tipBody:
        'Soundpad はスピーカー音量と仮想マイク音量を自動で分離するため、自分の耳には心地よい音量を保ちつつ、Discord にはクリアで安定した音声を届けられます。',
      clipsHeading: 'YouTube やローカル音声クリップの活用',
      clipsBody:
        'Soundpad ではローカルファイルのドラッグ＆ドロップ、フォルダ一括読み込みに加え、YouTube・SoundCloud・TikTok など yt-dlp 対応サイトの URL を貼り付けてライブラリへ直接保存できます。ホットキーを割り当てる前に、内蔵トリムエディタで元ファイルを変更せず無音やイントロを切り出せます。',
      troubleHeading: 'Discord サウンドボードのトラブルシューティング',
      troubleHeaders: ['症状', '考えられる原因', '対処法'],
      troubleRows: [
        [
          '相手に効果音が聞こえない、または途切れる',
          'Discord の Krisp が音声以外の音を除去している',
          '音声・ビデオ → ノイズ抑制を「なし」に設定する',
        ],
        [
          '効果音は聞こえるが、自分の声が届かない',
          'マイクミックスがミュート、または別の物理マイクが選択されている',
          'Soundpad の再生バーのマイクアイコンを確認し、設定で物理マイクを選択する',
        ],
        [
          'ゲーム中にホットキーが反応しない',
          'アクセシビリティ権限が許可されていない',
          'システム設定 → プライバシーとセキュリティ → アクセシビリティ で Soundpad をオンにする',
        ],
        [
          'Discord に仮想マイクが表示されない',
          'CoreAudio が更新されていない、またはドライバ未インストール',
          'Soundpad の設定からドライバをインストールし、Discord を再起動する',
        ],
      ],
      faqHeading: 'よくある質問',
      faqs: [
        {
          q: 'Discord でサウンドボードの音が途切れたり消えたりするのはなぜですか？',
          a: 'Discord は初期設定で Krisp ノイズ抑制が有効になっており、音楽やミーム・効果音を環境ノイズとみなして遮断するためです。Discord → ユーザー設定 → 音声・ビデオ を開き、「ノイズ抑制」を「なし」に変更してください。',
        },
        {
          q: 'Discord で Soundpad を使うと、相手に自分の声が二重に聞こえませんか？',
          a: 'いいえ。Soundpad は実際のマイク音声と効果音を1つの Soundpad Virtual Mic ストリームに統合し、ローカルのヘッドホン出力には仮想デバイスを返さないため、エコーや二重音声を防ぎます。',
        },
        {
          q: 'Mac でフルスクリーンゲームをプレイ中でもグローバルホットキーは動作しますか？',
          a: 'はい。macOS の「システム設定」→「プライバシーとセキュリティ」→「アクセシビリティ」で権限を付与すれば、Discord やゲームがアクティブな状態でもショートカットで音を鳴らせます。',
        },
        {
          q: 'Nitro に加入していなくても Discord で Soundpad を使えますか？',
          a: 'はい。Soundpad は仮想マイク経由で直接音声を送るため、Discord Nitro の制限なしでどのボイスチャンネルや DM でも MP3・WAV・FLAC・M4A・OGG クリップを無制限に再生できます。',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac の仮想マイク：Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Audio MIDI Setup の複雑な設定や有料の Loopback なしで macOS のマイクから効果音を流す方法。Soundpad Virtual Mic と BlackHole の違いと共存を解説。',
      keywords:
        '仮想マイク mac, マイクに音声を流す mac, soundpad virtual mic, blackhole 代替 サウンドボード mac, macos 仮想マイク discord zoom',
      breadcrumb: 'Mac の仮想マイク',
      h1: 'Mac の仮想マイク：内蔵ルーティング vs BlackHole',
      lead: 'macOS には通話へ効果音を混ぜるための標準仮想マイクがありません。Soundpad に同梱された CoreAudio ドライバなら、macOS の音量キーを無効化せず、BlackHole とも競合せずにワンクリックで解決できます。',
      articleHeadline: 'サウンドボード向け Mac 仮想マイク：Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Soundpad の macOS 音声ルーティングの仕組み',
      howIntro:
        'Soundpad で音声クリップを再生すると、Rust 製オーディオエンジンがリアルタイムでデコードし、2つの独立したストリームを出力します。',
      howBullets: [
        {
          label: 'ローカルモニターストリーム:',
          body: '選択したヘッドホンまたはスピーカーに再生されます（自分の声は返らず、効果音クリップのみが聞こえます）。',
        },
        {
          label: '仮想マイクストリーム:',
          body: '物理マイクの音声と再生中のサウンドボードクリップをミックスし、統合信号を Soundpad Virtual Mic へ出力します。',
        },
      ],
      howOutro:
        'Discord、Zoom、Microsoft Teams、Slack ハドル、FaceTime、OBS、macOS ゲームなど、あらゆる音声アプリが Soundpad Virtual Mic を標準のシステムマイクとして認識します。',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback 比較',
      compareHeaders: ['機能', 'Soundpad Virtual Mic', 'BlackHole（手動設定）', 'Loopback'],
      compareRows: [
        ['価格', '無料（MIT）', '無料（GPL）', '有料（$99〜）'],
        ['Audio MIDI Setup の設定', '不要 — ワンクリック導入', '必要（複数出力装置＋機器セット）', '不要'],
        ['macOS の音量キーが引き続き使える', 'はい', '複数出力装置では無効化', 'はい'],
        ['内蔵サウンドボード＋グローバルホットキー', 'はい', 'いいえ（ルーティングドライバのみ）', 'いいえ（ルーティングアプリのみ）'],
        ['既存の BlackHole 環境と共存', 'はい', '—', 'はい'],
      ],
      ossHeading: 'オープンソース基盤で構築',
      ossBody:
        'Soundpad Virtual Mic は Existential Audio の BlackHole をベースに独自のドライバ識別子でビルドされており、既存の BlackHole 環境と衝突することはありません。クラウド通信もテレメトリも一切なく、最小限の CPU 負荷で Mac 上のローカル環境のみで動作します。',
      faqHeading: 'よくある質問',
      faqs: [
        {
          q: 'Mac で Soundpad を使うために BlackHole を別途インストールする必要がありますか？',
          a: 'いいえ。Soundpad には専用の CoreAudio ドライバ「Soundpad Virtual Mic」が同梱されており、アプリ内からワンクリックでインストールできます。',
        },
        {
          q: 'Soundpad Virtual Mic は BlackHole 2ch や Loopback と競合しますか？',
          a: 'いいえ。Soundpad Virtual Mic は独自のドライババンドル識別子とデバイス名を持つため、BlackHole や Loopback、Rogue Amoeba 製品と問題なく共存できます。',
        },
        {
          q: '専用のサウンドボード仮想マイクが複数出力装置より簡単なのはなぜですか？',
          a: '素の BlackHole を使う場合、Audio MIDI Setup で機器セットや複数出力装置を作成する必要があり、macOS の音量キーが使えなくなったりハウリングが起きやすくなったりします。Soundpad は Rust エンジン内で実マイクとクリップを直接ルーティングし、ローカル音量とマイク音量を個別に制御できます。',
        },
        {
          q: 'Soundpad Virtual Mic をアンインストールするにはどうすればよいですか？',
          a: 'Soundpad の設定から直接ドライバを削除するか、/Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver を削除して coreaudiod を再起動してください。',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac 向け Soundpad 代替アプリ — 無料・ネイティブ・オープンソースのサウンドボード',
      metaDescription:
        'Mac 版 Soundpad をお探しですか？Soundpad for Mac は仮想マイク内蔵・グローバルホットキー・プレイリスト・YouTube 取り込みに対応した無料のオープンソース macOS ネイティブサウンドボードです。',
      keywords:
        'soundpad 代替 mac, soundpad mac版, soundpad macos 無料, mac サウンドボード おすすめ, windows soundpad mac 代わり',
      breadcrumb: 'Mac 向け Soundpad 代替',
      h1: 'Mac 向けの無料ネイティブ Soundpad 代替アプリ',
      lead: 'Windows ユーザーは長年ボイスチャットの効果音再生に Soundpad を使ってきましたが、Steam 版 Soundpad は macOS に対応していません。Soundpad for Mac は同じ軽快な操作感を Apple silicon と Intel の Mac にネイティブかつ無料で提供します。',
      articleHeadline: 'Mac 向け最高の無料 Soundpad 代替（ネイティブ macOS サウンドボード）',
      whyHeading: 'Windows 版 Soundpad からの移行でもすぐに馴染む理由',
      whyBullets: [
        {
          label: '外部の音声ルーティングアプリ不要:',
          body: '仮想マイクドライバを Soundpad 内からワンクリックでインストールできます。',
        },
        {
          label: 'どこからでも反応するグローバルホットキー:',
          body: 'ゲーム、Discord、Zoom、Microsoft Teams を操作中でもショートカットひとつで即座に再生できます。',
        },
        {
          label: '自分にも相手にもちょうど良い音量で届く:',
          body: 'スピーカー音量と仮想マイク音量を個別に調整できるため、耳を傷めずにクリアな音を送れます。',
        },
        {
          label: 'プレイリスト、アイコン・リスト表示、即時検索:',
          body: 'ミーム集、TRPG 効果音、配信用ジングルをネイティブ Mac アプリらしい操作感で整理できます。',
        },
        {
          label: '非破壊トリミングとクリップ別音量調整:',
          body: '元の音声ファイルを書き換えずに冒頭をカットしたり、音量の大きいクリップを整えたりできます。',
        },
        {
          label: 'ファイルまたは URL から簡単インポート:',
          body: 'MP3、WAV、FLAC、M4A、OGG、AIFF、Opus に加え、yt-dlp による直接リンク取り込みに対応します。',
        },
      ],
      compareHeading: 'Soundpad for Mac の比較',
      compareHeaders: ['機能・特徴', 'Soundpad for Mac', 'Windows Soundpad（Steam）', 'Web / Nitro サウンドボード'],
      compareRows: [
        ['macOS ネイティブ動作', 'はい（Apple silicon & Intel）', 'いいえ（Windows 専用）', 'ブラウザ / Discord のみ'],
        ['価格とクリップ数上限', '無料・無制限', '有料（デモ版は10件まで）', 'サブスクリプション / 枠制限あり'],
        ['Zoom・Microsoft Teams・Slack・ゲーム対応', 'はい（システム仮想マイク）', 'はい（Windows）', 'いいえ（単一アプリのみ）'],
        ['オープンソース＆オフライン動作', 'はい（MIT）', 'クローズドソース', 'クラウド依存'],
        ['対応 UI 言語', '40言語', '約20言語', 'サービスにより異なる'],
      ],
      faqHeading: 'よくある質問',
      faqs: [
        {
          q: 'Steam 版 Soundpad は Mac で使えますか？',
          a: 'いいえ。Steam の Leppsoft Soundpad は Windows の WASAPI 音声フックに依存しているため Windows 専用です。Soundpad for Mac は CoreAudio 専用に作られた独立した無料のオープンソース macOS アプリです。',
        },
        {
          q: 'Soundpad for Mac に音声数制限や体験版の制限はありますか？',
          a: 'いいえ。Soundpad for Mac は MIT ライセンスの完全無料アプリです。10個までのデモ制限、サブスクリプション、アカウント登録、広告は一切ありません。',
        },
        {
          q: '複数の効果音を同時に重ねて再生できますか？',
          a: 'はい。設定から「再生中のクリップを切り替える」モードと「複数クリップを同時に重ねて再生する」モードを切り替えられます。',
        },
        {
          q: 'Soundpad for Mac はどの macOS アプリで使えますか？',
          a: 'マイク入力を選択できるすべてのアプリで使えます。Discord、Zoom、Microsoft Teams、Slack、Google Meet（Safari/Chrome/Firefox）、FaceTime、OBS Studio、macOS ゲームに対応しています。',
        },
      ],
    },
  },

  ko: {
    ui: {
      homeBreadcrumb: 'Mac용 Soundpad',
      downloadCtaPrefix: 'Soundpad 다운로드',
      updatedLabel: '업데이트',
      discordMetaSuffix: '무료 및 MIT 오픈소스 · Apple silicon 및 Intel 지원',
      virtualMicMetaSuffix: '네이티브 Rust 오디오 엔진 · 오픈소스 CoreAudio HAL 드라이버',
      alternativeMetaSuffix: 'MIT 오픈소스 · 네이티브 SwiftUI + Rust',
      relatedHeading: '관련 가이드',
      homeCardTitle: 'Mac용 Soundpad 홈',
      homeCardDesc: '전체 기능 목록, 스크린샷, 40개 언어 지원 및 바로 다운로드.',
    },
    cards: {
      discord: {
        title: 'Mac에서 Discord 사운드보드 쓰기',
        description:
          '단계별 Discord 설정, Krisp 잡음 제거 해결, 목소리 이중 에코 방지 방법.',
      },
      virtualMic: {
        title: '내장 가상 마이크 vs BlackHole',
        description:
          'Soundpad Virtual Mic이 macOS에서 네이티브로 작동하는 방식과 BlackHole·Loopback과의 충돌 없는 공존 방법.',
      },
      alternative: {
        title: 'Mac용 Soundpad 대안 앱',
        description:
          '전역 단축키, 재생목록, 완전 무료를 제공하는 Windows Soundpad의 네이티브 macOS 대안.',
      },
    },
    discord: {
      metaTitle: 'Mac용 Discord 사운드보드 — 무료 설정 가이드 (Nitro 불필요, BlackHole 불필요)',
      metaDescription:
        'Soundpad로 Mac에서 무료 Discord 사운드보드를 설정하는 방법. 단계별 가상 마이크 설치, Krisp 잡음 제거 해제, 전역 단축키 및 에코 방지 안내.',
      keywords:
        'discord 사운드보드 mac, 맥 디스코드 사운드보드, 무료 사운드보드 macos, 마이크로 소리 재생 디스코드 맥, krisp 사운드보드 끊김 해결',
      breadcrumb: 'Mac에서 Discord 사운드보드',
      h1: 'Mac에서 무료 Discord 사운드보드 설정하는 방법',
      lead: 'macOS의 모든 Discord 음성 채널에서 MP3, WAV, FLAC, M4A, OGG 커스텀 사운드를 무제한으로 재생하세요. 전역 단축키를 지원하며 Nitro 결제나 별도의 BlackHole 설정이 필요 없습니다.',
      stepsHeading: '단계별 Discord 설정',
      steps: [
        {
          title: 'Soundpad와 내장 가상 마이크 설치하기',
          body: '최신 Soundpad 릴리스를 다운로드하고 Soundpad.app을 응용 프로그램 폴더로 옮겨 실행한 뒤, 가상 마이크 배너에서 설치를 클릭하세요. macOS가 Soundpad Virtual Mic 등록을 위해 암호를 한 번 요청합니다.',
        },
        {
          title: 'Soundpad에서 실제 마이크 선택하기',
          body: 'Soundpad 설정을 열어 마이크 패스스루에 물리 마이크(MacBook 내장 마이크, USB 마이크 또는 헤드셋)가 선택되어 있는지 확인하고, 로컬 재생용 헤드폰이나 스피커를 선택하세요.',
        },
        {
          title: 'Discord의 입력 장치 변경하기',
          body: 'Discord에서 사용자 설정 → 음성 및 비디오를 열고 입력 장치를 Soundpad Virtual Mic으로 설정하세요. 출력 장치는 평소 사용하는 헤드폰이나 스피커로 두면 됩니다.',
        },
        {
          title: 'Krisp 잡음 제거 끄기',
          body: '아래의 음성 처리 섹션으로 스크롤해 잡음 제거를 Krisp에서 없음으로 변경하세요. Krisp는 사람 목소리만 남기도록 학습되어 음악, 경적, 밈 효과음을 강하게 잘라냅니다.',
        },
        {
          title: '필요 시 입력 감도 조절하기',
          body: '소리가 작은 클립에서 음성 감지가 열리지 않는다면 Discord에서 입력 감도 자동 조절을 끄고 슬라이더를 약간 낮추거나 눌러서 말하기를 사용하세요.',
        },
      ],
      tipLabel: '헤드폰 사용자를 위한 팁:',
      tipBody:
        'Soundpad는 스피커 볼륨과 가상 마이크 볼륨을 자동으로 분리하므로, 내 귀에는 편안한 크기로 들으면서 Discord에는 선명하고 일정한 소리를 보낼 수 있습니다.',
      clipsHeading: 'YouTube 및 로컬 오디오 클립 활용하기',
      clipsBody:
        'Soundpad에서는 로컬 파일을 끌어다 놓거나 폴더 전체를 가져올 수 있으며, YouTube, SoundCloud, TikTok 등 yt-dlp 지원 사이트 링크를 붙여넣어 라이브러리에 바로 저장할 수 있습니다. 단축키를 지정하기 전에 내장 자르기 편집기로 원본 파일을 손상시키지 않고 인트로나 무음 구간을 다듬으세요.',
      troubleHeading: 'Discord 사운드보드 문제 해결',
      troubleHeaders: ['증상', '예상 원인', '해결 방법'],
      troubleRows: [
        [
          '친구들에게 효과음이 안 들리거나 끊김',
          'Discord Krisp가 음성이 아닌 오디오를 차단함',
          '음성 및 비디오 → 잡음 제거를 없음으로 설정',
        ],
        [
          '친구들이 효과음은 듣지만 내 목소리는 못 들음',
          '마이크 믹스가 음소거되었거나 잘못된 물리 마이크가 선택됨',
          'Soundpad 플레이어 바의 마이크 아이콘을 확인하고 설정에서 실제 물리 마이크 선택',
        ],
        [
          '게임 안에서 단축키가 작동하지 않음',
          '손쉬운 사용 권한이 허용되지 않음',
          '시스템 설정 → 개인정보 보호 및 보안 → 손쉬운 사용에서 Soundpad 활성화',
        ],
        [
          'Discord에 가상 마이크가 보이지 않음',
          'CoreAudio가 새로고침되지 않았거나 드라이버가 미설치됨',
          'Soundpad 설정에서 드라이버를 설치한 뒤 Discord 재시작',
        ],
      ],
      faqHeading: '자주 묻는 질문',
      faqs: [
        {
          q: 'Discord가 사운드보드 소리를 자꾸 끊거나 차단하는 이유는 무엇인가요?',
          a: 'Discord는 기본적으로 Krisp 잡음 제거가 켜져 있어 음악, 밈, 효과음을 배경 소음으로 판단하고 걸러냅니다. Discord → 사용자 설정 → 음성 및 비디오에서 잡음 제거를 없음으로 변경하세요.',
        },
        {
          q: 'Discord에서 Soundpad를 쓰면 친구들에게 제 목소리가 두 번 들리나요?',
          a: '아니요. Soundpad는 실제 마이크와 효과음을 하나의 Soundpad Virtual Mic 스트림으로 합치고 가상 장치를 로컬 헤드폰 출력에서 제외해 에코와 이중 목소리를 방지합니다.',
        },
        {
          q: 'Mac에서 전체 화면 게임을 할 때도 전역 단축키가 작동하나요?',
          a: '네. macOS 시스템 설정 → 개인정보 보호 및 보안 → 손쉬운 사용에서 권한을 허용하면 Discord나 게임 창이 활성화된 상태에서도 단축키로 사운드를 즉시 재생할 수 있습니다.',
        },
        {
          q: 'Nitro를 구독하지 않고도 Discord에서 Soundpad를 쓸 수 있나요?',
          a: '네. Soundpad는 가상 마이크를 통해 직접 오디오를 전송하므로 Discord Nitro 제한 없이 모든 음성 채널과 DM에서 MP3, WAV, FLAC, M4A, OGG 클립을 무제한 재생할 수 있습니다.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac 가상 마이크: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Audio MIDI Setup 설정이나 유료 Loopback 없이 macOS 마이크로 소리를 재생하세요. Soundpad Virtual Mic이 BlackHole과 어떻게 함께 작동하는지 알아보세요.',
      keywords:
        '가상 마이크 mac, 마이크로 소리 재생 mac, soundpad virtual mic, blackhole 대안 사운드보드 mac, macos 가상 마이크 discord zoom',
      breadcrumb: 'Mac 가상 마이크',
      h1: 'Mac 가상 마이크: 내장 라우팅 vs BlackHole',
      lead: 'macOS에는 음성 채팅에 효과음을 넣기 위한 기본 가상 마이크가 없습니다. Soundpad에 내장된 CoreAudio 드라이버가 macOS 볼륨 키를 망가뜨리거나 BlackHole과 충돌하지 않고 클릭 한 번으로 이를 해결하는 방법을 살펴보세요.',
      articleHeadline: '사운드보드용 Mac 가상 마이크: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Soundpad가 macOS에서 오디오를 라우팅하는 방식',
      howIntro:
        'Soundpad에서 오디오 클립을 재생하면 Rust 오디오 엔진이 파일을 실시간으로 디코딩해 두 개의 독립된 스트림을 전송합니다.',
      howBullets: [
        {
          label: '로컬 모니터링 스트림:',
          body: '선택한 헤드폰이나 스피커로 재생됩니다(본인 목소리는 들리지 않고 효과음 클립만 재생됩니다).',
        },
        {
          label: '가상 마이크 스트림:',
          body: '물리 마이크 입력과 재생 중인 사운드보드 클립을 믹싱하여 결합된 신호를 Soundpad Virtual Mic으로 보냅니다.',
        },
      ],
      howOutro:
        'Discord, Zoom, Microsoft Teams, Slack 허들, FaceTime, OBS, macOS 게임 등 모든 음성 앱이 Soundpad Virtual Mic을 표준 시스템 마이크로 인식합니다.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback 비교',
      compareHeaders: ['기능', 'Soundpad Virtual Mic', 'BlackHole (수동 설정)', 'Loopback'],
      compareRows: [
        ['가격', '무료 (MIT)', '무료 (GPL)', '유료 ($99+)'],
        ['Audio MIDI Setup 필요 여부', '불필요 — 원클릭 설치', '필요 (다중 출력 + 통합 기기)', '불필요'],
        ['macOS 하드웨어 볼륨 키 유지', '예', '다중 출력 기기에서 비활성화', '예'],
        ['내장 사운드보드 + 전역 단축키', '예', '아니요 (라우팅 드라이버 전용)', '아니요 (라우팅 앱 전용)'],
        ['기존 BlackHole 설정과 공존', '예', '—', '예'],
      ],
      ossHeading: '오픈소스 기반으로 제작',
      ossBody:
        'Soundpad Virtual Mic은 Existential Audio의 BlackHole을 기반으로 고유 드라이버 식별자를 부여해 컴파일되었으므로 기존 BlackHole 설치와 절대 충돌하지 않습니다. 클라우드 서비스나 원격 측정 없이 최소한의 CPU 사용량으로 Mac에서 완전히 로컬로 실행됩니다.',
      faqHeading: '자주 묻는 질문',
      faqs: [
        {
          q: 'Mac에서 Soundpad를 쓰려면 BlackHole을 따로 설치해야 하나요?',
          a: '아니요. Soundpad에는 앱 안에서 한 번의 클릭으로 설치되는 전용 CoreAudio 드라이버인 Soundpad Virtual Mic이 기본 포함되어 있습니다.',
        },
        {
          q: 'Soundpad Virtual Mic이 BlackHole 2ch이나 Loopback과 충돌하나요?',
          a: '아니요. Soundpad Virtual Mic은 고유한 드라이버 번들 식별자와 장치 이름을 사용하므로 BlackHole, Loopback 및 Rogue Amoeba 장치와 문제없이 공존합니다.',
        },
        {
          q: '전용 사운드보드 가상 마이크가 다중 출력 기기보다 편한 이유는 무엇인가요?',
          a: 'BlackHole만 사용하면 Audio MIDI Setup에서 통합 기기와 다중 출력 기기를 직접 구성해야 하며, 이 과정에서 macOS 볼륨 키가 비활성화되고 하울링 루프가 생기기 쉽습니다. Soundpad는 Rust 엔진에서 실제 마이크와 클립을 직접 라우팅하며 로컬 볼륨과 마이크 볼륨을 별도로 제어합니다.',
        },
        {
          q: 'Soundpad Virtual Mic은 어떻게 제거하나요?',
          a: 'Soundpad 설정에서 드라이버를 바로 제거하거나, /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver를 삭제한 뒤 coreaudiod를 재시작하면 됩니다.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac용 Soundpad 대안 — 무료 네이티브 오픈소스 사운드보드',
      metaDescription:
        'Mac에서 Soundpad를 찾고 계신가요? Mac용 Soundpad는 내장 가상 마이크, 전역 단축키, 재생목록, YouTube 가져오기를 지원하는 무료 오픈소스 네이티브 macOS 사운드보드입니다.',
      keywords:
        'soundpad 대안 mac, 맥 사운드패드, soundpad macos 무료, 맥 추천 사운드보드, 윈도우 soundpad 맥 대체',
      breadcrumb: 'Mac용 Soundpad 대안',
      h1: 'Mac을 위한 무료 네이티브 Soundpad 대안',
      lead: 'Windows 사용자들은 오랫동안 음성 채팅에서 효과음을 재생하기 위해 Soundpad를 사용해 왔지만, Steam의 Soundpad는 macOS로 출시되지 않았습니다. Mac용 Soundpad는 동일한 즉각적인 워크플로를 Apple silicon 및 Intel Mac에 네이티브로, 무료로 제공합니다.',
      articleHeadline: 'Mac 최고의 무료 Soundpad 대안 (네이티브 macOS 사운드보드)',
      whyHeading: 'Windows Soundpad 사용자가 바로 적응하는 이유',
      whyBullets: [
        {
          label: '외부 오디오 라우팅 앱 불필요:',
          body: '가상 마이크 드라이버를 Soundpad 내부에서 클릭 한 번으로 설치할 수 있습니다.',
        },
        {
          label: '어디서나 작동하는 전역 단축키:',
          body: '게임, Discord, Zoom, Microsoft Teams 안에서도 단축키 한 번으로 원하는 클립을 즉시 재생합니다.',
        },
        {
          label: '나와 친구 모두에게 알맞은 소리:',
          body: '스피커 볼륨과 가상 마이크 볼륨을 따로 조절해 누구의 귀에도 부담 없이 선명한 소리를 들려줍니다.',
        },
        {
          label: '재생목록, 아이콘·목록 보기, 즉시 검색:',
          body: '밈 팩, TRPG 효과음, 방송용 스팅어를 네이티브 Mac 앱처럼 깔끔하게 정리하세요.',
        },
        {
          label: '비파괴 자르기 및 사운드별 볼륨 조절:',
          body: '원본 오디오 파일을 변경하지 않고 앞부분을 자르거나 큰 클립의 음량을 균형 있게 맞출 수 있습니다.',
        },
        {
          label: '파일 또는 URL에서 간편 가져오기:',
          body: 'MP3, WAV, FLAC, M4A, OGG, AIFF, Opus 형식과 yt-dlp를 통한 직접 링크 가져오기를 지원합니다.',
        },
      ],
      compareHeading: 'Mac용 Soundpad 비교',
      compareHeaders: ['기능', 'Mac용 Soundpad', 'Windows Soundpad (Steam)', '웹 / Nitro 사운드보드'],
      compareRows: [
        ['macOS 네이티브 실행', '예 (Apple silicon 및 Intel)', '아니요 (Windows 전용)', '브라우저 / Discord 전용'],
        ['가격 및 클립 제한', '무료, 클립 무제한', '유료 (데모 10개 제한)', '구독 / 슬롯 제한'],
        ['Zoom, Microsoft Teams, Slack 및 게임 지원', '예 (시스템 가상 마이크)', '예 (Windows)', '아니요 (단일 앱 전용)'],
        ['오픈소스 및 오프라인 사용', '예 (MIT)', '비공개 소스', '클라우드 호스팅'],
        ['지원 UI 언어', '40개 언어', '약 20개 언어', '서비스별 상이'],
      ],
      faqHeading: '자주 묻는 질문',
      faqs: [
        {
          q: 'Steam Soundpad를 Mac에서 사용할 수 있나요?',
          a: '아니요. Steam의 Leppsoft Soundpad는 Windows WASAPI 오디오 후킹에 의존하기 때문에 Windows 전용입니다. Mac용 Soundpad는 CoreAudio에 맞춰 새롭게 제작된 독립적인 무료 오픈소스 macOS 앱입니다.',
        },
        {
          q: 'Mac용 Soundpad에 사운드 개수 제한이나 체험판 제한이 있나요?',
          a: '아니요. Mac용 Soundpad는 MIT 라이선스 하에 완전 무료이며 10개 데모 제한, 구독, 계정 가입, 광고가 전혀 없습니다.',
        },
        {
          q: '여러 효과음을 동시에 겹쳐서 재생할 수 있나요?',
          a: '네. 설정에서 현재 재생 중인 클립을 교체하거나 여러 클립을 동시에 겹쳐 재생하도록 전환할 수 있습니다.',
        },
        {
          q: 'Mac용 Soundpad는 어떤 macOS 앱과 호환되나요?',
          a: '마이크 입력을 선택할 수 있는 모든 앱에서 작동합니다. Discord, Zoom, Microsoft Teams, Slack, Google Meet(Safari/Chrome/Firefox), FaceTime, OBS Studio, macOS 게임을 지원합니다.',
        },
      ],
    },
  },

  'zh-hans': {
    ui: {
      homeBreadcrumb: 'Soundpad for Mac',
      downloadCtaPrefix: '下载 Soundpad',
      updatedLabel: '更新于',
      discordMetaSuffix: '免费且 MIT 开源 · 支持 Apple silicon 与 Intel',
      virtualMicMetaSuffix: '原生 Rust 音频引擎 · 开源 CoreAudio HAL 驱动',
      alternativeMetaSuffix: 'MIT 开源 · 原生 SwiftUI + Rust',
      relatedHeading: '相关指南',
      homeCardTitle: 'Soundpad for Mac 首页',
      homeCardDesc: '完整功能介绍、界面截图、40 种语言支持及直接下载。',
    },
    cards: {
      discord: {
        title: 'Mac 上的 Discord 音效板',
        description:
          'Discord 分步配置教程、关闭 Krisp 噪声抑制以及防止双重回声的方法。',
      },
      virtualMic: {
        title: '内置虚拟麦克风 vs BlackHole',
        description:
          '了解 Soundpad Virtual Mic 如何在 macOS 上原生运行，并与 BlackHole 或 Loopback 和平共存。',
      },
      alternative: {
        title: 'Mac 版 Soundpad 替代软件',
        description:
          'Windows Soundpad 的原生 macOS 替代方案，支持全局快捷键、播放列表且完全免费。',
      },
    },
    discord: {
      metaTitle: 'Mac 版 Discord 音效板 — 免费配置指南（无需 Nitro，无需 BlackHole）',
      metaDescription:
        '如何使用 Soundpad 在 Mac 上免费配置 Discord 音效板。涵盖虚拟麦克风安装、Krisp 降噪关闭、全局快捷键与防回声设置。',
      keywords:
        'discord 音效板 mac, mac discord 放歌 音效, 免费音效板 macos, 麦克风播放音频 discord mac, krisp 音效被吞 解决',
      breadcrumb: 'Mac 上的 Discord 音效板',
      h1: '如何在 Mac 上免费配置 Discord 音效板',
      lead: '在 macOS 上的任意 Discord 语音频道中无限播放自定义 MP3、WAV、FLAC、M4A 和 OGG 音效——支持全局快捷键，无需购买 Nitro，也无需单独折腾 BlackHole。',
      stepsHeading: 'Discord 分步配置教程',
      steps: [
        {
          title: '安装 Soundpad 及其内置虚拟麦克风',
          body: '下载最新版 Soundpad，将 Soundpad.app 拖入“应用程序”文件夹并打开，点击虚拟麦克风横幅上的“安装”。macOS 会请求输入一次密码以注册 Soundpad Virtual Mic。',
        },
        {
          title: '在 Soundpad 中选择你的真实麦克风',
          body: '打开 Soundpad 设置，确认已选择你的物理麦克风（MacBook 内置麦克风、USB 麦克风或耳麦）用于麦克风直通，并选择用于本地监听的耳机或扬声器。',
        },
        {
          title: '切换 Discord 的输入设备',
          body: '在 Discord 中打开“用户设置” → “语音和视频”，将“输入设备”设为 Soundpad Virtual Mic。“输出设备”保持为你平常用的耳机或扬声器即可。',
        },
        {
          title: '关闭 Krisp 噪声抑制',
          body: '向下滚动到“语音处理”，将“噪声抑制”从 Krisp 改为“无”。Krisp 专门针对人声训练，会强力过滤音乐、气喇叭和搞笑梗音效。',
        },
        {
          title: '按需调整输入灵敏度',
          body: '如果音量较小的音频无法触发语音门限，请关闭 Discord 中的“自动确定输入灵敏度”并略微调低滑块，或改用“按键说话”。',
        },
      ],
      tipLabel: '耳机用户小贴士：',
      tipBody:
        'Soundpad 会自动区分扬声器音量与虚拟麦克风音量，让你在耳机里保持舒适听感的同时，向 Discord 输出清晰稳定的音频。',
      clipsHeading: '使用 YouTube 与本地音频片段',
      clipsBody:
        '你可以直接向 Soundpad 拖入本地音频文件、导入整个文件夹，或粘贴 YouTube、SoundCloud、TikTok 等 yt-dlp 支持的网站链接，直接保存到音效库。绑定快捷键前，可用内置剪辑器无损裁剪片头或静音段。',
      troubleHeading: 'Discord 音效板常见问题排查',
      troubleHeaders: ['现象', '可能原因', '解决方法'],
      troubleRows: [
        [
          '好友听不到音效或声音断断续续',
          'Discord 的 Krisp 过滤了非人声音频',
          '前往“语音和视频” → “噪声抑制”设为“无”',
        ],
        [
          '好友听得到音效，但听不到你说话',
          '麦克风混音被静音，或选错了物理麦克风',
          '检查 Soundpad 播放栏上的麦克风图标，并在设置中选择正确的物理麦克风',
        ],
        [
          '在游戏里按快捷键没有反应',
          '尚未授予辅助功能权限',
          '在“系统设置” → “隐私与安全性” → “辅助功能”中启用 Soundpad',
        ],
        [
          'Discord 里找不到虚拟麦克风',
          'CoreAudio 未刷新或驱动未安装',
          '在 Soundpad 设置中安装驱动，然后重启 Discord',
        ],
      ],
      faqHeading: '常见问题',
      faqs: [
        {
          q: '为什么 Discord 会吞掉或截断我的音效板声音？',
          a: 'Discord 默认开启 Krisp 噪声抑制，会把音乐、梗音效和提示音当成背景噪音过滤掉。请打开 Discord → 用户设置 → 语音和视频，将“噪声抑制”改为“无”。',
        },
        {
          q: '在 Discord 中使用 Soundpad 时，好友会听到我的双倍声音或回声吗？',
          a: '不会。Soundpad 将你的真实麦克风与音效合并为单一的 Soundpad Virtual Mic 信号，并且不会把虚拟设备回传到本地耳机输出，从而避免回声和重音。',
        },
        {
          q: '在 Mac 上全屏玩游戏时，全局快捷键能正常触发吗？',
          a: '可以。在 macOS“系统设置” → “隐私与安全性” → “辅助功能”中授权后，即使当前焦点在 Discord 或全屏游戏窗口中，快捷键也能照常触发音效。',
        },
        {
          q: '没有购买 Nitro 也能在 Discord 里用 Soundpad 吗？',
          a: '可以。Soundpad 直接通过虚拟麦克风发送音频，因此你可以在任何语音频道或私聊通话中无限制播放 MP3、WAV、FLAC、M4A 和 OGG 片段，不受 Discord Nitro 限制。',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac 虚拟麦克风：Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        '无需折腾 Audio MIDI Setup 或购买昂贵的 Loopback，即可在 macOS 上通过麦克风播放音频。了解 Soundpad Virtual Mic 如何与 BlackHole 共存。',
      keywords:
        '虚拟麦克风 mac, mac 麦克风播放音频, soundpad virtual mic, blackhole 替代 音效板 mac, macos 虚拟麦克风 discord zoom',
      breadcrumb: 'Mac 虚拟麦克风',
      h1: 'Mac 虚拟麦克风：内置音频路由 vs BlackHole',
      lead: 'macOS 并未自带用于向语音聊天注入音效的虚拟麦克风。来看看 Soundpad 内置的 CoreAudio 驱动如何一键解决这一问题——既不破坏 macOS 音量键，也不与 BlackHole 冲突。',
      articleHeadline: '适用于音效板的 Mac 虚拟麦克风：Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Soundpad 如何在 macOS 上路由音频',
      howIntro:
        '当你在 Soundpad 中播放音频片段时，Rust 音频引擎会实时解码文件，并输出两路独立音频流：',
      howBullets: [
        {
          label: '本地监听流：',
          body: '输出到你选定的耳机或扬声器（你只会听到音效片段，绝不会听到自己的回声）。',
        },
        {
          label: '虚拟麦克风流：',
          body: '将你的物理麦克风与正在播放的音效片段混合，并将合并后的信号写入 Soundpad Virtual Mic。',
        },
      ],
      howOutro:
        '所有语音应用——包括 Discord、Zoom、Microsoft Teams、Slack 语音、FaceTime、OBS 以及 macOS 游戏——都会把 Soundpad Virtual Mic 识别为标准系统麦克风。',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback 对比',
      compareHeaders: ['功能特性', 'Soundpad Virtual Mic', 'BlackHole（手动配置）', 'Loopback'],
      compareRows: [
        ['价格', '免费（MIT）', '免费（GPL）', '付费（$99+）'],
        ['是否需要配置 Audio MIDI Setup', '不需要 — 一键安装', '需要（多输出设备 + 聚集设备）', '不需要'],
        ['macOS 硬件音量键是否仍可用', '是', '多输出设备上会被禁用', '是'],
        ['内置音效板 + 全局快捷键', '是', '否（仅路由驱动）', '否（仅路由软件）'],
        ['与现有 BlackHole 安装共存', '是', '—', '是'],
      ],
      ossHeading: '构建于开源基石之上',
      ossBody:
        'Soundpad Virtual Mic 源自 Existential Audio 的 BlackHole，使用独立驱动标识符编译，绝不会与已安装的 BlackHole 冲突。一切均在你的 Mac 本地运行，无云服务、无遥测，CPU 占用极低。',
      faqHeading: '常见问题',
      faqs: [
        {
          q: '在 Mac 上使用 Soundpad 需要单独安装 BlackHole 吗？',
          a: '不需要。Soundpad 自带专属 CoreAudio 驱动 Soundpad Virtual Mic，可在应用内一键安装。',
        },
        {
          q: 'Soundpad Virtual Mic 会和 BlackHole 2ch 或 Loopback 冲突吗？',
          a: '不会。Soundpad Virtual Mic 拥有唯一的驱动包标识符与设备名称，可与 BlackHole、Loopback 或其他 Rogue Amoeba 设备共存而互不干扰。',
        },
        {
          q: '为什么专用音效板虚拟麦克风比多输出设备更省心？',
          a: '使用原生 BlackHole 时通常要在 Audio MIDI Setup 中手动创建聚集设备和多输出设备，不仅会禁用 macOS 音量键，还容易引发啸叫回环。Soundpad 直接在 Rust 引擎中路由真实麦克风与音效片段，并提供独立的本地与麦克风音量控制。',
        },
        {
          q: '如何卸载 Soundpad Virtual Mic？',
          a: '你可以直接在 Soundpad 设置中移除驱动，或手动删除 /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver 并重启 coreaudiod。',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac 版 Soundpad 替代软件 — 免费、原生且开源的音效板',
      metaDescription:
        '正在寻找 Mac 版 Soundpad？Soundpad for Mac 是一款免费开源的原生 macOS 音效板，内置虚拟麦克风、全局快捷键、播放列表及 YouTube 音频导入。',
      keywords:
        'soundpad 替代 mac, soundpad mac版, soundpad macos 免费, mac 好用的音效板, windows soundpad mac 替代品',
      breadcrumb: 'Mac 版 Soundpad 替代软件',
      h1: '免费且原生的 Mac 版 Soundpad 替代软件',
      lead: 'Windows 玩家长期依赖 Soundpad 在语音聊天中播放音效，但 Steam 版 Soundpad 从未推出 macOS 版本。Soundpad for Mac 将同样顺手的即时音效体验原生带到 Apple silicon 与 Intel Mac 上——而且完全免费。',
      articleHeadline: '最佳免费 Mac 版 Soundpad 替代品（原生 macOS 音效板）',
      whyHeading: '为什么从 Windows Soundpad 迁移过来能立刻上手',
      whyBullets: [
        {
          label: '无需外部音频路由工具：',
          body: '虚拟麦克风驱动可在 Soundpad 内一键完成安装。',
        },
        {
          label: '随处可用的全局快捷键：',
          body: '在游戏、Discord、Zoom 或 Microsoft Teams 中按下快捷键即可瞬间触发任意音效。',
        },
        {
          label: '你和好友都能听清音效：',
          body: '扬声器音量与虚拟麦克风音量独立调节，既不震耳朵又能保证对方听得清楚。',
        },
        {
          label: '播放列表、图标/列表视图与即时搜索：',
          body: '像原生 Mac 应用一样轻松整理梗图音效包、跑团 RPG 音效或直播转场音。',
        },
        {
          label: '无损裁剪与单条音效音量调节：',
          body: '无需修改原始音频文件，即可裁掉片头或平衡过响的片段。',
        },
        {
          label: '支持本地文件与链接导入：',
          body: '支持 MP3、WAV、FLAC、M4A、OGG、AIFF、Opus 以及通过 yt-dlp 直接导入在线链接。',
        },
      ],
      compareHeading: 'Soundpad for Mac 功能对比',
      compareHeaders: ['功能', 'Soundpad for Mac', 'Windows Soundpad（Steam）', '网页 / Nitro 音效板'],
      compareRows: [
        ['原生运行于 macOS', '是（Apple silicon 与 Intel）', '否（仅限 Windows）', '仅限浏览器 / Discord'],
        ['价格与音效数量限制', '免费，无限音效', '付费（试玩版限 10 条音效）', '需订阅 / 槽位受限'],
        ['支持 Zoom、Microsoft Teams、Slack 与游戏', '是（系统级虚拟麦克风）', '是（Windows）', '否（仅限单一应用）'],
        ['开源且支持离线使用', '是（MIT）', '闭源软件', '依赖云端服务'],
        ['界面语言', '40 种语言', '约 20 种语言', '因平台而异'],
      ],
      faqHeading: '常见问题',
      faqs: [
        {
          q: 'Steam 上的 Soundpad 有 Mac 版吗？',
          a: '没有。Steam 上的 Leppsoft Soundpad 依赖 Windows 的 WASAPI 音频接口，因此仅支持 Windows。Soundpad for Mac 是一款围绕 CoreAudio 专门打造的独立、免费、开源 macOS 应用。',
        },
        {
          q: 'Soundpad for Mac 有音效数量限制或试用版限制吗？',
          a: '没有。Soundpad for Mac 采用 MIT 协议完全免费——没有 10 条音效的试用限制，无需订阅，无需注册账号，也没有广告。',
        },
        {
          q: '可以同时叠加播放多个音效吗？',
          a: '可以。你可以在设置中切换为“替换当前音效”或“同时叠加播放多个音效”。',
        },
        {
          q: 'Soundpad for Mac 兼容哪些 macOS 应用？',
          a: '所有支持选择麦克风输入的应用都兼容：Discord、Zoom、Microsoft Teams、Slack、Google Meet（Safari/Chrome/Firefox）、FaceTime、OBS Studio 以及各类 macOS 游戏。',
        },
      ],
    },
  },
};
