import type { InstallGuideCopy } from './types';

export const INSTALL_GUIDE_BATCH3: Record<string, InstallGuideCopy> = {
  'zh-hant': {
    easyHeading: '最快的方式：只要 1 行指令就能安裝（不會跳出 macOS 警告視窗）',
    easySubtitle:
      '從來沒用過 Terminal 嗎？沒關係，只要照著這 3 個簡單步驟做就好。只要 30 秒，還能完全跳過 macOS 的「無法打開」警告。',
    terminalSteps: [
      '按下鍵盤上的 ⌘ + 空白鍵，打開 Spotlight 搜尋。',
      '輸入 Terminal 然後按 Return（Enter）鍵，畫面上就會跳出一個小小的文字視窗。',
      '點擊下方任一行指令將它選取起來，複製（⌘C），貼到 Terminal 裡（⌘V），再按 Return 鍵。',
    ],
    curlLabel: '選項 A — 每台 Mac 都能馬上使用（推薦給新手）',
    curlHint:
      '會自動從 GitHub 下載官方的 Soundpad .zip 檔，驗證它的 SHA-256 指紋，並將 Soundpad 安裝到「應用程式」資料夾。不需要預先安裝任何工具。',
    viewScriptLink: '先查看安裝腳本內容',
    brewLabel: '選項 B — 透過 Homebrew Cask 安裝',
    brewHint:
      '如果你已經有使用 Homebrew（熱門的 Mac 軟體管理工具），只要在 Terminal 執行這行指令即可。Homebrew 會自動檢查 SHA-256 並乾淨俐落地安裝 Soundpad。',
    brewNewSummary: '還沒有安裝 Homebrew 嗎？點這裡看 1 步驟安裝教學',
    brewNewBody:
      'Homebrew 是一款免費且廣受信任的 macOS 軟體管理工具（brew.sh）。若想先安裝它，請把下方的官方指令貼到 Terminal 並按 Return 鍵；系統詢問時請輸入你的 Mac 密碼（輸入時畫面上不會顯示任何字元，這是正常現象）。接著再執行上面的 Soundpad Homebrew 指令即可。或者你也可以直接使用上面的選項 A，完全不需要預先安裝任何東西！',
    viewCaskLink: '檢視 Homebrew Cask 安裝配方',
    trustHeading: '這樣安全嗎？會不會下載到病毒？',
    trustPoints: [
      {
        label: '為什麼 Apple 會對 .zip 檔顯示警告：',
        body: 'Apple 每年會向開發者收取 $99 的公證標章費用。Soundpad 是 100% 免費的開源專案，所以 macOS 會對所有免費獨立軟體顯示這個制式警告，並不是因為偵測到病毒。',
      },
      {
        label: '通過 66 款以上防毒引擎掃描：',
        body: '每個版本在發佈前都會自動由 ClamAV 與 VirusTotal 進行掃描（0/66 項偵測），下載按鈕正下方也附有公開報告連結。',
      },
      {
        label: '自動進行 SHA-256 安全驗證：',
        body: '選項 A 和 Homebrew 都會在安裝前以數學方式比對檔案的官方 SHA-256 指紋。只要有任何一個位元組遭到更動，安裝就會立即中止。',
      },
      {
        label: '100% 開放且一目了然：',
        body: 'Soundpad 的完整原始碼、簡短的 install.sh 腳本以及 Homebrew Cask 都以純文字公開在 GitHub 上，任何人在執行前都可以親自檢查。',
      },
    ],
    manualHeading: '或者手動下載並安裝 .zip 檔',
  },

  ar: {
    easyHeading: 'أسرع طريقة: التثبيت بأمر واحد فقط (بدون نافذة تحذير macOS)',
    easySubtitle:
      'لم تستخدم Terminal من قبل؟ لا تقلق، ما عليك سوى اتباع هذه الخطوات الثلاث البسيطة. الأمر يستغرق 30 ثانية فقط ويتجاوز تحذير macOS "لم يتم الفتح" بالكامل.',
    terminalSteps: [
      'اضغط على ⌘ + مسافة (Space) في لوحة المفاتيح لفتح بحث Spotlight.',
      'اكتب Terminal ثم اضغط على Return (Enter) — ستفتح لك نافذة نصية صغيرة.',
      'انقر على أحد الأوامر أدناه لتحديده، ثم انسخه (⌘C)، والصقه داخل Terminal (⌘V)، واضغط على Return.',
    ],
    curlLabel: 'الخيار أ — يعمل فوراً على كل جهاز Mac (موصى به للمبتدئين)',
    curlHint:
      'يقوم بتنزيل ملف Soundpad الرسمي بصيغة .zip من GitHub، والتحقق من بصمة SHA-256 الخاصة به، ثم تثبيت Soundpad في مجلد التطبيقات (Applications). لا يتطلب أي برامج إضافية.',
    viewScriptLink: 'اطّلع على نص التثبيت أولاً',
    brewLabel: 'الخيار ب — التثبيت عبر Homebrew Cask',
    brewHint:
      'إذا كنت تستخدم Homebrew بالفعل (مدير التطبيقات الشهير لأجهزة Mac)، فما عليك سوى تشغيل هذا الأمر في Terminal. سيتحقق Homebrew من SHA-256 تلقائياً ويثبّت Soundpad بسلاسة.',
    brewNewSummary: 'أليس لديك Homebrew بعد؟ انقر هنا للإعداد بخطوة واحدة',
    brewNewBody:
      'يُعد Homebrew مدير تطبيقات مجانياً وموثوقاً لنظام macOS (brew.sh). لتثبيته أولاً، الصق الأمر الرسمي أدناه في Terminal واضغط على Return، ثم أدخل كلمة مرور Mac عندما يُطلب منك ذلك (لن تظهر الأحرف أثناء الكتابة، وهذا أمر طبيعي تماماً). بعد ذلك شغّل أمر Soundpad الخاص بـ Homebrew أعلاه. أو ببساطة استخدم الخيار أ أعلاه — فهو لا يحتاج إلى تثبيت أي شيء مسبقاً!',
    viewCaskLink: 'فحص ملف وصفة Homebrew Cask',
    trustHeading: 'هل هذا آمن؟ هل سأقوم بتنزيل فيروس؟',
    trustPoints: [
      {
        label: 'لماذا تعرض Apple تحذيراً على ملف .zip:',
        body: 'تفرض Apple رسوماً قدرها $99 سنوياً على المطورين للحصول على شارة التوثيق. وبما أن Soundpad مشروع مفتوح المصدر ومجاني 100%، يعرض macOS هذا التحذير العام مع كل تطبيق مستقل مجاني — وليس لأنه اكتشف فيروساً.',
      },
      {
        label: 'تم الفحص بواسطة أكثر من 66 محرك مكافحة فيروسات:',
        body: 'يُفحص كل إصدار تلقائياً بواسطة ClamAV و VirusTotal (0/66 اكتشافات) قبل نشره، مع رابط للتقرير العام أسفل زر التنزيل مباشرة.',
      },
      {
        label: 'فحص أمان SHA-256 تلقائي:',
        body: 'يتحقق كل من الخيار أ و Homebrew رياضياً من بصمة SHA-256 الرسمية للملف قبل التثبيت. وإذا تم تعديل ولو بايت واحد، يتوقف التثبيت فوراً.',
      },
      {
        label: 'مفتوح المصدر وواضح بنسبة 100%:',
        body: 'الشيفرة المصدرية الكاملة لـ Soundpad، وملف install.sh القصير، ووصفة Homebrew Cask كلها نصوص واضحة على GitHub يمكن لأي شخص قراءتها قبل التشغيل.',
      },
    ],
    manualHeading: 'أو قم بتنزيل ملف .zip وتثبيته يدوياً',
  },

  fa: {
    easyHeading: 'سریع‌ترین روش: نصب با ۱ دستور (بدون پنجره هشدار macOS)',
    easySubtitle:
      'تا به حال از Terminal استفاده نکرده‌اید؟ هیچ اشکالی ندارد — فقط همین ۳ مرحله ساده را دنبال کنید. تنها ۳۰ ثانیه طول می‌کشد و هشدار «باز نشد» macOS را کاملاً دور می‌زند.',
    terminalSteps: [
      'روی صفحه‌کلید ⌘ + Space را بزنید تا جستجوی Spotlight باز شود.',
      'عبارت Terminal را تایپ کنید و کلید Return (Enter) را بزنید — یک پنجره متنی کوچک باز می‌شود.',
      'روی یکی از دستورهای زیر کلیک کنید تا انتخاب شود، آن را کپی کنید (⌘C)، داخل Terminal بچسبانید (⌘V) و Return را بزنید.',
    ],
    curlLabel: 'گزینه الف — فوراً روی هر Mac کار می‌کند (پیشنهاد ویژه برای مبتدی‌ها)',
    curlHint:
      'فایل رسمی .zip برنامه Soundpad را از GitHub دانلود می‌کند، اثر انگشت SHA-256 آن را بررسی می‌کند و Soundpad را در پوشه Applications نصب می‌کند. هیچ ابزار اضافه‌ای لازم نیست.',
    viewScriptLink: 'ابتدا اسکریپت نصب را بخوانید',
    brewLabel: 'گزینه ب — نصب از طریق Homebrew Cask',
    brewHint:
      'اگر همین حالا از Homebrew (مدیر برنامه‌های محبوب Mac) استفاده می‌کنید، این دستور را در Terminal اجرا کنید. Homebrew به‌صورت خودکار SHA-256 را بررسی کرده و Soundpad را تمیز نصب می‌کند.',
    brewNewSummary: 'هنوز Homebrew ندارید؟ برای نصب ۱ مرحله‌ای اینجا کلیک کنید',
    brewNewBody:
      'Homebrew یک مدیر برنامه رایگان و مورد اعتماد برای macOS است (brew.sh). برای نصب آن، ابتدا دستور رسمی زیر را در Terminal بچسبانید، Return را بزنید و هنگام درخواست، رمز عبور Mac خود را وارد کنید (حروف هنگام تایپ نمایش داده نمی‌شوند — این کاملاً طبیعی است). سپس دستور Homebrew مربوط به Soundpad را که در بالا آمده اجرا کنید. یا خیلی ساده از گزینه الف بالا استفاده کنید — به هیچ پیش‌نیازی احتیاج ندارد!',
    viewCaskLink: 'بررسی دستورالعمل Homebrew Cask',
    trustHeading: 'آیا این کار امن است؟ نکند ویروس دانلود کنم؟',
    trustPoints: [
      {
        label: 'چرا اپل برای فایل .zip هشدار نشان می‌دهد:',
        body: 'اپل برای نشان تأیید (notarization) سالانه $99 از توسعه‌دهندگان می‌گیرد. Soundpad یک پروژه ۱۰۰٪ رایگان و متن‌باز است، بنابراین macOS این هشدار عمومی را برای همه برنامه‌های مستقل رایگان نشان می‌دهد — نه به این دلیل که ویروسی پیدا کرده باشد.',
      },
      {
        label: 'بررسی‌شده با بیش از ۶۶ موتور آنتی‌ویروس:',
        body: 'هر نسخه پیش از انتشار به‌طور خودکار توسط ClamAV و VirusTotal اسکن می‌شود (0/66 مورد مشکوک) و لینک گزارش عمومی آن دقیقاً زیر دکمه دانلود قرار دارد.',
      },
      {
        label: 'بررسی امنیتی خودکار SHA-256:',
        body: 'هم گزینه الف و هم Homebrew پیش از نصب، اثر انگشت رسمی SHA-256 فایل را از نظر ریاضی تأیید می‌کنند. اگر حتی یک بایت تغییر کرده باشد، نصب فوراً متوقف می‌شود.',
      },
      {
        label: '۱۰۰٪ باز و قابل خواندن:',
        body: 'تمام کد منبع Soundpad، اسکریپت کوتاه install.sh و نسخه Homebrew Cask به‌صورت متن ساده در GitHub در دسترس است و هر کسی می‌تواند پیش از اجرا آن را بخواند.',
      },
    ],
    manualHeading: 'یا فایل .zip را به‌صورت دستی دانلود و نصب کنید',
  },

  ur: {
    easyHeading: 'تیز ترین طریقہ: صرف 1 کمانڈ سے انسٹال کریں (بغیر macOS وارننگ پاپ اپ کے)',
    easySubtitle:
      'پہلے کبھی Terminal استعمال نہیں کیا؟ کوئی مسئلہ نہیں — بس ان 3 آسان مراحل پر عمل کریں۔ اس میں صرف 30 سیکنڈ لگتے ہیں اور macOS کی "Not Opened" وارننگ مکمل طور پر ختم ہو جاتی ہے۔',
    terminalSteps: [
      'Spotlight سرچ کھولنے کے لیے اپنے کی بورڈ پر ⌘ + Space دبائیں۔',
      'Terminal لکھیں اور Return (Enter) دبائیں — ایک چھوٹی سی ٹیکسٹ ونڈو کھل جائے گی۔',
      'نیچے دی گئی کسی بھی کمانڈ کو منتخب کرنے کے لیے اس پر کلک کریں، اسے کاپی کریں (⌘C)، Terminal میں پیسٹ کریں (⌘V)، اور Return دبائیں۔',
    ],
    curlLabel: 'آپشن A — ہر Mac پر فوراً کام کرتا ہے (نئے صارفین کے لیے بہترین)',
    curlHint:
      'یہ GitHub سے Soundpad کی آفیشل .zip فائل ڈاؤن لوڈ کرتا ہے، اس کا SHA-256 فنگر پرنٹ چیک کرتا ہے، اور Soundpad کو Applications میں انسٹال کر دیتا ہے۔ کسی اضافی چیز کی ضرورت نہیں۔',
    viewScriptLink: 'پہلے انسٹالر اسکرپٹ پڑھیں',
    brewLabel: 'آپشن B — Homebrew Cask کے ذریعے انسٹال کریں',
    brewHint:
      'اگر آپ پہلے سے Homebrew (مقبول Mac ایپ مینیجر) استعمال کرتے ہیں، تو Terminal میں یہ کمانڈ چلائیں۔ Homebrew خودکار طور پر SHA-256 چیک کرتا ہے اور Soundpad کو صاف ستھرے طریقے سے انسٹال کر دیتا ہے۔',
    brewNewSummary: 'ابھی Homebrew موجود نہیں ہے؟ 1 قدم میں سیٹ اپ کے لیے یہاں کلک کریں',
    brewNewBody:
      'Homebrew، macOS کے لیے ایک مفت اور قابلِ اعتماد ایپ مینیجر ہے (brew.sh)۔ اسے پہلے انسٹال کرنے کے لیے نیچے دی گئی آفیشل کمانڈ کو Terminal میں پیسٹ کریں، Return دبائیں، اور پوچھے جانے پر اپنا Mac پاس ورڈ درج کریں (ٹائپ کرتے وقت حروف نظر نہیں آئیں گے — یہ بالکل نارمل ہے)۔ پھر اوپر دی گئی Soundpad کی Homebrew کمانڈ چلائیں۔ یا بس اوپر والا آپشن A استعمال کریں — اس کے لیے پہلے سے کچھ انسٹال ہونے کی ضرورت نہیں!',
    viewCaskLink: 'Homebrew Cask کی ترکیب کا معائنہ کریں',
    trustHeading: 'کیا یہ محفوظ ہے؟ کہیں وائرس تو ڈاؤن لوڈ نہیں ہو جائے گا؟',
    trustPoints: [
      {
        label: 'Apple، .zip فائل پر وارننگ کیوں دکھاتا ہے:',
        body: 'Apple ڈیولپرز سے نوٹرائزیشن بیج کے لیے سالانہ $99 چارج کرتا ہے۔ Soundpad ایک 100% مفت اوپن سورس پروجیکٹ ہے، اس لیے macOS ہر مفت آزاد ایپ پر یہ عام وارننگ دکھاتا ہے — نہ کہ کسی وائرس کی وجہ سے۔',
      },
      {
        label: '66+ اینٹی وائرس انجنز سے جانچا گیا:',
        body: 'ہر ریلیز شائع ہونے سے پہلے ClamAV اور VirusTotal (0/66 detections) سے خودکار طور پر اسکین کی جاتی ہے، اور عوامی رپورٹ کا لنک ڈاؤن لوڈ بٹن کے بالکل نیچے موجود ہے۔',
      },
      {
        label: 'خودکار SHA-256 سیکیورٹی چیک:',
        body: 'آپشن A اور Homebrew دونوں انسٹال کرنے سے پہلے ریاضیاتی طریقے سے فائل کے آفیشل SHA-256 فنگر پرنٹ کی تصدیق کرتے ہیں۔ اگر ایک بائٹ بھی بدلا گیا ہو، تو انسٹالیشن فوراً رک جاتی ہے۔',
      },
      {
        label: '100% کھلا اور قابلِ مطالعہ:',
        body: 'Soundpad کا مکمل سورس کوڈ، مختصر install.sh اسکرپٹ، اور Homebrew Cask سب GitHub پر سادہ متن میں موجود ہیں جنہیں کوئی بھی چلانے سے پہلے پڑھ سکتا ہے۔',
      },
    ],
    manualHeading: 'یا .zip فائل خود ڈاؤن لوڈ اور انسٹال کریں',
  },

  hi: {
    easyHeading: 'सबसे तेज़ तरीका: सिर्फ़ 1 कमांड से इंस्टॉल करें (बिना macOS चेतावनी पॉप-अप के)',
    easySubtitle:
      'पहले कभी Terminal इस्तेमाल नहीं किया? कोई बात नहीं — बस इन 3 आसान चरणों को फ़ॉलो करें। इसमें सिर्फ़ 30 सेकंड लगते हैं और macOS की "Not Opened" चेतावनी पूरी तरह हट जाती है।',
    terminalSteps: [
      'Spotlight सर्च खोलने के लिए अपने कीबोर्ड पर ⌘ + Space दबाएँ।',
      'Terminal टाइप करें और Return (Enter) दबाएँ — एक छोटी-सी टेक्स्ट विंडो खुल जाएगी।',
      'नीचे दिए गए किसी भी कमांड को चुनने के लिए उस पर क्लिक करें, कॉपी करें (⌘C), Terminal में पेस्ट करें (⌘V), और Return दबाएँ।',
    ],
    curlLabel: 'विकल्प A — हर Mac पर तुरंत काम करता है (नए यूज़र्स के लिए सबसे बढ़िया)',
    curlHint:
      'GitHub से आधिकारिक Soundpad .zip डाउनलोड करता है, इसका SHA-256 फ़िंगरप्रिंट जाँचता है, और Soundpad को Applications में इंस्टॉल कर देता है। किसी अतिरिक्त चीज़ की ज़रूरत नहीं।',
    viewScriptLink: 'पहले इंस्टॉलर स्क्रिप्ट पढ़ें',
    brewLabel: 'विकल्प B — Homebrew Cask के ज़रिए इंस्टॉल करें',
    brewHint:
      'अगर आप पहले से Homebrew (लोकप्रिय Mac ऐप मैनेजर) इस्तेमाल करते हैं, तो Terminal में यह कमांड चलाएँ। Homebrew अपने आप SHA-256 जाँचता है और Soundpad को साफ़-सुथरे तरीके से इंस्टॉल कर देता है।',
    brewNewSummary: 'अभी Homebrew नहीं है? 1-स्टेप सेटअप के लिए यहाँ क्लिक करें',
    brewNewBody:
      'Homebrew, macOS के लिए एक मुफ़्त और भरोसेमंद ऐप मैनेजर है (brew.sh)। इसे पहले इंस्टॉल करने के लिए नीचे दिया गया आधिकारिक कमांड Terminal में पेस्ट करें, Return दबाएँ, और पूछे जाने पर अपना Mac पासवर्ड डालें (टाइप करते समय अक्षर नहीं दिखेंगे — यह बिलकुल सामान्य है)। इसके बाद ऊपर वाला Soundpad का Homebrew कमांड चलाएँ। या फिर सीधे ऊपर वाला विकल्प A चुनें — इसके लिए पहले से कुछ भी इंस्टॉल होना ज़रूरी नहीं है!',
    viewCaskLink: 'Homebrew Cask रेसिपी देखें',
    trustHeading: 'क्या यह सुरक्षित है? कहीं वायरस तो डाउनलोड नहीं होगा?',
    trustPoints: [
      {
        label: 'Apple .zip फ़ाइल पर चेतावनी क्यों दिखाता है:',
        body: 'Apple डेवलपर्स से नोटराइज़ेशन बैज के लिए सालाना $99 लेता है। Soundpad 100% मुफ़्त और ओपन-सोर्स प्रोजेक्ट है, इसलिए macOS हर मुफ़्त स्वतंत्र ऐप के लिए यह सामान्य चेतावनी दिखाता है — इसलिए नहीं कि कोई वायरस मिला है।',
      },
      {
        label: '66+ एंटीवायरस इंजन से जाँचा गया:',
        body: 'हर रिलीज़ को पब्लिश करने से पहले ClamAV और VirusTotal (0/66 डिटेक्शन) से अपने आप स्कैन किया जाता है, और पब्लिक रिपोर्ट का लिंक सीधे डाउनलोड बटन के नीचे दिया गया है।',
      },
      {
        label: 'ऑटोमैटिक SHA-256 सुरक्षा जाँच:',
        body: 'विकल्प A और Homebrew दोनों इंस्टॉल करने से पहले फ़ाइल के आधिकारिक SHA-256 फ़िंगरप्रिंट की गणितीय पुष्टि करते हैं। अगर एक भी बाइट बदला गया हो, तो इंस्टॉलेशन तुरंत रुक जाता है।',
      },
      {
        label: '100% खुला और पढ़ने योग्य:',
        body: 'Soundpad का पूरा सोर्स कोड, छोटी-सी install.sh स्क्रिप्ट और Homebrew Cask सभी GitHub पर सादे टेक्स्ट में उपलब्ध हैं, जिन्हें कोई भी चलाने से पहले पढ़ सकता है।',
      },
    ],
    manualHeading: 'या .zip फ़ाइल को मैन्युअल रूप से डाउनलोड और इंस्टॉल करें',
  },

  bn: {
    easyHeading: 'সবচেয়ে দ্রুত উপায়: মাত্র ১টি কমান্ডে ইনস্টল করুন (কোনো macOS সতর্কবার্তা ছাড়াই)',
    easySubtitle:
      'আগে কখনো Terminal ব্যবহার করেননি? কোনো সমস্যা নেই — শুধু এই ৩টি সহজ ধাপ অনুসরণ করুন। এতে মাত্র ৩০ সেকেন্ড লাগে এবং macOS-এর "Not Opened" সতর্কবার্তা পুরোপুরি এড়িয়ে যায়।',
    terminalSteps: [
      'Spotlight সার্চ খুলতে আপনার কিবোর্ডে ⌘ + Space চাপুন।',
      'Terminal টাইপ করে Return (Enter) চাপুন — একটি ছোট টেক্সট উইন্ডো খুলে যাবে।',
      'নিচের যেকোনো একটি কমান্ড সিলেক্ট করতে তাতে ক্লিক করুন, কপি করুন (⌘C), Terminal-এ পেস্ট করুন (⌘V), তারপর Return চাপুন।',
    ],
    curlLabel: 'বিকল্প A — প্রতিটি Mac-এ সাথে সাথে কাজ করে (নতুনদের জন্য সুপারিশকৃত)',
    curlHint:
      'GitHub থেকে অফিসিয়াল Soundpad .zip ডাউনলোড করে, এর SHA-256 ফিঙ্গারপ্রিন্ট যাচাই করে এবং Applications ফোল্ডারে Soundpad ইনস্টল করে। বাড়তি আর কিছুর প্রয়োজন নেই।',
    viewScriptLink: 'আগে ইনস্টলার স্ক্রিপ্টটি পড়ে দেখুন',
    brewLabel: 'বিকল্প B — Homebrew Cask দিয়ে ইনস্টল করুন',
    brewHint:
      'আপনি যদি আগে থেকেই Homebrew (জনপ্রিয় Mac অ্যাপ ম্যানেজার) ব্যবহার করেন, তবে Terminal-এ এই কমান্ডটি চালান। Homebrew স্বয়ংক্রিয়ভাবে SHA-256 যাচাই করে এবং সুন্দরভাবে Soundpad ইনস্টল করে দেয়।',
    brewNewSummary: 'এখনো Homebrew নেই? ১-ধাপে সেটআপ করতে এখানে ক্লিক করুন',
    brewNewBody:
      'Homebrew হলো macOS-এর জন্য একটি বিনামূল্যের, বিশ্বস্ত অ্যাপ ম্যানেজার (brew.sh)। এটি আগে ইনস্টল করতে নিচের অফিসিয়াল কমান্ডটি Terminal-এ পেস্ট করে Return চাপুন এবং চাইলে আপনার Mac পাসওয়ার্ড দিন (টাইপ করার সময় অক্ষরগুলো দেখা যাবে না — এটি একদম স্বাভাবিক)। এরপর উপরের Soundpad-এর Homebrew কমান্ডটি চালান। অথবা সরাসরি উপরের বিকল্প A ব্যবহার করুন — এতে আগে থেকে কিছু ইনস্টল থাকার দরকার নেই!',
    viewCaskLink: 'Homebrew Cask রেসিপি দেখে নিন',
    trustHeading: 'এটি কি নিরাপদ? কোনো ভাইরাস ডাউনলোড হয়ে যাবে না তো?',
    trustPoints: [
      {
        label: 'Apple কেন .zip ফাইলে সতর্কবার্তা দেখায়:',
        body: 'নোটারাইজেশন ব্যাজের জন্য Apple ডেভেলপারদের কাছ থেকে বছরে $99 নেয়। Soundpad একটি 100% বিনামূল্যের ওপেন-সোর্স প্রজেক্ট, তাই macOS প্রতিটি বিনামূল্যের স্বাধীন অ্যাপের ক্ষেত্রেই এই সাধারণ সতর্কবার্তা দেখায় — কোনো ভাইরাস পাওয়ার কারণে নয়।',
      },
      {
        label: '৬৬+ অ্যান্টিভাইরাস ইঞ্জিন দিয়ে পরীক্ষিত:',
        body: 'প্রতিটি রিলিজ প্রকাশের আগে ClamAV এবং VirusTotal (0/66 শনাক্তকরণ) দিয়ে স্বয়ংক্রিয়ভাবে স্ক্যান করা হয়, আর ডাউনলোড বাটনের ঠিক নিচেই পাবলিক রিপোর্টের লিংক দেওয়া আছে।',
      },
      {
        label: 'স্বয়ংক্রিয় SHA-256 নিরাপত্তা যাচাই:',
        body: 'বিকল্প A এবং Homebrew উভয়ই ইনস্টল করার আগে গাণিতিকভাবে ফাইলটির অফিসিয়াল SHA-256 ফিঙ্গারপ্রিন্ট মিলিয়ে দেখে। একটি বাইটও পরিবর্তন করা হলে ইনস্টলেশন সাথে সাথে বন্ধ হয়ে যায়।',
      },
      {
        label: '100% উন্মুক্ত ও পড়ার যোগ্য:',
        body: 'Soundpad-এর সম্পূর্ণ সোর্স কোড, ছোট্ট install.sh স্ক্রিপ্ট এবং Homebrew Cask সবই GitHub-এ সাধারণ টেক্সট হিসেবে রাখা আছে — চালানোর আগে যে কেউ নিজে পড়ে দেখতে পারেন।',
      },
    ],
    manualHeading: 'অথবা .zip ফাইলটি নিজে ডাউনলোড করে ইনস্টল করুন',
  },

  id: {
    easyHeading: 'Cara tercepat: instal dengan 1 perintah (tanpa pop-up peringatan macOS)',
    easySubtitle:
      'Belum pernah pakai Terminal sebelumnya? Tenang saja—cukup ikuti 3 langkah mudah ini. Cuma butuh 30 detik dan langsung melewati peringatan "Not Opened" dari macOS.',
    terminalSteps: [
      'Tekan ⌘ + Space di keyboard Anda untuk membuka pencarian Spotlight.',
      'Ketik Terminal lalu tekan Return (Enter) — jendela teks kecil akan terbuka.',
      'Klik salah satu perintah di bawah untuk memilihnya, salin (⌘C), tempel ke Terminal (⌘V), lalu tekan Return.',
    ],
    curlLabel: 'Opsi A — Langsung jalan di semua Mac (disarankan untuk pemula)',
    curlHint:
      'Mengunduh file .zip resmi Soundpad dari GitHub, memverifikasi sidik jari SHA-256-nya, lalu menginstal Soundpad ke folder Applications. Tidak perlu alat tambahan apa pun.',
    viewScriptLink: 'Baca skrip instalernya dulu',
    brewLabel: 'Opsi B — Instal lewat Homebrew Cask',
    brewHint:
      'Kalau Anda sudah memakai Homebrew (pengelola aplikasi populer untuk Mac), cukup jalankan perintah ini di Terminal. Homebrew otomatis memeriksa SHA-256 dan menginstal Soundpad dengan rapi.',
    brewNewSummary: 'Belum punya Homebrew? Klik di sini untuk pasang dalam 1 langkah',
    brewNewBody:
      'Homebrew adalah pengelola aplikasi gratis dan tepercaya untuk macOS (brew.sh). Untuk memasangnya lebih dulu, tempel perintah resmi di bawah ke Terminal, tekan Return, lalu masukkan kata sandi Mac Anda saat diminta (karakter tidak akan terlihat saat diketik—itu hal biasa). Setelah itu jalankan perintah Homebrew untuk Soundpad di atas. Atau langsung saja pakai Opsi A di atas—tidak perlu pasang apa pun sebelumnya!',
    viewCaskLink: 'Periksa resep Homebrew Cask',
    trustHeading: 'Apakah ini aman? Apa saya bakal mengunduh virus?',
    trustPoints: [
      {
        label: 'Kenapa Apple menampilkan peringatan pada file .zip:',
        body: 'Apple memungut biaya $99/tahun dari developer untuk lencana notarisasi. Soundpad adalah proyek open-source 100% gratis, jadi macOS menampilkan peringatan umum itu untuk semua aplikasi independen gratis—bukan karena ada virus.',
      },
      {
        label: 'Sudah dicek 66+ mesin antivirus:',
        body: 'Setiap rilis otomatis dipindai oleh ClamAV dan VirusTotal (0/66 deteksi) sebelum dipublikasikan, lengkap dengan tautan laporan publik tepat di bawah tombol Unduh.',
      },
      {
        label: 'Pemeriksaan keamanan SHA-256 otomatis:',
        body: 'Baik Opsi A maupun Homebrew memverifikasi sidik jari SHA-256 resmi file secara matematis sebelum menginstal. Jika ada satu byte saja yang berubah, instalasi langsung berhenti.',
      },
      {
        label: '100% terbuka & bisa dibaca:',
        body: 'Seluruh kode sumber Soundpad, skrip singkat install.sh, dan Homebrew Cask tersedia dalam bentuk teks biasa di GitHub yang bisa dibaca siapa saja sebelum dijalankan.',
      },
    ],
    manualHeading: 'Atau unduh dan instal file .zip secara manual',
  },

  vi: {
    easyHeading: 'Cách nhanh nhất: cài đặt chỉ với 1 dòng lệnh (không hiện cảnh báo macOS)',
    easySubtitle:
      'Chưa từng dùng Terminal bao giờ? Đừng lo—chỉ cần làm theo 3 bước đơn giản này. Chỉ mất 30 giây và bỏ qua hoàn toàn cảnh báo "Not Opened" của macOS.',
    terminalSteps: [
      'Nhấn tổ hợp phím ⌘ + Space trên bàn phím để mở tìm kiếm Spotlight.',
      'Gõ Terminal rồi nhấn Return (Enter) — một cửa sổ nhập chữ nhỏ sẽ hiện ra.',
      'Nhấp vào một lệnh bên dưới để chọn, sao chép (⌘C), dán vào Terminal (⌘V) rồi nhấn Return.',
    ],
    curlLabel: 'Cách A — Chạy ngay trên mọi máy Mac (khuyên dùng cho người mới)',
    curlHint:
      'Tự động tải tệp .zip Soundpad chính thức từ GitHub, xác minh dấu vân tay SHA-256 rồi cài đặt Soundpad vào thư mục Applications. Không cần cài thêm gì trước.',
    viewScriptLink: 'Xem trước kịch bản cài đặt',
    brewLabel: 'Cách B — Cài đặt qua Homebrew Cask',
    brewHint:
      'Nếu bạn đã dùng Homebrew (trình quản lý ứng dụng quen thuộc trên Mac), chỉ cần chạy lệnh này trong Terminal. Homebrew sẽ tự kiểm tra SHA-256 và cài đặt Soundpad gọn gàng.',
    brewNewSummary: 'Chưa có Homebrew? Nhấp vào đây để cài nhanh trong 1 bước',
    brewNewBody:
      'Homebrew là trình quản lý ứng dụng miễn phí, đáng tin cậy cho macOS (brew.sh). Để cài trước, hãy dán lệnh chính thức bên dưới vào Terminal, nhấn Return, rồi nhập mật khẩu Mac khi được hỏi (ký tự sẽ ẩn khi bạn gõ—điều này hoàn toàn bình thường). Sau đó chạy lệnh Homebrew cài Soundpad ở trên. Hoặc đơn giản hơn, hãy dùng Cách A ở trên—không cần cài sẵn bất cứ thứ gì!',
    viewCaskLink: 'Xem cấu hình Homebrew Cask',
    trustHeading: 'Cách này có an toàn không? Có bị tải nhầm virus không?',
    trustPoints: [
      {
        label: 'Vì sao Apple hiện cảnh báo với tệp .zip:',
        body: 'Apple thu phí $99/năm của nhà phát triển để cấp huy hiệu công chứng. Soundpad là dự án mã nguồn mở miễn phí 100%, nên macOS hiện cảnh báo chung đó cho mọi ứng dụng độc lập miễn phí—không phải vì phát hiện virus.',
      },
      {
        label: 'Được kiểm tra bởi hơn 66 trình diệt virus:',
        body: 'Mỗi bản phát hành đều được quét tự động bằng ClamAV và VirusTotal (0/66 phát hiện) trước khi công bố, kèm liên kết báo cáo công khai ngay bên dưới nút Tải xuống.',
      },
      {
        label: 'Tự động kiểm tra bảo mật SHA-256:',
        body: 'Cả Cách A lẫn Homebrew đều đối chiếu toán học dấu vân tay SHA-256 chính thức của tệp trước khi cài. Chỉ cần sai lệch dù chỉ một byte, quá trình cài đặt sẽ dừng ngay lập tức.',
      },
      {
        label: '100% mở và dễ đọc:',
        body: 'Toàn bộ mã nguồn Soundpad, tệp install.sh ngắn gọn và Homebrew Cask đều ở dạng văn bản thuần trên GitHub để bất kỳ ai cũng có thể đọc trước khi chạy.',
      },
    ],
    manualHeading: 'Hoặc tải về và cài đặt tệp .zip thủ công',
  },
};
