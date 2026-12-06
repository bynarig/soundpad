import type { LocaleGuidesBundle } from './types';

export const GUIDES_BATCH3: Record<string, LocaleGuidesBundle> = {
  'zh-hant': {
    ui: {
      homeBreadcrumb: 'Soundpad for Mac',
      downloadCtaPrefix: '下載 Soundpad',
      updatedLabel: '最後更新',
      discordMetaSuffix: '免費且採用 MIT 開源授權 · 支援 Apple silicon 與 Intel',
      virtualMicMetaSuffix: '原生 Rust 音訊引擎 · 開源 CoreAudio HAL 驅動程式',
      alternativeMetaSuffix: 'MIT 開源授權 · 原生 SwiftUI + Rust',
      relatedHeading: '相關指南',
      homeCardTitle: 'Soundpad for Mac 首頁',
      homeCardDesc: '完整功能清單、介面截圖、40 種語言支援與直接下載。',
    },
    cards: {
      discord: {
        title: 'Mac 版 Discord 音效板設定',
        description: '逐步完成 Discord 設定、解決 Krisp 雜訊抑制吃音問題，並避免語音重複回音。',
      },
      virtualMic: {
        title: '內建虛擬麥克風與 BlackHole 比較',
        description: '了解 Soundpad Virtual Mic 在 macOS 上的原生運作方式，以及如何與 BlackHole 或 Loopback 和平共存。',
      },
      alternative: {
        title: 'Mac 版 Soundpad 替代方案',
        description: 'Windows 版 Soundpad 的原生 macOS 免費替代軟體，支援全域快捷鍵、播放清單與零費用使用。',
      },
    },
    discord: {
      metaTitle: 'Mac 版 Discord 音效板 — 免費設定教學（免 Nitro、免 BlackHole）',
      metaDescription:
        '教你如何用 Soundpad 在 Mac 上免費設定 Discord 音效板。完整步驟涵蓋虛擬麥克風安裝、Krisp 雜訊抑制調整、全域快捷鍵與消除回音。',
      keywords:
        'discord 音效板 mac, mac discord 音效板教學, 免費 discord 音效板 macos, mac 麥克風播放音效 discord, krisp 音效板沒聲音解決',
      breadcrumb: 'Mac 版 Discord 音效板',
      h1: '如何在 Mac 上設定免費的 Discord 音效板',
      lead: '在 macOS 上透過全域快捷鍵，將無限量的自訂 MP3、WAV、FLAC、M4A 與 OGG 音效播放到任何 Discord 語音頻道——無需訂閱 Nitro，也不必另外安裝設定 BlackHole。',
      stepsHeading: 'Discord 逐步設定教學',
      steps: [
        {
          title: '安裝 Soundpad 與內建虛擬麥克風',
          body: '下載最新版本的 Soundpad，將 Soundpad.app 拖曳至「應用程式」資料夾並開啟，接著點擊頂部虛擬麥克風橫幅上的「安裝」。macOS 會要求輸入一次系統密碼以註冊 Soundpad Virtual Mic。',
        },
        {
          title: '在 Soundpad 中選擇實體麥克風',
          body: '打開 Soundpad「設定」，確認麥克風直通已選取你的實體麥克風（MacBook 內建麥克風、USB 麥克風或耳麥），並選擇耳機或揚聲器作為本機監聽輸出。',
        },
        {
          title: '切換 Discord 的輸入裝置',
          body: '在 Discord 開啟「使用者設定」→「語音與視訊」，將「輸入裝置」設為 Soundpad Virtual Mic，「輸出裝置」維持你平常使用的耳機或喇叭即可。',
        },
        {
          title: '關閉 Krisp 雜訊抑制',
          body: '向下捲動至「語音處理」，將「雜訊抑制」從 Krisp 改為「無」。Krisp 專為保留人聲而訓練，會把音樂、氣笛與迷因音效當成背景雜訊直接濾除。',
        },
        {
          title: '視需要微調輸入靈敏度',
          body: '如果音量較小的音效無法觸發語音偵測，請在 Discord 關閉「自動判定輸入靈敏度」並稍微調低滑桿，或改用「按鍵發話」（Push-to-Talk）。',
        },
      ],
      tipLabel: '耳機使用者小技巧：',
      tipBody:
        'Soundpad 會自動分開管理揚聲器音量與虛擬麥克風音量，讓你在自己耳機裡聽得舒服的同時，也能將清晰穩定的音效傳送給 Discord 好友。',
      clipsHeading: '匯入 YouTube 與本機音訊片段',
      clipsBody:
        'Soundpad 支援直接拖放本機檔案、匯入整個資料夾，或貼上 YouTube、SoundCloud、TikTok 及其他 yt-dlp 支援網站的連結，直接將音效存進資料庫。在綁定快捷鍵前，還可用內建非破壞性剪輯工具裁掉片頭與靜音段落。',
      troubleHeading: 'Discord 音效板常見問題排解',
      troubleHeaders: ['問題現象', '可能原因', '解決方式'],
      troubleRows: [
        [
          '好友聽到的音效斷斷續續或完全靜音',
          'Discord 的 Krisp 過濾了非人聲的音訊',
          '前往「語音與視訊」→「雜訊抑制」，改設為「無」',
        ],
        [
          '好友聽得到音效，但聽不到你說話',
          '麥克風混音被靜音，或選錯了實體麥克風',
          '檢查 Soundpad 播放列上的麥克風圖示，並在「設定」中選取正確的實體麥克風',
        ],
        [
          '在遊戲中按下快捷鍵沒有反應',
          '尚未授予 macOS 輔助使用權限',
          '前往「系統設定」→「隱私權與安全性」→「輔助使用」，啟用 Soundpad',
        ],
        [
          '在 Discord 裡找不到虛擬麥克風',
          'CoreAudio 尚未重新載入，或驅動程式未安裝',
          '從 Soundpad「設定」安裝驅動程式，然後重新啟動 Discord',
        ],
      ],
      faqHeading: '常見問題',
      faqs: [
        {
          q: '為什麼 Discord 會把我的音效板聲音切掉？',
          a: 'Discord 預設開啟 Krisp 雜訊抑制，會將音樂、迷因與各種音效誤判為環境噪音並過濾掉。請開啟 Discord →「使用者設定」→「語音與視訊」，將「雜訊抑制」設為「無」。',
        },
        {
          q: '在 Discord 使用 Soundpad 時，好友會聽到雙重人聲或回音嗎？',
          a: '不會。Soundpad 會將你的實體麥克風與音效混合成單一的 Soundpad Virtual Mic 訊號送出，同時不會把虛擬麥克風回送到你的耳機輸出，從源頭杜絕回音與雙重人聲。',
        },
        {
          q: '在 Mac 上玩全螢幕遊戲時，全域快捷鍵有效嗎？',
          a: '有效。只要在 macOS「系統設定」→「隱私權與安全性」→「輔助使用」中允許 Soundpad，即使焦點停留在 Discord 或全螢幕遊戲內，依然能即時觸發音效。',
        },
        {
          q: '沒有訂閱 Discord Nitro 也能使用 Soundpad 嗎？',
          a: '可以。Soundpad 是直接透過虛擬麥克風傳送音訊，因此不受 Discord Nitro 欄位或伺服器限制，可在任何語音頻道或私人通話中播放無限量的自訂 MP3、WAV、FLAC、M4A 與 OGG 音效。',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac 虛擬麥克風比較：Soundpad Virtual Mic 對決 BlackHole',
      metaDescription:
        '免開 Audio MIDI Setup、免買昂貴 Loopback 授權，輕鬆在 macOS 上透過麥克風播放音效。深入了解 Soundpad Virtual Mic 如何與 BlackHole 共存運作。',
      keywords:
        'mac 虛擬麥克風, mac 麥克風播音效, soundpad virtual mic, blackhole 替代方案 mac 音效板, macos 虛擬麥克風 discord zoom',
      breadcrumb: 'Mac 虛擬麥克風',
      h1: 'Mac 虛擬麥克風：內建音訊路由與 BlackHole 比較',
      lead: 'macOS 並未內建可將音效注入語音通話的虛擬麥克風。本文帶你了解 Soundpad 隨附的 CoreAudio 驅動程式如何一鍵解決這個問題——既不破壞 macOS 音量鍵，也不會與 BlackHole 衝突。',
      articleHeadline: 'Mac 音效板專用虛擬麥克風：Soundpad Virtual Mic 與 BlackHole 完整比較',
      howHeading: 'Soundpad 如何在 macOS 上進行音訊路由',
      howIntro:
        '當你在 Soundpad 播放音效片段時，底層的 Rust 音訊引擎會即時解碼並輸出兩條各自獨立的音訊串流：',
      howBullets: [
        {
          label: '本機監聽串流：',
          body: '直接送到你指定的耳機或揚聲器（你只會聽到音效本身，絕不會聽到自己的延遲人聲）。',
        },
        {
          label: '虛擬麥克風串流：',
          body: '將你的實體麥克風與播放中的音效即時混音，再寫入 Soundpad Virtual Mic 供語音軟體讀取。',
        },
      ],
      howOutro:
        '所有語音與直播軟體——包括 Discord、Zoom、Microsoft Teams、Slack 語音通話、FaceTime、OBS 與各類 macOS 遊戲——都會把 Soundpad Virtual Mic 視為標準的系統麥克風。',
      compareHeading: 'Soundpad Virtual Mic、BlackHole 與 Loopback 比較',
      compareHeaders: ['比較項目', 'Soundpad Virtual Mic', 'BlackHole（手動設定）', 'Loopback'],
      compareRows: [
        ['價格與授權', '免費（MIT）', '免費（GPL）', '付費（$99 起）'],
        ['是否需設定 Audio MIDI Setup', '不需要——一鍵安裝', '需要（多重輸出裝置＋聚集裝置）', '不需要'],
        ['macOS 硬體音量鍵是否可用', '可用', '使用多重輸出裝置時會停用', '可用'],
        ['內建音效板與全域快捷鍵', '有', '無（僅提供音訊路由驅動）', '無（僅提供音訊路由軟體）'],
        ['可與現有 BlackHole 共存', '可以', '—', '可以'],
      ],
      ossHeading: '建立於開源基礎之上',
      ossBody:
        'Soundpad Virtual Mic 源自 Existential Audio 開發的 BlackHole，並使用獨立的驅動程式識別碼重新編譯，因此絕不會與你原本安裝的 BlackHole 互相衝突。所有運算皆在你的 Mac 本機完成，無雲端服務、無遙測追蹤，CPU 佔用極低。',
      faqHeading: '常見問題',
      faqs: [
        {
          q: '在 Mac 上使用 Soundpad 需要另外安裝 BlackHole 嗎？',
          a: '不需要。Soundpad 已經內建專屬的 CoreAudio 驅動程式 Soundpad Virtual Mic，直接在應用程式內按一下就能完成安裝。',
        },
        {
          q: 'Soundpad Virtual Mic 會和 BlackHole 2ch 或 Loopback 衝突嗎？',
          a: '不會。Soundpad Virtual Mic 採用專屬的驅動程式套件識別碼與裝置名稱，可以和 BlackHole、Loopback 或 Rogue Amoeba 的其他音訊裝置和平共存。',
        },
        {
          q: '為什麼專用的音效板虛擬麥克風比多重輸出裝置更好用？',
          a: '若直接使用 BlackHole，通常得在 Audio MIDI Setup 裡手動建立聚集裝置與多重輸出裝置，不僅會讓 macOS 音量鍵失效，還很容易產生刺耳的回授循環。Soundpad 直接透過 Rust 引擎混合實體麥克風與音效，並提供獨立的本機與麥克風音量控制。',
        },
        {
          q: '該如何移除 Soundpad Virtual Mic？',
          a: '你可以直接在 Soundpad「設定」中一鍵移除驅動程式，或手動刪除 /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver 並重新啟動 coreaudiod。',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac 版 Soundpad 替代方案 — 免費、原生且開源的音效板',
      metaDescription:
        '正在找 Mac 版的 Soundpad 嗎？Soundpad for Mac 是一款免費開源的原生 macOS 音效板，內建虛擬麥克風、全域快捷鍵、播放清單與 YouTube 匯入功能。',
      keywords:
        'soundpad 替代方案 mac, soundpad mac 版, soundpad macos 免費, mac 最佳音效板, windows soundpad mac 替代軟體',
      breadcrumb: 'Mac 版 Soundpad 替代方案',
      h1: '專為 Mac 打造的免費原生 Soundpad 替代方案',
      lead: 'Windows 玩家長期以來都習慣用 Soundpad 在語音通話中播放音效，但 Steam 上的 Soundpad 從未推出 macOS 版本。Soundpad for Mac 將同樣流暢即時的操作體驗原生帶到 Apple silicon 與 Intel Mac——而且完全免費。',
      articleHeadline: '最佳免費 Mac 版 Soundpad 替代方案（原生 macOS 音效板）',
      whyHeading: '為什麼從 Windows Soundpad 轉來的玩家會立刻上手',
      whyBullets: [
        {
          label: '免裝額外音訊路由軟體：',
          body: '虛擬麥克風驅動程式可直接在 Soundpad 內一鍵安裝完成。',
        },
        {
          label: '處處可用的全域快捷鍵：',
          body: '無論身在遊戲、Discord、Zoom 或 Microsoft Teams 裡，按下快捷鍵即可瞬間播放音效。',
        },
        {
          label: '自己與好友同步收聽：',
          body: '獨立的揚聲器音量與虛擬麥克風音量滑桿，讓你精準調整音壓，不怕震壞任何人的耳朵。',
        },
        {
          label: '播放清單、圖示／列表檢視與即時搜尋：',
          body: '以道地 Mac 軟體的操作手感，輕鬆整理迷因音效包、TRPG 跑團配樂或實況轉場音效。',
        },
        {
          label: '非破壞性剪輯與單獨音量微調：',
          body: '裁切冗長片頭或平衡過大聲的片段，完全不會改動原始音訊檔案。',
        },
        {
          label: '支援多種格式與網址匯入：',
          body: '完整支援 MP3、WAV、FLAC、M4A、OGG、AIFF、Opus，並可透過 yt-dlp 直接貼上連結下載音效。',
        },
      ],
      compareHeading: 'Soundpad for Mac 功能比較',
      compareHeaders: ['功能項目', 'Soundpad for Mac', 'Windows Soundpad（Steam）', '網頁版／Nitro 音效板'],
      compareRows: [
        ['原生執行於 macOS', '支援（Apple silicon 與 Intel）', '不支援（僅限 Windows）', '僅限瀏覽器或 Discord'],
        ['價格與音效數量限制', '免費，音效數量無上限', '付費（試用版限 10 個音效）', '需訂閱且受欄位數量限制'],
        ['支援 Zoom、Teams、Slack 與遊戲', '支援（系統級虛擬麥克風）', '支援（Windows）', '不支援（限單一平台）'],
        ['開源與離線運作', '是（MIT）', '閉源軟體', '依賴雲端伺服器'],
        ['介面語言', '40 種語言', '約 20 種語言', '視平台而定'],
      ],
      faqHeading: '常見問題',
      faqs: [
        {
          q: 'Steam 上的 Soundpad 有推出 Mac 版本嗎？',
          a: '沒有。Steam 上的 Leppsoft Soundpad 依賴 Windows 的 WASAPI 音訊掛鉤，因此僅支援 Windows。Soundpad for Mac 是獨立開發的免費開源 macOS 應用程式，專為 CoreAudio 架構打造。',
        },
        {
          q: 'Soundpad for Mac 有音效數量上限或試用浮水印嗎？',
          a: '完全沒有。Soundpad for Mac 以 MIT 授權免費釋出——沒有 10 個音效的試用限制，無需訂閱、無需註冊帳號，也沒有任何廣告。',
        },
        {
          q: '可以同時疊加播放多個音效嗎？',
          a: '可以。你可以在「設定」中自由切換要取代目前播放的音效，或是讓多個音效同時重疊播放。',
        },
        {
          q: '哪些 macOS 應用程式可以搭配 Soundpad for Mac 使用？',
          a: '凡是可以選擇麥克風輸入的應用程式都能使用：Discord、Zoom、Microsoft Teams、Slack、Google Meet（Safari／Chrome／Firefox）、FaceTime、OBS Studio 以及各種 macOS 遊戲。',
        },
      ],
    },
  },

  ar: {
    ui: {
      homeBreadcrumb: 'Soundpad لأجهزة Mac',
      downloadCtaPrefix: 'تنزيل Soundpad',
      updatedLabel: 'آخر تحديث',
      discordMetaSuffix: 'مجاني ومفتوح المصدر برخصة MIT · يعمل على Apple silicon وIntel',
      virtualMicMetaSuffix: 'محرك صوت أصلي بلغة Rust · تعريف CoreAudio HAL مفتوح المصدر',
      alternativeMetaSuffix: 'مفتوح المصدر برخصة MIT · تطبيق أصلي بـ SwiftUI وRust',
      relatedHeading: 'أدلة ذات صلة',
      homeCardTitle: 'الصفحة الرئيسية لـ Soundpad لأجهزة Mac',
      homeCardDesc: 'قائمة الميزات الكاملة، لقطات الشاشة، دعم 40 لغة، والتنزيل المباشر.',
    },
    cards: {
      discord: {
        title: 'لوحة مؤثرات صوتية لـ Discord على Mac',
        description: 'إعداد Discord خطوة بخطوة، حل مشكلة فلتر Krisp لإزالة الضوضاء، ومنع الصدى وتكرار الصوت.',
      },
      virtualMic: {
        title: 'الميكروفون الافتراضي المدمج مقابل BlackHole',
        description: 'كيف يعمل Soundpad Virtual Mic أصلياً على macOS ويتعايش بسلاسة مع BlackHole أو Loopback.',
      },
      alternative: {
        title: 'بديل Soundpad لأجهزة Mac',
        description: 'بديل macOS الأصلي والمجاني لـ Soundpad على ويندوز مع اختصارات شاملة وقوائم تشغيل وبلا رسوم.',
      },
    },
    discord: {
      metaTitle: 'لوحة مؤثرات صوتية لـ Discord على Mac — دليل الإعداد المجاني (بدون Nitro أو BlackHole)',
      metaDescription:
        'كيف تعدّ لوحة مؤثرات صوتية مجانية لـ Discord على Mac باستخدام Soundpad. شرح خطوة بخطوة للميكروفون الافتراضي، تعطيل فلتر Krisp، الاختصارات الشاملة، ومنع الصدى.',
      keywords:
        'لوحة صوت ديسكورد ماك, ساوند بورد ديسكورد mac, تشغيل اصوات في المايك ديسكورد ماك, بديل nitro ديسكورد ماك, حل مشكلة krisp ساوند بورد',
      breadcrumb: 'لوحة صوت Discord على Mac',
      h1: 'كيف تعدّ لوحة مؤثرات صوتية مجانية لـ Discord على Mac',
      lead: 'شغّل عدداً غير محدود من ملفات MP3 وWAV وFLAC وM4A وOGG المخصصة داخل أي قناة صوتية في Discord على macOS—باختصارات لوحة مفاتيح شاملة، ودون اشتراك Nitro أو إعداد BlackHole منفصل.',
      stepsHeading: 'إعداد Discord خطوة بخطوة',
      steps: [
        {
          title: 'تثبيت Soundpad والميكروفون الافتراضي المدمج',
          body: 'نزّل أحدث إصدار من Soundpad، وانقل Soundpad.app إلى مجلد «التطبيقات» ثم افتحه واضغط على «تثبيت» في شريط الميكروفون الافتراضي. سيطلب macOS كلمة مرورك مرة واحدة فقط لتسجيل Soundpad Virtual Mic.',
        },
        {
          title: 'اختيار الميكروفون الحقيقي داخل Soundpad',
          body: 'افتح إعدادات Soundpad، وتأكد من تحديد الميكروفون الفعلي (ميكروفون MacBook أو ميكروفون USB أو السماعة) لتمرير صوتك، ثم اختر سماعات الرأس أو مكبرات الصوت للاستماع المحلي.',
        },
        {
          title: 'تغيير جهاز الإدخال في Discord',
          body: 'في Discord، افتح إعدادات المستخدم ← الصوت والفيديو، واضبط «جهاز الإدخال» على Soundpad Virtual Mic. اترك «جهاز الإخراج» على سماعات الرأس أو مكبرات الصوت المعتادة.',
        },
        {
          title: 'تعطيل إزالة الضوضاء عبر Krisp',
          body: 'مرّر للأسفل إلى «معالجة الصوت» وغيّر «إزالة الضوضاء» من Krisp إلى «بلا». تم تدريب Krisp للإبقاء على صوت الكلام البشري فقط، ولذلك يقوم بحجب الموسيقى والمؤثرات الصوتية ومقاطع الميمز.',
        },
        {
          title: 'ضبط حساسية الإدخال عند الحاجة',
          body: 'إذا لم تفتح المقاطع الهادئة بوابة الصوت، أوقف خيار «تحديد حساسية الإدخال تلقائياً» في Discord واخفض شريط التمرير قليلاً، أو استخدم وضع «اضغط للتحدث» (Push-to-Talk).',
        },
      ],
      tipLabel: 'نصيحة لمستخدمي سماعات الرأس:',
      tipBody:
        'يفصل Soundpad تلقائياً بين مستوى صوت السماعة ومستوى صوت الميكروفون الافتراضي، لتسمع المقاطع بمستوى مريح لأذنيك بينما تصل إلى Discord بصوت نقي ومتوازن.',
      clipsHeading: 'استخدام مقاطع YouTube والملفات المحلية',
      clipsBody:
        'يتيح لك Soundpad سحب الملفات المحلية وإفلاتها، أو استيراد مجلدات كاملة، أو لصق رابط من YouTube أو SoundCloud أو TikTok أو أي موقع مدعوم عبر yt-dlp لحفظ المقاطع مباشرة في مكتبتك. استخدم أداة القص المدمجة لإزالة المقدمات أو لحظات الصمت دون تعديل الملف الأصلي قبل تعيين اختصار.',
      troubleHeading: 'استكشاف أخطاء لوحة صوت Discord وإصلاحها',
      troubleHeaders: ['المشكلة', 'السبب المحتمل', 'الحل'],
      troubleRows: [
        [
          'الأصوات مكتومة أو متقطعة لدى الأصدقاء',
          'فلتر Krisp في Discord يحجب الأصوات غير الكلامية',
          'افتح الصوت والفيديو ← إزالة الضوضاء واختر «بلا»',
        ],
        [
          'الأصدقاء يسمعون المؤثرات ولا يسمعون صوتك',
          'مزج الميكروفون مكتوم أو تم اختيار ميكروفون فعلي خاطئ',
          'تحقق من أيقونة الميكروفون في شريط التشغيل داخل Soundpad واختر الميكروفون الحقيقي من الإعدادات',
        ],
        [
          'الاختصارات لا تعمل داخل الألعاب',
          'لم يتم منح صلاحية تسهيلات الاستخدام',
          'فعّل Soundpad من إعدادات النظام ← الخصوصية والأمان ← تسهيلات الاستخدام',
        ],
        [
          'الميكروفون الافتراضي لا يظهر في Discord',
          'لم يُحدّث CoreAudio أو لم يُثبّت التعريف بعد',
          'ثبّت التعريف من إعدادات Soundpad، ثم أعد تشغيل Discord',
        ],
      ],
      faqHeading: 'الأسئلة الشائعة',
      faqs: [
        {
          q: 'لماذا يقوم Discord بقطع صوت لوحة المؤثرات؟',
          a: 'يفعّل Discord ميزة إزالة الضوضاء Krisp افتراضياً، والتي تتعامل مع الموسيقى والميمز والمؤثرات الصوتية كضوضاء خلفية فتقوم بحجبها. افتح Discord ← الإعدادات ← الصوت والفيديو واضبط إزالة الضوضاء على «بلا».',
        },
        {
          q: 'هل سيسمع أصدقائي صوتي مكرراً عند استخدام Soundpad في Discord؟',
          a: 'لا. يمزج Soundpad صوت الميكروفون الحقيقي والمؤثرات الصوتية في قناة واحدة عبر Soundpad Virtual Mic، ويُبقي الجهاز الافتراضي خارج مخرج سماعاتك المحلية، مما يمنع الصدى وتكرار الصوت.',
        },
        {
          q: 'هل تعمل الاختصارات الشاملة أثناء اللعب بوضع ملء الشاشة على Mac؟',
          a: 'نعم. بمجرد منح صلاحية تسهيلات الاستخدام من إعدادات النظام ← الخصوصية والأمان ← تسهيلات الاستخدام، ستعمل اختصاراتك لتشغيل الأصوات حتى عندما يكون Discord أو اللعبة في الواجهة.',
        },
        {
          q: 'هل يمكنني استخدام Soundpad في Discord دون شراء Nitro؟',
          a: 'نعم. يرسل Soundpad الأصوات مباشرة عبر الميكروفون الافتراضي، لذا يمكنك تشغيل عدد غير محدود من مقاطع MP3 وWAV وFLAC وM4A وOGG في أي قناة صوتية أو مكالمة خاصة دون قيود Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'ميكروفون افتراضي على Mac: مقارنة Soundpad Virtual Mic مع BlackHole',
      metaDescription:
        'شغّل الأصوات عبر الميكروفون على macOS بدون Audio MIDI Setup أو تراخيص Loopback المدفوعة. تعرّف على كيفية عمل Soundpad Virtual Mic جنباً إلى جنب مع BlackHole.',
      keywords:
        'ميكروفون افتراضي ماك, تشغيل الصوت عبر المايك mac, soundpad virtual mic, بديل blackhole للماك, مايك افتراضي macos ديسكورد زوم',
      breadcrumb: 'ميكروفون افتراضي على Mac',
      h1: 'الميكروفون الافتراضي على Mac: التوجيه المدمج مقابل BlackHole',
      lead: 'لا يأتي macOS بميكروفون افتراضي مدمج لحقن المؤثرات الصوتية في المحادثات الصوتية. إليك كيف يحل تعريف CoreAudio المدمج في Soundpad هذه المشكلة بنقرة واحدة—دون تعطيل أزرار الصوت في macOS أو التعارض مع BlackHole.',
      articleHeadline: 'ميكروفون افتراضي للوحات الصوت على Mac: Soundpad Virtual Mic مقابل BlackHole',
      howHeading: 'كيف يوجّه Soundpad الصوت على macOS',
      howIntro:
        'عند تشغيل مقطع صوتي في Soundpad، يفك محرك الصوت المبني بلغة Rust تشفير الملف في الوقت الفعلي ويرسل مسارين مستقلين:',
      howBullets: [
        {
          label: 'مسار الاستماع المحلي:',
          body: 'يُشغّل عبر سماعات الرأس أو مكبرات الصوت التي تختارها (تسمع المقطع الصوتي فقط دون سماع صدى صوتك).',
        },
        {
          label: 'مسار الميكروفون الافتراضي:',
          body: 'يمزج صوت الميكروفون الفعلي مع المقاطع الصوتية النشطة ويكتب الإشارة المدمجة في Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'يرى كل تطبيق صوتي—Discord وZoom وMicrosoft Teams ومكالمات Slack وFaceTime وOBS وألعاب macOS—جهاز Soundpad Virtual Mic كميكروفون نظام قياسي.',
      compareHeading: 'مقارنة Soundpad Virtual Mic وBlackHole وLoopback',
      compareHeaders: ['الميزة', 'Soundpad Virtual Mic', 'BlackHole (إعداد يدوي)', 'Loopback'],
      compareRows: [
        ['السعر', 'مجاني (MIT)', 'مجاني (GPL)', 'مدفوع ($99 فأكثر)'],
        ['يتطلب Audio MIDI Setup', 'لا — تثبيت بنقرة واحدة', 'نعم (Multi-Output + Aggregate)', 'لا'],
        ['استمرار عمل أزرار الصوت في macOS', 'نعم', 'تتعطل مع Multi-Output Device', 'نعم'],
        ['لوحة صوت مدمجة واختصارات شاملة', 'نعم', 'لا (تعريف توجيه فقط)', 'لا (تطبيق توجيه فقط)'],
        ['التعايش مع تثبيت BlackHole الحالي', 'نعم', '—', 'نعم'],
      ],
      ossHeading: 'مبني على أسس مفتوحة المصدر',
      ossBody:
        'يستند Soundpad Virtual Mic إلى BlackHole من تطوير Existential Audio، وقد جرى تجميعه بمعرّف تعريف مستقل تماماً حتى لا يتعارض مطلقاً مع أي تثبيت حالي لـ BlackHole. يعمل كل شيء محلياً على جهاز Mac الخاص بك بلا خدمات سحابية وبلا تتبع وبأقل استهلاك ممكن للمعالج.',
      faqHeading: 'الأسئلة الشائعة',
      faqs: [
        {
          q: 'هل أحتاج إلى تثبيت BlackHole بشكل منفصل لاستخدام Soundpad على Mac؟',
          a: 'لا. يأتي Soundpad مزوّداً بتعريف CoreAudio مخصص باسم Soundpad Virtual Mic، ويُثبّت بنقرة واحدة من داخل التطبيق.',
        },
        {
          q: 'هل يتعارض Soundpad Virtual Mic مع BlackHole 2ch أو Loopback؟',
          a: 'لا. يستخدم Soundpad Virtual Mic معرّف حزمة تعريف واسم جهاز فريدين، لذلك يعمل بانسجام تام إلى جانب BlackHole أو Loopback أو أجهزة Rogue Amoeba.',
        },
        {
          q: 'لماذا يعد الميكروفون الافتراضي المخصص أسهل من أجهزة Multi-Output؟',
          a: 'مع BlackHole وحده تضطر عادةً إلى إنشاء Aggregate Device وMulti-Output Device في Audio MIDI Setup، مما يعطل أزرار مستوى الصوت في macOS وقد يسبب ارتداداً صوتياً مزعجاً. أما Soundpad فيوجّه الميكروفون الحقيقي والمؤثرات مباشرة عبر Rust مع تحكم منفصل في صوت السماعة والمايك.',
        },
        {
          q: 'كيف أزيل تثبيت Soundpad Virtual Mic؟',
          a: 'يمكنك إزالة التعريف مباشرة من إعدادات Soundpad، أو حذف الملف /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver ثم إعادة تشغيل coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'بديل Soundpad لأجهزة Mac — لوحة مؤثرات صوتية مجانية وأصلية ومفتوحة المصدر',
      metaDescription:
        'تبحث عن Soundpad على Mac؟ تطبيق Soundpad لأجهزة Mac هو لوحة مؤثرات صوتية مجانية ومفتوحة المصدر وأصلية لـ macOS مع ميكروفون افتراضي مدمج واختصارات شاملة وقوائم تشغيل واستيراد من YouTube.',
      keywords:
        'بديل soundpad للماك, soundpad mac مجاني, افضل لوحة صوت mac, تحميل soundpad للماك, برنامج مؤثرات صوتية macos',
      breadcrumb: 'بديل Soundpad لأجهزة Mac',
      h1: 'البديل الأصلي والمجاني لـ Soundpad على أجهزة Mac',
      lead: 'اعتاد مستخدمو ويندوز منذ سنوات على Soundpad لتشغيل المؤثرات الصوتية في المحادثات الصوتية، لكن نسخة Soundpad على Steam لم تصدر أبداً لنظام macOS. يمنحك Soundpad لأجهزة Mac التجربة الفورية نفسها أصلياً على معالجات Apple silicon وIntel—مجاناً بالكامل.',
      articleHeadline: 'أفضل بديل مجاني لـ Soundpad على Mac (لوحة صوت أصلية لـ macOS)',
      whyHeading: 'لماذا يشعر المنتقلون من Soundpad على ويندوز بالألفة فوراً',
      whyBullets: [
        {
          label: 'بدون برامج توجيه صوت خارجية:',
          body: 'يُثبّت تعريف الميكروفون الافتراضي بنقرة واحدة من داخل Soundpad.',
        },
        {
          label: 'اختصارات شاملة في كل مكان:',
          body: 'اضغط على الاختصار من داخل الألعاب أو Discord أو Zoom أو Teams لتشغيل أي مقطع فوراً.',
        },
        {
          label: 'تسمع الصوت أنت وأصدقاؤك معاً:',
          body: 'مستوى صوت منفصل للسماعات وآخر للميكروفون الافتراضي لضبط التوازن دون إزعاج أحد.',
        },
        {
          label: 'قوائم تشغيل وعرض بالأيقونات أو القائمة وبحث فوري:',
          body: 'نظّم حزم الميمز ومؤثرات ألعاب الأدوار أو مقاطع البث المباشر بأسلوب تطبيقات Mac الأصلية.',
        },
        {
          label: 'قص غير إتلافي وتحكم بمستوى كل صوت:',
          body: 'اقطع المقدمات الطويلة أو وازن المقاطع العالية دون تعديل ملفات الصوت الأصلية.',
        },
        {
          label: 'استيراد من الملفات أو الروابط:',
          body: 'يدعم MP3 وWAV وFLAC وM4A وOGG وAIFF وOpus إضافةً إلى الروابط المباشرة عبر yt-dlp.',
        },
      ],
      compareHeading: 'كيف يقارن Soundpad لأجهزة Mac بالبدائل الأخرى',
      compareHeaders: ['القدرة', 'Soundpad لأجهزة Mac', 'Windows Soundpad (Steam)', 'لوحات الويب / Nitro'],
      compareRows: [
        ['يعمل أصلياً على macOS', 'نعم (Apple silicon وIntel)', 'لا (ويندوز فقط)', 'المتصفح أو Discord فقط'],
        ['السعر وحدّ المقاطع', 'مجاني ومقاطع غير محدودة', 'مدفوع (حد 10 أصوات في التجريبي)', 'اشتراك وقيود على الخانات'],
        ['يعمل مع Zoom وTeams وSlack والألعاب', 'نعم (ميكروفون افتراضي على مستوى النظام)', 'نعم (ويندوز)', 'لا (تطبيق واحد فقط)'],
        ['مفتوح المصدر ويعمل دون إنترنت', 'نعم (MIT)', 'مغلق المصدر', 'سحابي'],
        ['لغات الواجهة', '40 لغة', 'نحو 20 لغة', 'متفاوتة'],
      ],
      faqHeading: 'الأسئلة الشائعة',
      faqs: [
        {
          q: 'هل يتوفر Soundpad الخاص بـ Steam على أجهزة Mac؟',
          a: 'لا. يقتصر تطبيق Leppsoft Soundpad على Steam على نظام ويندوز لأنه يعتمد على آليات WASAPI الصوتية في ويندوز. أما Soundpad لأجهزة Mac فهو تطبيق macOS مستقل ومجاني ومفتوح المصدر مبني خصيصاً حول CoreAudio.',
        },
        {
          q: 'هل يفرض Soundpad لأجهزة Mac حداً لعدد الأصوات أو قيوداً تجريبية؟',
          a: 'لا. تطبيق Soundpad لأجهزة Mac مجاني بالكامل تحت رخصة MIT—بلا حد 10 أصوات، وبلا اشتراك، وبلا حساب، وبلا إعلانات.',
        },
        {
          q: 'هل يمكنني تشغيل عدة أصوات متداخلة في الوقت نفسه؟',
          a: 'نعم. يمكنك التبديل من الإعدادات بين استبدال المقطع الحالي أو تشغيل عدة مقاطع متداخلة في آنٍ واحد.',
        },
        {
          q: 'ما تطبيقات macOS التي تعمل مع Soundpad لأجهزة Mac؟',
          a: 'أي تطبيق يتيح لك اختيار جهاز إدخال الميكروفون: Discord وZoom وMicrosoft Teams وSlack وGoogle Meet (عبر Safari أو Chrome أو Firefox) وFaceTime وOBS Studio وألعاب macOS.',
        },
      ],
    },
  },

  fa: {
    ui: {
      homeBreadcrumb: 'Soundpad برای Mac',
      downloadCtaPrefix: 'دانلود Soundpad',
      updatedLabel: 'به‌روزرسانی',
      discordMetaSuffix: 'رایگان و متن‌باز با مجوز MIT · پشتیبانی از Apple silicon و Intel',
      virtualMicMetaSuffix: 'موتور صوتی بومی Rust · درایور متن‌باز CoreAudio HAL',
      alternativeMetaSuffix: 'متن‌باز با مجوز MIT · بومی با SwiftUI و Rust',
      relatedHeading: 'راهنماهای مرتبط',
      homeCardTitle: 'صفحهٔ اصلی Soundpad برای Mac',
      homeCardDesc: 'فهرست کامل امکانات، تصاویر محیط برنامه، پشتیبانی از ۴۰ زبان و دانلود مستقیم.',
    },
    cards: {
      discord: {
        title: 'ساوندبورد Discord روی Mac',
        description: 'آموزش گام‌به‌گام تنظیم Discord، رفع مشکل حذف صدای Krisp و جلوگیری از اکو و تکرار صدا.',
      },
      virtualMic: {
        title: 'مقایسهٔ میکروفون مجازی داخلی با BlackHole',
        description: 'نحوهٔ عملکرد بومی Soundpad Virtual Mic در macOS و هم‌زیستی بی‌دردسر آن با BlackHole یا Loopback.',
      },
      alternative: {
        title: 'جایگزین Soundpad برای Mac',
        description: 'جایگزین بومی و رایگان Soundpad ویندوز برای macOS با کلیدهای میانبر سراسری و لیست پخش.',
      },
    },
    discord: {
      metaTitle: 'ساوندبورد Discord برای Mac — راهنمای نصب رایگان (بدون Nitro و بدون BlackHole)',
      metaDescription:
        'آموزش راه‌اندازی ساوندبورد رایگان Discord روی Mac با Soundpad. تنظیم گام‌به‌گام میکروفون مجازی، غیرفعال کردن حذف نویز Krisp، کلیدهای میانبر سراسری و جلوگیری از اکو.',
      keywords:
        'ساوندبورد دیسکورد مک, ساوندبورد رایگان discord mac, پخش افکت صوتی در میکروفون دیسکورد مک, رفع مشکل krisp ساوندبورد, میکروفون مجازی دیسکورد macos',
      breadcrumb: 'ساوندبورد Discord روی Mac',
      h1: 'چگونه یک ساوندبورد رایگان برای Discord روی Mac راه‌اندازی کنیم',
      lead: 'فایل‌های دلخواه MP3، WAV، FLAC، M4A و OGG را به‌صورت نامحدود و با کلیدهای میانبر سراسری در هر کانال صوتی Discord روی macOS پخش کنید—بدون نیاز به اشتراک Nitro و بدون نصب جداگانهٔ BlackHole.',
      stepsHeading: 'آموزش گام‌به‌گام تنظیم Discord',
      steps: [
        {
          title: 'نصب Soundpad و میکروفون مجازی داخلی',
          body: 'آخرین نسخهٔ Soundpad را دانلود کنید، فایل Soundpad.app را به پوشهٔ Applications منتقل و اجرا کنید و روی دکمهٔ نصب در بنر میکروفون مجازی کلیک کنید. سیستم‌عامل macOS فقط یک‌بار رمز عبور شما را برای ثبت Soundpad Virtual Mic می‌پرسد.',
        },
        {
          title: 'انتخاب میکروفون واقعی در Soundpad',
          body: 'تنظیمات Soundpad را باز کنید، مطمئن شوید میکروفون فیزیکی شما (میکروفون MacBook، میکروفون USB یا هدست) برای عبور صدای میکروفون انتخاب شده است و هدفون یا بلندگو را برای پخش محلی برگزینید.',
        },
        {
          title: 'تغییر دستگاه ورودی در Discord',
          body: 'در Discord وارد تنظیمات کاربر (User Settings) ← صدا و تصویر (Voice & Video) شوید و دستگاه ورودی (Input Device) را روی Soundpad Virtual Mic بگذارید. دستگاه خروجی (Output Device) را روی هدفون یا اسپیکر همیشگی خود نگه دارید.',
        },
        {
          title: 'غیرفعال کردن حذف نویز Krisp',
          body: 'به بخش پردازش صدا (Voice Processing) بروید و گزینهٔ حذف نویز (Noise Suppression) را از Krisp به هیچ‌کدام (None) تغییر دهید. Krisp طوری آموزش دیده که فقط گفتار انسانی را نگه دارد و موسیقی، بوق و کلیپ‌های میم را به‌شدت قطع می‌کند.',
        },
        {
          title: 'تنظیم حساسیت ورودی در صورت نیاز',
          body: 'اگر کلیپ‌های کم‌صدا دروازهٔ صدا را باز نمی‌کنند، گزینهٔ تعیین خودکار حساسیت ورودی را در Discord خاموش کنید و اسلایدر را کمی پایین‌تر بیاورید، یا از حالت فشار برای صحبت (Push-to-Talk) استفاده کنید.',
        },
      ],
      tipLabel: 'نکته برای کاربران هدفون:',
      tipBody:
        'برنامهٔ Soundpad به‌طور خودکار بلندی صدای اسپیکر و میکروفون مجازی را از هم جدا می‌کند؛ بنابراین می‌توانید کلیپ‌ها را با صدای ملایم در گوش خود بشنوید و هم‌زمان صدای شفاف و یکنواختی به Discord بفرستید.',
      clipsHeading: 'استفاده از کلیپ‌های YouTube و فایل‌های محلی',
      clipsBody:
        'در Soundpad می‌توانید فایل‌های محلی را بکشید و رها کنید، پوشه‌های کامل را وارد کنید یا لینک YouTube، SoundCloud، TikTok و سایر سایت‌های پشتیبانی‌شده توسط yt-dlp را جای‌گذاری کنید تا مستقیماً در کتابخانه ذخیره شوند. پیش از تنظیم کلید میانبر، می‌توانید با ابزار برش داخلی، ابتدا و سکوت کلیپ را بدون تغییر فایل اصلی حذف کنید.',
      troubleHeading: 'عیب‌یابی ساوندبورد Discord',
      troubleHeaders: ['مشکل', 'علت احتمالی', 'راه‌حل'],
      troubleRows: [
        [
          'صداها برای دوستان قطع یا بریده‌بریده پخش می‌شود',
          'فیلتر Krisp در Discord صداهای غیرگفتاری را حذف می‌کند',
          'در مسیر صدا و تصویر ← حذف نویز، گزینهٔ هیچ‌کدام (None) را انتخاب کنید',
        ],
        [
          'دوستان افکت‌ها را می‌شنوند اما صدای شما را نه',
          'میکس میکروفون بی‌صدا است یا میکروفون فیزیکی اشتباه انتخاب شده',
          'آیکون میکروفون در نوار پخش Soundpad را بررسی کنید و میکروفون واقعی را در تنظیمات برگزینید',
        ],
        [
          'کلیدهای میانبر داخل بازی‌ها عمل نمی‌کنند',
          'مجوز دسترسی‌پذیری (Accessibility) داده نشده است',
          'در تنظیمات سیستم ← حریم خصوصی و امنیت ← دسترسی‌پذیری، Soundpad را فعال کنید',
        ],
        [
          'میکروفون مجازی در Discord دیده نمی‌شود',
          'سرویس CoreAudio تازه‌سازی نشده یا درایور نصب نیست',
          'درایور را از تنظیمات Soundpad نصب کنید و سپس Discord را ببندید و دوباره باز کنید',
        ],
      ],
      faqHeading: 'پرسش‌های متداول',
      faqs: [
        {
          q: 'چرا Discord صدای ساوندبورد من را قطع می‌کند؟',
          a: 'برنامهٔ Discord به‌طور پیش‌فرض حذف نویز Krisp را فعال می‌کند که موسیقی، میم‌ها و افکت‌های صوتی را نویز پس‌زمینه تلقی کرده و فیلتر می‌کند. وارد Discord ← تنظیمات کاربر ← صدا و تصویر شوید و حذف نویز را روی هیچ‌کدام (None) بگذارید.',
        },
        {
          q: 'آیا هنگام استفاده از Soundpad در Discord، دوستان صدای من را دوتایی می‌شنوند؟',
          a: 'خیر. Soundpad صدای میکروفون واقعی شما و افکت‌های صوتی را در یک جریان واحد Soundpad Virtual Mic ترکیب می‌کند و این دستگاه مجازی را به خروجی هدفون شما برنمی‌گرداند؛ در نتیجه هیچ اکو یا تکرار صدایی ایجاد نمی‌شود.',
        },
        {
          q: 'آیا کلیدهای میانبر سراسری در بازی‌های تمام‌صفحه روی Mac کار می‌کنند؟',
          a: 'بله. پس از دادن مجوز دسترسی‌پذیری در تنظیمات سیستم ← حریم خصوصی و امنیت ← دسترسی‌پذیری، میانبرهای شما حتی زمانی که Discord یا یک بازی در پیش‌زمینه است افکت‌ها را پخش می‌کنند.',
        },
        {
          q: 'آیا بدون خرید Nitro می‌توانم از Soundpad در Discord استفاده کنم؟',
          a: 'بله. Soundpad صداها را مستقیماً از طریق میکروفون مجازی ارسال می‌کند؛ بنابراین می‌توانید بدون محدودیت‌های Discord Nitro، کلیپ‌های نامحدود MP3، WAV، FLAC، M4A و OGG را در هر کانال صوتی یا تماس خصوصی پخش کنید.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'میکروفون مجازی روی Mac: مقایسهٔ Soundpad Virtual Mic و BlackHole',
      metaDescription:
        'بدون نیاز به Audio MIDI Setup یا خرید لایسنس Loopback، افکت‌های صوتی را از طریق میکروفون در macOS پخش کنید. آشنایی با عملکرد Soundpad Virtual Mic در کنار BlackHole.',
      keywords:
        'میکروفون مجازی مک, پخش صدا از طریق میکروفون mac, soundpad virtual mic, جایگزین blackhole ساوندبورد مک, میکروفون مجازی macos دیسکورد زوم',
      breadcrumb: 'میکروفون مجازی روی Mac',
      h1: 'میکروفون مجازی روی Mac: مسیریابی داخلی در برابر BlackHole',
      lead: 'سیستم‌عامل macOS به‌صورت پیش‌فرض میکروفون مجازی برای تزریق افکت صوتی به چت صوتی ندارد. در اینجا می‌بینید درایور داخلی CoreAudio در Soundpad چگونه با یک کلیک این مشکل را حل می‌کند—بی‌آنکه کلیدهای صدا در macOS از کار بیفتند یا با BlackHole تداخل ایجاد شود.',
      articleHeadline: 'میکروفون مجازی برای ساوندبورد روی Mac: مقایسهٔ Soundpad Virtual Mic با BlackHole',
      howHeading: 'Soundpad چگونه صدا را در macOS مسیریابی می‌کند',
      howIntro:
        'وقتی کلیپی را در Soundpad پخش می‌کنید، موتور صوتی Rust فایل را به‌صورت بلادرنگ رمزگشایی کرده و دو جریان مستقل ارسال می‌کند:',
      howBullets: [
        {
          label: 'جریان شنود محلی:',
          body: 'در هدفون یا بلندگوی انتخابی شما پخش می‌شود (شما فقط کلیپ صوتی را می‌شنوید و هرگز صدای خودتان با تأخیر پخش نمی‌شود).',
        },
        {
          label: 'جریان میکروفون مجازی:',
          body: 'صدای میکروفون فیزیکی شما را با کلیپ‌های فعال ساوندبورد میکس می‌کند و سیگنال ترکیبی را به Soundpad Virtual Mic می‌فرستد.',
        },
      ],
      howOutro:
        'هر برنامهٔ صوتی—از جمله Discord، Zoom، Microsoft Teams، مکالمات Slack، FaceTime، OBS و بازی‌های macOS—دستگاه Soundpad Virtual Mic را به‌عنوان یک میکروفون استاندارد سیستم می‌شناسد.',
      compareHeading: 'مقایسهٔ Soundpad Virtual Mic، BlackHole و Loopback',
      compareHeaders: ['ویژگی', 'Soundpad Virtual Mic', 'BlackHole (تنظیم دستی)', 'Loopback'],
      compareRows: [
        ['قیمت', 'رایگان (MIT)', 'رایگان (GPL)', 'پولی (از ۹۹ دلار)'],
        ['نیاز به Audio MIDI Setup', 'خیر — نصب با یک کلیک', 'بله (Multi-Output + Aggregate)', 'خیر'],
        ['کارکرد کلیدهای سخت‌افزاری صدای macOS', 'بله', 'در حالت Multi-Output غیرفعال می‌شود', 'بله'],
        ['ساوندبورد داخلی + کلیدهای میانبر سراسری', 'بله', 'خیر (فقط درایور مسیریابی)', 'خیر (فقط ابزار مسیریابی)'],
        ['هم‌زیستی با BlackHole نصب‌شده', 'بله', '—', 'بله'],
      ],
      ossHeading: 'ساخته‌شده بر پایه‌های متن‌باز',
      ossBody:
        'درایور Soundpad Virtual Mic برگرفته از BlackHole ساختهٔ Existential Audio است و با شناسهٔ درایور اختصاصی کامپایل شده تا هرگز با نصب فعلی BlackHole تداخل نداشته باشد. همه‌چیز به‌صورت محلی روی Mac شما اجرا می‌شود؛ بدون سرویس ابری، بدون ردیابی و با کمترین مصرف پردازنده.',
      faqHeading: 'پرسش‌های متداول',
      faqs: [
        {
          q: 'آیا برای استفاده از Soundpad روی Mac باید BlackHole را جداگانه نصب کنم؟',
          a: 'خیر. Soundpad درایور اختصاصی CoreAudio خود به نام Soundpad Virtual Mic را همراه دارد که با یک کلیک از داخل خود برنامه نصب می‌شود.',
        },
        {
          q: 'آیا Soundpad Virtual Mic با BlackHole 2ch یا Loopback تداخل دارد؟',
          a: 'خیر. Soundpad Virtual Mic شناسهٔ بستهٔ درایور و نام دستگاه منحصربه‌فردی دارد و به‌خوبی در کنار BlackHole، Loopback و دستگاه‌های Rogue Amoeba کار می‌کند.',
        },
        {
          q: 'چرا میکروفون مجازی اختصاصی ساوندبورد از Multi-Output Device ساده‌تر است؟',
          a: 'با BlackHole خام معمولاً باید Aggregate Device و Multi-Output Device را در Audio MIDI Setup پیکربندی کنید که هم کلیدهای صدای macOS را از کار می‌اندازد و هم به‌سادگی حلقهٔ فیدبک ایجاد می‌کند. Soundpad صدای میکروفون واقعی و کلیپ‌ها را مستقیماً در Rust با کنترل صدای جداگانه میکس می‌کند.',
        },
        {
          q: 'چگونه Soundpad Virtual Mic را حذف (Uninstall) کنم؟',
          a: 'می‌توانید درایور را مستقیماً از تنظیمات Soundpad حذف کنید یا فایل /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver را پاک کرده و سرویس coreaudiod را مجدداً راه‌اندازی کنید.',
        },
      ],
    },
    alternative: {
      metaTitle: 'جایگزین Soundpad برای Mac — ساوندبورد رایگان، بومی و متن‌باز',
      metaDescription:
        'دنبال Soundpad روی Mac هستید؟ Soundpad برای Mac یک ساوندبورد رایگان، بومی و متن‌باز برای macOS با میکروفون مجازی داخلی، کلیدهای میانبر سراسری، لیست پخش و دریافت از YouTube است.',
      keywords:
        'جایگزین soundpad برای مک, دانلود soundpad مک, ساوندبورد رایگان macos, بهترین ساوندبورد مک, معادل soundpad ویندوز برای مک',
      breadcrumb: 'جایگزین Soundpad برای Mac',
      h1: 'جایگزین بومی و رایگان Soundpad برای Mac',
      lead: 'کاربران ویندوز سال‌هاست برای پخش افکت صوتی در چت صوتی به Soundpad تکیه می‌کنند، اما نسخهٔ Steam آن هرگز برای macOS منتشر نشد. Soundpad برای Mac همان تجربهٔ سریع و فوری را به‌صورت بومی روی مک‌های Apple silicon و Intel می‌آورد—کاملاً رایگان.',
      articleHeadline: 'بهترین جایگزین رایگان Soundpad برای Mac (ساوندبورد بومی macOS)',
      whyHeading: 'چرا مهاجران از Soundpad ویندوز بلافاصله با آن راحت هستند',
      whyBullets: [
        {
          label: 'بدون نیاز به ابزارهای مسیریابی صوتی جانبی:',
          body: 'درایور میکروفون مجازی با یک کلیک از داخل خود Soundpad نصب می‌شود.',
        },
        {
          label: 'کلیدهای میانبر سراسری در همه‌جا:',
          body: 'از داخل بازی‌ها، Discord، Zoom یا Teams با فشردن میانبر، هر کلیپی را فوراً پخش کنید.',
        },
        {
          label: 'هم شما و هم دوستانتان صدا را می‌شنوید:',
          body: 'تنظیم جداگانهٔ بلندی صدای اسپیکر و میکروفون مجازی به شما امکان می‌دهد صدا را بدون آزار گوش کسی متعادل کنید.',
        },
        {
          label: 'لیست پخش، نمای آیکون و فهرست و جست‌وجوی فوری:',
          body: 'بسته‌های میم، افکت‌های نقش‌آفرینی یا صداهای استریم را مانند یک برنامهٔ بومی Mac مرتب کنید.',
        },
        {
          label: 'برش غیرمخرب و تنظیم صدای هر کلیپ:',
          body: 'ابتدای فایل‌ها را کوتاه کنید یا صداهای بلند را متعادل سازید، بدون اینکه فایل صوتی اصلی دست‌کاری شود.',
        },
        {
          label: 'ورود از فایل یا لینک:',
          body: 'پشتیبانی کامل از MP3، WAV، FLAC، M4A، OGG، AIFF، Opus و لینک‌های مستقیم از طریق yt-dlp.',
        },
      ],
      compareHeading: 'مقایسهٔ Soundpad برای Mac با دیگر گزینه‌ها',
      compareHeaders: ['قابلیت', 'Soundpad برای Mac', 'Windows Soundpad (Steam)', 'ساوندبوردهای وب / Nitro'],
      compareRows: [
        ['اجرای بومی روی macOS', 'بله (Apple silicon و Intel)', 'خیر (فقط ویندوز)', 'فقط مرورگر یا Discord'],
        ['قیمت و محدودیت تعداد کلیپ', 'رایگان، کلیپ نامحدود', 'پولی (نسخهٔ دمو محدود به ۱۰ صدا)', 'اشتراکی / محدودیت اسلات'],
        ['کار در Zoom، Teams، Slack و بازی‌ها', 'بله (میکروفون مجازی سیستم)', 'بله (ویندوز)', 'خیر (فقط یک برنامه)'],
        ['متن‌باز و آفلاین', 'بله (MIT)', 'متن‌بسته', 'متکی بر ابر'],
        ['زبان‌های رابط کاربری', '۴۰ زبان', 'حدود ۲۰ زبان', 'متغیر'],
      ],
      faqHeading: 'پرسش‌های متداول',
      faqs: [
        {
          q: 'آیا Soundpad موجود در Steam برای Mac هم عرضه شده است؟',
          a: 'خیر. نسخهٔ Leppsoft Soundpad در Steam فقط برای ویندوز است چون به قلاب‌های صوتی WASAPI ویندوز وابسته است. Soundpad برای Mac یک برنامهٔ مستقل، رایگان و متن‌باز برای macOS است که اختصاصاً بر پایهٔ CoreAudio ساخته شده است.',
        },
        {
          q: 'آیا Soundpad برای Mac محدودیت تعداد صدا یا نسخهٔ آزمایشی دارد؟',
          a: 'خیر. Soundpad برای Mac تحت مجوز MIT کاملاً رایگان است—بدون محدودیت ۱۰ صدا، بدون اشتراک، بدون نیاز به حساب کاربری و بدون تبلیغات.',
        },
        {
          q: 'آیا می‌توانم چند صدا را هم‌زمان روی هم پخش کنم؟',
          a: 'بله. از بخش تنظیمات می‌توانید انتخاب کنید که کلیپ جدید جایگزین قبلی شود یا چند کلیپ به‌طور هم‌زمان و هم‌پوشان پخش شوند.',
        },
        {
          q: 'کدام برنامه‌های macOS با Soundpad برای Mac کار می‌کنند؟',
          a: 'هر برنامه‌ای که امکان انتخاب ورودی میکروفون را بدهد: Discord، Zoom، Microsoft Teams، Slack، Google Meet (در Safari، Chrome یا Firefox)، FaceTime، OBS Studio و بازی‌های macOS.',
        },
      ],
    },
  },

  ur: {
    ui: {
      homeBreadcrumb: 'Mac کے لیے Soundpad',
      downloadCtaPrefix: 'Soundpad ڈاؤن لوڈ کریں',
      updatedLabel: 'آخری اپ ڈیٹ',
      discordMetaSuffix: 'مفت اور MIT اوپن سورس · Apple silicon اور Intel کے لیے',
      virtualMicMetaSuffix: 'نیٹو Rust آڈیو انجن · اوپن سورس CoreAudio HAL ڈرائیور',
      alternativeMetaSuffix: 'MIT اوپن سورس · نیٹو SwiftUI + Rust',
      relatedHeading: 'متعلقہ گائیڈز',
      homeCardTitle: 'Mac کے لیے Soundpad ہوم',
      homeCardDesc: 'مکمل فیچرز، اسکرین شاٹس، 40 زبانیں اور براہِ راست ڈاؤن لوڈ۔',
    },
    cards: {
      discord: {
        title: 'Mac پر Discord ساؤنڈ بورڈ',
        description: 'مرحلہ وار Discord سیٹ اپ، Krisp نوائز سپریشن کا حل اور ڈبل آواز یا ایکو سے بچاؤ۔',
      },
      virtualMic: {
        title: 'بلٹ ان ورچوئل مائیک بمقابلہ BlackHole',
        description: 'جانیں کہ Soundpad Virtual Mic کیسے macOS پر نیٹو طریقے سے کام کرتا ہے اور BlackHole یا Loopback کے ساتھ ٹکرائے بغیر چلتا ہے۔',
      },
      alternative: {
        title: 'Mac کے لیے Soundpad کا متبادل',
        description: 'ونڈوز Soundpad کا نیٹو اور مفت macOS متبادل، گلوبل ہاٹ کیز اور پلے لسٹس کے ساتھ۔',
      },
    },
    discord: {
      metaTitle: 'Mac کے لیے Discord ساؤنڈ بورڈ — مفت سیٹ اپ گائیڈ (بغیر Nitro، بغیر BlackHole)',
      metaDescription:
        'جانیں کہ Soundpad کے ساتھ Mac پر مفت Discord ساؤنڈ بورڈ کیسے سیٹ اپ کریں۔ ورچوئل مائیکروفون، Krisp نوائز سپریشن کا حل، گلوبل ہاٹ کیز اور ایکو سے بچاؤ کی مکمل گائیڈ۔',
      keywords:
        'discord ساؤنڈ بورڈ mac, mac کے لیے مفت discord ساؤنڈ بورڈ, مائیک سے آواز چلانا discord mac, krisp ساؤنڈ بورڈ مسئلہ حل, ورچوئل مائیکروفون macos',
      breadcrumb: 'Mac پر Discord ساؤنڈ بورڈ',
      h1: 'Mac پر مفت Discord ساؤنڈ بورڈ کیسے سیٹ اپ کریں',
      lead: 'macOS پر کسی بھی Discord وائس چینل میں لامحدود MP3، WAV، FLAC، M4A اور OGG آوازیں چلائیں—گلوبل ہاٹ کیز کے ساتھ، بغیر Nitro فیس اور بغیر الگ BlackHole سیٹ اپ کے۔',
      stepsHeading: 'مرحلہ وار Discord سیٹ اپ',
      steps: [
        {
          title: 'Soundpad اور بلٹ ان ورچوئل مائیک انسٹال کریں',
          body: 'Soundpad کا تازہ ترین ورژن ڈاؤن لوڈ کریں، Soundpad.app کو Applications فولڈر میں منتقل کر کے کھولیں اور ورچوئل مائیکروفون بینر پر Install پر کلک کریں۔ macOS صرف ایک بار آپ کا پاس ورڈ مانگے گا تاکہ Soundpad Virtual Mic رجسٹر ہو سکے۔',
        },
        {
          title: 'Soundpad کے اندر اپنا اصل مائیکروفون منتخب کریں',
          body: 'Soundpad کی سیٹنگز کھولیں، یقینی بنائیں کہ مائیک پاس تھرو کے لیے آپ کا فزیکل مائیکروفون (MacBook مائیک، USB مائیک یا ہیڈسیٹ) منتخب ہے، اور مقامی سننے کے لیے اپنے ہیڈ فونز یا اسپیکرز منتخب کریں۔',
        },
        {
          title: 'Discord کا Input Device تبدیل کریں',
          body: 'Discord میں User Settings ← Voice & Video کھولیں اور Input Device کو Soundpad Virtual Mic پر سیٹ کریں۔ Output Device کو اپنے معمول کے ہیڈ فونز یا اسپیکرز پر ہی رہنے دیں۔',
        },
        {
          title: 'Krisp نوائز سپریشن بند کریں',
          body: 'نیچے Voice Processing تک اسکرول کریں اور Noise Suppression کو Krisp سے تبدیل کر کے None کر دیں۔ Krisp صرف انسانی آواز رکھنے کے لیے بنایا گیا ہے اور میوزک، ایئر ہارن اور میم کلپس کو کاٹ دیتا ہے۔',
        },
        {
          title: 'ضرورت کے مطابق ان پٹ سینسیٹیوٹی ایڈجسٹ کریں',
          body: 'اگر ہلکی آواز والے کلپس وائس گیٹ نہ کھولیں تو Discord میں Automatically determine input sensitivity بند کر کے سلائیڈر تھوڑا نیچے کریں، یا Push-to-Talk استعمال کریں۔',
        },
      ],
      tipLabel: 'ہیڈ فون صارفین کے لیے ٹپ:',
      tipBody:
        'Soundpad خود بخود اسپیکر والیوم اور ورچوئل مائیک والیوم کو الگ رکھتا ہے، تاکہ آپ اپنے کانوں میں آرام دہ آواز سنیں جبکہ Discord میں صاف اور متوازن آڈیو جائے۔',
      clipsHeading: 'YouTube اور مقامی آڈیو کلپس کا استعمال',
      clipsBody:
        'Soundpad میں آپ مقامی فائلیں ڈریگ کر سکتے ہیں، پورے فولڈرز امپورٹ کر سکتے ہیں، یا YouTube، SoundCloud، TikTok اور دیگر yt-dlp سپورٹڈ ویب سائٹس کا لنک پیسٹ کر کے کلپس براہِ راست اپنی لائبریری میں محفوظ کر سکتے ہیں۔ ہاٹ کی لگانے سے پہلے بلٹ ان ٹرم ایڈیٹر سے شروع کا اضافی حصہ یا خاموشی اصل فائل کو خراب کیے بغیر کاٹ لیں۔',
      troubleHeading: 'Discord ساؤنڈ بورڈ کے مسائل کا حل',
      troubleHeaders: ['علامت', 'ممکنہ وجہ', 'حل'],
      troubleRows: [
        [
          'دوستوں کو آوازیں کٹ کٹ کر یا بالکل سنائی نہیں دیتیں',
          'Discord کا Krisp غیر انسانی آوازوں کو فلٹر کر رہا ہے',
          'Voice & Video ← Noise Suppression کو None پر سیٹ کریں',
        ],
        [
          'دوستوں کو ساؤنڈ ایفیکٹس سنائی دیتے ہیں، آپ کی آواز نہیں',
          'مائیک مکس میوٹ ہے یا غلط فزیکل مائیک منتخب ہے',
          'Soundpad کے پلیئر بار پر مائیک آئیکن چیک کریں اور سیٹنگز میں اپنا اصل مائیک منتخب کریں',
        ],
        [
          'گیمز کے اندر ہاٹ کیز کام نہیں کرتیں',
          'Accessibility کی اجازت نہیں دی گئی',
          'System Settings ← Privacy & Security ← Accessibility میں Soundpad کو آن کریں',
        ],
        [
          'Discord میں ورچوئل مائیک نظر نہیں آ رہا',
          'CoreAudio ریفریش نہیں ہوا یا ڈرائیور انسٹال نہیں ہے',
          'Soundpad سیٹنگز سے ڈرائیور انسٹال کریں اور پھر Discord کو ری اسٹارٹ کریں',
        ],
      ],
      faqHeading: 'اکثر پوچھے گئے سوالات',
      faqs: [
        {
          q: 'Discord میرے ساؤنڈ بورڈ کی آواز کیوں کاٹ دیتا ہے؟',
          a: 'Discord میں Krisp نوائز سپریشن ڈیفالٹ طور پر آن ہوتا ہے، جو میوزک، میمز اور ساؤنڈ ایفیکٹس کو بیک گراؤنڈ شور سمجھ کر بند کر دیتا ہے۔ Discord ← Settings ← Voice & Video کھولیں اور Noise Suppression کو None کر دیں۔',
        },
        {
          q: 'کیا Discord پر Soundpad استعمال کرتے وقت دوستوں کو میری آواز دو بار سنائی دے گی؟',
          a: 'نہیں۔ Soundpad آپ کے اصل مائیکروفون اور ساؤنڈ ایفیکٹس کو ایک ہی Soundpad Virtual Mic فیڈ میں مکس کرتا ہے اور ورچوئل ڈیوائس کو آپ کے مقامی ہیڈ فون آؤٹ پٹ سے باہر رکھتا ہے، جس سے ایکو اور ڈبل آواز نہیں آتی۔',
        },
        {
          q: 'کیا Mac پر فل اسکرین گیمز کھیلتے وقت گلوبل ہاٹ کیز کام کرتی ہیں؟',
          a: 'جی ہاں۔ ایک بار macOS System Settings ← Privacy & Security ← Accessibility میں اجازت دینے کے بعد، آپ کے شارٹ کٹس گیم یا Discord فوکس میں ہونے پر بھی آوازیں چلائیں گے۔',
        },
        {
          q: 'کیا میں Nitro خریدے بغیر Discord پر Soundpad استعمال کر سکتا ہوں؟',
          a: 'جی ہاں۔ Soundpad آوازیں براہِ راست آپ کے ورچوئل مائیکروفون کے ذریعے بھیجتا ہے، اس لیے آپ Discord Nitro کی پابندیوں کے بغیر کسی بھی وائس چینل یا DM میں لامحدود MP3، WAV، FLAC، M4A اور OGG کلپس چلا سکتے ہیں۔',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac پر ورچوئل مائیکروفون: Soundpad Virtual Mic بمقابلہ BlackHole',
      metaDescription:
        'بغیر Audio MIDI Setup یا مہنگے Loopback لائسنس کے macOS پر اپنے مائیکروفون سے آوازیں چلائیں۔ جانیں کہ Soundpad Virtual Mic کیسے BlackHole کے ساتھ مل کر کام کرتا ہے۔',
      keywords:
        'ورچوئل مائیکروفون mac, مائیک سے آڈیو چلانا mac, soundpad virtual mic, blackhole متبادل ساؤنڈ بورڈ mac, macos ورچوئل مائیک discord zoom',
      breadcrumb: 'Mac پر ورچوئل مائیکروفون',
      h1: 'Mac پر ورچوئل مائیکروفون: بلٹ ان روٹنگ بمقابلہ BlackHole',
      lead: 'macOS میں وائس چیٹ میں ساؤنڈ ایفیکٹس شامل کرنے کے لیے بلٹ ان ورچوئل مائیکروفون شامل نہیں ہوتا۔ جانیں کہ Soundpad کا شامل کردہ CoreAudio ڈرائیور اسے ایک کلک میں کیسے حل کرتا ہے—بغیر macOS والیوم کیز خراب کیے اور بغیر BlackHole سے ٹکرائے۔',
      articleHeadline: 'ساؤنڈ بورڈ کے لیے Mac پر ورچوئل مائیکروفون: Soundpad Virtual Mic بمقابلہ BlackHole',
      howHeading: 'Soundpad کیسے macOS پر آڈیو روٹ کرتا ہے',
      howIntro:
        'جب آپ Soundpad میں کوئی آڈیو کلپ چلاتے ہیں تو Rust آڈیو انجن فائل کو ریئل ٹائم میں ڈی کوڈ کر کے دو الگ اسٹریمز بھیجتا ہے:',
      howBullets: [
        {
          label: 'مقامی مانیٹرنگ اسٹریم:',
          body: 'آپ کے منتخب کردہ ہیڈ فونز یا اسپیکرز پر چلتی ہے (آپ کو صرف ساؤنڈ کلپ سنائی دیتا ہے، اپنی آواز کا ایکو کبھی نہیں)۔',
        },
        {
          label: 'ورچوئل مائیکروفون اسٹریم:',
          body: 'آپ کے فزیکل مائیکروفون کو چلنے والے ساؤنڈ بورڈ کلپس کے ساتھ مکس کر کے مشترکہ سگنل Soundpad Virtual Mic میں لکھتی ہے۔',
        },
      ],
      howOutro:
        'ہر وائس ایپ—Discord، Zoom، Microsoft Teams، Slack ہڈلز، FaceTime، OBS یا macOS گیمز—Soundpad Virtual Mic کو ایک عام سسٹم مائیکروفون کے طور پر پہچانتی ہے۔',
      compareHeading: 'Soundpad Virtual Mic بمقابلہ BlackHole بمقابلہ Loopback',
      compareHeaders: ['فیچر', 'Soundpad Virtual Mic', 'BlackHole (دستی سیٹ اپ)', 'Loopback'],
      compareRows: [
        ['قیمت', 'مفت (MIT)', 'مفت (GPL)', 'پیڈ ($99+)'],
        ['Audio MIDI Setup درکار ہے', 'نہیں — ایک کلک انسٹال', 'ہاں (Multi-Output + Aggregate)', 'نہیں'],
        ['macOS ہارڈویئر والیوم کیز کام کرتی ہیں', 'ہاں', 'Multi-Output Device پر بند ہو جاتی ہیں', 'ہاں'],
        ['بلٹ ان ساؤنڈ بورڈ + گلوبل ہاٹ کیز', 'ہاں', 'نہیں (صرف روٹنگ ڈرائیور)', 'نہیں (صرف روٹنگ ایپ)'],
        ['موجودہ BlackHole سیٹ اپ کے ساتھ کام کرتا ہے', 'ہاں', '—', 'ہاں'],
      ],
      ossHeading: 'اوپن سورس بنیادوں پر تیار کردہ',
      ossBody:
        'Soundpad Virtual Mic کو Existential Audio کے BlackHole سے اخذ کر کے اس کے اپنے الگ ڈرائیور آئیڈینٹیفائر کے ساتھ کمپائل کیا گیا ہے، تاکہ یہ موجودہ BlackHole انسٹالیشن سے کبھی نہ ٹکرائے۔ سب کچھ مقامی طور پر آپ کے Mac پر چلتا ہے—بغیر کلاؤڈ سروسز، بغیر ٹیلی میٹری اور کم ترین CPU استعمال کے ساتھ۔',
      faqHeading: 'اکثر پوچھے گئے سوالات',
      faqs: [
        {
          q: 'کیا Mac پر Soundpad استعمال کرنے کے لیے BlackHole الگ سے انسٹال کرنا ضروری ہے؟',
          a: 'نہیں۔ Soundpad اپنا مخصوص CoreAudio ڈرائیور Soundpad Virtual Mic ساتھ لاتا ہے، جو ایپ کے اندر سے ایک کلک میں انسٹال ہو جاتا ہے۔',
        },
        {
          q: 'کیا Soundpad Virtual Mic کا BlackHole 2ch یا Loopback کے ساتھ کوئی ٹکراؤ ہوتا ہے؟',
          a: 'نہیں۔ Soundpad Virtual Mic کا اپنا منفرد ڈرائیور بنڈل آئیڈینٹیفائر اور ڈیوائس کا نام ہے، اس لیے یہ BlackHole، Loopback یا Rogue Amoeba ڈیوائسز کے ساتھ صاف ستھرے طریقے سے چلتا ہے۔',
        },
        {
          q: 'مخصوص ساؤنڈ بورڈ ورچوئل مائیک، Multi-Output Devices سے آسان کیوں ہے؟',
          a: 'صرف BlackHole کے ساتھ آپ کو عام طور پر Audio MIDI Setup میں Aggregate Device اور Multi-Output Device بنانا پڑتے ہیں، جس سے macOS والیوم کیز بند ہو جاتی ہیں اور فیڈبیک لوپ بن سکتا ہے۔ Soundpad آپ کے اصل مائیک اور کلپس کو براہِ راست Rust میں الگ مقامی اور مائیک والیوم کنٹرول کے ساتھ روٹ کرتا ہے۔',
        },
        {
          q: 'میں Soundpad Virtual Mic کو ان انسٹال کیسے کروں؟',
          a: 'آپ ڈرائیور کو براہِ راست Soundpad سیٹنگز سے ہٹا سکتے ہیں یا /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver حذف کر کے coreaudiod کو ری اسٹارٹ کر سکتے ہیں۔',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac کے لیے Soundpad کا متبادل — مفت، نیٹو اور اوپن سورس ساؤنڈ بورڈ',
      metaDescription:
        'کیا آپ Mac پر Soundpad تلاش کر رہے ہیں؟ Mac کے لیے Soundpad ایک مفت، اوپن سورس نیٹو macOS ساؤنڈ بورڈ ہے جس میں بلٹ ان ورچوئل مائیک، گلوبل ہاٹ کیز، پلے لسٹس اور YouTube امپورٹ شامل ہیں۔',
      keywords:
        'soundpad متبادل mac, mac کے لیے soundpad, soundpad macos مفت, mac کا بہترین ساؤنڈ بورڈ, windows soundpad کا mac متبادل',
      breadcrumb: 'Mac کے لیے Soundpad کا متبادل',
      h1: 'Mac کے لیے مفت اور نیٹو Soundpad متبادل',
      lead: 'ونڈوز صارفین طویل عرصے سے وائس چیٹ میں ساؤنڈ ایفیکٹس چلانے کے لیے Soundpad استعمال کرتے آ رہے ہیں، لیکن Steam کا Soundpad کبھی macOS کے لیے جاری نہیں ہوا۔ Mac کے لیے Soundpad وہی تیز رفتار تجربہ Apple silicon اور Intel میکس پر نیٹو انداز میں لاتا ہے—بالکل مفت۔',
      articleHeadline: 'Mac کے لیے بہترین مفت Soundpad متبادل (نیٹو macOS ساؤنڈ بورڈ)',
      whyHeading: 'ونڈوز Soundpad سے آنے والے صارفین فوری مانوس کیوں محسوس کرتے ہیں',
      whyBullets: [
        {
          label: 'کوئی بیرونی آڈیو روٹنگ ایپ نہیں:',
          body: 'ورچوئل مائیکروفون ڈرائیور Soundpad کے اندر سے ایک کلک میں انسٹال ہو جاتا ہے۔',
        },
        {
          label: 'ہر جگہ گلوبل ہاٹ کیز:',
          body: 'گیمز، Discord، Zoom یا Teams کے اندر سے شارٹ کٹ دبا کر کوئی بھی کلپ فوراً چلائیں۔',
        },
        {
          label: 'آپ اور آپ کے دوست دونوں آواز سنتے ہیں:',
          body: 'اسپیکر اور ورچوئل مائیک کے الگ الگ والیوم کنٹرول سے بغیر کسی کے کان خراب کیے بہترین بیلنس رکھیں۔',
        },
        {
          label: 'پلے لسٹس، آئیکن اور لسٹ ویو، اور فوری سرچ:',
          body: 'میم پیکس، ٹیبل ٹاپ RPG ایفیکٹس یا اسٹریم اسٹنگرز کو بالکل ایک نیٹو Mac ایپ کی طرح منظم کریں۔',
        },
        {
          label: 'نان ڈسٹرکٹیو ٹرمنگ اور ہر آواز کا الگ والیوم:',
          body: 'اصل آڈیو فائلوں میں تبدیلی کیے بغیر انٹرو کاٹیں یا تیز آواز والے کلپس متوازن کریں۔',
        },
        {
          label: 'فائلوں یا URL سے امپورٹ:',
          body: 'MP3، WAV، FLAC، M4A، OGG، AIFF، Opus اور yt-dlp کے ذریعے براہِ راست لنکس کی مکمل سپورٹ۔',
        },
      ],
      compareHeading: 'Mac کے لیے Soundpad کا موازنہ',
      compareHeaders: ['صلاحیت', 'Mac کے لیے Soundpad', 'Windows Soundpad (Steam)', 'ویب / Nitro ساؤنڈ بورڈز'],
      compareRows: [
        ['macOS پر نیٹو چلتا ہے', 'ہاں (Apple silicon اور Intel)', 'نہیں (صرف ونڈوز)', 'صرف براؤزر / Discord'],
        ['قیمت اور کلپ کی حد', 'مفت، لامحدود کلپس', 'پیڈ (ڈیمو میں 10 آوازوں کی حد)', 'سبسکرپشن / سلاٹ کی پابندی'],
        ['Zoom، Teams، Slack اور گیمز میں کام کرتا ہے', 'ہاں (سسٹم ورچوئل مائیک)', 'ہاں (ونڈوز)', 'نہیں (صرف ایک ایپ)'],
        ['اوپن سورس اور آف لائن', 'ہاں (MIT)', 'کلوزڈ سورس', 'کلاؤڈ پر منحصر'],
        ['انٹرفیس زبانیں', '40 زبانیں', 'تقریباً 20 زبانیں', 'مختلف'],
      ],
      faqHeading: 'اکثر پوچھے گئے سوالات',
      faqs: [
        {
          q: 'کیا Steam والا Soundpad میک (Mac) کے لیے دستیاب ہے؟',
          a: 'نہیں۔ Steam پر موجود Leppsoft Soundpad صرف ونڈوز کے لیے ہے کیونکہ یہ ونڈوز کے WASAPI آڈیو ہُکس پر انحصار کرتا ہے۔ Mac کے لیے Soundpad ایک آزاد، مفت اور اوپن سورس macOS ایپ ہے جو خاص طور پر CoreAudio کے لیے بنائی گئی ہے۔',
        },
        {
          q: 'کیا Mac کے لیے Soundpad میں آوازوں کی کوئی حد یا ٹرائل واٹر مارک ہے؟',
          a: 'نہیں۔ Mac کے لیے Soundpad MIT لائسنس کے تحت مکمل طور پر مفت ہے—کوئی 10 آوازوں کی حد نہیں، کوئی سبسکرپشن نہیں، کوئی اکاؤنٹ نہیں اور کوئی اشتہار نہیں۔',
        },
        {
          q: 'کیا میں ایک ہی وقت میں ایک سے زیادہ آوازیں ملا کر چلا سکتا ہوں؟',
          a: 'جی ہاں۔ آپ سیٹنگز سے موجودہ کلپ کو بدلنے یا متعدد کلپس کو بیک وقت اوورلیپ کر کے چلانے کے درمیان انتخاب کر سکتے ہیں۔',
        },
        {
          q: 'کون سی macOS ایپس Mac کے لیے Soundpad کے ساتھ کام کرتی ہیں؟',
          a: 'کوئی بھی ایپ جہاں مائیکروفون ان پٹ منتخب کیا جا سکے: Discord، Zoom، Microsoft Teams، Slack، Google Meet (Safari/Chrome/Firefox میں)، FaceTime، OBS Studio اور macOS گیمز۔',
        },
      ],
    },
  },

  hi: {
    ui: {
      homeBreadcrumb: 'Mac के लिए Soundpad',
      downloadCtaPrefix: 'Soundpad डाउनलोड करें',
      updatedLabel: 'अपडेट किया गया',
      discordMetaSuffix: 'मुफ़्त और MIT ओपन सोर्स · Apple silicon और Intel',
      virtualMicMetaSuffix: 'नेटिव Rust ऑडियो इंजन · ओपन-सोर्स CoreAudio HAL ड्राइवर',
      alternativeMetaSuffix: 'MIT ओपन सोर्स · नेटिव SwiftUI + Rust',
      relatedHeading: 'संबंधित गाइड',
      homeCardTitle: 'Mac के लिए Soundpad होम',
      homeCardDesc: 'पूरी फ़ीचर सूची, स्क्रीनशॉट, 40 भाषाएँ और सीधा डाउनलोड।',
    },
    cards: {
      discord: {
        title: 'Mac पर Discord साउंडबोर्ड',
        description: 'स्टेप-बाय-स्टेप Discord सेटअप, Krisp नॉइज़ सप्रेशन फ़िक्स और डबल-वॉइस इको से बचाव।',
      },
      virtualMic: {
        title: 'बिल्ट-इन वर्चुअल माइक बनाम BlackHole',
        description: 'जानें Soundpad Virtual Mic macOS पर नेटिव रूप से कैसे काम करता है और BlackHole या Loopback के साथ बिना टकराव चलता है।',
      },
      alternative: {
        title: 'Mac के लिए Soundpad विकल्प',
        description: 'ग्लोबल हॉटकीज़, प्लेलिस्ट और शून्य शुल्क के साथ Windows Soundpad का नेटिव macOS विकल्प।',
      },
    },
    discord: {
      metaTitle: 'Mac के लिए Discord साउंडबोर्ड — मुफ़्त सेटअप गाइड (बिना Nitro, बिना BlackHole)',
      metaDescription:
        'Soundpad के साथ Mac पर मुफ़्त Discord साउंडबोर्ड कैसे सेट अप करें। वर्चुअल माइक्रोफ़ोन सेटअप, Krisp नॉइज़ सप्रेशन फ़िक्स, ग्लोबल हॉटकीज़ और इको रोकने की स्टेप-बाय-स्टेप गाइड।',
      keywords:
        'discord साउंडबोर्ड mac, mac के लिए discord soundboard, मुफ़्त discord साउंडबोर्ड macos, माइक से साउंड चलाना discord mac, krisp साउंडबोर्ड फ़िक्स',
      breadcrumb: 'Mac पर Discord साउंडबोर्ड',
      h1: 'Mac पर मुफ़्त Discord साउंडबोर्ड कैसे सेट अप करें',
      lead: 'macOS पर किसी भी Discord वॉइस चैनल में असीमित कस्टम MP3, WAV, FLAC, M4A और OGG साउंड चलाएँ—ग्लोबल हॉटकीज़ के साथ, बिना किसी Nitro पेवॉल और बिना अलग BlackHole सेटअप के।',
      stepsHeading: 'स्टेप-बाय-स्टेप Discord सेटअप',
      steps: [
        {
          title: 'Soundpad और बिल्ट-इन वर्चुअल माइक इंस्टॉल करें',
          body: 'Soundpad का नवीनतम रिलीज़ डाउनलोड करें, Soundpad.app को Applications फ़ोल्डर में ले जाएँ, उसे खोलें और वर्चुअल माइक्रोफ़ोन बैनर पर Install क्लिक करें। Soundpad Virtual Mic रजिस्टर करने के लिए macOS एक बार आपका पासवर्ड माँगेगा।',
        },
        {
          title: 'Soundpad में अपना असली माइक्रोफ़ोन चुनें',
          body: 'Soundpad Settings खोलें, सुनिश्चित करें कि माइक पासथ्रू के लिए आपका फ़िज़िकल माइक्रोफ़ोन (MacBook माइक, USB माइक या हेडसेट) चुना गया है, और लोकल प्लेबैक के लिए अपने हेडफ़ोन या स्पीकर चुनें।',
        },
        {
          title: 'Discord का Input Device बदलें',
          body: 'Discord में User Settings → Voice & Video खोलें और Input Device को Soundpad Virtual Mic पर सेट करें। Output Device को अपने सामान्य हेडफ़ोन या स्पीकर पर ही रहने दें।',
        },
        {
          title: 'Krisp नॉइज़ सप्रेशन बंद करें',
          body: 'नीचे Voice Processing तक स्क्रॉल करें और Noise Suppression को Krisp से बदलकर None कर दें। Krisp केवल मानव आवाज़ रखने के लिए प्रशिक्षित है और म्यूज़िक, एयरहॉर्न व मीम क्लिप्स को काट देता है।',
        },
        {
          title: 'आवश्यकता होने पर इनपुट सेंसिटिविटी समायोजित करें',
          body: 'यदि धीमी आवाज़ वाले क्लिप्स वॉइस गेट नहीं खोलते, तो Discord में Automatically determine input sensitivity बंद करें और स्लाइडर थोड़ा नीचे करें, या Push-to-Talk का उपयोग करें।',
        },
      ],
      tipLabel: 'हेडफ़ोन उपयोगकर्ताओं के लिए टिप:',
      tipBody:
        'Soundpad स्पीकर वॉल्यूम और वर्चुअल माइक वॉल्यूम को स्वतः अलग रखता है, ताकि आप अपने कानों में आरामदायक वॉल्यूम सुन सकें और Discord पर साफ़ व संतुलित ऑडियो भेज सकें।',
      clipsHeading: 'YouTube और लोकल ऑडियो क्लिप्स का उपयोग',
      clipsBody:
        'Soundpad में आप लोकल फ़ाइलें ड्रैग कर सकते हैं, पूरे फ़ोल्डर इंपोर्ट कर सकते हैं, या YouTube, SoundCloud, TikTok व अन्य yt-dlp समर्थित साइटों का लिंक पेस्ट कर सीधे अपनी लाइब्रेरी में क्लिप सेव कर सकते हैं। हॉटकी सेट करने से पहले बिल्ट-इन ट्रिम एडिटर से मूल फ़ाइल को बदले बिना इंट्रो या सन्नाटा काट लें।',
      troubleHeading: 'Discord साउंडबोर्ड समस्या निवारण',
      troubleHeaders: ['समस्या', 'संभावित कारण', 'समाधान'],
      troubleRows: [
        [
          'दोस्तों को साउंड म्यूट या कट-कटकर सुनाई देते हैं',
          'Discord का Krisp गैर-वॉइस ऑडियो को फ़िल्टर कर रहा है',
          'Voice & Video → Noise Suppression को None पर सेट करें',
        ],
        [
          'दोस्तों को साउंड सुनाई देते हैं, लेकिन आपकी आवाज़ नहीं',
          'माइक मिक्स म्यूट है या गलत फ़िज़िकल माइक चुना है',
          'Soundpad के प्लेयर बार पर माइक आइकन जाँचें और Settings में सही फ़िज़िकल माइक चुनें',
        ],
        [
          'गेम्स के अंदर हॉटकीज़ काम नहीं करतीं',
          'Accessibility अनुमति नहीं दी गई है',
          'System Settings → Privacy & Security → Accessibility में Soundpad को चालू करें',
        ],
        [
          'Discord में वर्चुअल माइक दिखाई नहीं दे रहा',
          'CoreAudio रिफ़्रेश नहीं हुआ या ड्राइवर इंस्टॉल नहीं है',
          'Soundpad Settings से ड्राइवर इंस्टॉल करें, फिर Discord को रीस्टार्ट करें',
        ],
      ],
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        {
          q: 'Discord मेरे साउंडबोर्ड का ऑडियो क्यों काट देता है?',
          a: 'Discord डिफ़ॉल्ट रूप से Krisp नॉइज़ सप्रेशन चालू रखता है, जो म्यूज़िक, मीम्स और साउंड इफ़ेक्ट्स को बैकग्राउंड शोर समझकर फ़िल्टर कर देता है। Discord → Settings → Voice & Video खोलें और Noise Suppression को None पर सेट करें।',
        },
        {
          q: 'क्या Discord पर Soundpad उपयोग करने पर दोस्तों को मेरी आवाज़ दो बार सुनाई देगी?',
          a: 'नहीं। Soundpad आपके असली माइक्रोफ़ोन और साउंड इफ़ेक्ट्स को एक ही Soundpad Virtual Mic फ़ीड में मिक्स करता है और वर्चुअल डिवाइस को आपके लोकल हेडफ़ोन आउटपुट से बाहर रखता है, जिससे इको और डबल वॉइस नहीं होती।',
        },
        {
          q: 'क्या Mac पर फ़ुल-स्क्रीन गेम खेलते समय ग्लोबल हॉटकीज़ काम करती हैं?',
          a: 'हाँ। macOS System Settings → Privacy & Security → Accessibility में अनुमति देने के बाद, Discord या किसी गेम के फ़ोकस में होने पर भी आपके शॉर्टकट साउंड चलाते हैं।',
        },
        {
          q: 'क्या मैं Nitro खरीदे बिना Discord पर Soundpad उपयोग कर सकता हूँ?',
          a: 'हाँ। Soundpad सीधे आपके वर्चुअल माइक्रोफ़ोन से साउंड भेजता है, इसलिए आप बिना Discord Nitro सीमाओं के किसी भी वॉइस चैनल या DM में असीमित MP3, WAV, FLAC, M4A और OGG क्लिप्स चला सकते हैं।',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac पर वर्चुअल माइक्रोफ़ोन: Soundpad Virtual Mic बनाम BlackHole',
      metaDescription:
        'Audio MIDI Setup या पेड Loopback लाइसेंस के बिना macOS पर अपने माइक्रोफ़ोन से साउंड चलाएँ। जानें Soundpad Virtual Mic, BlackHole के साथ कैसे काम करता है।',
      keywords:
        'वर्चुअल माइक्रोफ़ोन mac, माइक से ऑडियो चलाना mac, soundpad virtual mic, blackhole विकल्प साउंडबोर्ड mac, macos वर्चुअल माइक discord zoom',
      breadcrumb: 'Mac पर वर्चुअल माइक्रोफ़ोन',
      h1: 'Mac पर वर्चुअल माइक्रोफ़ोन: बिल्ट-इन रूटिंग बनाम BlackHole',
      lead: 'macOS में वॉइस चैट के अंदर साउंड इफ़ेक्ट्स भेजने के लिए बिल्ट-इन वर्चुअल माइक्रोफ़ोन नहीं आता। जानें कि Soundpad का बंडल्ड CoreAudio ड्राइवर इसे एक क्लिक में कैसे हल करता है—बिना macOS वॉल्यूम कीज़ तोड़े और बिना BlackHole से टकराए।',
      articleHeadline: 'साउंडबोर्ड के लिए Mac पर वर्चुअल माइक्रोफ़ोन: Soundpad Virtual Mic बनाम BlackHole',
      howHeading: 'Soundpad macOS पर ऑडियो रूट कैसे करता है',
      howIntro:
        'जब आप Soundpad में कोई साउंड क्लिप चलाते हैं, तो Rust ऑडियो इंजन फ़ाइल को रियल टाइम में डिकोड करता है और दो स्वतंत्र स्ट्रीम भेजता है:',
      howBullets: [
        {
          label: 'लोकल मॉनिटरिंग स्ट्रीम:',
          body: 'आपके चुने हुए हेडफ़ोन या स्पीकर पर चलती है (आपको केवल साउंड क्लिप सुनाई देता है, आपकी अपनी आवाज़ कभी नहीं)।',
        },
        {
          label: 'वर्चुअल माइक्रोफ़ोन स्ट्रीम:',
          body: 'आपके फ़िज़िकल माइक्रोफ़ोन को सक्रिय साउंडबोर्ड क्लिप्स के साथ मिक्स करती है और संयुक्त सिग्नल Soundpad Virtual Mic में लिखती है।',
        },
      ],
      howOutro:
        'हर वॉइस ऐप—Discord, Zoom, Microsoft Teams, Slack हडल्स, FaceTime, OBS या macOS गेम्स—Soundpad Virtual Mic को एक मानक सिस्टम माइक्रोफ़ोन के रूप में देखता है।',
      compareHeading: 'Soundpad Virtual Mic बनाम BlackHole बनाम Loopback',
      compareHeaders: ['फ़ीचर', 'Soundpad Virtual Mic', 'BlackHole (मैनुअल)', 'Loopback'],
      compareRows: [
        ['कीमत', 'मुफ़्त (MIT)', 'मुफ़्त (GPL)', 'पेड ($99+)'],
        ['Audio MIDI Setup आवश्यक', 'नहीं — 1-क्लिक इंस्टॉल', 'हाँ (Multi-Output + Aggregate)', 'नहीं'],
        ['macOS हार्डवेयर वॉल्यूम कीज़ काम करती हैं', 'हाँ', 'Multi-Output Device पर अक्षम', 'हाँ'],
        ['बिल्ट-इन साउंडबोर्ड + ग्लोबल हॉटकीज़', 'हाँ', 'नहीं (केवल रूटिंग ड्राइवर)', 'नहीं (केवल रूटिंग ऐप)'],
        ['मौजूदा BlackHole सेटअप के साथ सह-अस्तित्व', 'हाँ', '—', 'हाँ'],
      ],
      ossHeading: 'ओपन-सोर्स नींव पर निर्मित',
      ossBody:
        'Soundpad Virtual Mic, Existential Audio के BlackHole से व्युत्पन्न है और इसके अपने अलग ड्राइवर आइडेंटिफ़ायर के साथ कंपाइल किया गया है, ताकि यह किसी भी मौजूदा BlackHole इंस्टॉलेशन से कभी न टकराए। सब कुछ आपके Mac पर लोकल रूप से चलता है—बिना क्लाउड सेवाओं, बिना टेलीमेट्री और न्यूनतम CPU लोड के साथ।',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        {
          q: 'क्या Mac पर Soundpad चलाने के लिए मुझे BlackHole अलग से इंस्टॉल करना होगा?',
          a: 'नहीं। Soundpad के साथ Soundpad Virtual Mic नाम का इसका अपना समर्पित CoreAudio ड्राइवर आता है, जो ऐप के भीतर से एक क्लिक में इंस्टॉल हो जाता है।',
        },
        {
          q: 'क्या Soundpad Virtual Mic, BlackHole 2ch या Loopback के साथ टकराता है?',
          a: 'नहीं। Soundpad Virtual Mic का अपना विशिष्ट ड्राइवर बंडल आइडेंटिफ़ायर और डिवाइस नाम है, इसलिए यह BlackHole, Loopback या Rogue Amoeba उपकरणों के साथ आराम से चलता है।',
        },
        {
          q: 'समर्पित साउंडबोर्ड वर्चुअल माइक, Multi-Output Devices से आसान क्यों है?',
          a: 'केवल BlackHole के साथ आपको Audio MIDI Setup में Aggregate Devices और Multi-Output Devices बनाने पड़ते हैं, जिससे macOS वॉल्यूम कीज़ बंद हो जाती हैं और फ़ीडबैक लूप बन सकता है। Soundpad सीधे Rust में अलग लोकल और माइक वॉल्यूम नियंत्रण के साथ आपके असली माइक और क्लिप्स को रूट करता है।',
        },
        {
          q: 'मैं Soundpad Virtual Mic को अनइंस्टॉल कैसे करूँ?',
          a: 'आप ड्राइवर को सीधे Soundpad Settings से हटा सकते हैं या /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver को डिलीट करके coreaudiod को रीस्टार्ट कर सकते हैं।',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac के लिए Soundpad विकल्प — मुफ़्त, नेटिव और ओपन-सोर्स साउंडबोर्ड',
      metaDescription:
        'क्या आप Mac पर Soundpad ढूँढ रहे हैं? Mac के लिए Soundpad एक मुफ़्त, ओपन-सोर्स नेटिव macOS साउंडबोर्ड है जिसमें बिल्ट-इन वर्चुअल माइक, ग्लोबल हॉटकीज़, प्लेलिस्ट और YouTube इंपोर्ट मिलता है।',
      keywords:
        'soundpad विकल्प mac, mac के लिए soundpad, soundpad macos मुफ़्त, mac के लिए सबसे अच्छा साउंडबोर्ड, windows soundpad mac विकल्प',
      breadcrumb: 'Mac के लिए Soundpad विकल्प',
      h1: 'Mac के लिए मुफ़्त नेटिव Soundpad विकल्प',
      lead: 'Windows उपयोगकर्ता लंबे समय से वॉइस चैट में साउंड इफ़ेक्ट्स चलाने के लिए Soundpad पर भरोसा करते आए हैं, लेकिन Steam का Soundpad कभी macOS के लिए नहीं आया। Mac के लिए Soundpad वही तेज़ वर्कफ़्लो Apple silicon और Intel Mac पर नेटिव रूप से लाता है—पूरी तरह मुफ़्त।',
      articleHeadline: 'Mac के लिए सर्वश्रेष्ठ मुफ़्त Soundpad विकल्प (नेटिव macOS साउंडबोर्ड)',
      whyHeading: 'Windows Soundpad से आने वाले उपयोगकर्ता तुरंत सहज क्यों महसूस करते हैं',
      whyBullets: [
        {
          label: 'कोई बाहरी ऑडियो रूटिंग ऐप नहीं:',
          body: 'वर्चुअल माइक्रोफ़ोन ड्राइवर Soundpad के अंदर से एक क्लिक में इंस्टॉल हो जाता है।',
        },
        {
          label: 'हर जगह ग्लोबल हॉटकीज़:',
          body: 'गेम्स, Discord, Zoom या Teams के अंदर से शॉर्टकट दबाकर कोई भी क्लिप तुरंत चलाएँ।',
        },
        {
          label: 'आप और आपके दोस्त दोनों ऑडियो सुनते हैं:',
          body: 'स्पीकर और वर्चुअल माइक का अलग-अलग वॉल्यूम नियंत्रण किसी के कानों को चुभे बिना साफ़ संतुलन देता है।',
        },
        {
          label: 'प्लेलिस्ट, आइकन व लिस्ट व्यू और तुरंत खोज:',
          body: 'मीम पैक, टेबलटॉप RPG इफ़ेक्ट्स या स्ट्रीम स्टिंगर्स को एक नेटिव Mac ऐप की तरह व्यवस्थित करें।',
        },
        {
          label: 'नॉन-डिस्ट्रक्टिव ट्रिमिंग और हर साउंड का अलग वॉल्यूम:',
          body: 'मूल ऑडियो फ़ाइलों में बदलाव किए बिना इंट्रो काटें या तेज़ क्लिप्स को संतुलित करें।',
        },
        {
          label: 'फ़ाइलों या URL से इंपोर्ट:',
          body: 'MP3, WAV, FLAC, M4A, OGG, AIFF, Opus और yt-dlp के ज़रिए सीधे लिंक का समर्थन।',
        },
      ],
      compareHeading: 'Mac के लिए Soundpad की तुलना',
      compareHeaders: ['क्षमता', 'Mac के लिए Soundpad', 'Windows Soundpad (Steam)', 'वेब / Nitro साउंडबोर्ड'],
      compareRows: [
        ['macOS पर नेटिव चलता है', 'हाँ (Apple silicon और Intel)', 'नहीं (केवल Windows)', 'केवल ब्राउज़र / Discord'],
        ['कीमत और क्लिप सीमा', 'मुफ़्त, असीमित क्लिप्स', 'पेड (डेमो में 10 साउंड की सीमा)', 'सब्सक्रिप्शन / स्लॉट सीमा'],
        ['Zoom, Teams, Slack और गेम्स में काम करता है', 'हाँ (सिस्टम वर्चुअल माइक)', 'हाँ (Windows)', 'नहीं (केवल एक ऐप)'],
        ['ओपन सोर्स और ऑफ़लाइन', 'हाँ (MIT)', 'क्लोज़्ड सोर्स', 'क्लाउड-होस्टेड'],
        ['UI भाषाएँ', '40 भाषाएँ', '~20 भाषाएँ', 'भिन्न-भिन्न'],
      ],
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      faqs: [
        {
          q: 'क्या Steam वाला Soundpad Mac के लिए उपलब्ध है?',
          a: 'नहीं। Steam पर Leppsoft Soundpad केवल Windows के लिए है क्योंकि यह Windows WASAPI ऑडियो हुक्स पर निर्भर करता है। Mac के लिए Soundpad एक स्वतंत्र, मुफ़्त और ओपन-सोर्स macOS ऐप है जिसे विशेष रूप से CoreAudio के लिए बनाया गया है।',
        },
        {
          q: 'क्या Mac के लिए Soundpad में कोई साउंड सीमा या ट्रायल वॉटरमार्क है?',
          a: 'नहीं। Mac के लिए Soundpad MIT लाइसेंस के तहत पूरी तरह मुफ़्त है—न 10-साउंड डेमो सीमा, न सब्सक्रिप्शन, न अकाउंट और न कोई विज्ञापन।',
        },
        {
          q: 'क्या मैं एक साथ कई साउंड ओवरलैप करके चला सकता हूँ?',
          a: 'हाँ। आप Settings से मौजूदा क्लिप को बदलने या एक साथ कई ओवरलैपिंग क्लिप्स चलाने के बीच स्विच कर सकते हैं।',
        },
        {
          q: 'कौन-से macOS ऐप Mac के लिए Soundpad के साथ काम करते हैं?',
          a: 'कोई भी ऐप जिसमें आप माइक्रोफ़ोन इनपुट चुन सकते हैं: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safari/Chrome/Firefox में), FaceTime, OBS Studio और macOS गेम्स।',
        },
      ],
    },
  },

  bn: {
    ui: {
      homeBreadcrumb: 'Mac-এর জন্য Soundpad',
      downloadCtaPrefix: 'Soundpad ডাউনলোড করুন',
      updatedLabel: 'হালনাগাদ',
      discordMetaSuffix: 'ফ্রি ও MIT ওপেন সোর্স · Apple silicon ও Intel',
      virtualMicMetaSuffix: 'নেটিভ Rust অডিও ইঞ্জিন · ওপেন-সোর্স CoreAudio HAL ড্রাইভার',
      alternativeMetaSuffix: 'MIT ওপেন সোর্স · নেটিভ SwiftUI + Rust',
      relatedHeading: 'সম্পর্কিত গাইড',
      homeCardTitle: 'Mac-এর জন্য Soundpad হোম',
      homeCardDesc: 'সম্পূর্ণ ফিচার তালিকা, স্ক্রিনশট, ৪০টি ভাষা এবং সরাসরি ডাউনলোড।',
    },
    cards: {
      discord: {
        title: 'Mac-এ Discord সাউন্ডবোর্ড',
        description: 'ধাপে ধাপে Discord সেটআপ, Krisp নয়েজ সাপ্রেশন সমাধান এবং ডাবল-ভয়েস ইকো প্রতিরোধ।',
      },
      virtualMic: {
        title: 'বিল্ট-ইন ভার্চুয়াল মাইক বনাম BlackHole',
        description: 'জানুন কীভাবে Soundpad Virtual Mic নেটিভভাবে macOS-এ কাজ করে এবং BlackHole বা Loopback-এর সাথে নির্বিঘ্নে চলে।',
      },
      alternative: {
        title: 'Mac-এর জন্য Soundpad বিকল্প',
        description: 'গ্লোবাল হটকি, প্লেলিস্ট এবং সম্পূর্ণ বিনামূল্যে Windows Soundpad-এর নেটিভ macOS বিকল্প।',
      },
    },
    discord: {
      metaTitle: 'Mac-এর জন্য Discord সাউন্ডবোর্ড — ফ্রি সেটআপ গাইড (Nitro বা BlackHole ছাড়াই)',
      metaDescription:
        'Soundpad দিয়ে Mac-এ বিনামূল্যে Discord সাউন্ডবোর্ড সেটআপ করার উপায়। ভার্চুয়াল মাইক্রোফোন সেটআপ, Krisp নয়েজ সাপ্রেশন ফিক্স, গ্লোবাল হটকি এবং ইকো প্রতিরোধের ধাপে ধাপে গাইড।',
      keywords:
        'discord সাউন্ডবোর্ড mac, mac-এর জন্য discord soundboard, ফ্রি discord সাউন্ডবোর্ড macos, মাইকে সাউন্ড চালানো discord mac, krisp সাউন্ডবোর্ড সমাধান',
      breadcrumb: 'Mac-এ Discord সাউন্ডবোর্ড',
      h1: 'Mac-এ কীভাবে একটি ফ্রি Discord সাউন্ডবোর্ড সেটআপ করবেন',
      lead: 'macOS-এর যেকোনো Discord ভয়েস চ্যানেলে সীমাহীন কাস্টম MP3, WAV, FLAC, M4A ও OGG সাউন্ড চালান—গ্লোবাল হটকিসহ, কোনো Nitro খরচ বা আলাদা BlackHole সেটআপ ছাড়াই।',
      stepsHeading: 'ধাপে ধাপে Discord সেটআপ',
      steps: [
        {
          title: 'Soundpad ও বিল্ট-ইন ভার্চুয়াল মাইক ইনস্টল করুন',
          body: 'Soundpad-এর সর্বশেষ ভার্সন ডাউনলোড করুন, Soundpad.app-কে Applications ফোল্ডারে সরিয়ে চালু করুন এবং ভার্চুয়াল মাইক্রোফোন ব্যানারে Install ক্লিক করুন। Soundpad Virtual Mic রেজিস্টার করতে macOS একবার আপনার পাসওয়ার্ড চাইবে।',
        },
        {
          title: 'Soundpad-এর ভেতর আপনার আসল মাইক্রোফোন নির্বাচন করুন',
          body: 'Soundpad Settings খুলুন, মাইক পাসথ্রুর জন্য আপনার ফিজিক্যাল মাইক্রোফোন (MacBook মাইক, USB মাইক বা হেডসেট) নির্বাচিত আছে কি না নিশ্চিত করুন এবং লোকাল প্লেব্যাকের জন্য হেডফোন বা স্পিকার বেছে নিন।',
        },
        {
          title: 'Discord-এর Input Device পরিবর্তন করুন',
          body: 'Discord-এ User Settings → Voice & Video খুলুন এবং Input Device হিসেবে Soundpad Virtual Mic নির্বাচন করুন। Output Device আপনার নিয়মিত হেডফোন বা স্পিকারেই রাখুন।',
        },
        {
          title: 'Krisp নয়েজ সাপ্রেশন বন্ধ করুন',
          body: 'নিচে Voice Processing অংশে যান এবং Noise Suppression-কে Krisp থেকে বদলে None করুন। Krisp কেবল মানুষের কণ্ঠস্বর রাখার জন্য প্রশিক্ষিত, তাই এটি মিউজিক, এয়ারহর্ন ও মিম ক্লিপ কেটে দেয়।',
        },
        {
          title: 'প্রয়োজনে ইনপুট সেন্সিটিভিটি ঠিক করুন',
          body: 'কম শব্দের ক্লিপগুলো যদি ভয়েস গেট না খোলে, তবে Discord-এ Automatically determine input sensitivity বন্ধ করে স্লাইডারটি একটু কমান, অথবা Push-to-Talk ব্যবহার করুন।',
        },
      ],
      tipLabel: 'হেডফোন ব্যবহারকারীদের জন্য টিপস:',
      tipBody:
        'Soundpad স্বয়ংক্রিয়ভাবে স্পিকার ভলিউম এবং ভার্চুয়াল মাইক ভলিউম আলাদা রাখে, যাতে আপনি নিজের কানে আরামদায়ক শব্দ শুনতে পারেন আর Discord-এ স্পষ্ট ও সুষম অডিও পাঠাতে পারেন।',
      clipsHeading: 'YouTube ও লোকাল অডিও ক্লিপ ব্যবহার',
      clipsBody:
        'Soundpad-এ আপনি লোকাল ফাইল ড্র্যাগ করে আনতে পারেন, পুরো ফোল্ডার ইম্পোর্ট করতে পারেন, অথবা YouTube, SoundCloud, TikTok ও অন্যান্য yt-dlp সমর্থিত সাইটের লিংক পেস্ট করে সরাসরি লাইব্রেরিতে ক্লিপ সেভ করতে পারেন। হটকি সেট করার আগে বিল্ট-ইন ট্রিম এডিটর দিয়ে মূল ফাইল পরিবর্তন না করেই ইন্ট্রো বা নীরবতা কেটে নিন।',
      troubleHeading: 'Discord সাউন্ডবোর্ড সমস্যার সমাধান',
      troubleHeaders: ['লক্ষণ', 'সম্ভাব্য কারণ', 'সমাধান'],
      troubleRows: [
        [
          'বন্ধুদের কাছে সাউন্ড মিউট বা কেটে কেটে শোনা যাচ্ছে',
          'Discord-এর Krisp ভয়েস-বহির্ভূত অডিও ফিল্টার করছে',
          'Voice & Video → Noise Suppression-এ গিয়ে None নির্বাচন করুন',
        ],
        [
          'বন্ধুরা সাউন্ড শুনতে পাচ্ছে, কিন্তু আপনার কথা নয়',
          'মাইক মিক্স মিউট করা আছে বা ভুল ফিজিক্যাল মাইক নির্বাচিত',
          'Soundpad প্লেয়ার বারের মাইক আইকন দেখুন এবং Settings-এ সঠিক ফিজিক্যাল মাইক বেছে নিন',
        ],
        [
          'গেমের ভেতরে হটকি কাজ করছে না',
          'Accessibility অনুমতি দেওয়া হয়নি',
          'System Settings → Privacy & Security → Accessibility-এ গিয়ে Soundpad চালু করুন',
        ],
        [
          'Discord-এ ভার্চুয়াল মাইক দেখা যাচ্ছে না',
          'CoreAudio রিফ্রেশ হয়নি বা ড্রাইভার ইনস্টল করা নেই',
          'Soundpad Settings থেকে ড্রাইভার ইনস্টল করুন, তারপর Discord রিস্টার্ট করুন',
        ],
      ],
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
      faqs: [
        {
          q: 'Discord কেন আমার সাউন্ডবোর্ডের অডিও কেটে দেয়?',
          a: 'Discord ডিফল্টভাবে Krisp নয়েজ সাপ্রেশন চালু রাখে, যা মিউজিক, মিম ও সাউন্ড ইফেক্টকে ব্যাকগ্রাউন্ড নয়েজ ভেবে ফিল্টার করে বাদ দেয়। Discord → Settings → Voice & Video খুলে Noise Suppression-কে None করুন।',
        },
        {
          q: 'Discord-এ Soundpad ব্যবহার করলে বন্ধুরা কি আমার কণ্ঠ দুবার শুনবে?',
          a: 'না। Soundpad আপনার আসল মাইক্রোফোন ও সাউন্ড ইফেক্ট একসাথে মিশিয়ে একটি মাত্র Soundpad Virtual Mic ফিডে পাঠায় এবং ভার্চুয়াল ডিভাইসটিকে আপনার লোকাল হেডফোন আউটপুট থেকে দূরে রাখে, ফলে কোনো ইকো বা ডাবল ভয়েস হয় না।',
        },
        {
          q: 'Mac-এ ফুল-স্ক্রিন গেম খেলার সময় গ্লোবাল হটকি কাজ করে কি?',
          a: 'হ্যাঁ। macOS System Settings → Privacy & Security → Accessibility-এ অনুমতি দিলে Discord বা গেম ফোকাসে থাকা অবস্থাতেও আপনার শর্টকাটগুলো সাউন্ড চালাবে।',
        },
        {
          q: 'Nitro না কিনে কি Discord-এ Soundpad ব্যবহার করা যায়?',
          a: 'হ্যাঁ। Soundpad সরাসরি আপনার ভার্চুয়াল মাইক্রোফোন দিয়ে সাউন্ড পাঠায়, তাই Discord Nitro-এর সীমাবদ্ধতা ছাড়াই যেকোনো ভয়েস চ্যানেল বা DM-এ সীমাহীন MP3, WAV, FLAC, M4A ও OGG ক্লিপ চালাতে পারবেন।',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mac-এ ভার্চুয়াল মাইক্রোফোন: Soundpad Virtual Mic বনাম BlackHole',
      metaDescription:
        'Audio MIDI Setup বা পেইড Loopback লাইসেন্স ছাড়াই macOS-এ মাইক্রোফোন দিয়ে সাউন্ড চালান। জানুন Soundpad Virtual Mic কীভাবে BlackHole-এর সাথে একসাথে কাজ করে।',
      keywords:
        'ভার্চুয়াল মাইক্রোফোন mac, মাইকে অডিও চালানো mac, soundpad virtual mic, blackhole বিকল্প সাউন্ডবোর্ড mac, macos ভার্চুয়াল মাইক discord zoom',
      breadcrumb: 'Mac-এ ভার্চুয়াল মাইক্রোফোন',
      h1: 'Mac-এ ভার্চুয়াল মাইক্রোফোন: বিল্ট-ইন রাউটিং বনাম BlackHole',
      lead: 'ভয়েস চ্যাটে সাউন্ড ইফেক্ট পাঠানোর জন্য macOS-এ বিল্ট-ইন ভার্চুয়াল মাইক্রোফোন থাকে না। দেখুন কীভাবে Soundpad-এর সাথে থাকা CoreAudio ড্রাইভার এক ক্লিকেই এর সমাধান দেয়—macOS ভলিউম কি নষ্ট না করে বা BlackHole-এর সাথে সংঘাত ছাড়াই।',
      articleHeadline: 'সাউন্ডবোর্ডের জন্য Mac-এ ভার্চুয়াল মাইক্রোফোন: Soundpad Virtual Mic বনাম BlackHole',
      howHeading: 'Soundpad কীভাবে macOS-এ অডিও রাউট করে',
      howIntro:
        'আপনি যখন Soundpad-এ কোনো সাউন্ড ক্লিপ চালান, Rust অডিও ইঞ্জিন রিয়েল টাইমে ফাইলটি ডিকোড করে দুটি আলাদা স্ট্রিম পাঠায়:',
      howBullets: [
        {
          label: 'লোকাল মনিটরিং স্ট্রিম:',
          body: 'আপনার নির্বাচিত হেডফোন বা স্পিকারে বাজে (আপনি শুধু সাউন্ড ক্লিপটি শুনবেন, নিজের কণ্ঠ কখনোই নয়)।',
        },
        {
          label: 'ভার্চুয়াল মাইক্রোফোন স্ট্রিম:',
          body: 'আপনার ফিজিক্যাল মাইক্রোফোনের সাথে চালু থাকা সাউন্ডবোর্ড ক্লিপ মিশিয়ে সম্মিলিত সিগন্যাল Soundpad Virtual Mic-এ পাঠায়।',
        },
      ],
      howOutro:
        'প্রতিটি ভয়েস অ্যাপ—Discord, Zoom, Microsoft Teams, Slack হাডলস, FaceTime, OBS বা macOS গেম—Soundpad Virtual Mic-কে সাধারণ সিস্টেম মাইক্রোফোন হিসেবে চেনে।',
      compareHeading: 'Soundpad Virtual Mic বনাম BlackHole বনাম Loopback',
      compareHeaders: ['বৈশিষ্ট্য', 'Soundpad Virtual Mic', 'BlackHole (ম্যানুয়াল)', 'Loopback'],
      compareRows: [
        ['মূল্য', 'ফ্রি (MIT)', 'ফ্রি (GPL)', 'পেইড ($99+)'],
        ['Audio MIDI Setup প্রয়োজন', 'না — ১-ক্লিক ইনস্টল', 'হ্যাঁ (Multi-Output + Aggregate)', 'না'],
        ['macOS হার্ডওয়্যার ভলিউম কি কাজ করে', 'হ্যাঁ', 'Multi-Output Device-এ নিষ্ক্রিয়', 'হ্যাঁ'],
        ['বিল্ট-ইন সাউন্ডবোর্ড + গ্লোবাল হটকি', 'হ্যাঁ', 'না (শুধু রাউটিং ড্রাইভার)', 'না (শুধু রাউটিং অ্যাপ)'],
        ['বিদ্যমান BlackHole সেটআপের সাথে চলে', 'হ্যাঁ', '—', 'হ্যাঁ'],
      ],
      ossHeading: 'ওপেন-সোর্স ভিত্তির ওপর নির্মিত',
      ossBody:
        'Soundpad Virtual Mic তৈরি হয়েছে Existential Audio-এর BlackHole থেকে এবং নিজস্ব আলাদা ড্রাইভার আইডেন্টিফায়ার দিয়ে কম্পাইল করা হয়েছে, যাতে বিদ্যমান কোনো BlackHole ইনস্টলেশনের সাথে কখনোই সংঘাত না হয়। সবকিছু আপনার Mac-এ লোকালভাবে চলে—কোনো ক্লাউড সেবা নেই, কোনো টেলিমেট্রি নেই এবং CPU ব্যবহারও নগণ্য।',
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
      faqs: [
        {
          q: 'Mac-এ Soundpad ব্যবহার করতে কি আলাদাভাবে BlackHole ইনস্টল করতে হবে?',
          a: 'না। Soundpad-এর সাথে নিজস্ব ডেডিকেটেড CoreAudio ড্রাইভার Soundpad Virtual Mic যুক্ত থাকে, যা অ্যাপের ভেতর থেকেই এক ক্লিকে ইনস্টল করা যায়।',
        },
        {
          q: 'Soundpad Virtual Mic কি BlackHole 2ch বা Loopback-এর সাথে সংঘাত করে?',
          a: 'না। Soundpad Virtual Mic নিজস্ব অনন্য ড্রাইভার বান্ডেল আইডেন্টিফায়ার ও ডিভাইস নাম ব্যবহার করে, ফলে এটি BlackHole, Loopback বা Rogue Amoeba ডিভাইসের পাশাপাশি নির্বিঘ্নে কাজ করে।',
        },
        {
          q: 'ডেডিকেটেড সাউন্ডবোর্ড ভার্চুয়াল মাইক কেন Multi-Output Devices-এর চেয়ে সহজ?',
          a: 'শুধু BlackHole ব্যবহার করলে সাধারণত Audio MIDI Setup-এ Aggregate Devices ও Multi-Output Devices বানাতে হয়, যাতে macOS ভলিউম কি বন্ধ হয়ে যায় এবং সহজেই ফিডব্যাক লুপ তৈরি হয়। Soundpad সরাসরি Rust-এ আলাদা লোকাল ও মাইক ভলিউম নিয়ন্ত্রণসহ আপনার আসল মাইক ও ক্লিপ রাউট করে।',
        },
        {
          q: 'কীভাবে Soundpad Virtual Mic আনইনস্টল করব?',
          a: 'আপনি সরাসরি Soundpad Settings থেকে ড্রাইভারটি সরাতে পারেন অথবা /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver মুছে coreaudiod রিস্টার্ট করতে পারেন।',
        },
      ],
    },
    alternative: {
      metaTitle: 'Mac-এর জন্য Soundpad বিকল্প — ফ্রি, নেটিভ ও ওপেন-সোর্স সাউন্ডবোর্ড',
      metaDescription:
        'Mac-এ Soundpad খুঁজছেন? Mac-এর জন্য Soundpad হলো একটি ফ্রি, ওপেন-সোর্স নেটিভ macOS সাউন্ডবোর্ড—যাতে আছে বিল্ট-ইন ভার্চুয়াল মাইক, গ্লোবাল হটকি, প্লেলিস্ট এবং YouTube ইম্পোর্ট।',
      keywords:
        'soundpad বিকল্প mac, mac-এর জন্য soundpad, soundpad macos ফ্রি, mac-এর সেরা সাউন্ডবোর্ড, windows soundpad mac বিকল্প',
      breadcrumb: 'Mac-এর জন্য Soundpad বিকল্প',
      h1: 'Mac-এর জন্য নেটিভ ফ্রি Soundpad বিকল্প',
      lead: 'Windows ব্যবহারকারীরা দীর্ঘদিন ধরে ভয়েস চ্যাটে সাউন্ড ইফেক্ট চালাতে Soundpad ব্যবহার করে আসছেন, কিন্তু Steam-এর Soundpad কখনোই macOS-এর জন্য আসেনি। Mac-এর জন্য Soundpad সেই একই তাৎক্ষণিক অভিজ্ঞতা Apple silicon ও Intel Mac-এ নেটিভভাবে নিয়ে এসেছে—সম্পূর্ণ বিনামূল্যে।',
      articleHeadline: 'Mac-এর জন্য সেরা ফ্রি Soundpad বিকল্প (নেটিভ macOS সাউন্ডবোর্ড)',
      whyHeading: 'Windows Soundpad থেকে আসা ব্যবহারকারীরা কেন সহজেই মানিয়ে নেন',
      whyBullets: [
        {
          label: 'কোনো বাড়তি অডিও রাউটিং অ্যাপ নয়:',
          body: 'ভার্চুয়াল মাইক্রোফোন ড্রাইভার Soundpad-এর ভেতর থেকেই এক ক্লিকে ইনস্টল হয়।',
        },
        {
          label: 'সর্বত্র গ্লোবাল হটকি:',
          body: 'গেম, Discord, Zoom বা Teams-এর ভেতর থেকেই শর্টকাট চেপে যেকোনো ক্লিপ তাৎক্ষণিক চালান।',
        },
        {
          label: 'আপনি ও আপনার বন্ধুরা দুপক্ষই অডিও শুনতে পাবেন:',
          body: 'আলাদা স্পিকার ভলিউম ও ভার্চুয়াল মাইক ভলিউম দিয়ে কারও কানে অস্বস্তি ছাড়াই শব্দ ঠিক রাখুন।',
        },
        {
          label: 'প্লেলিস্ট, আইকন ও লিস্ট ভিউ এবং তাৎক্ষণিক সার্চ:',
          body: 'মিম প্যাক, টেবিলটপ RPG ইফেক্ট বা স্ট্রিম স্টিঙ্গারগুলো একটি নেটিভ Mac অ্যাপের মতো সাজিয়ে রাখুন।',
        },
        {
          label: 'নন-ডেস্ট্রাক্টিভ ট্রিমিং ও প্রতি সাউন্ডে আলাদা ভলিউম:',
          body: 'মূল অডিও ফাইল পরিবর্তন না করেই ইন্ট্রো কাটুন বা বেশি শব্দের ক্লিপ ব্যালান্স করুন।',
        },
        {
          label: 'ফাইল বা URL থেকে ইম্পোর্ট:',
          body: 'MP3, WAV, FLAC, M4A, OGG, AIFF, Opus এবং yt-dlp-এর মাধ্যমে সরাসরি লিংক সাপোর্ট করে।',
        },
      ],
      compareHeading: 'Mac-এর জন্য Soundpad-এর তুলনা',
      compareHeaders: ['সক্ষমতা', 'Mac-এর জন্য Soundpad', 'Windows Soundpad (Steam)', 'ওয়েব / Nitro সাউন্ডবোর্ড'],
      compareRows: [
        ['macOS-এ নেটিভভাবে চলে', 'হ্যাঁ (Apple silicon ও Intel)', 'না (শুধু Windows)', 'শুধু ব্রাউজার / Discord'],
        ['মূল্য ও ক্লিপের সীমা', 'ফ্রি, সীমাহীন ক্লিপ', 'পেইড (ডেমোতে ১০ সাউন্ডের সীমা)', 'সাবস্ক্রিপশন / স্লট সীমা'],
        ['Zoom, Teams, Slack ও গেমে কাজ করে', 'হ্যাঁ (সিস্টেম ভার্চুয়াল মাইক)', 'হ্যাঁ (Windows)', 'না (শুধু একটি অ্যাপ)'],
        ['ওপেন সোর্স ও অফলাইন', 'হ্যাঁ (MIT)', 'ক্লোজড সোর্স', 'ক্লাউড-নির্ভর'],
        ['ইন্টারফেস ভাষা', '৪০টি ভাষা', '~২০টি ভাষা', 'ভিন্ন ভিন্ন'],
      ],
      faqHeading: 'সচরাচর জিজ্ঞাসিত প্রশ্ন',
      faqs: [
        {
          q: 'Steam-এর Soundpad কি Mac-এর জন্য পাওয়া যায়?',
          a: 'না। Steam-এর Leppsoft Soundpad শুধু Windows-এর জন্য, কারণ এটি Windows-এর WASAPI অডিও হুকের ওপর নির্ভর করে। Mac-এর জন্য Soundpad একটি স্বাধীন, ফ্রি ও ওপেন-সোর্স macOS অ্যাপ যা বিশেষভাবে CoreAudio-কে কেন্দ্র করে তৈরি।',
        },
        {
          q: 'Mac-এর জন্য Soundpad-এ কি কোনো সাউন্ড সীমা বা ট্রায়াল ওয়াটারমার্ক আছে?',
          a: 'না। Mac-এর জন্য Soundpad MIT লাইসেন্সের অধীনে সম্পূর্ণ ফ্রি—কোনো ১০-সাউন্ড ডেমো সীমা নেই, সাবস্ক্রিপশন নেই, অ্যাকাউন্ট লাগে না এবং কোনো বিজ্ঞাপনও নেই।',
        },
        {
          q: 'আমি কি একসাথে একাধিক সাউন্ড ওভারল্যাপ করে চালাতে পারব?',
          a: 'হ্যাঁ। Settings থেকে বর্তমান ক্লিপ বদলে নতুনটি চালানো কিংবা একসাথে একাধিক ওভারল্যাপিং ক্লিপ চালানোর অপশন বেছে নিতে পারবেন।',
        },
        {
          q: 'কোন কোন macOS অ্যাপ Mac-এর জন্য Soundpad-এর সাথে কাজ করে?',
          a: 'মাইক্রোফোন ইনপুট বেছে নেওয়ার সুযোগ আছে এমন যেকোনো অ্যাপ: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safari/Chrome/Firefox-এ), FaceTime, OBS Studio এবং macOS গেম।',
        },
      ],
    },
  },

  id: {
    ui: {
      homeBreadcrumb: 'Soundpad untuk Mac',
      downloadCtaPrefix: 'Unduh Soundpad',
      updatedLabel: 'Diperbarui',
      discordMetaSuffix: 'Gratis & sumber terbuka MIT · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Mesin audio Rust asli · Driver CoreAudio HAL sumber terbuka',
      alternativeMetaSuffix: 'Sumber terbuka MIT · SwiftUI + Rust asli',
      relatedHeading: 'Panduan terkait',
      homeCardTitle: 'Beranda Soundpad untuk Mac',
      homeCardDesc: 'Daftar fitur lengkap, tangkapan layar, 40 bahasa, dan tautan unduh langsung.',
    },
    cards: {
      discord: {
        title: 'Soundboard Discord di Mac',
        description: 'Panduan pengaturan Discord langkah demi langkah, solusi peredam bising Krisp, dan cara mencegah gema suara ganda.',
      },
      virtualMic: {
        title: 'Mikrofon Virtual Bawaan vs BlackHole',
        description: 'Cara kerja Soundpad Virtual Mic secara native di macOS dan tetap rukun dengan BlackHole atau Loopback.',
      },
      alternative: {
        title: 'Alternatif Soundpad untuk Mac',
        description: 'Alternatif native macOS untuk Soundpad Windows dengan pintasan tombol global, daftar putar, dan tanpa biaya.',
      },
    },
    discord: {
      metaTitle: 'Soundboard Discord untuk Mac — Panduan Setup Gratis (Tanpa Nitro, Tanpa BlackHole)',
      metaDescription:
        'Cara mengatur soundboard Discord gratis di Mac menggunakan Soundpad. Panduan langkah demi langkah mikrofon virtual, perbaikan Krisp, pintasan global, dan pencegahan gema.',
      keywords:
        'soundboard discord mac, cara pasang soundboard discord di mac, soundboard discord gratis macos, putar suara lewat mic discord mac, perbaikan krisp soundboard',
      breadcrumb: 'Soundboard Discord di Mac',
      h1: 'Cara Mengatur Soundboard Discord Gratis di Mac',
      lead: 'Putar klip MP3, WAV, FLAC, M4A, dan OGG kustom tanpa batas ke saluran suara Discord mana pun di macOS—dengan pintasan tombol global, tanpa langganan Nitro, dan tanpa repot mengatur BlackHole terpisah.',
      stepsHeading: 'Pengaturan Discord langkah demi langkah',
      steps: [
        {
          title: 'Pasang Soundpad dan mikrofon virtual bawaan',
          body: 'Unduh rilis Soundpad terbaru, pindahkan Soundpad.app ke folder Aplikasi, buka aplikasinya, lalu klik Pasang pada spanduk mikrofon virtual. macOS akan meminta kata sandi Anda satu kali untuk mendaftarkan Soundpad Virtual Mic.',
        },
        {
          title: 'Pilih mikrofon asli Anda di dalam Soundpad',
          body: 'Buka Pengaturan Soundpad, pastikan mikrofon fisik Anda (mikrofon MacBook, mikrofon USB, atau headset) terpilih untuk passthrough mic, lalu pilih headphone atau speaker untuk pemutaran lokal.',
        },
        {
          title: 'Ubah Perangkat Input di Discord',
          body: 'Di Discord, buka Pengaturan Pengguna → Suara & Video lalu atur Perangkat Input ke Soundpad Virtual Mic. Biarkan Perangkat Output tetap di headphone atau speaker biasa Anda.',
        },
        {
          title: 'Matikan peredam kebisingan Krisp',
          body: 'Gulir ke bawah ke Pemrosesan Suara dan ubah Peredam Kebisingan (Noise Suppression) dari Krisp menjadi Tidak Ada (None). Krisp dilatih untuk mempertahankan suara manusia saja sehingga memotong musik, klakson, dan klip meme.',
        },
        {
          title: 'Sesuaikan sensitivitas input bila perlu',
          body: 'Jika klip bervolume pelan tidak membuka gerbang suara, matikan Tentukan sensitivitas input secara otomatis di Discord lalu turunkan penggesernya sedikit, atau gunakan Tekan untuk Bicara (Push-to-Talk).',
        },
      ],
      tipLabel: 'Tips untuk pengguna headphone:',
      tipBody:
        'Soundpad memisahkan volume speaker dan volume mikrofon virtual secara otomatis, sehingga klip tetap nyaman di telinga Anda sambil mengirim audio yang jernih dan konsisten ke Discord.',
      clipsHeading: 'Menggunakan klip YouTube & audio lokal',
      clipsBody:
        'Soundpad memungkinkan Anda menyeret file lokal, mengimpor seluruh folder, atau menempel tautan dari YouTube, SoundCloud, TikTok, maupun situs lain yang didukung yt-dlp untuk menyimpan klip langsung ke pustaka. Gunakan editor potong bawaan untuk memangkas intro atau jeda hening tanpa mengubah file asli sebelum menetapkan pintasan.',
      troubleHeading: 'Pemecahan masalah soundboard Discord',
      troubleHeaders: ['Gejala', 'Kemungkinan penyebab', 'Solusi'],
      troubleRows: [
        [
          'Suara terdengar terputus-putus atau hilang di teman',
          'Krisp di Discord menyaring audio non-suara manusia',
          'Atur Suara & Video → Peredam Kebisingan ke Tidak Ada (None)',
        ],
        [
          'Teman mendengar efek suara, tapi tidak mendengar suara Anda',
          'Mix mikrofon dibisukan atau mikrofon fisik salah pilih',
          'Periksa ikon mikrofon di bilah pemutar Soundpad dan pilih mikrofon fisik yang benar di Pengaturan',
        ],
        [
          'Pintasan tombol tidak berjalan di dalam game',
          'Izin Aksesibilitas belum diberikan',
          'Aktifkan Soundpad di Pengaturan Sistem → Privasi & Keamanan → Aksesibilitas',
        ],
        [
          'Mikrofon virtual tidak muncul di Discord',
          'CoreAudio belum diperbarui atau driver belum terpasang',
          'Pasang driver dari Pengaturan Soundpad, lalu mulai ulang Discord',
        ],
      ],
      faqHeading: 'Pertanyaan yang sering diajukan',
      faqs: [
        {
          q: 'Mengapa Discord memotong audio soundboard saya?',
          a: 'Discord mengaktifkan peredam kebisingan Krisp secara bawaan, yang menganggap musik, meme, dan efek suara sebagai kebisingan latar belakang lalu menyaringnya. Buka Discord → Pengaturan Pengguna → Suara & Video dan ubah Peredam Kebisingan ke Tidak Ada (None).',
        },
        {
          q: 'Apakah teman akan mendengar suara saya dua kali saat memakai Soundpad di Discord?',
          a: 'Tidak. Soundpad mencampur mikrofon asli dan efek suara Anda ke satu aliran Soundpad Virtual Mic sambil menjaga perangkat virtual tidak masuk ke output headphone lokal Anda, sehingga mencegah gema dan suara ganda.',
        },
        {
          q: 'Apakah pintasan tombol global berfungsi saat bermain game layar penuh di Mac?',
          a: 'Ya. Setelah Anda memberikan izin Aksesibilitas di Pengaturan Sistem → Privasi & Keamanan → Aksesibilitas, pintasan Anda tetap memicu suara meski Discord atau game sedang fokus di layar.',
        },
        {
          q: 'Bisakah saya memakai Soundpad di Discord tanpa berlangganan Nitro?',
          a: 'Ya. Soundpad mengirimkan suara langsung lewat mikrofon virtual Anda, sehingga Anda bisa memutar klip MP3, WAV, FLAC, M4A, dan OGG kustom tanpa batas di saluran suara atau DM mana pun tanpa batasan Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Mikrofon Virtual di Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Putar suara lewat mikrofon di macOS tanpa Audio MIDI Setup atau lisensi Loopback berbayar. Pelajari cara kerja Soundpad Virtual Mic berdampingan dengan BlackHole.',
      keywords:
        'mikrofon virtual mac, putar audio lewat mic mac, soundpad virtual mic, alternatif blackhole soundboard mac, virtual mic macos discord zoom',
      breadcrumb: 'Mikrofon Virtual di Mac',
      h1: 'Mikrofon Virtual di Mac: Routing Bawaan vs BlackHole',
      lead: 'macOS tidak dilengkapi mikrofon virtual bawaan untuk menyisipkan efek suara ke obrolan suara. Berikut cara driver CoreAudio bawaan Soundpad menyelesaikannya dalam satu klik—tanpa merusak tombol volume macOS atau bentrok dengan BlackHole.',
      articleHeadline: 'Mikrofon Virtual di Mac untuk Soundboard: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Cara Soundpad merutekan audio di macOS',
      howIntro:
        'Saat Anda memutar klip suara di Soundpad, mesin audio Rust mendekode file secara real-time dan mengirim dua aliran independen:',
      howBullets: [
        {
          label: 'Aliran pemantauan lokal:',
          body: 'diputar ke headphone atau speaker pilihan Anda (Anda hanya mendengar klip suaranya, tidak pernah suara Anda sendiri).',
        },
        {
          label: 'Aliran mikrofon virtual:',
          body: 'mencampur mikrofon fisik Anda dengan klip soundboard yang aktif lalu menuliskan sinyal gabungannya ke Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Setiap aplikasi suara—Discord, Zoom, Microsoft Teams, Slack huddles, FaceTime, OBS, maupun game macOS—melihat Soundpad Virtual Mic sebagai mikrofon sistem standar.',
      compareHeading: 'Perbandingan Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Fitur', 'Soundpad Virtual Mic', 'BlackHole (manual)', 'Loopback'],
      compareRows: [
        ['Harga', 'Gratis (MIT)', 'Gratis (GPL)', 'Berbayar ($99+)'],
        ['Perlu Audio MIDI Setup', 'Tidak — pasang 1 klik', 'Ya (Multi-Output + Aggregate)', 'Tidak'],
        ['Tombol volume perangkat keras macOS tetap berfungsi', 'Ya', 'Nonaktif pada Multi-Output Device', 'Ya'],
        ['Soundboard bawaan + pintasan global', 'Ya', 'Tidak (hanya driver routing)', 'Tidak (hanya aplikasi routing)'],
        ['Dapat berdampingan dengan BlackHole', 'Ya', '—', 'Ya'],
      ],
      ossHeading: 'Dibangun di atas fondasi sumber terbuka',
      ossBody:
        'Soundpad Virtual Mic dikembangkan dari BlackHole oleh Existential Audio, dikompilasi dengan pengidentifikasi driver tersendiri sehingga tidak pernah bentrok dengan instalasi BlackHole yang sudah ada. Semuanya berjalan lokal di Mac Anda tanpa layanan cloud, tanpa telemetri, dan beban CPU minimal.',
      faqHeading: 'Pertanyaan yang sering diajukan',
      faqs: [
        {
          q: 'Apakah saya perlu memasang BlackHole terpisah untuk memakai Soundpad di Mac?',
          a: 'Tidak. Soundpad sudah menyertakan driver CoreAudio khusus bernama Soundpad Virtual Mic yang dipasang dalam satu klik dari dalam aplikasi.',
        },
        {
          q: 'Apakah Soundpad Virtual Mic bentrok dengan BlackHole 2ch atau Loopback?',
          a: 'Tidak. Soundpad Virtual Mic memakai pengidentifikasi bundel driver dan nama perangkat yang unik, sehingga berjalan berdampingan dengan rapi bersama BlackHole, Loopback, atau perangkat Rogue Amoeba.',
        },
        {
          q: 'Mengapa mikrofon virtual khusus soundboard lebih praktis dibanding Multi-Output Device?',
          a: 'Dengan BlackHole mentah, biasanya Anda harus mengatur Aggregate Device dan Multi-Output Device di Audio MIDI Setup, yang menonaktifkan tombol volume macOS dan rawan menimbulkan feedback loop. Soundpad merutekan mic asli dan klip langsung di Rust dengan kontrol volume lokal dan mic terpisah.',
        },
        {
          q: 'Bagaimana cara mencopot Soundpad Virtual Mic?',
          a: 'Anda dapat menghapus driver langsung dari Pengaturan Soundpad atau menghapus /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver lalu memulai ulang coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternatif Soundpad untuk Mac — Soundboard Gratis, Native & Sumber Terbuka',
      metaDescription:
        'Mencari Soundpad di Mac? Soundpad untuk Mac adalah soundboard macOS native yang gratis dan sumber terbuka dengan mikrofon virtual bawaan, pintasan global, daftar putar, dan impor YouTube.',
      keywords:
        'alternatif soundpad mac, soundpad untuk mac, soundpad macos gratis, soundboard terbaik untuk mac, pengganti windows soundpad di mac',
      breadcrumb: 'Alternatif Soundpad untuk Mac',
      h1: 'Alternatif Soundpad Gratis dan Native untuk Mac',
      lead: 'Pengguna Windows sudah lama mengandalkan Soundpad untuk memutar efek suara di obrolan suara, tetapi Soundpad di Steam tidak pernah dirilis untuk macOS. Soundpad untuk Mac menghadirkan alur kerja instan yang sama secara native untuk Mac Apple silicon dan Intel—sepenuhnya gratis.',
      articleHeadline: 'Alternatif Soundpad Gratis Terbaik untuk Mac (Soundboard Native macOS)',
      whyHeading: 'Mengapa pengguna yang pindah dari Windows Soundpad langsung merasa akrab',
      whyBullets: [
        {
          label: 'Tanpa aplikasi routing audio tambahan:',
          body: 'driver mikrofon virtual terpasang dalam satu klik dari dalam Soundpad.',
        },
        {
          label: 'Pintasan tombol global di mana saja:',
          body: 'tekan pintasan dari dalam game, Discord, Zoom, atau Teams untuk memutar klip seketika.',
        },
        {
          label: 'Anda dan teman sama-sama mendengar audio:',
          body: 'volume speaker dan volume mikrofon virtual yang terpisah membantu menyeimbangkan suara tanpa memekakkan telinga siapa pun.',
        },
        {
          label: 'Daftar putar, tampilan ikon & daftar, serta pencarian instan:',
          body: 'atur koleksi meme, efek RPG meja, atau stinger streaming layaknya aplikasi Mac asli.',
        },
        {
          label: 'Pemotongan non-destruktif & volume per suara:',
          body: 'pangkas intro atau seimbangkan klip yang terlalu keras tanpa mengubah file audio aslinya.',
        },
        {
          label: 'Impor dari file atau URL:',
          body: 'mendukung MP3, WAV, FLAC, M4A, OGG, AIFF, Opus, dan tautan langsung melalui yt-dlp.',
        },
      ],
      compareHeading: 'Perbandingan Soundpad untuk Mac',
      compareHeaders: ['Kemampuan', 'Soundpad untuk Mac', 'Windows Soundpad (Steam)', 'Soundboard Web / Nitro'],
      compareRows: [
        ['Berjalan native di macOS', 'Ya (Apple silicon & Intel)', 'Tidak (khusus Windows)', 'Hanya browser / Discord'],
        ['Harga & batas klip', 'Gratis, klip tanpa batas', 'Berbayar (demo terbatas 10 suara)', 'Langganan / batas slot'],
        ['Berfungsi di Zoom, Teams, Slack & game', 'Ya (mikrofon virtual sistem)', 'Ya (Windows)', 'Tidak (satu aplikasi saja)'],
        ['Sumber terbuka & luring', 'Ya (MIT)', 'Sumber tertutup', 'Berbasis cloud'],
        ['Bahasa antarmuka', '40 bahasa', '~20 bahasa', 'Bervariasi'],
      ],
      faqHeading: 'Pertanyaan yang sering diajukan',
      faqs: [
        {
          q: 'Apakah Soundpad versi Steam tersedia untuk Mac?',
          a: 'Tidak. Leppsoft Soundpad di Steam hanya untuk Windows karena bergantung pada hook audio WASAPI Windows. Soundpad untuk Mac adalah aplikasi macOS independen, gratis, dan sumber terbuka yang dibangun khusus di atas CoreAudio.',
        },
        {
          q: 'Apakah Soundpad untuk Mac memiliki batas jumlah suara atau watermark uji coba?',
          a: 'Tidak. Soundpad untuk Mac sepenuhnya gratis di bawah lisensi MIT—tanpa batas demo 10 suara, tanpa langganan, tanpa akun, dan tanpa iklan.',
        },
        {
          q: 'Bisakah saya memutar beberapa suara sekaligus secara bersamaan?',
          a: 'Ya. Anda dapat beralih dari Pengaturan antara mengganti klip yang sedang berjalan atau menumpuk beberapa klip sekaligus.',
        },
        {
          q: 'Aplikasi macOS apa saja yang kompatibel dengan Soundpad untuk Mac?',
          a: 'Aplikasi apa pun yang mengizinkan pemilihan input mikrofon: Discord, Zoom, Microsoft Teams, Slack, Google Meet (di Safari/Chrome/Firefox), FaceTime, OBS Studio, dan game macOS.',
        },
      ],
    },
  },

  vi: {
    ui: {
      homeBreadcrumb: 'Soundpad cho Mac',
      downloadCtaPrefix: 'Tải Soundpad',
      updatedLabel: 'Cập nhật',
      discordMetaSuffix: 'Miễn phí & mã nguồn mở MIT · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Bộ xử lý âm thanh Rust thuần · Driver CoreAudio HAL mã nguồn mở',
      alternativeMetaSuffix: 'Mã nguồn mở MIT · SwiftUI + Rust thuần',
      relatedHeading: 'Hướng dẫn liên quan',
      homeCardTitle: 'Trang chủ Soundpad cho Mac',
      homeCardDesc: 'Danh sách tính năng đầy đủ, ảnh chụp màn hình, 40 ngôn ngữ và link tải trực tiếp.',
    },
    cards: {
      discord: {
        title: 'Soundboard Discord trên Mac',
        description: 'Hướng dẫn cài đặt Discord từng bước, khắc phục lọc ồn Krisp và tránh tiếng vọng lặp giọng.',
      },
      virtualMic: {
        title: 'Micrô ảo tích hợp sẵn so với BlackHole',
        description: 'Cách Soundpad Virtual Mic hoạt động tự nhiên trên macOS và chạy song song gọn gàng cùng BlackHole hay Loopback.',
      },
      alternative: {
        title: 'Phần mềm thay thế Soundpad cho Mac',
        description: 'Giải pháp macOS thuần thay thế Soundpad trên Windows với phím tắt toàn cục, danh sách phát và hoàn toàn miễn phí.',
      },
    },
    discord: {
      metaTitle: 'Soundboard Discord cho Mac — Hướng Dẫn Cài Miễn Phí (Không Nitro, Không BlackHole)',
      metaDescription:
        'Cách thiết lập soundboard Discord miễn phí trên Mac bằng Soundpad. Hướng dẫn từng bước cài mic ảo, tắt lọc ồn Krisp, phím tắt toàn cục và chống vọng tiếng.',
      keywords:
        'soundboard discord mac, cách phát âm thanh qua mic discord mac, soundboard miễn phí macos, sửa lỗi krisp soundboard, mic ảo discord mac',
      breadcrumb: 'Soundboard Discord trên Mac',
      h1: 'Cách thiết lập Soundboard Discord miễn phí trên Mac',
      lead: 'Phát không giới hạn các tệp MP3, WAV, FLAC, M4A và OGG tùy chỉnh vào bất kỳ kênh thoại Discord nào trên macOS—bằng phím tắt toàn cục, không cần gói Nitro và không phải cài đặt BlackHole rời.',
      stepsHeading: 'Hướng dẫn thiết lập Discord từng bước',
      steps: [
        {
          title: 'Cài đặt Soundpad và micrô ảo tích hợp sẵn',
          body: 'Tải phiên bản Soundpad mới nhất, kéo Soundpad.app vào thư mục Ứng dụng, mở lên rồi bấm Cài đặt trên thanh thông báo micrô ảo. macOS sẽ hỏi mật khẩu một lần duy nhất để đăng ký Soundpad Virtual Mic.',
        },
        {
          title: 'Chọn micrô thật của bạn trong Soundpad',
          body: 'Mở Cài đặt của Soundpad, kiểm tra xem micrô vật lý của bạn (mic MacBook, mic USB hoặc tai nghe) đã được chọn cho luồng truyền giọng hay chưa, rồi chọn tai nghe hoặc loa ngoài để tự nghe lại.',
        },
        {
          title: 'Chuyển Thiết bị Đầu vào trong Discord',
          body: 'Trong Discord, mở Cài đặt Người dùng → Giọng nói & Video và đặt Thiết bị Đầu vào thành Soundpad Virtual Mic. Giữ nguyên Thiết bị Đầu ra là tai nghe hoặc loa quen thuộc của bạn.',
        },
        {
          title: 'Tắt tính năng khử tiếng ồn Krisp',
          body: 'Cuộn xuống mục Xử lý Giọng nói và chuyển Khử tiếng ồn (Noise Suppression) từ Krisp sang Không (None). Krisp được huấn luyện để chỉ giữ lại giọng nói con người nên sẽ cắt mất nhạc, còi hơi và âm thanh meme.',
        },
        {
          title: 'Chỉnh độ nhạy đầu vào nếu cần',
          body: 'Nếu các đoạn âm thanh nhỏ không kích hoạt cổng thoại, hãy tắt Tự động xác định độ nhạy đầu vào trong Discord rồi kéo thanh trượt xuống thấp hơn một chút, hoặc dùng chế độ Nhấn để Nói (Push-to-Talk).',
        },
      ],
      tipLabel: 'Mẹo cho người dùng tai nghe:',
      tipBody:
        'Soundpad tự động tách riêng âm lượng loa và âm lượng micrô ảo, giúp bạn nghe êm tai ở tai nghe cá nhân trong khi vẫn gửi âm thanh rõ ràng, đều đặn sang Discord.',
      clipsHeading: 'Dùng clip từ YouTube & tệp âm thanh trên máy',
      clipsBody:
        'Soundpad cho phép kéo thả tệp cục bộ, nhập cả thư mục hoặc dán đường dẫn từ YouTube, SoundCloud, TikTok cùng nhiều trang web được yt-dlp hỗ trợ để lưu thẳng vào thư viện. Hãy dùng trình cắt tích hợp để bỏ đoạn mở đầu hay khoảng lặng mà không làm hỏng tệp gốc trước khi gán phím tắt.',
      troubleHeading: 'Khắc phục sự cố soundboard trên Discord',
      troubleHeaders: ['Hiện tượng', 'Nguyên nhân thường gặp', 'Cách khắc phục'],
      troubleRows: [
        [
          'Bạn bè nghe âm thanh bị ngắt quãng hoặc mất hẳn',
          'Krisp trên Discord đang lọc bỏ âm thanh không phải giọng nói',
          'Vào Giọng nói & Video → Khử tiếng ồn và chọn Không (None)',
        ],
        [
          'Bạn bè nghe được hiệu ứng nhưng không nghe giọng bạn',
          'Kênh trộn mic bị tắt tiếng hoặc chọn nhầm mic vật lý',
          'Kiểm tra biểu tượng mic trên thanh phát của Soundpad và chọn đúng mic thật trong Cài đặt',
        ],
        [
          'Phím tắt không hoạt động khi đang trong game',
          'Chưa cấp quyền Trợ năng (Accessibility)',
          'Bật Soundpad tại Cài đặt Hệ thống → Quyền riêng tư & Bảo mật → Trợ năng',
        ],
        [
          'Không thấy micrô ảo trong Discord',
          'CoreAudio chưa làm mới hoặc chưa cài driver',
          'Cài driver từ Cài đặt của Soundpad rồi khởi động lại Discord',
        ],
      ],
      faqHeading: 'Câu hỏi thường gặp',
      faqs: [
        {
          q: 'Vì sao Discord cắt mất âm thanh từ soundboard của tôi?',
          a: 'Discord bật mặc định tính năng khử tiếng ồn Krisp, vốn coi nhạc, meme và hiệu ứng âm thanh là tạp âm nền rồi lọc sạch. Hãy vào Discord → Cài đặt Người dùng → Giọng nói & Video và đặt Khử tiếng ồn thành Không (None).',
        },
        {
          q: 'Bạn bè có nghe thấy giọng tôi bị lặp hai lần khi dùng Soundpad trên Discord không?',
          a: 'Không. Soundpad trộn micrô thật và hiệu ứng âm thanh vào một luồng Soundpad Virtual Mic duy nhất, đồng thời không đưa thiết bị ảo này ra tai nghe của bạn, giúp loại bỏ hoàn toàn tiếng vọng và lặp giọng.',
        },
        {
          q: 'Phím tắt toàn cục có hoạt động khi chơi game toàn màn hình trên Mac không?',
          a: 'Có. Khi bạn đã cấp quyền trong Cài đặt Hệ thống → Quyền riêng tư & Bảo mật → Trợ năng, phím tắt vẫn kích hoạt âm thanh bình thường ngay cả lúc Discord hay game đang chiếm tiêu điểm.',
        },
        {
          q: 'Tôi có thể dùng Soundpad trên Discord mà không cần mua Nitro không?',
          a: 'Có. Soundpad truyền âm thanh trực tiếp qua micrô ảo nên bạn có thể phát không giới hạn tệp MP3, WAV, FLAC, M4A và OGG tùy chỉnh trong mọi kênh thoại hoặc cuộc gọi riêng mà không bị giới hạn bởi Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Micrô ảo trên Mac: So sánh Soundpad Virtual Mic và BlackHole',
      metaDescription:
        'Phát âm thanh qua micrô trên macOS mà không cần Audio MIDI Setup hay mua bản quyền Loopback. Tìm hiểu cách Soundpad Virtual Mic hoạt động song song cùng BlackHole.',
      keywords:
        'micrô ảo mac, mic ảo macos, phát âm thanh qua mic mac, soundpad virtual mic, thay thế blackhole soundboard mac, mic ảo discord zoom mac',
      breadcrumb: 'Micrô ảo trên Mac',
      h1: 'Micrô ảo trên Mac: Định tuyến tích hợp sẵn so với BlackHole',
      lead: 'macOS không đi kèm micrô ảo sẵn có để chèn hiệu ứng âm thanh vào cuộc gọi thoại. Đây là cách driver CoreAudio tích hợp trong Soundpad giải quyết gọn chỉ bằng một cú nhấp chuột—không làm hỏng phím âm lượng macOS và không xung đột với BlackHole.',
      articleHeadline: 'Micrô ảo trên Mac cho Soundboard: Soundpad Virtual Mic so với BlackHole',
      howHeading: 'Cách Soundpad định tuyến âm thanh trên macOS',
      howIntro:
        'Khi bạn phát một đoạn âm thanh trong Soundpad, bộ xử lý âm thanh viết bằng Rust sẽ giải mã tệp theo thời gian thực và xuất ra hai luồng độc lập:',
      howBullets: [
        {
          label: 'Luồng kiểm âm cục bộ:',
          body: 'phát tới tai nghe hoặc loa bạn đã chọn (bạn chỉ nghe đoạn hiệu ứng, tuyệt đối không nghe vọng lại giọng mình).',
        },
        {
          label: 'Luồng micrô ảo:',
          body: 'trộn micrô vật lý của bạn với các đoạn soundboard đang phát rồi ghi tín hiệu tổng hợp vào Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Mọi ứng dụng thoại—Discord, Zoom, Microsoft Teams, Slack huddles, FaceTime, OBS hay game macOS—đều nhận diện Soundpad Virtual Mic như một micrô hệ thống tiêu chuẩn.',
      compareHeading: 'So sánh Soundpad Virtual Mic, BlackHole và Loopback',
      compareHeaders: ['Tính năng', 'Soundpad Virtual Mic', 'BlackHole (thủ công)', 'Loopback'],
      compareRows: [
        ['Chi phí', 'Miễn phí (MIT)', 'Miễn phí (GPL)', 'Trả phí ($99+)'],
        ['Cần cấu hình Audio MIDI Setup', 'Không — cài bằng 1 cú nhấp', 'Có (Multi-Output + Aggregate)', 'Không'],
        ['Phím âm lượng phần cứng macOS vẫn dùng được', 'Có', 'Bị vô hiệu hóa với Multi-Output Device', 'Có'],
        ['Tích hợp soundboard + phím tắt toàn cục', 'Có', 'Không (chỉ là driver định tuyến)', 'Không (chỉ là ứng dụng định tuyến)'],
        ['Chạy song song với BlackHole hiện có', 'Có', '—', 'Có'],
      ],
      ossHeading: 'Xây dựng trên nền tảng mã nguồn mở',
      ossBody:
        'Soundpad Virtual Mic được phát triển dựa trên BlackHole của Existential Audio và biên dịch với mã định danh driver riêng biệt nên không bao giờ xung đột với bản BlackHole đã cài sẵn. Mọi xử lý diễn ra hoàn toàn cục bộ trên Mac, không dịch vụ đám mây, không thu thập dữ liệu và tiêu tốn CPU cực thấp.',
      faqHeading: 'Câu hỏi thường gặp',
      faqs: [
        {
          q: 'Tôi có cần cài riêng BlackHole để dùng Soundpad trên Mac không?',
          a: 'Không. Soundpad đóng gói sẵn driver CoreAudio chuyên dụng tên là Soundpad Virtual Mic, cài đặt chỉ với một cú nhấp chuột ngay trong ứng dụng.',
        },
        {
          q: 'Soundpad Virtual Mic có xung đột với BlackHole 2ch hay Loopback không?',
          a: 'Không. Soundpad Virtual Mic sử dụng mã định danh gói driver và tên thiết bị riêng biệt, nên hoạt động song song ổn định cùng BlackHole, Loopback và các thiết bị của Rogue Amoeba.',
        },
        {
          q: 'Tại sao micrô ảo chuyên cho soundboard lại dễ dùng hơn Multi-Output Device?',
          a: 'Với BlackHole thuần, bạn thường phải tạo Aggregate Device và Multi-Output Device trong Audio MIDI Setup, khiến phím tăng giảm âm lượng macOS bị khóa và rất dễ gây hú vòng lặp âm thanh. Soundpad định tuyến trực tiếp mic thật và hiệu ứng trong Rust với thanh âm lượng loa và mic tách biệt.',
        },
        {
          q: 'Làm sao để gỡ cài đặt Soundpad Virtual Mic?',
          a: 'Bạn có thể gỡ driver trực tiếp trong Cài đặt của Soundpad, hoặc xóa /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver rồi khởi động lại coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Phần mềm thay thế Soundpad cho Mac — Soundboard miễn phí, thuần macOS & mã nguồn mở',
      metaDescription:
        'Đang tìm Soundpad cho Mac? Soundpad cho Mac là soundboard macOS thuần miễn phí, mã nguồn mở với micrô ảo tích hợp sẵn, phím tắt toàn cục, danh sách phát và tải âm thanh từ YouTube.',
      keywords:
        'thay thế soundpad cho mac, soundpad cho mac, soundpad macos miễn phí, soundboard tốt nhất cho mac, tương đương windows soundpad trên mac',
      breadcrumb: 'Thay thế Soundpad cho Mac',
      h1: 'Phần mềm thay thế Soundpad thuần macOS và miễn phí cho Mac',
      lead: 'Người dùng Windows từ lâu đã quen dùng Soundpad để phát hiệu ứng âm thanh khi trò chuyện thoại, nhưng bản Soundpad trên Steam chưa bao giờ phát hành cho macOS. Soundpad cho Mac mang trọn vẹn trải nghiệm tức thì ấy chạy thuần trên máy Mac Apple silicon và Intel—hoàn toàn miễn phí.',
      articleHeadline: 'Phần mềm thay thế Soundpad miễn phí tốt nhất cho Mac (Soundboard thuần macOS)',
      whyHeading: 'Lý do người chuyển từ Windows Soundpad thấy quen tay ngay lập tức',
      whyBullets: [
        {
          label: 'Không cần ứng dụng định tuyến âm thanh bên ngoài:',
          body: 'driver micrô ảo được cài chỉ bằng một cú nhấp ngay bên trong Soundpad.',
        },
        {
          label: 'Phím tắt toàn cục mọi lúc mọi nơi:',
          body: 'nhấn tổ hợp phím ngay trong game, Discord, Zoom hay Teams để phát clip tức thì.',
        },
        {
          label: 'Cả bạn lẫn bạn bè đều nghe rõ âm thanh:',
          body: 'âm lượng loa và micrô ảo tách riêng giúp căn chỉnh vừa tai mà không làm chói tai ai.',
        },
        {
          label: 'Danh sách phát, chế độ xem biểu tượng/danh sách và tìm kiếm tức thì:',
          body: 'sắp xếp bộ meme, hiệu ứng RPG hay âm thanh livestream mượt mà đúng chất ứng dụng Mac thuần.',
        },
        {
          label: 'Cắt đoạn không phá hủy & chỉnh âm lượng từng tệp:',
          body: 'cắt phần mở đầu hoặc cân bằng clip quá to mà không làm thay đổi tệp âm thanh gốc.',
        },
        {
          label: 'Nhập từ tệp hoặc đường dẫn URL:',
          body: 'hỗ trợ MP3, WAV, FLAC, M4A, OGG, AIFF, Opus và tải trực tiếp từ liên kết qua yt-dlp.',
        },
      ],
      compareHeading: 'So sánh Soundpad cho Mac với các lựa chọn khác',
      compareHeaders: ['Khả năng', 'Soundpad cho Mac', 'Windows Soundpad (Steam)', 'Soundboard Web / Nitro'],
      compareRows: [
        ['Chạy thuần trên macOS', 'Có (Apple silicon & Intel)', 'Không (chỉ Windows)', 'Chỉ trình duyệt / Discord'],
        ['Chi phí & giới hạn số clip', 'Miễn phí, không giới hạn clip', 'Trả phí (bản thử giới hạn 10 âm thanh)', 'Thuê bao / giới hạn ô chứa'],
        ['Dùng được trong Zoom, Teams, Slack & game', 'Có (micrô ảo toàn hệ thống)', 'Có (Windows)', 'Không (chỉ một ứng dụng)'],
        ['Mã nguồn mở & chạy ngoại tuyến', 'Có (MIT)', 'Mã nguồn đóng', 'Phụ thuộc đám mây'],
        ['Ngôn ngữ giao diện', '40 ngôn ngữ', '~20 ngôn ngữ', 'Tùy nền tảng'],
      ],
      faqHeading: 'Câu hỏi thường gặp',
      faqs: [
        {
          q: 'Bản Soundpad trên Steam có hỗ trợ Mac không?',
          a: 'Không. Leppsoft Soundpad trên Steam chỉ chạy trên Windows vì phụ thuộc vào hook âm thanh WASAPI của Windows. Soundpad cho Mac là một ứng dụng macOS độc lập, miễn phí và mã nguồn mở được xây dựng riêng xoay quanh CoreAudio.',
        },
        {
          q: 'Soundpad cho Mac có giới hạn số lượng âm thanh hay watermark dùng thử không?',
          a: 'Không. Soundpad cho Mac hoàn toàn miễn phí theo giấy phép MIT—không giới hạn 10 âm thanh dùng thử, không thu phí định kỳ, không cần tài khoản và không quảng cáo.',
        },
        {
          q: 'Tôi có thể phát chồng nhiều âm thanh cùng một lúc không?',
          a: 'Có. Bạn có thể chuyển đổi trong Cài đặt giữa việc thay thế đoạn đang phát hoặc phát chồng nhiều đoạn âm thanh cùng lúc.',
        },
        {
          q: 'Những ứng dụng macOS nào tương thích với Soundpad cho Mac?',
          a: 'Bất kỳ ứng dụng nào cho phép chọn đầu vào micrô: Discord, Zoom, Microsoft Teams, Slack, Google Meet (trên Safari/Chrome/Firefox), FaceTime, OBS Studio và các tựa game macOS.',
        },
      ],
    },
  },
};
