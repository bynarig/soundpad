import type { LocaleGuidesBundle } from './types';

export const GUIDES_BATCH4: Record<string, LocaleGuidesBundle> = {
  th: {
    ui: {
      homeBreadcrumb: 'Soundpad สำหรับ Mac',
      downloadCtaPrefix: 'ดาวน์โหลด Soundpad',
      updatedLabel: 'อัปเดตเมื่อ',
      discordMetaSuffix: 'ฟรีและโอเพนซอร์ส MIT · รองรับ Apple silicon และ Intel',
      virtualMicMetaSuffix: 'เอนจินเสียง Rust เนทีฟ · ไดรเวอร์ CoreAudio HAL โอเพนซอร์ส',
      alternativeMetaSuffix: 'โอเพนซอร์ส MIT · เนทีฟ SwiftUI + Rust',
      relatedHeading: 'คู่มือที่เกี่ยวข้อง',
      homeCardTitle: 'หน้าหลัก Soundpad สำหรับ Mac',
      homeCardDesc: 'ดูฟีเจอร์ทั้งหมด ภาพหน้าจอ รองรับ 40 ภาษา และลิงก์ดาวน์โหลดโดยตรง',
    },
    cards: {
      discord: {
        title: 'ซาวด์บอร์ด Discord บน Mac',
        description: 'วิธีตั้งค่า Discord ทีละขั้นตอน แก้ปัญหา Krisp ตัดเสียง และป้องกันเสียงสะท้อนสองชั้น',
      },
      virtualMic: {
        title: 'ไมโครโฟนเสมือนในตัวเทียบกับ BlackHole',
        description: 'การทำงานแบบเนทีฟของ Soundpad Virtual Mic บน macOS และการใช้งานร่วมกับ BlackHole หรือ Loopback ได้อย่างราบรื่น',
      },
      alternative: {
        title: 'ทางเลือกแทน Soundpad สำหรับ Mac',
        description: 'ทางเลือกเนทีฟบน macOS แทน Soundpad ของ Windows พร้อมคีย์ลัดทั่วระบบ เพลย์ลิสต์ และใช้งานฟรีไม่มีค่าใช้จ่าย',
      },
    },
    discord: {
      metaTitle: 'ซาวด์บอร์ด Discord สำหรับ Mac — คู่มือตั้งค่าฟรี (ไม่ต้องใช้ Nitro ไม่ต้องลง BlackHole)',
      metaDescription:
        'วิธีตั้งค่าซาวด์บอร์ด Discord ฟรีบน Mac ด้วย Soundpad คู่มือตั้งค่าไมค์เสมือนทีละขั้นตอน วิธีแก้ Krisp ตัดเสียง คีย์ลัดทั่วระบบ และการป้องกันเสียงสะท้อน',
      keywords:
        'ซาวด์บอร์ด discord mac, soundboard discord mac ฟรี, เปิดเสียงผ่านไมค์ discord mac, วิธีใช้ soundpad บน mac, แก้ krisp ตัดเสียงซาวด์บอร์ด',
      breadcrumb: 'ซาวด์บอร์ด Discord บน Mac',
      h1: 'วิธีตั้งค่าซาวด์บอร์ด Discord ฟรีบน Mac',
      lead: 'เล่นไฟล์เสียง MP3, WAV, FLAC, M4A และ OGG แบบกำหนดเองได้ไม่จำกัดในทุกห้องเสียง Discord บน macOS พร้อมคีย์ลัดทั่วระบบ ไม่ต้องจ่ายค่า Nitro และไม่ต้องตั้งค่า BlackHole แยกต่างหาก',
      stepsHeading: 'ขั้นตอนการตั้งค่า Discord ทีละขั้น',
      steps: [
        {
          title: 'ติดตั้ง Soundpad และไมโครโฟนเสมือนในตัว',
          body: 'ดาวน์โหลด Soundpad เวอร์ชันล่าสุด ลาก Soundpad.app ไปยังโฟลเดอร์ Applications เปิดแอป แล้วคลิกติดตั้งบนแบนเนอร์ไมโครโฟนเสมือน macOS จะถามรหัสผ่านของคุณเพียงครั้งเดียวเพื่อลงทะเบียน Soundpad Virtual Mic',
        },
        {
          title: 'เลือกไมโครโฟนจริงของคุณภายใน Soundpad',
          body: 'เปิดการตั้งค่าของ Soundpad ตรวจสอบว่าได้เลือกไมโครโฟนจริงของคุณ (ไมค์ MacBook, ไมค์ USB หรือชุดหูฟัง) สำหรับส่งผ่านเสียงไมค์ และเลือกหูฟังหรือลำโพงของคุณสำหรับการฟังเสียงในเครื่อง',
        },
        {
          title: 'เปลี่ยนอุปกรณ์อินพุตใน Discord',
          body: 'ใน Discord ให้เปิด การตั้งค่าผู้ใช้ → เสียงและวิดีโอ แล้วตั้งค่า อุปกรณ์อินพุต เป็น Soundpad Virtual Mic ส่วน อุปกรณ์เอาต์พุต ให้คงไว้ที่หูฟังหรือลำโพงปกติของคุณ',
        },
        {
          title: 'ปิดการตัดเสียงรบกวน Krisp',
          body: 'เลื่อนลงมาที่ การประมวลผลเสียง แล้วเปลี่ยน การตัดเสียงรบกวน จาก Krisp เป็น ไม่มี เนื่องจาก Krisp ถูกฝึกมาให้เก็บเฉพาะเสียงพูดของมนุษย์ จึงมักตัดเสียงเพลง แตรลม และคลิปมีมออกอย่างรุนแรง',
        },
        {
          title: 'ปรับความไวอินพุตหากจำเป็น',
          body: 'หากคลิปเสียงเบาไม่สามารถเปิดเกตเสียงได้ ให้ปิด กำหนดความไวอินพุตโดยอัตโนมัติ ใน Discord แล้วเลื่อนแถบปรับลงเล็กน้อย หรือเลือกใช้โหมดกดเพื่อพูด (Push-to-Talk)',
        },
      ],
      tipLabel: 'เคล็ดลับสำหรับผู้ใช้หูฟัง:',
      tipBody:
        'Soundpad แยกระดับเสียงลำโพงกับระดับเสียงไมค์เสมือนให้อัตโนมัติ คุณจึงปรับระดับเสียงให้สบายหูตัวเองได้ในขณะที่ส่งเสียงคมชัดและสม่ำเสมอไปยัง Discord',
      clipsHeading: 'การใช้คลิปเสียงจาก YouTube และไฟล์ในเครื่อง',
      clipsBody:
        'Soundpad ให้คุณลากไฟล์เสียงจากเครื่องเข้ามา นำเข้าทั้งโฟลเดอร์ หรือวางลิงก์จาก YouTube, SoundCloud, TikTok และเว็บไซต์อื่นที่ yt-dlp รองรับเพื่อบันทึกคลิปลงคลังได้โดยตรง ใช้เครื่องมือตัดต่อในตัวเพื่อตัดช่วงอินโทรหรือช่วงเงียบแบบไม่ทำลายไฟล์ต้นฉบับก่อนผูกคีย์ลัด',
      troubleHeading: 'การแก้ไขปัญหาซาวด์บอร์ดบน Discord',
      troubleHeaders: ['อาการที่พบ', 'สาเหตุที่เป็นไปได้', 'วิธีแก้ไข'],
      troubleRows: [
        [
          'เพื่อนไม่ได้ยินเสียงเอฟเฟกต์ หรือเสียงขาดๆ หายๆ',
          'Discord Krisp กรองเสียงที่ไม่ใช่เสียงพูดออก',
          'ไปที่ เสียงและวิดีโอ → การตัดเสียงรบกวน แล้วเลือก ไม่มี',
        ],
        [
          'เพื่อนได้ยินเสียงซาวด์บอร์ด แต่ไม่ได้ยินเสียงพูดของคุณ',
          'ปิดเสียงมิกซ์ไมค์ไว้ หรือเลือกไมโครโฟนจริงผิดตัว',
          'ตรวจสอบไอคอนไมค์บนแถบเล่นของ Soundpad และเลือกไมโครโฟนจริงในการตั้งค่า',
        ],
        [
          'กดคีย์ลัดในเกมแล้วไม่ทำงาน',
          'ยังไม่ได้อนุญาตสิทธิ์การช่วยการเข้าถึง',
          'เปิดสิทธิ์ให้ Soundpad ใน การตั้งค่าระบบ → ความเป็นส่วนตัวและความปลอดภัย → การช่วยการเข้าถึง',
        ],
        [
          'ไม่พบไมโครโฟนเสมือนใน Discord',
          'CoreAudio ยังไม่ได้รีเฟรช หรือยังไม่ได้ติดตั้งไดรเวอร์',
          'ติดตั้งไดรเวอร์จากการตั้งค่าของ Soundpad จากนั้นรีสตาร์ท Discord',
        ],
      ],
      faqHeading: 'คำถามที่พบบ่อย',
      faqs: [
        {
          q: 'ทำไม Discord ถึงตัดเสียงจากซาวด์บอร์ดของฉัน?',
          a: 'Discord เปิดใช้งานการตัดเสียงรบกวน Krisp เป็นค่าเริ่มต้น ซึ่งมองว่าเสียงเพลง มีม และซาวด์เอฟเฟกต์เป็นเสียงรบกวนรอบข้างแล้วกรองทิ้ง ให้เปิด Discord → การตั้งค่าผู้ใช้ → เสียงและวิดีโอ แล้วเปลี่ยน การตัดเสียงรบกวน เป็น ไม่มี',
        },
        {
          q: 'เพื่อนจะได้ยินเสียงพูดของฉันซ้อนสองครั้งไหมเมื่อใช้ Soundpad บน Discord?',
          a: 'ไม่ Soundpad จะรวมเสียงไมโครโฟนจริงและซาวด์เอฟเฟกต์เข้าเป็นสตรีมเดียวผ่าน Soundpad Virtual Mic และไม่ส่งอุปกรณ์เสมือนย้อนกลับเข้าหูฟังของคุณ จึงช่วยป้องกันเสียงสะท้อนและเสียงซ้อน',
        },
        {
          q: 'คีย์ลัดทั่วระบบใช้งานได้ขณะเล่นเกมแบบเต็มหน้าจอบน Mac หรือไม่?',
          a: 'ได้ เมื่อคุณอนุญาตสิทธิ์การช่วยการเข้าถึงใน macOS ที่ การตั้งค่าระบบ → ความเป็นส่วนตัวและความปลอดภัย → การช่วยการเข้าถึง คีย์ลัดของคุณจะเล่นเสียงได้ทันทีแม้กำลังโฟกัสอยู่ที่ Discord หรือในเกม',
        },
        {
          q: 'ใช้ Soundpad บน Discord โดยไม่ซื้อ Nitro ได้ไหม?',
          a: 'ได้ Soundpad ส่งเสียงผ่านไมโครโฟนเสมือนโดยตรง คุณจึงเล่นคลิป MP3, WAV, FLAC, M4A และ OGG แบบกำหนดเองได้ไม่จำกัดในทุกห้องเสียงหรือแชตส่วนตัวโดยไม่ติดข้อจำกัดของ Discord Nitro',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'ไมโครโฟนเสมือนบน Mac: Soundpad Virtual Mic เทียบกับ BlackHole',
      metaDescription:
        'เปิดเสียงผ่านไมโครโฟนบน macOS โดยไม่ต้องตั้งค่า Audio MIDI Setup หรือซื้อสิทธิ์ Loopback เรียนรู้วิธีที่ Soundpad Virtual Mic ทำงานร่วมกับ BlackHole ได้อย่างลงตัว',
      keywords:
        'ไมโครโฟนเสมือน mac, เปิดเสียงผ่านไมค์ mac, soundpad virtual mic, ทางเลือกแทน blackhole mac, ไมค์เสมือน macos discord zoom',
      breadcrumb: 'ไมโครโฟนเสมือนบน Mac',
      h1: 'ไมโครโฟนเสมือนบน Mac: ระบบเร้าต์เสียงในตัวเทียบกับ BlackHole',
      lead: 'macOS ไม่ได้มาพร้อมไมโครโฟนเสมือนสำหรับแทรกซาวด์เอฟเฟกต์เข้าห้องสนทนาเสียง นี่คือวิธีที่ไดรเวอร์ CoreAudio ที่ติดตั้งมากับ Soundpad แก้ปัญหานี้ได้ในคลิกเดียว โดยไม่ทำให้ปุ่มปรับระดับเสียงของ macOS ใช้งานไม่ได้และไม่ชนกับ BlackHole',
      articleHeadline: 'ไมโครโฟนเสมือนบน Mac สำหรับซาวด์บอร์ด: Soundpad Virtual Mic เทียบกับ BlackHole',
      howHeading: 'Soundpad จัดเส้นทางเสียงบน macOS อย่างไร',
      howIntro:
        'เมื่อคุณกดเล่นคลิปเสียงใน Soundpad เอนจินเสียง Rust จะถอดรหัสไฟล์แบบเรียลไทม์และส่งออกเป็นสองสตรีมอิสระ:',
      howBullets: [
        {
          label: 'สตรีมสำหรับฟังเองในเครื่อง:',
          body: 'เล่นออกไปยังหูฟังหรือลำโพงที่คุณเลือก (คุณจะได้ยินเฉพาะคลิปเสียงเท่านั้น ไม่ได้ยินเสียงพูดของตัวเองย้อนกลับ)',
        },
        {
          label: 'สตรีมไมโครโฟนเสมือน:',
          body: 'ผสมเสียงไมโครโฟนจริงของคุณเข้ากับคลิปซาวด์บอร์ดที่กำลังเล่น แล้วส่งสัญญาณรวมเข้าสู่ Soundpad Virtual Mic',
        },
      ],
      howOutro:
        'แอปสนทนาเสียงทุกแอป ไม่ว่าจะเป็น Discord, Zoom, Microsoft Teams, Slack Huddles, FaceTime, OBS หรือเกมบน macOS จะมองเห็น Soundpad Virtual Mic เป็นไมโครโฟนมาตรฐานของระบบ',
      compareHeading: 'เปรียบเทียบ Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['คุณสมบัติ', 'Soundpad Virtual Mic', 'BlackHole (ตั้งค่าเอง)', 'Loopback'],
      compareRows: [
        ['ราคา', 'ฟรี (MIT)', 'ฟรี (GPL)', 'เสียเงิน ($99+)'],
        ['ต้องตั้งค่า Audio MIDI Setup', 'ไม่ต้อง — ติดตั้งใน 1 คลิก', 'ต้องทำ (Multi-Output + Aggregate)', 'ไม่ต้อง'],
        ['ปุ่มปรับระดับเสียงของ macOS ยังใช้งานได้', 'ได้', 'ใช้งานไม่ได้บน Multi-Output Device', 'ได้'],
        ['ซาวด์บอร์ดในตัว + คีย์ลัดทั่วระบบ', 'มี', 'ไม่มี (เฉพาะไดรเวอร์เร้าต์เสียง)', 'ไม่มี (เฉพาะแอปเร้าต์เสียง)'],
        ['ใช้งานร่วมกับ BlackHole ที่มีอยู่ได้', 'ได้', '—', 'ได้'],
      ],
      ossHeading: 'สร้างขึ้นบนพื้นฐานโอเพนซอร์ส',
      ossBody:
        'Soundpad Virtual Mic พัฒนาต่อยอดจาก BlackHole โดย Existential Audio และคอมไพล์ภายใต้ตัวระบุไดรเวอร์เฉพาะของตัวเอง จึงไม่ชนกับการติดตั้ง BlackHole เดิมที่มีอยู่ ทุกอย่างทำงานในเครื่อง Mac ของคุณโดยไม่พึ่งพาคลาวด์ ไม่มีการเก็บข้อมูลการใช้งาน และใช้ทรัพยากร CPU น้อยมาก',
      faqHeading: 'คำถามที่พบบ่อย',
      faqs: [
        {
          q: 'ฉันต้องติดตั้ง BlackHole แยกต่างหากเพื่อใช้ Soundpad บน Mac หรือไม่?',
          a: 'ไม่ต้อง Soundpad มาพร้อมไดรเวอร์ CoreAudio เฉพาะของตัวเองชื่อ Soundpad Virtual Mic ซึ่งติดตั้งได้ในคลิกเดียวจากภายในแอป',
        },
        {
          q: 'Soundpad Virtual Mic จะชนกับ BlackHole 2ch หรือ Loopback หรือไม่?',
          a: 'ไม่ Soundpad Virtual Mic ใช้ตัวระบุบันเดิลไดรเวอร์และชื่ออุปกรณ์เฉพาะของตัวเอง จึงทำงานเคียงข้าง BlackHole, Loopback หรืออุปกรณ์ของ Rogue Amoeba ได้อย่างสะอาดหมดจด',
        },
        {
          q: 'ทำไมไมโครโฟนเสมือนสำหรับซาวด์บอร์ดโดยเฉพาะจึงใช้ง่ายกว่า Multi-Output Device?',
          a: 'หากใช้ BlackHole เพียวๆ คุณมักต้องสร้าง Aggregate Device และ Multi-Output Device ใน Audio MIDI Setup ซึ่งทำให้ปุ่มปรับเสียงของ macOS ใช้ไม่ได้และเกิดเสียงหอนได้ง่าย แต่ Soundpad จัดการมิกซ์ไมค์จริงกับคลิปเสียงใน Rust โดยตรงพร้อมแยกปุ่มคุมระดับเสียงในเครื่องและเสียงไมค์',
        },
        {
          q: 'ถอนการติดตั้ง Soundpad Virtual Mic ได้อย่างไร?',
          a: 'คุณสามารถลบไดรเวอร์ได้โดยตรงจากการตั้งค่าของ Soundpad หรือลบไฟล์ /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver แล้วรีสตาร์ท coreaudiod',
        },
      ],
    },
    alternative: {
      metaTitle: 'ทางเลือกแทน Soundpad สำหรับ Mac — ซาวด์บอร์ดเนทีฟ ฟรี และโอเพนซอร์ส',
      metaDescription:
        'กำลังมองหา Soundpad บน Mac อยู่ใช่ไหม? Soundpad สำหรับ Mac คือซาวด์บอร์ดเนทีฟ macOS ฟรีและโอเพนซอร์ส พร้อมไมค์เสมือนในตัว คีย์ลัดทั่วระบบ เพลย์ลิสต์ และนำเข้าจาก YouTube',
      keywords:
        'ทางเลือกแทน soundpad mac, soundpad สำหรับ mac, soundpad macos ฟรี, ซาวด์บอร์ดที่ดีที่สุดสำหรับ mac, โปรแกรมเหมือน soundpad บน mac',
      breadcrumb: 'ทางเลือกแทน Soundpad สำหรับ Mac',
      h1: 'ทางเลือกแทน Soundpad แบบเนทีฟและฟรีสำหรับ Mac',
      lead: 'ผู้ใช้ Windows คุ้นเคยกับ Soundpad สำหรับกดเล่นซาวด์เอฟเฟกต์ในห้องแชตเสียงมานาน แต่ Soundpad บน Steam ไม่เคยออกเวอร์ชัน macOS Soundpad สำหรับ Mac จึงนำเวิร์กโฟลว์ที่รวดเร็วแบบเดียวกันมาสู่เครื่อง Mac ทั้ง Apple silicon และ Intel แบบเนทีฟและฟรี',
      articleHeadline: 'ทางเลือกแทน Soundpad ฟรีที่ดีที่สุดสำหรับ Mac (ซาวด์บอร์ดเนทีฟ macOS)',
      whyHeading: 'ทำไมผู้ที่ย้ายมาจาก Windows Soundpad ถึงใช้งานได้คล่องทันที',
      whyBullets: [
        {
          label: 'ไม่ต้องลงแอปเร้าต์เสียงภายนอก:',
          body: 'ไดรเวอร์ไมโครโฟนเสมือนติดตั้งได้ในคลิกเดียวจากภายใน Soundpad',
        },
        {
          label: 'คีย์ลัดทั่วระบบใช้ได้ทุกที่:',
          body: 'กดปุ่มลัดจากในเกม, Discord, Zoom หรือ Microsoft Teams เพื่อเล่นคลิปใดก็ได้ทันที',
        },
        {
          label: 'ได้ยินเสียงชัดทั้งคุณและเพื่อน:',
          body: 'แยกตัวปรับระดับเสียงลำโพงกับไมค์เสมือน เพื่อให้ปรับความดังได้พอดีโดยไม่ทำให้หูใครแตก',
        },
        {
          label: 'เพลย์ลิสต์ มุมมองไอคอนและรายการ พร้อมค้นหาทันใจ:',
          body: 'จัดหมวดหมู่แพ็กมีม เอฟเฟกต์เกมสวมบทบาท หรือเสียงเอฟเฟกต์สตรีมได้เหมือนแอป Mac แท้ๆ',
        },
        {
          label: 'ตัดต่อช่วงเสียงแบบไม่ทำลายไฟล์และปรับความดังแยกคลิป:',
          body: 'ตัดช่วงอินโทรหรือปรับบาลานซ์คลิปที่ดังเกินไปโดยไม่แก้ไขไฟล์เสียงต้นฉบับ',
        },
        {
          label: 'นำเข้าได้ทั้งจากไฟล์และ URL:',
          body: 'รองรับ MP3, WAV, FLAC, M4A, OGG, AIFF, Opus และการวางลิงก์โดยตรงผ่าน yt-dlp',
        },
      ],
      compareHeading: 'เปรียบเทียบ Soundpad สำหรับ Mac',
      compareHeaders: ['ความสามารถ', 'Soundpad สำหรับ Mac', 'Windows Soundpad (Steam)', 'ซาวด์บอร์ดเว็บ / Nitro'],
      compareRows: [
        ['ทำงานแบบเนทีฟบน macOS', 'ใช่ (Apple silicon และ Intel)', 'ไม่ (เฉพาะ Windows)', 'ผ่านเบราว์เซอร์ / Discord เท่านั้น'],
        ['ราคาและขีดจำกัดจำนวนคลิป', 'ฟรี คลิปไม่จำกัด', 'เสียเงิน (รุ่นทดลองจำกัด 10 เสียง)', 'สมัครสมาชิก / จำกัดช่องเสียง'],
        ['ใช้ได้ใน Zoom, Microsoft Teams, Slack และเกม', 'ใช่ (ไมค์เสมือนระดับระบบ)', 'ใช่ (Windows)', 'ไม่ (ใช้ได้แค่แอปเดียว)'],
        ['โอเพนซอร์สและทำงานออฟไลน์', 'ใช่ (MIT)', 'ซอร์สโค้ดปิด', 'โฮสต์บนคลาวด์'],
        ['ภาษาอินเทอร์เฟซ', '40 ภาษา', '~20 ภาษา', 'แตกต่างกันไป'],
      ],
      faqHeading: 'คำถามที่พบบ่อย',
      faqs: [
        {
          q: 'Soundpad บน Steam มีเวอร์ชันสำหรับ Mac หรือไม่?',
          a: 'ไม่มี Leppsoft Soundpad บน Steam รองรับเฉพาะ Windows เพราะอาศัยฮุกเสียง WASAPI ของ Windows ส่วน Soundpad สำหรับ Mac เป็นแอป macOS อิสระ ฟรี และโอเพนซอร์สที่สร้างขึ้นรอบ CoreAudio โดยเฉพาะ',
        },
        {
          q: 'Soundpad สำหรับ Mac จำกัดจำนวนเสียงหรือมีลายน้ำเวอร์ชันทดลองไหม?',
          a: 'ไม่มี Soundpad สำหรับ Mac ฟรีทั้งหมดภายใต้สัญญาอนุญาต MIT ไม่จำกัด 10 เสียงแบบรุ่นเดโม ไม่มีการสมัครสมาชิก ไม่ต้องสร้างบัญชี และไม่มีโฆษณา',
        },
        {
          q: 'สามารถเล่นหลายเสียงซ้อนกันพร้อมกันได้ไหม?',
          a: 'ได้ คุณสามารถสลับโหมดระหว่างการเล่นทับคลิปปัจจุบันหรือเล่นซ้อนหลายคลิปพร้อมกันได้จากการตั้งค่า',
        },
        {
          q: 'แอปใดบน macOS บ้างที่ใช้งานร่วมกับ Soundpad สำหรับ Mac ได้?',
          a: 'ทุกแอปที่ให้คุณเลือกอินพุตไมโครโฟนได้ เช่น Discord, Zoom, Microsoft Teams, Slack, Google Meet (ใน Safari/Chrome/Firefox), FaceTime, OBS Studio และเกมบน macOS',
        },
      ],
    },
  },

  sv: {
    ui: {
      homeBreadcrumb: 'Soundpad för Mac',
      downloadCtaPrefix: 'Ladda ner Soundpad',
      updatedLabel: 'Uppdaterad',
      discordMetaSuffix: 'Gratis & MIT öppen källkod · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Inbyggd ljudmotor i Rust · CoreAudio HAL-drivrutin med öppen källkod',
      alternativeMetaSuffix: 'MIT öppen källkod · Inbyggd SwiftUI + Rust',
      relatedHeading: 'Relaterade guider',
      homeCardTitle: 'Startsida för Soundpad för Mac',
      homeCardDesc: 'Fullständig funktionslista, skärmdumpar, 40 språk och direkt nedladdning.',
    },
    cards: {
      discord: {
        title: 'Discord-soundboard på Mac',
        description: 'Steg-för-steg-guide för Discord, lösning för Krisp-brusreducering och hur du undviker dubbelt eko.',
      },
      virtualMic: {
        title: 'Inbyggd virtuell mikrofon vs BlackHole',
        description: 'Så fungerar Soundpad Virtual Mic direkt i macOS och samexisterar utan problem med BlackHole eller Loopback.',
      },
      alternative: {
        title: 'Alternativ till Soundpad för Mac',
        description: 'Inbyggt macOS-alternativ till Windows Soundpad med globala kortkommandon, spellistor och inga avgifter.',
      },
    },
    discord: {
      metaTitle: 'Discord-soundboard för Mac — Gratis installationsguide (utan Nitro, utan BlackHole)',
      metaDescription:
        'Så ställer du in en gratis Discord-soundboard på Mac med Soundpad. Steg-för-steg-guide för virtuell mikrofon, Krisp-brusreducering, globala kortkommandon och ekofskydd.',
      keywords:
        'discord soundboard mac, soundboard för discord mac, gratis soundboard macos, spela upp ljud via mikrofon discord mac, krisp soundboard problem',
      breadcrumb: 'Discord-soundboard på Mac',
      h1: 'Så ställer du in en gratis Discord-soundboard på Mac',
      lead: 'Spela upp obegränsat med egna MP3-, WAV-, FLAC-, M4A- och OGG-ljud i vilken röstkanal som helst i Discord på macOS – med globala kortkommandon, utan Nitro-betalväggar och utan separat BlackHole-konfiguration.',
      stepsHeading: 'Steg-för-steg-installation för Discord',
      steps: [
        {
          title: 'Installera Soundpad och den inbyggda virtuella mikrofonen',
          body: 'Ladda ner den senaste versionen av Soundpad, flytta Soundpad.app till Program, starta appen och klicka på Installera i bannern för den virtuella mikrofonen. macOS ber om ditt lösenord en gång för att registrera Soundpad Virtual Mic.',
        },
        {
          title: 'Välj din riktiga mikrofon i Soundpad',
          body: 'Öppna inställningarna i Soundpad, kontrollera att din fysiska mikrofon (MacBook-mikrofon, USB-mikrofon eller headset) är vald för mikrofongenomströmning och välj dina hörlurar eller högtalare för lokal uppspelning.',
        },
        {
          title: 'Byt inmatningsenhet i Discord',
          body: 'Öppna Användarinställningar → Röst och video i Discord och ställ in Inmatningsenhet på Soundpad Virtual Mic. Låt Utmatningsenhet stå kvar på dina vanliga hörlurar eller högtalare.',
        },
        {
          title: 'Stäng av Krisp-brusreducering',
          body: 'Rulla ner till Röstbehandling och ändra Brusreducering från Krisp till Ingen. Krisp är tränat för att bara släppa igenom mänskligt tal och klipper aggressivt bort musik, tutljud och memeklipp.',
        },
        {
          title: 'Justera inmatningskänslighet vid behov',
          body: 'Om tysta klipp inte öppnar röstgrinden kan du stänga av Bestäm inmatningskänslighet automatiskt i Discord och sänka reglaget något, eller använda Tryck för att prata (Push-to-Talk).',
        },
      ],
      tipLabel: 'Tips för hörlursanvändare:',
      tipBody:
        'Soundpad delar automatiskt upp högtalarvolym och volym för den virtuella mikrofonen, så att du kan ha en behaglig ljudnivå i dina egna öron samtidigt som du skickar klart och jämnt ljud till Discord.',
      clipsHeading: 'Använda YouTube-klipp och lokala ljudfiler',
      clipsBody:
        'I Soundpad kan du dra in lokala filer, importera hela mappar eller klistra in en länk från YouTube, SoundCloud, TikTok eller andra webbplatser som stöds av yt-dlp för att spara klipp direkt i ditt bibliotek. Använd den inbyggda klippfunktionen för att beskära intron eller tystnad utan att ändra originalfilen innan du kopplar ett kortkommando.',
      troubleHeading: 'Felsökning av Discord-soundboard',
      troubleHeaders: ['Problem', 'Trolig orsak', 'Lösning'],
      troubleRows: [
        [
          'Ljuden är tysta eller hackiga för vännerna',
          'Discord Krisp filtrerar bort ljud som inte är tal',
          'Ställ in Röst och video → Brusreducering på Ingen',
        ],
        [
          'Vännerna hör ljudklippen men inte din röst',
          'Mikrofonmixen är avstängd eller fel fysisk mikrofon är vald',
          'Kontrollera mikrofonikonen i Soundpads uppspelningsfält och välj rätt mikrofon i inställningarna',
        ],
        [
          'Kortkommandon fungerar inte inne i spel',
          'Hjälpmedelsbehörighet har inte beviljats',
          'Aktivera Soundpad i Systeminställningar → Integritet och säkerhet → Hjälpmedel',
        ],
        [
          'Virtuell mikrofon saknas i Discord',
          'CoreAudio har inte uppdaterats eller drivrutinen är inte installerad',
          'Installera drivrutinen i Soundpads inställningar och starta sedan om Discord',
        ],
      ],
      faqHeading: 'Vanliga frågor',
      faqs: [
        {
          q: 'Varför klipper Discord av ljudet från min soundboard?',
          a: 'Discord aktiverar Krisp-brusreducering som standard, vilket tolkar musik, memes och ljudeffekter som bakgrundsbrus och filtrerar bort dem. Öppna Discord → Användarinställningar → Röst och video och ställ in Brusreducering på Ingen.',
        },
        {
          q: 'Hör mina vänner min röst dubbelt när jag använder Soundpad i Discord?',
          a: 'Nej. Soundpad mixar din riktiga mikrofon och ljudeffekterna till en enda ström i Soundpad Virtual Mic och håller den virtuella enheten borta från din lokala hörlursutgång, vilket förhindrar eko och dubbelröst.',
        },
        {
          q: 'Fungerar globala kortkommandon när man spelar spel i helskärm på Mac?',
          a: 'Ja. När du har gett behörighet under Systeminställningar → Integritet och säkerhet → Hjälpmedel i macOS triggar dina kortkommandon ljud även när Discord eller ett spel är i fokus.',
        },
        {
          q: 'Kan jag använda Soundpad i Discord utan att köpa Nitro?',
          a: 'Ja. Soundpad skickar ljuden direkt via din virtuella mikrofon, så du kan spela upp obegränsat med egna MP3-, WAV-, FLAC-, M4A- och OGG-klipp i alla röstkanaler och privata samtal utan Discord Nitro-begränsningar.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuell mikrofon på Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Spela upp ljud via din mikrofon på macOS utan Audio MIDI Setup eller betald Loopback-licens. Lär dig hur Soundpad Virtual Mic fungerar sida vid sida med BlackHole.',
      keywords:
        'virtuell mikrofon mac, spela upp ljud via mikrofon mac, soundpad virtual mic, blackhole alternativ soundboard mac, macos virtuell mikrofon discord zoom',
      breadcrumb: 'Virtuell mikrofon på Mac',
      h1: 'Virtuell mikrofon på Mac: Inbyggd ljuddirigering vs BlackHole',
      lead: 'macOS har ingen inbyggd virtuell mikrofon för att spela in ljudeffekter i röstchatt. Så här löser Soundpads medföljande CoreAudio-drivrutin det med ett enda klick – utan att förstöra volymtangenterna i macOS eller krocka med BlackHole.',
      articleHeadline: 'Virtuell mikrofon på Mac för soundboards: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Så dirigerar Soundpad ljud på macOS',
      howIntro:
        'När du spelar ett ljudklipp i Soundpad avkodar ljudmotorn i Rust filen i realtid och skickar två oberoende strömmar:',
      howBullets: [
        {
          label: 'Lokal medhörningsström:',
          body: 'spelas upp i dina valda hörlurar eller högtalare (du hör bara ljudklippet, aldrig din egen röst).',
        },
        {
          label: 'Virtuell mikrofonström:',
          body: 'mixar din fysiska mikrofon med de aktiva soundboard-klippen och skickar den sammanslagna signalen till Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Varje röstapp – Discord, Zoom, Microsoft Teams, Slack-samtal, FaceTime, OBS eller spel på macOS – ser Soundpad Virtual Mic som en vanlig systemmikrofon.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Funktion', 'Soundpad Virtual Mic', 'BlackHole (manuellt)', 'Loopback'],
      compareRows: [
        ['Pris', 'Gratis (MIT)', 'Gratis (GPL)', 'Betald ($99+)'],
        ['Kräver Audio MIDI Setup', 'Nej — installation med 1 klick', 'Ja (Multi-Output + Aggregate)', 'Nej'],
        ['Volymtangenterna i macOS fungerar', 'Ja', 'Avaktiverade på Multi-Output Device', 'Ja'],
        ['Inbyggd soundboard + globala kortkommandon', 'Ja', 'Nej (endast dirigeringsdrivrutin)', 'Nej (endast dirigeringsapp)'],
        ['Fungerar ihop med befintlig BlackHole', 'Ja', '—', 'Ja'],
      ],
      ossHeading: 'Byggd på öppen källkod',
      ossBody:
        'Soundpad Virtual Mic bygger på BlackHole från Existential Audio, men är kompilerad med en egen drivrutinsidentifierare så att den aldrig kolliderar med en befintlig BlackHole-installation. Allt körs lokalt på din Mac utan molntjänster, utan telemetri och med minimal CPU-belastning.',
      faqHeading: 'Vanliga frågor',
      faqs: [
        {
          q: 'Behöver jag installera BlackHole separat för att använda Soundpad på Mac?',
          a: 'Nej. Soundpad inkluderar sin egen dedikerade CoreAudio-drivrutin som heter Soundpad Virtual Mic och installeras med ett klick direkt i appen.',
        },
        {
          q: 'Krockar Soundpad Virtual Mic med BlackHole 2ch eller Loopback?',
          a: 'Nej. Soundpad Virtual Mic använder ett eget unikt drivrutins-ID och enhetsnamn, så det fungerar problemfritt sida vid sida med BlackHole, Loopback och enheter från Rogue Amoeba.',
        },
        {
          q: 'Varför är en dedikerad virtuell soundboard-mikrofon enklare än Multi-Output Devices?',
          a: 'Med ren BlackHole behöver du normalt skapa Aggregate Devices och Multi-Output Devices i Audio MIDI Setup, vilket slår ut volymtangenterna i macOS och lätt skapar rundgång. Soundpad dirigerar din riktiga mikrofon och dina klipp direkt i Rust med separata volymreglage för dig och mottagarna.',
        },
        {
          q: 'Hur avinstallerar jag Soundpad Virtual Mic?',
          a: 'Du kan ta bort drivrutinen direkt i Soundpads inställningar eller radera /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver och starta om coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad-alternativ för Mac — Gratis, inbyggd soundboard med öppen källkod',
      metaDescription:
        'Letar du efter Soundpad till Mac? Soundpad för Mac är en gratis, inbyggd macOS-soundboard med öppen källkod, virtuell mikrofon, globala kortkommandon, spellistor och YouTube-import.',
      keywords:
        'soundpad alternativ mac, soundpad för mac, soundpad macos gratis, bästa soundboard för mac, windows soundpad motsvarighet mac',
      breadcrumb: 'Soundpad-alternativ för Mac',
      h1: 'Det inbyggda gratisalternativet till Soundpad för Mac',
      lead: 'Windows-användare har länge förlitat sig på Soundpad för att spela ljudeffekter i röstchatt, men Soundpad på Steam släpptes aldrig för macOS. Soundpad för Mac ger dig samma snabba arbetsflöde direkt på Apple silicon och Intel – helt gratis.',
      articleHeadline: 'Bästa gratis Soundpad-alternativet för Mac (inbyggd macOS-soundboard)',
      whyHeading: 'Därför känner sig Windows Soundpad-användare hemma direkt',
      whyBullets: [
        {
          label: 'Inga externa ljuddirigeringsappar:',
          body: 'drivrutinen för den virtuella mikrofonen installeras med ett klick direkt i Soundpad.',
        },
        {
          label: 'Globala kortkommandon överallt:',
          body: 'tryck på ett kortkommando inne i spel, Discord, Zoom eller Microsoft Teams för att spela upp valfritt klipp direkt.',
        },
        {
          label: 'Både du och dina vänner hör ljudet:',
          body: 'separat högtalarvolym och volym för den virtuella mikrofonen låter dig finjustera uppspelningen utan att spränga någons öron.',
        },
        {
          label: 'Spellistor, ikon- och listvy samt direkt sökning:',
          body: 'organisera memepaket, rollspelseffekter eller stream-jinglar precis som i en riktig Mac-app.',
        },
        {
          label: 'Icke-destruktiv trimning och volym per ljud:',
          body: 'klipp bort intron eller balansera högljudda klipp utan att ändra originalfilerna.',
        },
        {
          label: 'Importera från filer eller webbadresser:',
          body: 'stöder MP3, WAV, FLAC, M4A, OGG, AIFF, Opus samt direktlänkar via yt-dlp.',
        },
      ],
      compareHeading: 'Så står sig Soundpad för Mac i jämförelse',
      compareHeaders: ['Funktion', 'Soundpad för Mac', 'Windows Soundpad (Steam)', 'Webb- / Nitro-soundboards'],
      compareRows: [
        ['Körs inbyggt på macOS', 'Ja (Apple silicon & Intel)', 'Nej (endast Windows)', 'Endast webbläsare / Discord'],
        ['Pris och klippgräns', 'Gratis, obegränsat antal klipp', 'Betald (demogräns på 10 ljud)', 'Prenumeration / begränsade platser'],
        ['Fungerar i Zoom, Microsoft Teams, Slack och spel', 'Ja (systemomfattande virtuell mic)', 'Ja (Windows)', 'Nej (bara en app)'],
        ['Öppen källkod och offline', 'Ja (MIT)', 'Stängd källkod', 'Molnbaserad'],
        ['Gränssnittsspråk', '40 språk', '~20 språk', 'Varierar'],
      ],
      faqHeading: 'Vanliga frågor',
      faqs: [
        {
          q: 'Finns Soundpad från Steam till Mac?',
          a: 'Nej. Leppsoft Soundpad på Steam finns bara för Windows eftersom det bygger på ljudkrokar i Windows WASAPI. Soundpad för Mac är en fristående, gratis macOS-app med öppen källkod byggd specifikt för CoreAudio.',
        },
        {
          q: 'Har Soundpad för Mac någon ljudbegränsning eller demovattenstämpel?',
          a: 'Nej. Soundpad för Mac är helt gratis under MIT-licensen – ingen gräns på 10 ljud, ingen prenumeration, inget konto och ingen reklam.',
        },
        {
          q: 'Kan jag spela flera överlappande ljud samtidigt?',
          a: 'Ja. I inställningarna kan du växla mellan att ersätta det aktuella klippet eller spela flera överlappande klipp samtidigt.',
        },
        {
          q: 'Vilka macOS-appar fungerar med Soundpad för Mac?',
          a: 'Alla appar där du kan välja mikrofoningång: Discord, Zoom, Microsoft Teams, Slack, Google Meet (i Safari/Chrome/Firefox), FaceTime, OBS Studio och spel på macOS.',
        },
      ],
    },
  },

  da: {
    ui: {
      homeBreadcrumb: 'Soundpad til Mac',
      downloadCtaPrefix: 'Download Soundpad',
      updatedLabel: 'Opdateret',
      discordMetaSuffix: 'Gratis & MIT open source · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Indbygget Rust-lydmotor · Open source CoreAudio HAL-driver',
      alternativeMetaSuffix: 'MIT open source · Native SwiftUI + Rust',
      relatedHeading: 'Relaterede guides',
      homeCardTitle: 'Soundpad til Mac – Forside',
      homeCardDesc: 'Fuld funktionsliste, skærmbilleder, 40 sprog og direkte download.',
    },
    cards: {
      discord: {
        title: 'Discord-soundboard på Mac',
        description: 'Trin-for-trin Discord-opsætning, løsning på Krisp-støjreduktion og undgåelse af dobbelt ekko.',
      },
      virtualMic: {
        title: 'Indbygget virtuel mikrofon vs. BlackHole',
        description: 'Sådan fungerer Soundpad Virtual Mic direkte på macOS og spiller gnidningsfrit sammen med BlackHole eller Loopback.',
      },
      alternative: {
        title: 'Alternativ til Soundpad på Mac',
        description: 'Native macOS-alternativ til Windows Soundpad med globale genvejstaster, playlister og uden betaling.',
      },
    },
    discord: {
      metaTitle: 'Discord-soundboard til Mac — Gratis opsætningsguide (uden Nitro, uden BlackHole)',
      metaDescription:
        'Sådan opsætter du et gratis Discord-soundboard på Mac med Soundpad. Trin-for-trin guide til virtuel mikrofon, Krisp-støjreduktion, globale genveje og fjernelse af ekko.',
      keywords:
        'discord soundboard mac, gratis discord soundboard macos, afspil lyd gennem mikrofon discord mac, krisp soundboard problem, mac soundboard til discord',
      breadcrumb: 'Discord-soundboard på Mac',
      h1: 'Sådan opsætter du et gratis Discord-soundboard på Mac',
      lead: 'Afspil ubegrænsede egne MP3-, WAV-, FLAC-, M4A- og OGG-lydklip i enhver Discord-talekanal på macOS – med globale genvejstaster, helt uden Nitro-betalingsmur og uden separat BlackHole-opsætning.',
      stepsHeading: 'Trin-for-trin opsætning i Discord',
      steps: [
        {
          title: 'Installer Soundpad og den indbyggede virtuelle mikrofon',
          body: 'Download den nyeste version af Soundpad, flyt Soundpad.app til mappen Programmer, åbn appen, og klik på Installer i banneret for den virtuelle mikrofon. macOS beder om din adgangskode én gang for at registrere Soundpad Virtual Mic.',
        },
        {
          title: 'Vælg din rigtige mikrofon i Soundpad',
          body: 'Åbn indstillingerne i Soundpad, bekræft at din fysiske mikrofon (MacBook-mikrofon, USB-mikrofon eller headset) er valgt til mikrofongennemgang, og vælg dine hovedtelefoner eller højttalere til lokal afspilning.',
        },
        {
          title: 'Skift inputenhed i Discord',
          body: 'Åbn Brugerindstillinger → Stemme og video i Discord, og sæt Inputenhed til Soundpad Virtual Mic. Lad Outputenhed blive på dine normale hovedtelefoner eller højttalere.',
        },
        {
          title: 'Slå Krisp-støjreduktion fra',
          body: 'Rul ned til Stemmebehandling, og skift Støjreduktion fra Krisp til Ingen. Krisp er trænet til kun at bevare menneskelig tale og klipper aggressivt musik, lufthorn og meme-klip væk.',
        },
        {
          title: 'Juster inputfølsomheden om nødvendigt',
          body: 'Hvis stille lydklip ikke åbner talegaten, skal du slå Bestem inputfølsomhed automatisk fra i Discord og sænke skyderen en smule, eller bruge Tryk for at tale (Push-to-Talk).',
        },
      ],
      tipLabel: 'Tip til hovedtelefonbrugere:',
      tipBody:
        'Soundpad adskiller automatisk højttalerlydstyrken og den virtuelle mikrofons lydstyrke, så du kan holde lyden behagelig i dine egne ører, mens du sender klar og ensartet lyd til Discord.',
      clipsHeading: 'Brug af YouTube-klip og lokale lydfiler',
      clipsBody:
        'Med Soundpad kan du trække lokale filer ind, importere hele mapper eller indsætte et link fra YouTube, SoundCloud, TikTok eller andre sider understøttet af yt-dlp for at gemme klip direkte i biblioteket. Brug den indbyggede trimmer til at skære introer eller stilhed væk uden at ændre originalfilen, før du tildeler en genvejstast.',
      troubleHeading: 'Fejlfinding til Discord-soundboard',
      troubleHeaders: ['Symptom', 'Sandsynlig årsag', 'Løsning'],
      troubleRows: [
        [
          'Lyde er tavse eller hakkende for vennerne',
          'Discord Krisp bortfiltrerer lyd, der ikke er tale',
          'Sæt Stemme og video → Støjreduktion til Ingen',
        ],
        [
          'Venner hører lydeffekter, men ikke din stemme',
          'Mikrofonmixet er slået fra eller forkert fysisk mikrofon er valgt',
          'Tjek mikrofonikonet på Soundpads afspilningslinje og vælg din fysiske mikrofon i indstillingerne',
        ],
        [
          'Genvejstaster virker ikke inde i spil',
          'Tilladelse til Tilgængelighed er ikke givet',
          'Aktiver Soundpad i Systemindstillinger → Anonymitet & sikkerhed → Tilgængelighed',
        ],
        [
          'Virtuel mikrofon mangler i Discord',
          'CoreAudio er ikke opdateret eller driveren er ikke installeret',
          'Installer driveren fra Soundpads indstillinger, og genstart derefter Discord',
        ],
      ],
      faqHeading: 'Ofte stillede spørgsmål',
      faqs: [
        {
          q: 'Hvorfor klipper Discord lyden fra mit soundboard?',
          a: 'Discord aktiverer Krisp-støjreduktion som standard, hvilket opfatter musik, memes og lydeffekter som baggrundsstøj og filtrerer dem væk. Åbn Discord → Brugerindstillinger → Stemme og video og sæt Støjreduktion til Ingen.',
        },
        {
          q: 'Hører mine venner min stemme dobbelt, når jeg bruger Soundpad på Discord?',
          a: 'Nej. Soundpad mixer din rigtige mikrofon og lydeffekter til ét samlet Soundpad Virtual Mic-signal og holder den virtuelle enhed væk fra dine egne hovedtelefoner, så ekko og dobbelt stemme undgås.',
        },
        {
          q: 'Virker globale genvejstaster, mens man spiller i fuld skærm på Mac?',
          a: 'Ja. Når du har givet tilladelse under macOS Systemindstillinger → Anonymitet & sikkerhed → Tilgængelighed, udløser dine genveje lydklip, selv når Discord eller et spil er i fokus.',
        },
        {
          q: 'Kan jeg bruge Soundpad på Discord uden at købe Nitro?',
          a: 'Ja. Soundpad sender lydene direkte gennem din virtuelle mikrofon, så du kan afspille ubegrænsede egne MP3-, WAV-, FLAC-, M4A- og OGG-klip i alle talekanaler og direkte opkald uden Discord Nitro-grænser.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuel mikrofon på Mac: Soundpad Virtual Mic vs. BlackHole',
      metaDescription:
        'Afspil lyd gennem din mikrofon på macOS uden Audio MIDI Setup eller betalte Loopback-licenser. Læs hvordan Soundpad Virtual Mic fungerer sammen med BlackHole.',
      keywords:
        'virtuel mikrofon mac, afspil lyd gennem mikrofon mac, soundpad virtual mic, blackhole alternativ soundboard mac, macos virtuel mikrofon discord zoom',
      breadcrumb: 'Virtuel mikrofon på Mac',
      h1: 'Virtuel mikrofon på Mac: Indbygget routing vs. BlackHole',
      lead: 'macOS leveres ikke med en indbygget virtuel mikrofon til at sende lydeffekter ind i talechat. Her kan du se, hvordan Soundpads medfølgende CoreAudio-driver løser opgaven med ét klik – uden at ødelægge lydstyrketasterne i macOS eller skabe konflikt med BlackHole.',
      articleHeadline: 'Virtuel mikrofon på Mac til soundboards: Soundpad Virtual Mic vs. BlackHole',
      howHeading: 'Sådan dirigerer Soundpad lyd på macOS',
      howIntro:
        'Når du afspiller et lydklip i Soundpad, afkoder Rust-lydmotoren filen i realtid og sender to uafhængige lydstrømme:',
      howBullets: [
        {
          label: 'Lokal medhørsstrøm:',
          body: 'afspilles i dine valgte hovedtelefoner eller højttalere (du hører kun lydklippet, aldrig din egen stemme).',
        },
        {
          label: 'Virtuel mikrofonstrøm:',
          body: 'mixer din fysiske mikrofon med de aktive soundboard-klip og sender det samlede signal ind i Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Alle taleapps – Discord, Zoom, Microsoft Teams, Slack-huddles, FaceTime, OBS eller macOS-spil – ser Soundpad Virtual Mic som en almindelig systemmikrofon.',
      compareHeading: 'Soundpad Virtual Mic vs. BlackHole vs. Loopback',
      compareHeaders: ['Funktion', 'Soundpad Virtual Mic', 'BlackHole (manuelt)', 'Loopback'],
      compareRows: [
        ['Pris', 'Gratis (MIT)', 'Gratis (GPL)', 'Betalt ($99+)'],
        ['Kræver Audio MIDI Setup', 'Nej — installation med 1 klik', 'Ja (Multi-Output + Aggregate)', 'Nej'],
        ['macOS-lydstyrketaster virker stadig', 'Ja', 'Deaktiveret på Multi-Output Device', 'Ja'],
        ['Indbygget soundboard + globale genveje', 'Ja', 'Nej (kun routing-driver)', 'Nej (kun routing-app)'],
        ['Fungerer side om side med BlackHole', 'Ja', '—', 'Ja'],
      ],
      ossHeading: 'Bygget på open source-fundament',
      ossBody:
        'Soundpad Virtual Mic er baseret på BlackHole fra Existential Audio og kompileret med sin egen unikke driver-identifikator, så den aldrig støder sammen med en eksisterende BlackHole-installation. Alt kører lokalt på din Mac uden cloudtjenester, uden telemetri og med minimalt CPU-forbrug.',
      faqHeading: 'Ofte stillede spørgsmål',
      faqs: [
        {
          q: 'Skal jeg installere BlackHole separat for at bruge Soundpad på Mac?',
          a: 'Nej. Soundpad medbringer sin egen dedikerede CoreAudio-driver kaldet Soundpad Virtual Mic, som installeres med ét klik direkte inde i appen.',
        },
        {
          q: 'Skaber Soundpad Virtual Mic konflikt med BlackHole 2ch eller Loopback?',
          a: 'Nej. Soundpad Virtual Mic bruger sin egen unikke driver-bundle-identifikator og sit eget enhedsnavn, så det kører gnidningsfrit side om side med BlackHole, Loopback eller Rogue Amoeba-enheder.',
        },
        {
          q: 'Hvorfor er en dedikeret soundboard-mikrofon nemmere end Multi-Output Devices?',
          a: 'Med ren BlackHole skal du normalt opsætte Aggregate Devices og Multi-Output Devices i Audio MIDI Setup, hvilket deaktiverer macOS-lydstyrketasterne og nemt skaber feedback-loops. Soundpad mixer din rigtige mikrofon og dine klip direkte i Rust med separate lydstyrkekontroller.',
        },
        {
          q: 'Hvordan afinstallerer jeg Soundpad Virtual Mic?',
          a: 'Du kan fjerne driveren direkte fra Soundpads indstillinger eller slette /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver og genstarte coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad-alternativ til Mac — Gratis, native og open source soundboard',
      metaDescription:
        'Leder du efter Soundpad til Mac? Soundpad til Mac er et gratis, open source og native macOS-soundboard med indbygget virtuel mikrofon, globale genveje, playlister og YouTube-import.',
      keywords:
        'soundpad alternativ mac, soundpad til mac, soundpad macos gratis, bedste soundboard til mac, windows soundpad mac alternativ',
      breadcrumb: 'Soundpad-alternativ til Mac',
      h1: 'Det gratis native Soundpad-alternativ til Mac',
      lead: 'Windows-brugere har længe brugt Soundpad til at udløse lydeffekter i talechat, men Soundpad på Steam udkom aldrig til macOS. Soundpad til Mac giver dig den samme lynhurtige arbejdsgang direkte på Apple silicon og Intel – helt gratis.',
      articleHeadline: 'Bedste gratis Soundpad-alternativ til Mac (native macOS-soundboard)',
      whyHeading: 'Derfor føler brugere fra Windows Soundpad sig hjemme med det samme',
      whyBullets: [
        {
          label: 'Ingen eksterne lydrouting-apps:',
          body: 'driveren til den virtuelle mikrofon installeres med ét klik direkte i Soundpad.',
        },
        {
          label: 'Globale genvejstaster overalt:',
          body: 'tryk på en genvej inde i spil, Discord, Zoom eller Microsoft Teams for at afspille ethvert klip øjeblikkeligt.',
        },
        {
          label: 'Både du og dine venner hører lyden:',
          body: 'separat lydstyrke for højttalere og virtuel mikrofon gør det let at tilpasse niveauet uden at sprænge nogens ører.',
        },
        {
          label: 'Playlister, ikon- og listevisning samt lynhurtig søgning:',
          body: 'organiser meme-pakker, bordrollespilseffekter eller stream-stingers som i en rigtig Mac-app.',
        },
        {
          label: 'Ikke-destruktiv trimning og lydstyrke pr. klip:',
          body: 'skær introer væk eller afbalancer høje klip uden at ændre de originale lydfiler.',
        },
        {
          label: 'Import fra filer eller URL’er:',
          body: 'understøtter MP3, WAV, FLAC, M4A, OGG, AIFF, Opus og direkte links via yt-dlp.',
        },
      ],
      compareHeading: 'Sådan klarer Soundpad til Mac sig i sammenligning',
      compareHeaders: ['Funktion', 'Soundpad til Mac', 'Windows Soundpad (Steam)', 'Web- / Nitro-soundboards'],
      compareRows: [
        ['Kører native på macOS', 'Ja (Apple silicon & Intel)', 'Nej (kun Windows)', 'Kun browser / Discord'],
        ['Pris og klipgrænse', 'Gratis, ubegrænsede klip', 'Betalt (demogrænse på 10 lyde)', 'Abonnement / begrænsede pladser'],
        ['Virker i Zoom, Microsoft Teams, Slack og spil', 'Ja (systemomfattende virtuel mic)', 'Ja (Windows)', 'Nej (kun én app)'],
        ['Open source og offline', 'Ja (MIT)', 'Lukket kildekode', 'Cloud-hostet'],
        ['Grænsefladesprog', '40 sprog', '~20 sprog', 'Varierer'],
      ],
      faqHeading: 'Ofte stillede spørgsmål',
      faqs: [
        {
          q: 'Findes Steam Soundpad til Mac?',
          a: 'Nej. Leppsoft Soundpad på Steam fungerer kun på Windows, fordi det bygger på Windows WASAPI-lydkroge. Soundpad til Mac er en uafhængig, gratis open source macOS-app bygget specifikt til CoreAudio.',
        },
        {
          q: 'Har Soundpad til Mac en lydgrænse eller et prøveversions-vandmærke?',
          a: 'Nej. Soundpad til Mac er helt gratis under MIT-licensen – ingen grænse på 10 lyde, intet abonnement, ingen konto og ingen reklamer.',
        },
        {
          q: 'Kan jeg afspille flere overlappende lyde på samme tid?',
          a: 'Ja. Du kan i indstillingerne skifte mellem at erstatte det nuværende klip eller afspille flere overlappende klip samtidigt.',
        },
        {
          q: 'Hvilke macOS-apps fungerer med Soundpad til Mac?',
          a: 'Alle apps, hvor du kan vælge mikrofoninput: Discord, Zoom, Microsoft Teams, Slack, Google Meet (i Safari/Chrome/Firefox), FaceTime, OBS Studio og macOS-spil.',
        },
      ],
    },
  },

  fi: {
    ui: {
      homeBreadcrumb: 'Soundpad Macille',
      downloadCtaPrefix: 'Lataa Soundpad',
      updatedLabel: 'Päivitetty',
      discordMetaSuffix: 'Ilmainen & MIT avoin lähdekoodi · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Natiivi Rust-äänimoottori · Avoimen lähdekoodin CoreAudio HAL -ajuri',
      alternativeMetaSuffix: 'MIT avoin lähdekoodi · Natiivi SwiftUI + Rust',
      relatedHeading: 'Aiheeseen liittyvät oppaat',
      homeCardTitle: 'Soundpad Macille – Etusivu',
      homeCardDesc: 'Täydellinen ominaisuuslista, kuvakaappaukset, 40 kieltä ja suora lataus.',
    },
    cards: {
      discord: {
        title: 'Discord-soundboard Macilla',
        description: 'Vaiheittainen Discord-asennus, Krisp-kohinanvaimennuksen korjaus ja kaksoiskaiun esto.',
      },
      virtualMic: {
        title: 'Sisäänrakennettu virtuaalimikrofoni vs. BlackHole',
        description: 'Miten Soundpad Virtual Mic toimii natiivisti macOS:ssä ja rinnakkain BlackHolen tai Loopbackin kanssa.',
      },
      alternative: {
        title: 'Soundpad-vaihtoehto Macille',
        description: 'Natiivi macOS-vaihtoehto Windowsin Soundpadille yleisillä pikanäppäimillä, soittolistoilla ja ilman maksuja.',
      },
    },
    discord: {
      metaTitle: 'Discord-soundboard Macille — Ilmainen asennusopas (ei Nitroa, ei BlackHolea)',
      metaDescription:
        'Näin otat ilmaisen Discord-soundboardin käyttöön Macilla Soundpadin avulla. Vaiheittainen virtuaalimikrofonin asennus, Krisp-kohinanvaimennuksen korjaus, yleiset pikanäppäimet ja kaiun esto.',
      keywords:
        'discord soundboard mac, ilmainen discord soundboard macos, soita ääntä mikrofonin kautta discord mac, krisp soundboard ongelma, mac soundboard discordiin',
      breadcrumb: 'Discord-soundboard Macilla',
      h1: 'Näin määrität ilmaisen Discord-soundboardin Macille',
      lead: 'Toista rajattomasti omia MP3-, WAV-, FLAC-, M4A- ja OGG-ääniä missä tahansa Discord-puhekanavassa macOS:llä – yleisillä pikanäppäimillä, ilman Nitro-maksumuuria ja ilman erillistä BlackHole-säätöä.',
      stepsHeading: 'Vaiheittainen Discord-asennus',
      steps: [
        {
          title: 'Asenna Soundpad ja sisäänrakennettu virtuaalimikrofoni',
          body: 'Lataa uusin Soundpad-julkaisu, siirrä Soundpad.app Apit-kansioon, käynnistä sovellus ja klikkaa virtuaalimikrofonibannerin Asenna-painiketta. macOS kysyy salasanaasi kerran Soundpad Virtual Mic -ajurin rekisteröimiseksi.',
        },
        {
          title: 'Valitse oikea mikrofonisi Soundpadissa',
          body: 'Avaa Soundpadin asetukset, varmista että fyysinen mikrofonisi (MacBook-mikrofoni, USB-mikrofoni tai kuulokemikrofoni) on valittuna mikrofonin läpivientiin, ja valitse kuulokkeet tai kaiuttimet omaan kuunteluun.',
        },
        {
          title: 'Vaihda Discordin syöttölaite',
          body: 'Avaa Discordissa Käyttäjäasetukset → Ääni ja video ja aseta Syöttölaite-valinnaksi Soundpad Virtual Mic. Jätä Toistolaite tavallisille kuulokkeillesi tai kaiuttimillesi.',
        },
        {
          title: 'Poista Krisp-kohinanvaimennus käytöstä',
          body: 'Vieritä kohtaan Äänen käsittely ja vaihda Kohinanvaimennus asetuksesta Krisp arvoon Ei mitään. Krisp on koulutettu päästämään läpi vain ihmispuhetta, joten se leikkaa aggressiivisesti musiikin, sumutorvet ja meemiklipit.',
        },
        {
          title: 'Säädä syötteen herkkyyttä tarvittaessa',
          body: 'Jos hiljaiset ääniklipit eivät avaa ääniporttia, poista Discordissa käytöstä Määritä syötteen herkkyys automaattisesti ja laske liukusäädintä hieman tai käytä Puhenäppäin-tilaa (Push-to-Talk).',
        },
      ],
      tipLabel: 'Vinkki kuulokkeiden käyttäjille:',
      tipBody:
        'Soundpad erottaa automaattisesti kaiuttimen ja virtuaalimikrofonin äänenvoimakkuuden, joten voit pitää klippien äänen miellyttävänä omissa korvissasi samalla kun lähetät selkeää ja tasaista ääntä Discordiin.',
      clipsHeading: 'YouTube-klippien ja paikallisten äänitiedostojen käyttö',
      clipsBody:
        'Soundpadiin voit vetää paikallisia tiedostoja, tuoda kokonaisia kansioita tai liittää linkin YouTubesta, SoundCloudista, TikTokista tai muista yt-dlp:n tukemista palveluista tallentaaksesi klipit suoraan kirjastoosi. Sisäänrakennetulla leikkurilla voit poistaa introt tai hiljaiset kohdat alkuperäistä tiedostoa muuttamatta ennen pikanäppäimen määrittämistä.',
      troubleHeading: 'Discord-soundboardin vianmääritys',
      troubleHeaders: ['Oire', 'Todennäköinen syy', 'Ratkaisu'],
      troubleRows: [
        [
          'Äänet eivät kuulu kavereille tai pätkivät',
          'Discord Krisp suodattaa ei-puheäänet pois',
          'Aseta Ääni ja video → Kohinanvaimennus tilaan Ei mitään',
        ],
        [
          'Kaverit kuulevat ääniefektit, mutta eivät ääntäsi',
          'Mikrofonimiksaus mykistetty tai väärä fyysinen mikrofoni valittu',
          'Tarkista mikrofonikuvake Soundpadin toistopalkista ja valitse oikea mikrofoni asetuksista',
        ],
        [
          'Pikanäppäimet eivät toimi pelien sisällä',
          'Käyttöapu-lupaa ei ole myönnetty',
          'Ota Soundpad käyttöön polussa Järjestelmäasetukset → Tietosuoja ja suojaus → Käyttöapu',
        ],
        [
          'Virtuaalimikrofoni ei näy Discordissa',
          'CoreAudio ei ole päivittynyt tai ajuria ei ole asennettu',
          'Asenna ajuri Soundpadin asetuksista ja käynnistä Discord uudelleen',
        ],
      ],
      faqHeading: 'Usein kysytyt kysymykset',
      faqs: [
        {
          q: 'Miksi Discord katkaisee soundboardini äänet?',
          a: 'Discord ottaa Krisp-kohinanvaimennuksen oletuksena käyttöön, jolloin se tulkitsee musiikin, meemit ja ääniefektit taustameluksi ja suodattaa ne pois. Avaa Discord → Käyttäjäasetukset → Ääni ja video ja aseta Kohinanvaimennus tilaan Ei mitään.',
        },
        {
          q: 'Kuulevatko kaverini ääneni kahteen kertaan, kun käytän Soundpadia Discordissa?',
          a: 'Eivät. Soundpad miksaa oikean mikrofonisi ja ääniefektit yhdeksi Soundpad Virtual Mic -syötteeksi ja pitää virtuaalilaitteen poissa paikallisesta kuulokelähdöstäsi, mikä estää kaiun ja kaksoisäänen.',
        },
        {
          q: 'Toimivatko yleiset pikanäppäimet koko näytön peleissä Macilla?',
          a: 'Kyllä. Kun olet myöntänyt Käyttöapu-oikeuden polussa Järjestelmäasetukset → Tietosuoja ja suojaus → Käyttöapu, pikanäppäimesi käynnistävät äänet silloinkin kun Discord tai peli on aktiivisena.',
        },
        {
          q: 'Voinko käyttää Soundpadia Discordissa ostamatta Nitroa?',
          a: 'Kyllä. Soundpad lähettää äänet suoraan virtuaalimikrofonisi kautta, joten voit toistaa rajattomasti omia MP3-, WAV-, FLAC-, M4A- ja OGG-klippejä kaikilla puhekanavilla ja yksityispuheluissa ilman Discord Nitro -rajoituksia.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuaalimikrofoni Macilla: Soundpad Virtual Mic vs. BlackHole',
      metaDescription:
        'Toista ääniä mikrofonin kautta macOS:ssä ilman Audio MIDI Setup -säätöä tai maksullista Loopback-lisenssiä. Katso miten Soundpad Virtual Mic toimii yhdessä BlackHolen kanssa.',
      keywords:
        'virtuaalimikrofoni mac, toista ääntä mikrofonin kautta mac, soundpad virtual mic, blackhole vaihtoehto soundboard mac, macos virtuaalimikrofoni discord zoom',
      breadcrumb: 'Virtuaalimikrofoni Macilla',
      h1: 'Virtuaalimikrofoni Macilla: Sisäänrakennettu reititys vs. BlackHole',
      lead: 'macOS:ssä ei ole valmiina virtuaalimikrofonia ääniefektien syöttämiseen puhekeskusteluihin. Näin Soundpadin mukana tuleva CoreAudio-ajuri ratkaisee ongelman yhdellä klikkauksella – rikkomatta macOS:n äänenvoimakkuusnäppäimiä tai aiheuttamatta ristiriitaa BlackHolen kanssa.',
      articleHeadline: 'Virtuaalimikrofoni Macin soundboardeille: Soundpad Virtual Mic vs. BlackHole',
      howHeading: 'Miten Soundpad reitittää ääntä macOS:ssä',
      howIntro:
        'Kun toistat ääniklipin Soundpadissa, Rust-äänimoottori purkaa tiedoston reaaliajassa ja lähettää kaksi erillistä äänivirtaa:',
      howBullets: [
        {
          label: 'Paikallinen kuunteluvirta:',
          body: 'toistetaan valitsemiisi kuulokkeisiin tai kaiuttimiin (kuulet vain ääniklipin, et koskaan omaa ääntäsi).',
        },
        {
          label: 'Virtuaalimikrofonin virta:',
          body: 'miksaa fyysisen mikrofonisi aktiivisiin soundboard-klippeihin ja kirjoittaa yhdistetyn signaalin Soundpad Virtual Mic -laitteeseen.',
        },
      ],
      howOutro:
        'Jokainen puhesovellus – Discord, Zoom, Microsoft Teams, Slack-pikapalaverit, FaceTime, OBS ja macOS-pelit – tunnistaa Soundpad Virtual Micin tavallisena järjestelmämikrofonina.',
      compareHeading: 'Soundpad Virtual Mic vs. BlackHole vs. Loopback',
      compareHeaders: ['Ominaisuus', 'Soundpad Virtual Mic', 'BlackHole (manuaalinen)', 'Loopback'],
      compareRows: [
        ['Hinta', 'Ilmainen (MIT)', 'Ilmainen (GPL)', 'Maksullinen ($99+)'],
        ['Vaatii Audio MIDI Setupin', 'Ei — 1 klikkauksen asennus', 'Kyllä (Multi-Output + Aggregate)', 'Ei'],
        ['macOS:n äänenvoimakkuusnäppäimet toimivat', 'Kyllä', 'Pois käytöstä Multi-Output-laitteella', 'Kyllä'],
        ['Sisäänrakennettu soundboard + pikanäppäimet', 'Kyllä', 'Ei (vain reititysajuri)', 'Ei (vain reitityssovellus)'],
        ['Toimii yhdessä BlackHolen kanssa', 'Kyllä', '—', 'Kyllä'],
      ],
      ossHeading: 'Rakennettu avoimen lähdekoodin pohjalle',
      ossBody:
        'Soundpad Virtual Mic pohjautuu Existential Audion BlackHoleen ja on käännetty omalla ajuritunnisteellaan, joten se ei koskaan törmää olemassa olevaan BlackHole-asennukseen. Kaikki toimii paikallisesti Macillasi ilman pilvipalveluita, ilman telemetriaa ja minimaalisella suoritinkuormalla.',
      faqHeading: 'Usein kysytyt kysymykset',
      faqs: [
        {
          q: 'Pitääkö minun asentaa BlackHole erikseen käyttääkseni Soundpadia Macilla?',
          a: 'Ei tarvitse. Soundpad sisältää oman omistetun CoreAudio-ajurin nimeltä Soundpad Virtual Mic, joka asennetaan yhdellä klikkauksella suoraan sovelluksesta.',
        },
        {
          q: 'Aiheuttaako Soundpad Virtual Mic ristiriitoja BlackHole 2ch:n tai Loopbackin kanssa?',
          a: 'Ei. Soundpad Virtual Mic käyttää omaa yksilöllistä ajuritunnistetta ja laitenimeä, joten se toimii saumattomasti rinnakkain BlackHolen, Loopbackin ja Rogue Amoeban laitteiden kanssa.',
        },
        {
          q: 'Miksi soundboardille tehty virtuaalimikrofoni on helpompi kuin Multi-Output-laitteet?',
          a: 'Pelkän BlackHolen kanssa joudut yleensä määrittämään Aggregate- ja Multi-Output-laitteita Audio MIDI Setupissa, mikä poistaa macOS:n äänenvoimakkuusnäppäimet käytöstä ja aiheuttaa helposti kiertoa. Soundpad reitittää oikean mikrofonisi ja ääniklipit suoraan Rustissa erillisillä kuuntelu- ja mikrofonivoimakkuuden säätimillä.',
        },
        {
          q: 'Miten poistan Soundpad Virtual Micin asennuksen?',
          a: 'Voit poistaa ajurin suoraan Soundpadin asetuksista tai poistaa hakemiston /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver ja käynnistää coreaudiod-prosessin uudelleen.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad-vaihtoehto Macille — Ilmainen, natiivi ja avoimen lähdekoodin soundboard',
      metaDescription:
        'Etsitkö Soundpadia Macille? Soundpad Macille on ilmainen, avoimen lähdekoodin natiivi macOS-soundboard, jossa on sisäänrakennettu virtuaalimikrofoni, yleiset pikanäppäimet, soittolistat ja YouTube-tuonti.',
      keywords:
        'soundpad vaihtoehto mac, soundpad macille, soundpad macos ilmainen, paras soundboard macille, windows soundpad vastine mac',
      breadcrumb: 'Soundpad-vaihtoehto Macille',
      h1: 'Ilmainen natiivi Soundpad-vaihtoehto Macille',
      lead: 'Windows-käyttäjät ovat luottaneet Soundpadiin ääniefektien toistamisessa puhekeskusteluissa jo vuosia, mutta Steamin Soundpadia ei koskaan julkaistu macOS:lle. Soundpad Macille tuo saman nopean työnkulun natiivisti Apple silicon- ja Intel-Maceille – ilmaiseksi.',
      articleHeadline: 'Paras ilmainen Soundpad-vaihtoehto Macille (natiivi macOS-soundboard)',
      whyHeading: 'Miksi Windows Soundpadista siirtyvät tuntevat olonsa kotoisaksi',
      whyBullets: [
        {
          label: 'Ei ulkoisia äänenreitityssovelluksia:',
          body: 'virtuaalimikrofonin ajuri asentuu yhdellä klikkauksella suoraan Soundpadista.',
        },
        {
          label: 'Yleiset pikanäppäimet kaikkialla:',
          body: 'paina pikanäppäintä pelien, Discordin, Zoomin tai Microsoft Teamsin sisällä käynnistääksesi minkä tahansa klipin heti.',
        },
        {
          label: 'Sekä sinä että kaverisi kuulette äänen:',
          body: 'erilliset kaiutin- ja virtuaalimikrofonivoimakkuudet antavat säätää toiston sopivaksi kenenkään korvia rasittamatta.',
        },
        {
          label: 'Soittolistat, kuvake- ja listanäkymä sekä välitön haku:',
          body: 'järjestä meemipaketit, pöytäroolipeliefektit tai striimiäänet aidon Mac-sovelluksen tapaan.',
        },
        {
          label: 'Tuhoamaton rajaus ja klippikohtainen äänenvoimakkuus:',
          body: 'leikkaa introt tai tasapainota liian kovat klipit muokkaamatta alkuperäisiä äänitiedostoja.',
        },
        {
          label: 'Tuonti tiedostoista tai URL-osoitteista:',
          body: 'tukee muotoja MP3, WAV, FLAC, M4A, OGG, AIFF, Opus sekä suoria linkkejä yt-dlp:n kautta.',
        },
      ],
      compareHeading: 'Miten Soundpad Macille vertautuu muihin',
      compareHeaders: ['Ominaisuus', 'Soundpad Macille', 'Windows Soundpad (Steam)', 'Verkko- / Nitro-soundboardit'],
      compareRows: [
        ['Toimii natiivisti macOS:ssä', 'Kyllä (Apple silicon & Intel)', 'Ei (vain Windows)', 'Vain selain / Discord'],
        ['Hinta ja klippien määrä', 'Ilmainen, rajattomasti klippejä', 'Maksullinen (10 äänen demoraja)', 'Tilaus / paikkamäärärajat'],
        ['Toimii Zoomissa, Microsoft Teamsissa, Slackissa ja peleissä', 'Kyllä (järjestelmän virtuaalimikrofoni)', 'Kyllä (Windows)', 'Ei (vain yksi sovellus)'],
        ['Avoin lähdekoodi ja offline-käyttö', 'Kyllä (MIT)', 'Suljettu lähdekoodi', 'Pilvipalvelu'],
        ['Käyttöliittymäkielet', '40 kieltä', '~20 kieltä', 'Vaihtelee'],
      ],
      faqHeading: 'Usein kysytyt kysymykset',
      faqs: [
        {
          q: 'Onko Steamin Soundpad saatavilla Macille?',
          a: 'Ei. Steamin Leppsoft Soundpad toimii vain Windowsissa, koska se käyttää Windowsin WASAPI-äänikoukkuja. Soundpad Macille on itsenäinen, ilmainen avoimen lähdekoodin macOS-sovellus, joka on rakennettu erityisesti CoreAudion ympärille.',
        },
        {
          q: 'Onko Soundpad Macille -sovelluksessa äänirajoitusta tai kokeiluvesileimaa?',
          a: 'Ei. Soundpad Macille on täysin ilmainen MIT-lisenssillä – ei 10 äänen demorajaa, ei tilausta, ei tiliä eikä mainoksia.',
        },
        {
          q: 'Voinko toistaa useita päällekkäisiä ääniä samaan aikaan?',
          a: 'Kyllä. Voit vaihtaa asetuksista joko nykyisen klipin korvaamisen tai useiden päällekkäisten klippien samanaikaisen toiston välillä.',
        },
        {
          q: 'Mitkä macOS-sovellukset toimivat Soundpad Macille -sovelluksen kanssa?',
          a: 'Kaikki sovellukset, joissa voi valita mikrofonitulon: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safarissa/Chromessa/Firefoxissa), FaceTime, OBS Studio ja macOS-pelit.',
        },
      ],
    },
  },

  hu: {
    ui: {
      homeBreadcrumb: 'Soundpad Macre',
      downloadCtaPrefix: 'Soundpad letöltése',
      updatedLabel: 'Frissítve',
      discordMetaSuffix: 'Ingyenes & MIT nyílt forráskódú · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Natív Rust hangmotor · Nyílt forráskódú CoreAudio HAL meghajtó',
      alternativeMetaSuffix: 'MIT nyílt forráskódú · Natív SwiftUI + Rust',
      relatedHeading: 'Kapcsolódó útmutatók',
      homeCardTitle: 'Soundpad Macre – Főoldal',
      homeCardDesc: 'Teljes funkciólista, képernyőképek, 40 nyelv és közvetlen letöltés.',
    },
    cards: {
      discord: {
        title: 'Discord soundboard Macen',
        description: 'Lépésről lépésre Discord beállítás, Krisp zajszűrés javítása és kettős visszhang megelőzése.',
      },
      virtualMic: {
        title: 'Beépített virtuális mikrofon vs. BlackHole',
        description: 'Hogyan működik natívan a Soundpad Virtual Mic macOS-en, és hogyan fér meg a BlackHole vagy Loopback mellett.',
      },
      alternative: {
        title: 'Soundpad alternatíva Macre',
        description: 'Natív macOS alternatíva a Windows Soundpad helyett globális gyorsbillentyűkkel, lejátszási listákkal, teljesen ingyen.',
      },
    },
    discord: {
      metaTitle: 'Discord soundboard Macre — Ingyenes beállítási útmutató (Nitro és BlackHole nélkül)',
      metaDescription:
        'Így állíthatsz be ingyenes Discord soundboardot Macen a Soundpad segítségével. Lépésről lépésre virtuális mikrofon beállítás, Krisp zajszűrés javítás, globális gyorsbillentyűk és visszhang elleni tippek.',
      keywords:
        'discord soundboard mac, ingyenes discord soundboard macos, hang lejátszása mikrofonon keresztül discord mac, krisp soundboard javítás, soundpad mac discord',
      breadcrumb: 'Discord soundboard Macen',
      h1: 'Ingyenes Discord soundboard beállítása Macen',
      lead: 'Játssz le korlátlan számú saját MP3, WAV, FLAC, M4A és OGG hangklipet bármelyik Discord hangcsatornában macOS-en – globális gyorsbillentyűkkel, Nitro előfizetés és külön BlackHole beállítás nélkül.',
      stepsHeading: 'Discord beállítás lépésről lépésre',
      steps: [
        {
          title: 'Telepítsd a Soundpadet és a beépített virtuális mikrofont',
          body: 'Töltsd le a legfrissebb Soundpad kiadást, húzd a Soundpad.app fájlt az Alkalmazások mappába, indítsd el, majd kattints a Telepítés gombra a virtuális mikrofon sávján. A macOS egyszer kéri el a jelszavad a Soundpad Virtual Mic regisztrálásához.',
        },
        {
          title: 'Válaszd ki a valódi mikrofonodat a Soundpadben',
          body: 'Nyisd meg a Soundpad beállításait, ellenőrizd, hogy a fizikai mikrofonod (MacBook mikrofon, USB mikrofon vagy headset) van-e kiválasztva a mikrofon-átvezetéshez, és add meg a fejhallgatódat vagy hangszóródat a helyi visszahallgatáshoz.',
        },
        {
          title: 'Válts bemeneti eszközt a Discordban',
          body: 'A Discordban nyisd meg a Felhasználói beállítások → Hang és videó menüt, és állítsd a Bemeneti eszköz opciót Soundpad Virtual Mic-re. A Kimeneti eszköz maradjon a szokásos fejhallgatód vagy hangszóród.',
        },
        {
          title: 'Kapcsold ki a Krisp zajszűrést',
          body: 'Görgess le a Hangfeldolgozás részhez, és állítsd a Zajszűrés beállítást Krisp-ről Nincs értékre. A Krisp kizárólag emberi beszédre van tanítva, ezért agresszívan kiszűri a zenét, a dudákat és a mémklipeket.',
        },
        {
          title: 'Szükség esetén állítsd be a bemeneti érzékenységet',
          body: 'Ha a halkabb klipek nem nyitják ki a hangkaput, kapcsold ki a Bemeneti érzékenység automatikus meghatározása opciót a Discordban, és húzd lejjebb a csúszkát, vagy használj Push-to-Talk módot.',
        },
      ],
      tipLabel: 'Tipp fejhallgatóval rendelkezőknek:',
      tipBody:
        'A Soundpad automatikusan külön kezeli a hangszóró és a virtuális mikrofon hangerejét, így a saját füledben kényelmes szinten tarthatod a klipeket, miközben tiszta, egyenletes hangot küldesz a Discordba.',
      clipsHeading: 'YouTube és helyi hangklipek használata',
      clipsBody:
        'A Soundpadbe behúzhatsz helyi fájlokat, importálhatsz teljes mappákat, vagy beilleszthetsz linket YouTube-ról, SoundCloudról, TikTokról és más yt-dlp által támogatott oldalakról, hogy közvetlenül a könyvtáradba mentsd a klipeket. A beépített vágóval roncsolásmentesen levághatod az intrókat és a csendet, mielőtt gyorsbillentyűt rendelsz hozzájuk.',
      troubleHeading: 'Discord soundboard hibaelhárítás',
      troubleHeaders: ['Jelenség', 'Valószínű ok', 'Megoldás'],
      troubleRows: [
        [
          'A barátok nem hallják a hangeffekteket, vagy szaggatnak',
          'A Discord Krisp kiszűri a nem beszéd alapú hangokat',
          'Állítsd a Hang és videó → Zajszűrés opciót Nincs értékre',
        ],
        [
          'A barátok hallják a klipeket, de a hangodat nem',
          'A mikrofonkeverés némítva van vagy rossz fizikai mikrofon van kiválasztva',
          'Ellenőrizd a mikrofon ikont a Soundpad lejátszósávján, és válaszd ki a valódi mikrofonod a Beállításokban',
        ],
        [
          'A gyorsbillentyűk nem működnek játék közben',
          'Nincs megadva a Kisegítő lehetőségek engedély',
          'Engedélyezd a Soundpadet itt: Rendszerbeállítások → Adatvédelem és biztonság → Kisegítő lehetőségek',
        ],
        [
          'Nem látható a virtuális mikrofon a Discordban',
          'A CoreAudio nem frissült vagy nincs telepítve a meghajtó',
          'Telepítsd a meghajtót a Soundpad beállításaiból, majd indítsd újra a Discordot',
        ],
      ],
      faqHeading: 'Gyakran ismételt kérdések',
      faqs: [
        {
          q: 'Miért vágja le a Discord a soundboard hangjait?',
          a: 'A Discord alapértelmezés szerint bekapcsolja a Krisp zajszűrést, amely háttérzajként kezeli és kiszűri a zenét, a mémeket és a hangeffekteket. Nyisd meg a Discord → Felhasználói beállítások → Hang és videó menüt, és állítsd a Zajszűrés opciót Nincs értékre.',
        },
        {
          q: 'Duplán hallják a barátaim a hangomat, ha Soundpadet használok Discordon?',
          a: 'Nem. A Soundpad egyetlen Soundpad Virtual Mic csatornába keveri a valódi mikrofonodat és a hangeffekteket, a virtuális eszközt pedig távol tartja a helyi fejhallgató-kimenetedtől, így elkerülhető a visszhang és a kettős hang.',
        },
        {
          q: 'Működnek a globális gyorsbillentyűk teljes képernyős játékok közben Macen?',
          a: 'Igen. Miután megadtad a jogosultságot a macOS Rendszerbeállítások → Adatvédelem és biztonság → Kisegítő lehetőségek menüpontban, a gyorsbillentyűk akkor is elindítják a hangokat, ha épp a Discord vagy egy játék van előtérben.',
        },
        {
          q: 'Használhatom a Soundpadet Discordon Nitro vásárlása nélkül?',
          a: 'Igen. A Soundpad közvetlenül a virtuális mikrofonodon keresztül küldi a hangokat, így korlátlan számú saját MP3, WAV, FLAC, M4A és OGG klipet játszhatsz le bármelyik hangcsatornában vagy privát hívásban Discord Nitro korlátozások nélkül.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Virtuális mikrofon Macen: Soundpad Virtual Mic vs. BlackHole',
      metaDescription:
        'Játssz le hangokat a mikrofonodon keresztül macOS-en Audio MIDI Setup vagy fizetős Loopback licenc nélkül. Tudj meg többet arról, hogyan működik a Soundpad Virtual Mic a BlackHole mellett.',
      keywords:
        'virtuális mikrofon mac, hang lejátszása mikrofonon keresztül mac, soundpad virtual mic, blackhole alternatíva soundboard mac, macos virtuális mikrofon discord zoom',
      breadcrumb: 'Virtuális mikrofon Macen',
      h1: 'Virtuális mikrofon Macen: Beépített útválasztás vs. BlackHole',
      lead: 'A macOS nem tartalmaz beépített virtuális mikrofont a hangeffektek hangcsevegésbe történő bekeveréséhez. Így oldja meg ezt egyetlen kattintással a Soundpad saját CoreAudio meghajtója – anélkül, hogy elrontaná a macOS hangerőgombjait vagy ütközne a BlackHole-lal.',
      articleHeadline: 'Virtuális mikrofon Mac soundboardokhoz: Soundpad Virtual Mic vs. BlackHole',
      howHeading: 'Hogyan irányítja a hangot a Soundpad macOS-en',
      howIntro:
        'Amikor lejátszol egy hangklipet a Soundpadben, a Rust hangmotor valós időben dekódolja a fájlt, és két független hangfolyamot küld ki:',
      howBullets: [
        {
          label: 'Helyi visszahallgatási folyam:',
          body: 'a kiválasztott fejhallgatódon vagy hangszóródon szólal meg (csak a hangklipet hallod, a saját hangodat soha).',
        },
        {
          label: 'Virtuális mikrofon folyam:',
          body: 'összekeveri a fizikai mikrofonodat az aktív soundboard klipekkel, és a kombinált jelet a Soundpad Virtual Mic eszközbe írja.',
        },
      ],
      howOutro:
        'Minden hangalapú alkalmazás – Discord, Zoom, Microsoft Teams, Slack huddles, FaceTime, OBS vagy macOS játékok – szabványos rendszermikrofonként látja a Soundpad Virtual Mic eszközt.',
      compareHeading: 'Soundpad Virtual Mic vs. BlackHole vs. Loopback',
      compareHeaders: ['Funkció', 'Soundpad Virtual Mic', 'BlackHole (kézi)', 'Loopback'],
      compareRows: [
        ['Ár', 'Ingyenes (MIT)', 'Ingyenes (GPL)', 'Fizetős ($99+)'],
        ['Audio MIDI Setup szükséges', 'Nem — 1 kattintásos telepítés', 'Igen (Multi-Output + Aggregate)', 'Nem'],
        ['A macOS hangerőgombjai működnek', 'Igen', 'Letiltva Multi-Output eszközön', 'Igen'],
        ['Beépített soundboard + gyorsbillentyűk', 'Igen', 'Nem (csak routing meghajtó)', 'Nem (csak routing app)'],
        ['Megfér meglévő BlackHole mellett', 'Igen', '—', 'Igen'],
      ],
      ossHeading: 'Nyílt forráskódú alapokra építve',
      ossBody:
        'A Soundpad Virtual Mic az Existential Audio által készített BlackHole-ra épül, de saját meghajtó-azonosítóval van lefordítva, így soha nem ütközik egy meglévő BlackHole telepítéssel. Minden helyben fut a Maceden, felhőszolgáltatások, telemetria nélkül és minimális CPU-terheléssel.',
      faqHeading: 'Gyakran ismételt kérdések',
      faqs: [
        {
          q: 'Külön kell telepítenem a BlackHole-t a Soundpad használatához Macen?',
          a: 'Nem. A Soundpad saját, dedikált CoreAudio meghajtót tartalmaz Soundpad Virtual Mic néven, amely egyetlen kattintással telepíthető az alkalmazásból.',
        },
        {
          q: 'Ütközik a Soundpad Virtual Mic a BlackHole 2ch-val vagy a Loopbackkel?',
          a: 'Nem. A Soundpad Virtual Mic saját egyedi driver bundle azonosítót és eszköznevet használ, így gond nélkül elfér a BlackHole, a Loopback és a Rogue Amoeba eszközök mellett.',
        },
        {
          q: 'Miért egyszerűbb egy dedikált soundboard virtuális mikrofon, mint a Multi-Output eszközök?',
          a: 'A sima BlackHole esetén jellemzően Aggregate és Multi-Output eszközöket kell konfigurálni az Audio MIDI Setup alkalmazásban, ami letiltja a macOS hangerőgombjait és könnyen gerjedést okoz. A Soundpad közvetlenül Rustban keveri a valódi mikrofonodat és a klipeket, külön helyi és mikrofon hangerőszabályzóval.',
        },
        {
          q: 'Hogyan távolíthatom el a Soundpad Virtual Mic meghajtót?',
          a: 'A meghajtót eltávolíthatod közvetlenül a Soundpad beállításaiból, vagy törölheted a /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver fájlt és újraindíthatod a coreaudiod folyamatot.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Soundpad alternatíva Macre — Ingyenes, natív, nyílt forráskódú soundboard',
      metaDescription:
        'Soundpadet keresel Macre? A Soundpad Macre egy ingyenes, nyílt forráskódú, natív macOS soundboard beépített virtuális mikrofonnal, globális gyorsbillentyűkkel, lejátszási listákkal és YouTube importtal.',
      keywords:
        'soundpad alternatíva mac, soundpad macre, soundpad macos ingyenes, legjobb soundboard macre, windows soundpad mac megfelelő',
      breadcrumb: 'Soundpad alternatíva Macre',
      h1: 'A natív, ingyenes Soundpad alternatíva Macre',
      lead: 'A Windows-felhasználók régóta használják a Soundpadet hangeffektek lejátszására hangcsevegésekben, de a Steames Soundpad soha nem jelent meg macOS-re. A Soundpad Macre ugyanezt az azonnali élményt hozza el natívan Apple silicon és Intel Macekre – teljesen ingyen.',
      articleHeadline: 'A legjobb ingyenes Soundpad alternatíva Macre (natív macOS soundboard)',
      whyHeading: 'Miért érzik magukat otthon a Windows Soundpadről váltók',
      whyBullets: [
        {
          label: 'Nincs szükség külső hangirányító appokra:',
          body: 'a virtuális mikrofon meghajtója egyetlen kattintással telepíthető a Soundpadből.',
        },
        {
          label: 'Globális gyorsbillentyűk mindenhol:',
          body: 'nyomj meg egy billentyűkombinációt játékok, Discord, Zoom vagy Microsoft Teams közben bármelyik klip azonnali lejátszásához.',
        },
        {
          label: 'Te is és a barátaid is halljátok a hangot:',
          body: 'a külön hangszóró- és virtuális mikrofon hangerővel úgy finomhangolhatod a lejátszást, hogy senki füle ne szakadjon le.',
        },
        {
          label: 'Lejátszási listák, ikon- és listanézet, azonnali keresés:',
          body: 'rendszerezd a mémcsomagokat, asztali szerepjátékos effekteket vagy stream hangokat úgy, mint egy igazi Mac alkalmazásban.',
        },
        {
          label: 'Roncsolásmentes vágás és hangonkénti hangerő:',
          body: 'vágd le az intrókat vagy egyenlítsd ki a hangos klipeket az eredeti hangfájlok módosítása nélkül.',
        },
        {
          label: 'Importálás fájlokból vagy URL-ekből:',
          body: 'támogatja az MP3, WAV, FLAC, M4A, OGG, AIFF, Opus formátumokat és a közvetlen linkeket yt-dlp-n keresztül.',
        },
      ],
      compareHeading: 'Miben jobb a Soundpad Macre',
      compareHeaders: ['Képesség', 'Soundpad Macre', 'Windows Soundpad (Steam)', 'Webes / Nitro soundboardok'],
      compareRows: [
        ['Natívan fut macOS-en', 'Igen (Apple silicon & Intel)', 'Nem (csak Windows)', 'Csak böngésző / Discord'],
        ['Ár és klipkorlát', 'Ingyenes, korlátlan klip', 'Fizetős (10 hangos demókorlát)', 'Előfizetés / korlátozott helyek'],
        ['Működik Zoomban, Microsoft Teamsben, Slackben és játékokban', 'Igen (rendszerszintű virtuális mic)', 'Igen (Windows)', 'Nem (csak egy alkalmazás)'],
        ['Nyílt forráskódú és offline', 'Igen (MIT)', 'Zárt forráskódú', 'Felhőalapú'],
        ['Felület nyelvei', '40 nyelv', '~20 nyelv', 'Változó'],
      ],
      faqHeading: 'Gyakran ismételt kérdések',
      faqs: [
        {
          q: 'Elérhető a Steames Soundpad Macre?',
          a: 'Nem. A Steamen található Leppsoft Soundpad csak Windowsra érhető el, mert Windows WASAPI hangkapcsolatokra épül. A Soundpad Macre egy független, ingyenes, nyílt forráskódú macOS alkalmazás, amely kifejezetten a CoreAudio köré készült.',
        },
        {
          q: 'Van a Soundpad Macre verzióban hangkorlát vagy próbaverziós korlátozás?',
          a: 'Nincs. A Soundpad Macre teljesen ingyenes az MIT licenc alatt – nincs 10 hangos demókorlát, nincs előfizetés, nincs fiókregisztráció és nincsenek hirdetések.',
        },
        {
          q: 'Lejátszhatok egyszerre több egymásra fedő hangot is?',
          a: 'Igen. A Beállításokban bármikor válthatsz az aktuális klip lecserélése és több hangklip egyidejű, egymásra rétegzett lejátszása között.',
        },
        {
          q: 'Mely macOS alkalmazásokkal működik a Soundpad Macre?',
          a: 'Minden olyan alkalmazással, ahol kiválasztható a mikrofon bemenet: Discord, Zoom, Microsoft Teams, Slack, Google Meet (Safari/Chrome/Firefox böngészőben), FaceTime, OBS Studio és macOS játékok.',
        },
      ],
    },
  },

  ro: {
    ui: {
      homeBreadcrumb: 'Soundpad pentru Mac',
      downloadCtaPrefix: 'Descarcă Soundpad',
      updatedLabel: 'Actualizat',
      discordMetaSuffix: 'Gratuit & open-source MIT · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Motor audio nativ Rust · Driver CoreAudio HAL open-source',
      alternativeMetaSuffix: 'Open-source MIT · Nativ SwiftUI + Rust',
      relatedHeading: 'Ghiduri similare',
      homeCardTitle: 'Pagina principală Soundpad pentru Mac',
      homeCardDesc: 'Lista completă de funcții, capturi de ecran, 40 de limbi și descărcare directă.',
    },
    cards: {
      discord: {
        title: 'Soundboard Discord pe Mac',
        description: 'Configurare Discord pas cu pas, dezactivarea filtrului Krisp și prevenirea ecoului sau vocii duble.',
      },
      virtualMic: {
        title: 'Microfon virtual integrat vs. BlackHole',
        description: 'Cum funcționează nativ Soundpad Virtual Mic pe macOS și cum coexistă curat cu BlackHole sau Loopback.',
      },
      alternative: {
        title: 'Alternativă Soundpad pentru Mac',
        description: 'Alternativă nativă macOS la Soundpad pentru Windows cu scurtături globale, playlisturi și zero costuri.',
      },
    },
    discord: {
      metaTitle: 'Soundboard Discord pentru Mac — Ghid gratuit de configurare (fără Nitro, fără BlackHole)',
      metaDescription:
        'Cum configurezi un soundboard Discord gratuit pe Mac cu Soundpad. Configurare pas cu pas a microfonului virtual, rezolvarea reducerii de zgomot Krisp, taste rapide globale și prevenirea ecoului.',
      keywords:
        'soundboard discord mac, soundboard gratuit discord macos, redare sunet prin microfon discord mac, rezolvare krisp soundboard, soundpad mac discord',
      breadcrumb: 'Soundboard Discord pe Mac',
      h1: 'Cum configurezi un soundboard Discord gratuit pe Mac',
      lead: 'Redă nelimitat clipuri audio personalizate MP3, WAV, FLAC, M4A și OGG în orice canal vocal Discord pe macOS — cu scurtături globale, fără abonament Nitro și fără configurare separată BlackHole.',
      stepsHeading: 'Configurare Discord pas cu pas',
      steps: [
        {
          title: 'Instalează Soundpad și microfonul virtual integrat',
          body: 'Descarcă cea mai recentă versiune Soundpad, mută Soundpad.app în Aplicații, deschide aplicația și fă clic pe Instalare în bannerul pentru microfonul virtual. macOS îți va cere parola o singură dată pentru a înregistra Soundpad Virtual Mic.',
        },
        {
          title: 'Selectează microfonul tău fizic în Soundpad',
          body: 'Deschide setările Soundpad, confirmă că microfonul tău fizic (microfonul MacBook, un microfon USB sau căștile) este selectat pentru transmiterea vocii și alege căștile sau difuzoarele pentru redarea locală.',
        },
        {
          title: 'Schimbă dispozitivul de intrare în Discord',
          body: 'În Discord, deschide Setări utilizator → Voce și video și setează Dispozitiv de intrare la Soundpad Virtual Mic. Lasă Dispozitiv de ieșire pe căștile sau difuzoarele tale obișnuite.',
        },
        {
          title: 'Dezactivează reducerea zgomotului Krisp',
          body: 'Derulează până la Procesare voce și schimbă Reducere zgomot din Krisp în Fără. Krisp este antrenat să păstreze doar vocea umană și taie agresiv muzica, claxoanele și clipurile meme.',
        },
        {
          title: 'Ajustează sensibilitatea la intrare dacă este nevoie',
          body: 'Dacă clipurile mai încete nu deschid pragul de voce, dezactivează Determină automat sensibilitatea la intrare în Discord și coboară puțin glisorul, sau folosește Apasă pentru a vorbi (Push-to-Talk).',
        },
      ],
      tipLabel: 'Sfat pentru utilizatorii de căști:',
      tipBody:
        'Soundpad separă automat volumul din difuzoare de volumul microfonului virtual, astfel încât poți păstra sunetele la un nivel confortabil în urechile tale în timp ce trimiți un semnal clar și constant către Discord.',
      clipsHeading: 'Folosirea clipurilor de pe YouTube și a fișierelor locale',
      clipsBody:
        'Cu Soundpad poți trage fișiere locale, importa foldere întregi sau lipi un link de pe YouTube, SoundCloud, TikTok ori alte site-uri suportate de yt-dlp pentru a salva clipurile direct în bibliotecă. Folosește editorul integrat pentru a tăia intro-urile sau pauzele de liniște fără a modifica fișierul original, înainte de a atribui o scurtătură.',
      troubleHeading: 'Depanare soundboard Discord',
      troubleHeaders: ['Simptom', 'Cauză probabilă', 'Soluție'],
      troubleRows: [
        [
          'Sunetele nu se aud sau se întrerup pentru prieteni',
          'Discord Krisp filtrează sunetele care nu sunt voce',
          'Setează Voce și video → Reducere zgomot pe Fără',
        ],
        [
          'Prietenii aud efectele sonore, dar nu și vocea ta',
          'Mixul microfonului este pe mute sau este selectat microfonul greșit',
          'Verifică pictograma de microfon din bara de redare Soundpad și selectează microfonul fizic în Setări',
        ],
        [
          'Scurtăturile nu funcționează în jocuri',
          'Permisiunea de Accesibilitate nu a fost acordată',
          'Activează Soundpad în Configurări sistem → Intimitate și securitate → Accesibilitate',
        ],
        [
          'Microfonul virtual lipsește din Discord',
          'CoreAudio nu a fost reîmprospătat sau driverul nu este instalat',
          'Instalează driverul din setările Soundpad, apoi repornește Discord',
        ],
      ],
      faqHeading: 'Întrebări frecvente',
      faqs: [
        {
          q: 'De ce taie Discord sunetele din soundboard-ul meu?',
          a: 'Discord activează implicit reducerea zgomotului Krisp, care tratează muzica, meme-urile și efectele sonore ca zgomot de fundal și le filtrează. Deschide Discord → Setări utilizator → Voce și video și setează Reducere zgomot pe Fără.',
        },
        {
          q: 'Îmi vor auzi prietenii vocea de două ori când folosesc Soundpad pe Discord?',
          a: 'Nu. Soundpad mixează microfonul tău real și efectele sonore într-un singur flux Soundpad Virtual Mic și nu trimite dispozitivul virtual în căștile tale locale, prevenind ecoul și vocea dublă.',
        },
        {
          q: 'Funcționează scurtăturile globale în timp ce mă joc pe tot ecranul pe Mac?',
          a: 'Da. Odată ce acorzi permisiunea în macOS Configurări sistem → Intimitate și securitate → Accesibilitate, tastele rapide declanșează sunetele chiar și când Discord sau un joc este în prim-plan.',
        },
        {
          q: 'Pot folosi Soundpad pe Discord fără să cumpăr Nitro?',
          a: 'Da. Soundpad trimite sunetele direct prin microfonul virtual, astfel încât poți reda nelimitat clipuri personalizate MP3, WAV, FLAC, M4A și OGG în orice canal vocal sau apel privat fără limitele Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Microfon virtual pe Mac: Soundpad Virtual Mic vs. BlackHole',
      metaDescription:
        'Redă sunete prin microfon pe macOS fără Audio MIDI Setup sau licențe plătite Loopback. Află cum funcționează Soundpad Virtual Mic alături de BlackHole.',
      keywords:
        'microfon virtual mac, redare audio prin microfon mac, soundpad virtual mic, alternativa blackhole soundboard mac, microfon virtual macos discord zoom',
      breadcrumb: 'Microfon virtual pe Mac',
      h1: 'Microfon virtual pe Mac: Rutare integrată vs. BlackHole',
      lead: 'macOS nu include un microfon virtual integrat pentru a injecta efecte sonore în apelurile vocale. Iată cum rezolvă acest lucru dintr-un singur clic driverul CoreAudio inclus în Soundpad — fără să strice tastele de volum ale macOS și fără să intre în conflict cu BlackHole.',
      articleHeadline: 'Microfon virtual pe Mac pentru soundboard-uri: Soundpad Virtual Mic vs. BlackHole',
      howHeading: 'Cum rutează Soundpad sunetul pe macOS',
      howIntro:
        'Când redai un clip audio în Soundpad, motorul audio scris în Rust decodează fișierul în timp real și trimite două fluxuri independente:',
      howBullets: [
        {
          label: 'Flux de monitorizare locală:',
          body: 'redat în căștile sau difuzoarele alese de tine (auzi doar clipul audio, niciodată propria voce).',
        },
        {
          label: 'Flux de microfon virtual:',
          body: 'mixează microfonul tău fizic cu clipurile active din soundboard și trimite semnalul combinat către Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Orice aplicație vocală — Discord, Zoom, Microsoft Teams, Slack huddles, FaceTime, OBS sau jocurile de pe macOS — vede Soundpad Virtual Mic ca pe un microfon standard de sistem.',
      compareHeading: 'Soundpad Virtual Mic vs. BlackHole vs. Loopback',
      compareHeaders: ['Funcție', 'Soundpad Virtual Mic', 'BlackHole (manual)', 'Loopback'],
      compareRows: [
        ['Preț', 'Gratuit (MIT)', 'Gratuit (GPL)', 'Cu plată ($99+)'],
        ['Necesită Audio MIDI Setup', 'Nu — instalare cu 1 clic', 'Da (Multi-Output + Aggregate)', 'Nu'],
        ['Tastele hardware de volum macOS funcționează', 'Da', 'Dezactivate pe Multi-Output Device', 'Da'],
        ['Soundboard integrat + scurtături globale', 'Da', 'Nu (doar driver de rutare)', 'Nu (doar aplicație de rutare)'],
        ['Coexistă cu o instalare BlackHole existentă', 'Da', '—', 'Da'],
      ],
      ossHeading: 'Construit pe baze open-source',
      ossBody:
        'Soundpad Virtual Mic este derivat din BlackHole creat de Existential Audio, compilat sub propriul identificator de driver astfel încât să nu se ciocnească niciodată cu o instalare BlackHole existentă. Totul rulează local pe Mac, fără servicii cloud, fără telemetrie și cu un consum minim de CPU.',
      faqHeading: 'Întrebări frecvente',
      faqs: [
        {
          q: 'Trebuie să instalez BlackHole separat pentru a folosi Soundpad pe Mac?',
          a: 'Nu. Soundpad include propriul driver CoreAudio dedicat numit Soundpad Virtual Mic, care se instalează cu un singur clic din aplicație.',
        },
        {
          q: 'Intră Soundpad Virtual Mic în conflict cu BlackHole 2ch sau Loopback?',
          a: 'Nu. Soundpad Virtual Mic folosește propriul identificator unic de pachet și nume de dispozitiv, așa că funcționează curat alături de BlackHole, Loopback sau dispozitive Rogue Amoeba.',
        },
        {
          q: 'De ce este un microfon virtual dedicat mai simplu decât Multi-Output Devices?',
          a: 'Cu BlackHole simplu trebuie de obicei să configurezi Aggregate Devices și Multi-Output Devices în Audio MIDI Setup, ceea ce dezactivează tastele de volum din macOS și poate crea ușor bucle de microfonie. Soundpad mixează microfonul real și clipurile direct în Rust, cu controale separate de volum.',
        },
        {
          q: 'Cum dezinstalez Soundpad Virtual Mic?',
          a: 'Poți elimina driverul direct din setările Soundpad sau poți șterge /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver și reporni coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Alternativă Soundpad pentru Mac — Soundboard gratuit, nativ și open-source',
      metaDescription:
        'Cauți Soundpad pentru Mac? Soundpad pentru Mac este un soundboard nativ macOS gratuit și open-source, cu microfon virtual integrat, scurtături globale, playlisturi și import YouTube.',
      keywords:
        'alternativa soundpad mac, soundpad pentru mac, soundpad macos gratuit, cel mai bun soundboard pentru mac, echivalent windows soundpad mac',
      breadcrumb: 'Alternativă Soundpad pentru Mac',
      h1: 'Alternativa nativă și gratuită la Soundpad pentru Mac',
      lead: 'Utilizatorii Windows se bazează de ani buni pe Soundpad pentru efecte sonore în chat vocal, dar Soundpad de pe Steam nu a fost lansat niciodată pentru macOS. Soundpad pentru Mac aduce același flux instantaneu nativ pe Mac-urile cu Apple silicon și Intel — gratuit.',
      articleHeadline: 'Cea mai bună alternativă gratuită la Soundpad pentru Mac (soundboard nativ macOS)',
      whyHeading: 'De ce utilizatorii veniți de pe Windows Soundpad se simt ca acasă',
      whyBullets: [
        {
          label: 'Zero aplicații externe de rutare audio:',
          body: 'driverul de microfon virtual se instalează dintr-un singur clic direct din Soundpad.',
        },
        {
          label: 'Scurtături globale oriunde:',
          body: 'apasă o combinație de taste din jocuri, Discord, Zoom sau Microsoft Teams pentru a declanșa instant orice clip.',
        },
        {
          label: 'Atât tu, cât și prietenii tăi auziți sunetul:',
          body: 'volumul separat pentru difuzoare și microfonul virtual îți permite să reglezi redarea fără să asurzești pe nimeni.',
        },
        {
          label: 'Playlisturi, vizualizare tip grilă sau listă și căutare instant:',
          body: 'organizează pachete de meme-uri, efecte pentru jocuri de rol sau sunete de stream exact ca într-o aplicație nativă Mac.',
        },
        {
          label: 'Tăiere nedistructivă și volum per sunet:',
          body: 'scurtează intro-urile sau echilibrează clipurile prea tari fără a modifica fișierele audio originale.',
        },
        {
          label: 'Import din fișiere sau linkuri:',
          body: 'acceptă MP3, WAV, FLAC, M4A, OGG, AIFF, Opus și linkuri directe prin yt-dlp.',
        },
      ],
      compareHeading: 'Cum se compară Soundpad pentru Mac',
      compareHeaders: ['Funcționalitate', 'Soundpad pentru Mac', 'Windows Soundpad (Steam)', 'Soundboard-uri Web / Nitro'],
      compareRows: [
        ['Rulează nativ pe macOS', 'Da (Apple silicon & Intel)', 'Nu (doar Windows)', 'Doar browser / Discord'],
        ['Preț și limită de clipuri', 'Gratuit, clipuri nelimitate', 'Cu plată (limită demo 10 sunete)', 'Abonament / sloturi limitate'],
        ['Funcționează în Zoom, Microsoft Teams, Slack și jocuri', 'Da (microfon virtual de sistem)', 'Da (Windows)', 'Nu (o singură aplicație)'],
        ['Open-source și offline', 'Da (MIT)', 'Sursă închisă', 'Găzduit în cloud'],
        ['Limbi de interfață', '40 de limbi', '~20 de limbi', 'Variază'],
      ],
      faqHeading: 'Întrebări frecvente',
      faqs: [
        {
          q: 'Este disponibil Soundpad de pe Steam pentru Mac?',
          a: 'Nu. Leppsoft Soundpad de pe Steam este disponibil doar pentru Windows deoarece se bazează pe hook-uri audio Windows WASAPI. Soundpad pentru Mac este o aplicație macOS independentă, gratuită și open-source, construită special pe CoreAudio.',
        },
        {
          q: 'Are Soundpad pentru Mac o limită de sunete sau restricții de tip trial?',
          a: 'Nu. Soundpad pentru Mac este complet gratuit sub licența MIT — fără limita demo de 10 sunete, fără abonament, fără cont și fără reclame.',
        },
        {
          q: 'Pot reda mai multe sunete suprapuse în același timp?',
          a: 'Da. Din Setări poți alege între a înlocui clipul curent sau a suprapune simultan mai multe clipuri audio.',
        },
        {
          q: 'Ce aplicații macOS funcționează cu Soundpad pentru Mac?',
          a: 'Orice aplicație care îți permite să alegi o intrare de microfon: Discord, Zoom, Microsoft Teams, Slack, Google Meet (în Safari/Chrome/Firefox), FaceTime, OBS Studio și jocuri pentru macOS.',
        },
      ],
    },
  },

  el: {
    ui: {
      homeBreadcrumb: 'Soundpad για Mac',
      downloadCtaPrefix: 'Λήψη Soundpad',
      updatedLabel: 'Ενημερώθηκε',
      discordMetaSuffix: 'Δωρεάν & ανοιχτού κώδικα MIT · Apple silicon & Intel',
      virtualMicMetaSuffix: 'Εγγενής μηχανή ήχου Rust · Πρόγραμμα οδήγησης CoreAudio HAL ανοιχτού κώδικα',
      alternativeMetaSuffix: 'Ανοιχτού κώδικα MIT · Εγγενές SwiftUI + Rust',
      relatedHeading: 'Σχετικοί οδηγοί',
      homeCardTitle: 'Αρχική Soundpad για Mac',
      homeCardDesc: 'Πλήρης λίστα δυνατοτήτων, στιγμιότυπα οθόνης, 40 γλώσσες και άμεση λήψη.',
    },
    cards: {
      discord: {
        title: 'Discord Soundboard σε Mac',
        description: 'Ρύθμιση Discord βήμα προς βήμα, διόρθωση καταστολής θορύβου Krisp και αποφυγή διπλής ηχούς.',
      },
      virtualMic: {
        title: 'Ενσωματωμένο εικονικό μικρόφωνο vs BlackHole',
        description: 'Πώς λειτουργεί εγγενώς το Soundpad Virtual Mic στο macOS και πώς συνυπάρχει καθαρά με BlackHole ή Loopback.',
      },
      alternative: {
        title: 'Εναλλακτική του Soundpad για Mac',
        description: 'Εγγενής εναλλακτική macOS του Soundpad για Windows με καθολικές συντομεύσεις, λίστες αναπαραγωγής και μηδενικό κόστος.',
      },
    },
    discord: {
      metaTitle: 'Discord Soundboard για Mac — Δωρεάν οδηγός ρύθμισης (χωρίς Nitro, χωρίς BlackHole)',
      metaDescription:
        'Πώς να ρυθμίσετε ένα δωρεάν Discord soundboard σε Mac με το Soundpad. Οδηγός βήμα προς βήμα για το εικονικό μικρόφωνο, διόρθωση Krisp, καθολικές συντομεύσεις και αποφυγή ηχούς.',
      keywords:
        'discord soundboard mac, δωρεαν soundboard discord macos, αναπαραγωγη ηχου απο μικροφωνο discord mac, krisp soundboard ρυθμιση, soundpad για mac discord',
      breadcrumb: 'Discord Soundboard σε Mac',
      h1: 'Πώς να ρυθμίσετε ένα δωρεάν Discord Soundboard σε Mac',
      lead: 'Παίξτε απεριόριστα δικά σας αρχεία MP3, WAV, FLAC, M4A και OGG σε οποιοδήποτε φωνητικό κανάλι του Discord στο macOS — με καθολικές συντομεύσεις, χωρίς συνδρομή Nitro και χωρίς ξεχωριστή ρύθμιση BlackHole.',
      stepsHeading: 'Ρύθμιση Discord βήμα προς βήμα',
      steps: [
        {
          title: 'Εγκαταστήστε το Soundpad και το ενσωματωμένο εικονικό μικρόφωνο',
          body: 'Κατεβάστε την πιο πρόσφατη έκδοση του Soundpad, μετακινήστε το Soundpad.app στον φάκελο Εφαρμογές, ανοίξτε το και πατήστε Εγκατάσταση στο πλαίσιο του εικονικού μικροφώνου. Το macOS θα ζητήσει τον κωδικό σας μία φορά για την καταχώριση του Soundpad Virtual Mic.',
        },
        {
          title: 'Επιλέξτε το πραγματικό σας μικρόφωνο μέσα στο Soundpad',
          body: 'Ανοίξτε τις ρυθμίσεις του Soundpad, επιβεβαιώστε ότι έχει επιλεγεί το φυσικό σας μικρόφωνο (μικρόφωνο MacBook, μικρόφωνο USB ή ακουστικά με μικρόφωνο) για διέλευση φωνής και επιλέξτε τα ακουστικά ή τα ηχεία σας για τοπική ακρόαση.',
        },
        {
          title: 'Αλλάξτε τη συσκευή εισόδου στο Discord',
          body: 'Στο Discord, ανοίξτε Ρυθμίσεις χρήστη → Φωνή και βίντεο και ορίστε τη Συσκευή εισόδου σε Soundpad Virtual Mic. Αφήστε τη Συσκευή εξόδου στα κανονικά σας ακουστικά ή ηχεία.',
        },
        {
          title: 'Απενεργοποιήστε την καταστολή θορύβου Krisp',
          body: 'Κάντε κύλιση στην Επεξεργασία φωνής και αλλάξτε την Καταστολή θορύβου από Krisp σε Καμία. Το Krisp είναι εκπαιδευμένο να κρατά μόνο ανθρώπινη ομιλία και κόβει επιθετικά μουσική, κόρνες και meme κλιπ.',
        },
        {
          title: 'Ρυθμίστε την ευαισθησία εισόδου αν χρειάζεται',
          body: 'Εάν τα χαμηλόφωνα κλιπ δεν ανοίγουν το μικρόφωνο, απενεργοποιήστε τον Αυτόματο προσδιορισμό ευαισθησίας εισόδου στο Discord και χαμηλώστε ελαφρώς το ρυθμιστικό ή χρησιμοποιήστε Πάτημα για ομιλία (Push-to-Talk).',
        },
      ],
      tipLabel: 'Συμβουλή για χρήστες ακουστικών:',
      tipBody:
        'Το Soundpad διαχωρίζει αυτόματα την ένταση ηχείων από την ένταση του εικονικού μικροφώνου, ώστε να ακούτε τα κλιπ άνετα στα αυτιά σας ενώ στέλνετε καθαρό και σταθερό ήχο στο Discord.',
      clipsHeading: 'Χρήση κλιπ από YouTube και τοπικών αρχείων ήχου',
      clipsBody:
        'Στο Soundpad μπορείτε να σύρετε τοπικά αρχεία, να εισαγάγετε ολόκληρους φακέλους ή να επικολλήσετε έναν σύνδεσμο από YouTube, SoundCloud, TikTok και άλλες πλατφόρμες που υποστηρίζει το yt-dlp για άμεση αποθήκευση στη βιβλιοθήκη σας. Χρησιμοποιήστε το ενσωματωμένο εργαλείο περικοπής για να κόψετε εισαγωγές ή σιωπές χωρίς να αλλοιώσετε το αρχικό αρχείο πριν ορίσετε συντόμευση.',
      troubleHeading: 'Αντιμετώπιση προβλημάτων Discord soundboard',
      troubleHeaders: ['Σύμπτωμα', 'Πιθανή αιτία', 'Λύση'],
      troubleRows: [
        [
          'Οι ήχοι δεν ακούγονται ή κόβονται στους φίλους σας',
          'Το Discord Krisp φιλτράρει ήχους εκτός ομιλίας',
          'Ορίστε Φωνή και βίντεο → Καταστολή θορύβου σε Καμία',
        ],
        [
          'Οι φίλοι ακούν τα ηχητικά εφέ, αλλά όχι τη φωνή σας',
          'Η μίξη μικροφώνου είναι σε σίγαση ή επιλέχθηκε λάθος μικρόφωνο',
          'Ελέγξτε το εικονίδιο μικροφώνου στη γραμμή αναπαραγωγής του Soundpad και επιλέξτε το φυσικό σας μικρόφωνο στις Ρυθμίσεις',
        ],
        [
          'Οι συντομεύσεις δεν λειτουργούν μέσα σε παιχνίδια',
          'Δεν έχει δοθεί άδεια Προσβασιμότητας',
          'Ενεργοποιήστε το Soundpad στις Ρυθμίσεις συστήματος → Απόρρητο και ασφάλεια → Προσβασιμότητα',
        ],
        [
          'Το εικονικό μικρόφωνο δεν εμφανίζεται στο Discord',
          'Το CoreAudio δεν ανανεώθηκε ή δεν εγκαταστάθηκε το πρόγραμμα οδήγησης',
          'Εγκαταστήστε το πρόγραμμα οδήγησης από τις Ρυθμίσεις του Soundpad και επανεκκινήστε το Discord',
        ],
      ],
      faqHeading: 'Συχνές ερωτήσεις',
      faqs: [
        {
          q: 'Γιατί το Discord κόβει τον ήχο από το soundboard μου;',
          a: 'Το Discord ενεργοποιεί από προεπιλογή την καταστολή θορύβου Krisp, η οποία αντιμετωπίζει τη μουσική, τα memes και τα ηχητικά εφέ ως θόρυβο περιβάλλοντος και τα φιλτράρει. Ανοίξτε Discord → Ρυθμίσεις χρήστη → Φωνή και βίντεο και ορίστε την Καταστολή θορύβου σε Καμία.',
        },
        {
          q: 'Θα ακούν οι φίλοι μου τη φωνή μου διπλή όταν χρησιμοποιώ το Soundpad στο Discord;',
          a: 'Όχι. Το Soundpad μιξάρει το πραγματικό σας μικρόφωνο και τα ηχητικά εφέ σε μία ενιαία ροή Soundpad Virtual Mic και κρατά την εικονική συσκευή εκτός της τοπικής εξόδου των ακουστικών σας, αποτρέποντας την ηχώ και τη διπλή φωνή.',
        },
        {
          q: 'Λειτουργούν οι καθολικές συντομεύσεις ενώ παίζω παιχνίδια σε πλήρη οθόνη σε Mac;',
          a: 'Ναι. Μόλις δώσετε άδεια Προσβασιμότητας στο macOS στις Ρυθμίσεις συστήματος → Απόρρητο και ασφάλεια → Προσβασιμότητα, οι συντομεύσεις σας ενεργοποιούν ήχους ακόμα κι όταν το Discord ή ένα παιχνίδι βρίσκεται στο προσκήνιο.',
        },
        {
          q: 'Μπορώ να χρησιμοποιήσω το Soundpad στο Discord χωρίς να αγοράσω Nitro;',
          a: 'Ναι. Το Soundpad στέλνει τους ήχους απευθείας μέσω του εικονικού μικροφώνου σας, οπότε μπορείτε να παίζετε απεριόριστα δικά σας κλιπ MP3, WAV, FLAC, M4A και OGG σε οποιοδήποτε κανάλι φωνής ή προσωπική κλήση χωρίς περιορισμούς του Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Εικονικό μικρόφωνο σε Mac: Soundpad Virtual Mic vs BlackHole',
      metaDescription:
        'Παίξτε ήχους μέσα από το μικρόφωνό σας στο macOS χωρίς Audio MIDI Setup ή πληρωμένη άδεια Loopback. Δείτε πώς λειτουργεί το Soundpad Virtual Mic παράλληλα με το BlackHole.',
      keywords:
        'εικονικο μικροφωνο mac, αναπαραγωγη ηχου απο μικροφωνο mac, soundpad virtual mic, εναλλακτικη blackhole soundboard mac, macos virtual mic discord zoom',
      breadcrumb: 'Εικονικό μικρόφωνο σε Mac',
      h1: 'Εικονικό μικρόφωνο σε Mac: Ενσωματωμένη δρομολόγηση vs BlackHole',
      lead: 'Το macOS δεν διαθέτει ενσωματωμένο εικονικό μικρόφωνο για εισαγωγή ηχητικών εφέ σε φωνητικές συνομιλίες. Δείτε πώς το συνοδευτικό πρόγραμμα οδήγησης CoreAudio του Soundpad λύνει το πρόβλημα με ένα κλικ — χωρίς να απενεργοποιεί τα πλήκτρα έντασης του macOS και χωρίς σύγκρουση με το BlackHole.',
      articleHeadline: 'Εικονικό μικρόφωνο σε Mac για soundboards: Soundpad Virtual Mic vs BlackHole',
      howHeading: 'Πώς δρομολογεί τον ήχο το Soundpad στο macOS',
      howIntro:
        'Όταν παίζετε ένα ηχητικό κλιπ στο Soundpad, η μηχανή ήχου Rust αποκωδικοποιεί το αρχείο σε πραγματικό χρόνο και στέλνει δύο ανεξάρτητες ροές:',
      howBullets: [
        {
          label: 'Ροή τοπικής παρακολούθησης:',
          body: 'αναπαράγεται στα ακουστικά ή τα ηχεία που επιλέξατε (ακούτε μόνο το κλιπ, ποτέ τη δική σας φωνή).',
        },
        {
          label: 'Ροή εικονικού μικροφώνου:',
          body: 'μιξάρει το φυσικό σας μικρόφωνο με τα ενεργά κλιπ του soundboard και στέλνει το συνδυασμένο σήμα στο Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Κάθε εφαρμογή φωνής — Discord, Zoom, Microsoft Teams, Slack huddles, FaceTime, OBS ή παιχνίδια macOS — βλέπει το Soundpad Virtual Mic ως κανονικό μικρόφωνο συστήματος.',
      compareHeading: 'Soundpad Virtual Mic vs BlackHole vs Loopback',
      compareHeaders: ['Χαρακτηριστικό', 'Soundpad Virtual Mic', 'BlackHole (χειροκίνητα)', 'Loopback'],
      compareRows: [
        ['Τιμή', 'Δωρεάν (MIT)', 'Δωρεάν (GPL)', 'Επί πληρωμή ($99+)'],
        ['Απαιτείται Audio MIDI Setup', 'Όχι — εγκατάσταση με 1 κλικ', 'Ναι (Multi-Output + Aggregate)', 'Όχι'],
        ['Τα πλήκτρα έντασης του macOS λειτουργούν', 'Ναι', 'Απενεργοποιημένα σε Multi-Output Device', 'Ναι'],
        ['Ενσωματωμένο soundboard + καθολικές συντομεύσεις', 'Ναι', 'Όχι (μόνο driver δρομολόγησης)', 'Όχι (μόνο εφαρμογή δρομολόγησης)'],
        ['Συνυπάρχει με υπάρχον BlackHole', 'Ναι', '—', 'Ναι'],
      ],
      ossHeading: 'Βασισμένο σε θεμέλια ανοιχτού κώδικα',
      ossBody:
        'Το Soundpad Virtual Mic βασίζεται στο BlackHole της Existential Audio, μεταγλωττισμένο με δικό του αναγνωριστικό προγράμματος οδήγησης ώστε να μην συγκρούεται ποτέ με υπάρχουσα εγκατάσταση BlackHole. Όλα εκτελούνται τοπικά στο Mac σας χωρίς υπηρεσίες cloud, χωρίς τηλεμετρία και με ελάχιστη χρήση CPU.',
      faqHeading: 'Συχνές ερωτήσεις',
      faqs: [
        {
          q: 'Χρειάζεται να εγκαταστήσω ξεχωριστά το BlackHole για να χρησιμοποιήσω το Soundpad σε Mac;',
          a: 'Όχι. Το Soundpad περιλαμβάνει το δικό του αποκλειστικό πρόγραμμα οδήγησης CoreAudio με όνομα Soundpad Virtual Mic, το οποίο εγκαθίσταται με ένα κλικ μέσα από την εφαρμογή.',
        },
        {
          q: 'Δημιουργεί σύγκρουση το Soundpad Virtual Mic με το BlackHole 2ch ή το Loopback;',
          a: 'Όχι. Το Soundpad Virtual Mic χρησιμοποιεί δικό του μοναδικό αναγνωριστικό πακέτου και όνομα συσκευής, οπότε λειτουργεί καθαρά παράλληλα με BlackHole, Loopback ή συσκευές της Rogue Amoeba.',
        },
        {
          q: 'Γιατί ένα αποκλειστικό εικονικό μικρόφωνο για soundboard είναι πιο εύκολο από τα Multi-Output Devices;',
          a: 'Με το απλό BlackHole πρέπει συνήθως να ρυθμίσετε Aggregate Devices και Multi-Output Devices στο Audio MIDI Setup, κάτι που απενεργοποιεί τα πλήκτρα έντασης του macOS και προκαλεί εύκολα μικροφωνισμό. Το Soundpad δρομολογεί το πραγματικό μικρόφωνο και τα κλιπ απευθείας σε Rust με ξεχωριστούς ελέγχους έντασης.',
        },
        {
          q: 'Πώς απεγκαθιστώ το Soundpad Virtual Mic;',
          a: 'Μπορείτε να αφαιρέσετε το πρόγραμμα οδήγησης απευθείας από τις Ρυθμίσεις του Soundpad ή να διαγράψετε το /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver και να επανεκκινήσετε το coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Εναλλακτική του Soundpad για Mac — Δωρεάν, εγγενές soundboard ανοιχτού κώδικα',
      metaDescription:
        'Ψάχνετε το Soundpad για Mac; Το Soundpad για Mac είναι ένα δωρεάν, εγγενές macOS soundboard ανοιχτού κώδικα με ενσωματωμένο εικονικό μικρόφωνο, καθολικές συντομεύσεις, λίστες αναπαραγωγής και εισαγωγή από YouTube.',
      keywords:
        'soundpad εναλλακτικη mac, soundpad για mac, soundpad macos δωρεαν, καλυτερο soundboard για mac, windows soundpad mac αντιστοιχο',
      breadcrumb: 'Εναλλακτική του Soundpad για Mac',
      h1: 'Η δωρεάν εγγενής εναλλακτική του Soundpad για Mac',
      lead: 'Οι χρήστες Windows βασίζονται εδώ και χρόνια στο Soundpad για ηχητικά εφέ στις φωνητικές συνομιλίες, όμως το Soundpad στο Steam δεν κυκλοφόρησε ποτέ για macOS. Το Soundpad για Mac φέρνει την ίδια άμεση εμπειρία εγγενώς σε Mac με Apple silicon και Intel — εντελώς δωρεάν.',
      articleHeadline: 'Η καλύτερη δωρεάν εναλλακτική του Soundpad για Mac (εγγενές macOS soundboard)',
      whyHeading: 'Γιατί όσοι έρχονται από το Windows Soundpad νιώθουν αμέσως οικεία',
      whyBullets: [
        {
          label: 'Χωρίς εξωτερικές εφαρμογές δρομολόγησης ήχου:',
          body: 'το πρόγραμμα οδήγησης του εικονικού μικροφώνου εγκαθίσταται με ένα κλικ μέσα από το Soundpad.',
        },
        {
          label: 'Καθολικές συντομεύσεις παντού:',
          body: 'πατήστε μια συντόμευση μέσα σε παιχνίδια, Discord, Zoom ή Microsoft Teams για άμεση αναπαραγωγή οποιουδήποτε κλιπ.',
        },
        {
          label: 'Τον ήχο τον ακούτε τόσο εσείς όσο και οι φίλοι σας:',
          body: 'η ξεχωριστή ένταση ηχείων και εικονικού μικροφώνου σάς επιτρέπει να ρυθμίζετε την αναπαραγωγή χωρίς να ενοχλείτε κανέναν.',
        },
        {
          label: 'Λίστες αναπαραγωγής, προβολή εικονιδίων & λίστας και άμεση αναζήτηση:',
          body: 'οργανώστε πακέτα memes, εφέ για επιτραπέζια RPG ή ήχους stream όπως σε μια αυθεντική εφαρμογή Mac.',
        },
        {
          label: 'Μη καταστροφική περικοπή και ένταση ανά ήχο:',
          body: 'κόψτε εισαγωγές ή εξισορροπήστε δυνατά κλιπ χωρίς να τροποποιείτε τα αρχικά αρχεία ήχου.',
        },
        {
          label: 'Εισαγωγή από αρχεία ή URL:',
          body: 'υποστηρίζει MP3, WAV, FLAC, M4A, OGG, AIFF, Opus και απευθείας συνδέσμους μέσω yt-dlp.',
        },
      ],
      compareHeading: 'Πώς συγκρίνεται το Soundpad για Mac',
      compareHeaders: ['Δυνατότητα', 'Soundpad για Mac', 'Windows Soundpad (Steam)', 'Web / Nitro Soundboards'],
      compareRows: [
        ['Τρέχει εγγενώς σε macOS', 'Ναι (Apple silicon & Intel)', 'Όχι (μόνο Windows)', 'Μόνο browser / Discord'],
        ['Τιμή και όριο κλιπ', 'Δωρεάν, απεριόριστα κλιπ', 'Επί πληρωμή (όριο demo 10 ήχων)', 'Συνδρομή / περιορισμένες θέσεις'],
        ['Λειτουργεί σε Zoom, Microsoft Teams, Slack και παιχνίδια', 'Ναι (εικονικό μικρόφωνο συστήματος)', 'Ναι (Windows)', 'Όχι (μόνο μία εφαρμογή)'],
        ['Ανοιχτού κώδικα και offline', 'Ναι (MIT)', 'Κλειστού κώδικα', 'Φιλοξενείται στο cloud'],
        ['Γλώσσες διεπαφής', '40 γλώσσες', '~20 γλώσσες', 'Ποικίλλει'],
      ],
      faqHeading: 'Συχνές ερωτήσεις',
      faqs: [
        {
          q: 'Είναι διαθέσιμο το Soundpad του Steam για Mac;',
          a: 'Όχι. Το Leppsoft Soundpad στο Steam λειτουργεί μόνο σε Windows επειδή βασίζεται σε Windows WASAPI audio hooks. Το Soundpad για Mac είναι μια ανεξάρτητη, δωρεάν εφαρμογή macOS ανοιχτού κώδικα φτιαγμένη ειδικά για το CoreAudio.',
        },
        {
          q: 'Έχει το Soundpad για Mac όριο ήχων ή περιορισμό δοκιμαστικής έκδοσης;',
          a: 'Όχι. Το Soundpad για Mac είναι εντελώς δωρεάν με άδεια MIT — χωρίς όριο 10 ήχων, χωρίς συνδρομή, χωρίς λογαριασμό και χωρίς διαφημίσεις.',
        },
        {
          q: 'Μπορώ να παίζω πολλούς ήχους ταυτόχρονα με επικάλυψη;',
          a: 'Ναι. Από τις Ρυθμίσεις μπορείτε να επιλέξετε αν κάθε νέο κλιπ θα αντικαθιστά το τρέχον ή αν θα παίζουν πολλαπλά κλιπ ταυτόχρονα.',
        },
        {
          q: 'Ποιες εφαρμογές macOS λειτουργούν με το Soundpad για Mac;',
          a: 'Κάθε εφαρμογή που σας επιτρέπει να επιλέξετε είσοδο μικροφώνου: Discord, Zoom, Microsoft Teams, Slack, Google Meet (σε Safari/Chrome/Firefox), FaceTime, OBS Studio και παιχνίδια macOS.',
        },
      ],
    },
  },

  bg: {
    ui: {
      homeBreadcrumb: 'Soundpad за Mac',
      downloadCtaPrefix: 'Изтегли Soundpad',
      updatedLabel: 'Обновено',
      discordMetaSuffix: 'Безплатно и с отворен код MIT · Apple silicon и Intel',
      virtualMicMetaSuffix: 'Нативен Rust аудио двигател · CoreAudio HAL драйвер с отворен код',
      alternativeMetaSuffix: 'Отворен код MIT · Нативен SwiftUI + Rust',
      relatedHeading: 'Свързани ръководства',
      homeCardTitle: 'Начало на Soundpad за Mac',
      homeCardDesc: 'Пълен списък с функции, екранни снимки, 40 езика и директно изтегляне.',
    },
    cards: {
      discord: {
        title: 'Discord саундборд на Mac',
        description: 'Настройка на Discord стъпка по стъпка, изключване на Krisp потискането на шума и премахване на двойното ехо.',
      },
      virtualMic: {
        title: 'Вграден виртуален микрофон срещу BlackHole',
        description: 'Как работи Soundpad Virtual Mic нативно в macOS и как съжителства безпроблемно с BlackHole или Loopback.',
      },
      alternative: {
        title: 'Алтернатива на Soundpad за Mac',
        description: 'Нативна macOS алтернатива на Windows Soundpad с глобални клавишни комбинации, плейлисти и без никакви такси.',
      },
    },
    discord: {
      metaTitle: 'Discord саундборд за Mac — Безплатно ръководство за настройка (без Nitro, без BlackHole)',
      metaDescription:
        'Как да настроите безплатен Discord саундборд на Mac със Soundpad. Настройка на виртуалния микрофон стъпка по стъпка, решение за Krisp шумопотискане, глобални клавиши и защита от ехо.',
      keywords:
        'discord soundboard mac, безплатен саундборд discord macos, пускане на звук през микрофон discord mac, krisp soundboard проблем, soundpad за mac discord',
      breadcrumb: 'Discord саундборд на Mac',
      h1: 'Как да настроите безплатен Discord саундборд на Mac',
      lead: 'Пускайте неограничени собствени MP3, WAV, FLAC, M4A и OGG звуци във всеки гласов канал на Discord в macOS — с глобални клавишни комбинации, без Nitro абонамент и без отделна настройка на BlackHole.',
      stepsHeading: 'Настройка на Discord стъпка по стъпка',
      steps: [
        {
          title: 'Инсталирайте Soundpad и вградения виртуален микрофон',
          body: 'Изтеглете най-новата версия на Soundpad, преместете Soundpad.app в Приложения, стартирайте приложението и натиснете Инсталиране в банера за виртуалния микрофон. macOS ще поиска паролата ви веднъж, за да регистрира Soundpad Virtual Mic.',
        },
        {
          title: 'Изберете реалния си микрофон в Soundpad',
          body: 'Отворете настройките на Soundpad, уверете се, че физическият ви микрофон (микрофон на MacBook, USB микрофон или слушалки с микрофон) е избран за преминаване на гласа, и изберете слушалките или високоговорителите си за локално прослушване.',
        },
        {
          title: 'Сменете входното устройство в Discord',
          body: 'В Discord отворете Потребителски настройки → Глас и видео и задайте Входно устройство на Soundpad Virtual Mic. Оставете Изходно устройство на обичайните си слушалки или тонколони.',
        },
        {
          title: 'Изключете потискането на шума Krisp',
          body: 'Превъртете надолу до Обработка на глас и променете Потискане на шума от Krisp на Няма. Krisp е обучен да пропуска само човешка реч и агресивно заглушава музика, тромби и меме клипове.',
        },
        {
          title: 'Настройте входната чувствителност при нужда',
          body: 'Ако по-тихите клипове не активират микрофона, изключете Автоматично определяне на входната чувствителност в Discord и плъзнете плъзгача леко наляво, или използвайте Натисни за говорене (Push-to-Talk).',
        },
      ],
      tipLabel: 'Съвет за потребители със слушалки:',
      tipBody:
        'Soundpad автоматично разделя силата на звука за високоговорителите и за виртуалния микрофон, така че можете да слушате клиповете комфортно в собствените си слушалки, докато изпращате чист и равномерен звук към Discord.',
      clipsHeading: 'Използване на клипове от YouTube и локални аудио файлове',
      clipsBody:
        'В Soundpad можете да плъзгате локални файлове, да импортирате цели папки или да поставите линк от YouTube, SoundCloud, TikTok и други сайтове, поддържани от yt-dlp, за да запазите клиповете директно в библиотеката си. Използвайте вградения редактор за изрязване, за да премахнете интрото или тишината без промяна на оригиналния файл, преди да зададете клавишна комбинация.',
      troubleHeading: 'Отстраняване на проблеми с Discord саундборд',
      troubleHeaders: ['Симптом', 'Вероятна причина', 'Решение'],
      troubleRows: [
        [
          'Звуците не се чуват или прекъсват при приятелите',
          'Discord Krisp филтрира звуците, които не са реч',
          'Задайте Глас и видео → Потискане на шума на Няма',
        ],
        [
          'Приятелите чуват ефектите, но не и гласа ви',
          'Миксът на микрофона е заглушен или е избран грешен физически микрофон',
          'Проверете иконата за микрофон в лентата за възпроизвеждане на Soundpad и изберете реалния си микрофон в Настройки',
        ],
        [
          'Клавишните комбинации не работят в игри',
          'Не е дадено разрешение за Достъпност',
          'Разрешете Soundpad в Системни настройки → Поверителност и сигурност → Достъпност',
        ],
        [
          'Виртуалният микрофон липсва в Discord',
          'CoreAudio не е опреснен или драйверът не е инсталиран',
          'Инсталирайте драйвера от настройките на Soundpad, след което рестартирайте Discord',
        ],
      ],
      faqHeading: 'Често задавани въпроси',
      faqs: [
        {
          q: 'Защо Discord прекъсва звука от моя саундборд?',
          a: 'По подразбиране Discord включва потискането на шума Krisp, което разпознава музиката, меметата и звуковите ефекти като фонов шум и ги филтрира. Отворете Discord → Потребителски настройки → Глас и видео и задайте Потискане на шума на Няма.',
        },
        {
          q: 'Ще чуват ли приятелите ми гласа ми двойно, когато използвам Soundpad в Discord?',
          a: 'Не. Soundpad смесва реалния ви микрофон и звуковите ефекти в един поток Soundpad Virtual Mic и държи виртуалното устройство извън локалния изход на слушалките ви, което предотвратява ехо и двоен глас.',
        },
        {
          q: 'Работят ли глобалните клавишни комбинации по време на игри на цял екран на Mac?',
          a: 'Да. След като дадете разрешение в macOS Системни настройки → Поверителност и сигурност → Достъпност, клавишните ви комбинации пускат звуци дори когато Discord или игра е на фокус.',
        },
        {
          q: 'Мога ли да използвам Soundpad в Discord без да купувам Nitro?',
          a: 'Да. Soundpad изпраща звуците директно през виртуалния ви микрофон, така че можете да пускате неограничени собствени MP3, WAV, FLAC, M4A и OGG клипове във всеки гласов канал или личен разговор без ограниченията на Discord Nitro.',
        },
      ],
    },
    virtualMic: {
      metaTitle: 'Виртуален микрофон на Mac: Soundpad Virtual Mic срещу BlackHole',
      metaDescription:
        'Пускайте звуци през микрофона си в macOS без Audio MIDI Setup и без платен лиценз за Loopback. Научете как Soundpad Virtual Mic работи редом с BlackHole.',
      keywords:
        'виртуален микрофон mac, пускане на звук през микрофон mac, soundpad virtual mic, алтернатива на blackhole саундборд mac, macos виртуален микрофон discord zoom',
      breadcrumb: 'Виртуален микрофон на Mac',
      h1: 'Виртуален микрофон на Mac: Вградено маршрутизиране срещу BlackHole',
      lead: 'macOS не разполага с вграден виртуален микрофон за вмъкване на звукови ефекти в гласов чат. Ето как включеният CoreAudio драйвер на Soundpad решава проблема с едно кликване — без да блокира бутоните за сила на звука в macOS и без конфликт с BlackHole.',
      articleHeadline: 'Виртуален микрофон на Mac за саундборд: Soundpad Virtual Mic срещу BlackHole',
      howHeading: 'Как Soundpad маршрутизира звука в macOS',
      howIntro:
        'Когато пуснете аудио клип в Soundpad, аудио двигателят на Rust декодира файла в реално време и изпраща два независими потока:',
      howBullets: [
        {
          label: 'Поток за локално прослушване:',
          body: 'възпроизвежда се през избраните от вас слушалки или високоговорители (чувате само клипа, никога собствения си глас).',
        },
        {
          label: 'Поток на виртуалния микрофон:',
          body: 'смесва физическия ви микрофон с активните клипове от саундборда и подава комбинирания сигнал към Soundpad Virtual Mic.',
        },
      ],
      howOutro:
        'Всяко приложение за гласова комуникация — Discord, Zoom, Microsoft Teams, Slack huddles, FaceTime, OBS или игри за macOS — вижда Soundpad Virtual Mic като стандартен системен микрофон.',
      compareHeading: 'Soundpad Virtual Mic срещу BlackHole срещу Loopback',
      compareHeaders: ['Функция', 'Soundpad Virtual Mic', 'BlackHole (ръчно)', 'Loopback'],
      compareRows: [
        ['Цена', 'Безплатно (MIT)', 'Безплатно (GPL)', 'Платено ($99+)'],
        ['Изисква Audio MIDI Setup', 'Не — инсталация с 1 клик', 'Да (Multi-Output + Aggregate)', 'Не'],
        ['Хардуерните бутони за звук на macOS работят', 'Да', 'Деактивирани при Multi-Output Device', 'Да'],
        ['Вграден саундборд + глобални клавиши', 'Да', 'Не (само драйвер за маршрутизиране)', 'Не (само приложение за маршрутизиране)'],
        ['Съвместим със съществуващ BlackHole', 'Да', '—', 'Да'],
      ],
      ossHeading: 'Създаден върху основи с отворен код',
      ossBody:
        'Soundpad Virtual Mic е базиран на BlackHole от Existential Audio и е компилиран със собствен идентификатор на драйвера, така че никога не влиза в конфликт със съществуваща инсталация на BlackHole. Всичко работи локално на вашия Mac без облачни услуги, без телеметрия и с минимално натоварване на процесора.',
      faqHeading: 'Често задавани въпроси',
      faqs: [
        {
          q: 'Трябва ли да инсталирам BlackHole отделно, за да използвам Soundpad на Mac?',
          a: 'Не. Soundpad включва собствен специализиран CoreAudio драйвер, наречен Soundpad Virtual Mic, който се инсталира с едно кликване директно от приложението.',
        },
        {
          q: 'Влиза ли Soundpad Virtual Mic в конфликт с BlackHole 2ch или Loopback?',
          a: 'Не. Soundpad Virtual Mic използва уникален идентификатор на драйвера и собствено име на устройство, така че работи безпроблемно редом с BlackHole, Loopback и устройства на Rogue Amoeba.',
        },
        {
          q: 'Защо специализираният виртуален микрофон за саундборд е по-лесен от Multi-Output Devices?',
          a: 'При чистия BlackHole обикновено трябва да настройвате Aggregate Devices и Multi-Output Devices в Audio MIDI Setup, което деактивира клавишите за сила на звука в macOS и лесно води до микрофония. Soundpad смесва реалния ви микрофон и клиповете директно в Rust с отделни контроли за локален звук и микрофон.',
        },
        {
          q: 'Как да деинсталирам Soundpad Virtual Mic?',
          a: 'Можете да премахнете драйвера директно от настройките на Soundpad или да изтриете /Library/Audio/Plug-Ins/HAL/SoundpadVirtualMic.driver и да рестартирате coreaudiod.',
        },
      ],
    },
    alternative: {
      metaTitle: 'Алтернатива на Soundpad за Mac — Безплатен, нативен саундборд с отворен код',
      metaDescription:
        'Търсите Soundpad за Mac? Soundpad за Mac е безплатен, нативен macOS саундборд с отворен код, вграден виртуален микрофон, глобални клавишни комбинации, плейлисти и импорт от YouTube.',
      keywords:
        'soundpad алтернатива mac, soundpad за mac, soundpad macos безплатно, най-добър саундборд за mac, windows soundpad заместител mac',
      breadcrumb: 'Алтернатива на Soundpad за Mac',
      h1: 'Безплатната нативна алтернатива на Soundpad за Mac',
      lead: 'Потребителите на Windows отдавна разчитат на Soundpad за звукови ефекти в гласови разговори, но версията в Steam никога не излезе за macOS. Soundpad за Mac предлага същия светкавичен работен процес нативно за Apple silicon и Intel Mac — напълно безплатно.',
      articleHeadline: 'Най-добрата безплатна алтернатива на Soundpad за Mac (нативен macOS саундборд)',
      whyHeading: 'Защо преминаващите от Windows Soundpad се чувстват у дома си',
      whyBullets: [
        {
          label: 'Без външни приложения за аудио маршрутизиране:',
          body: 'драйверът за виртуалния микрофон се инсталира с едно кликване директно в Soundpad.',
        },
        {
          label: 'Глобални клавишни комбинации навсякъде:',
          body: 'натиснете клавишна комбинация в игри, Discord, Zoom или Microsoft Teams, за да пуснете всеки клип мигновено.',
        },
        {
          label: 'И вие, и приятелите ви чувате звука:',
          body: 'отделните контроли за високоговорители и виртуален микрофон позволяват прецизна настройка без да заглушавате никого.',
        },
        {
          label: 'Плейлисти, изглед с икони и списък, мигновено търсене:',
          body: 'подредете меме колекции, ефекти за настолни ролеви игри или стрийм звуци като в истинско Mac приложение.',
        },
        {
          label: 'Неразрушаващо изрязване и сила на звука за всеки клип:',
          body: 'премахвайте интрота или балансирайте силни клипове, без да променяте оригиналните аудио файлове.',
        },
        {
          label: 'Импорт от файлове или URL адреси:',
          body: 'поддържа MP3, WAV, FLAC, M4A, OGG, AIFF, Opus и директни линкове чрез yt-dlp.',
        },
      ],
      compareHeading: 'Как се сравнява Soundpad за Mac',
      compareHeaders: ['Възможност', 'Soundpad за Mac', 'Windows Soundpad (Steam)', 'Уеб / Nitro саундбордове'],
      compareRows: [
        ['Работи нативно на macOS', 'Да (Apple silicon и Intel)', 'Не (само Windows)', 'Само браузър / Discord'],
        ['Цена и лимит на клипове', 'Безплатно, неограничени клипове', 'Платено (демо лимит 10 звука)', 'Абонамент / ограничени слотове'],
        ['Работи в Zoom, Microsoft Teams, Slack и игри', 'Да (системен виртуален микрофон)', 'Да (Windows)', 'Не (само едно приложение)'],
        ['Отворен код и работа офлайн', 'Да (MIT)', 'Затворен код', 'Облачно хоствани'],
        ['Езици на интерфейса', '40 езика', '~20 езика', 'Варира'],
      ],
      faqHeading: 'Често задавани въпроси',
      faqs: [
        {
          q: 'Наличен ли е Soundpad от Steam за Mac?',
          a: 'Не. Leppsoft Soundpad в Steam е само за Windows, тъй като разчита на Windows WASAPI аудио куки. Soundpad за Mac е независимо, безплатно macOS приложение с отворен код, изградено специално около CoreAudio.',
        },
        {
          q: 'Има ли Soundpad за Mac ограничение на броя звуци или пробен период?',
          a: 'Не. Soundpad за Mac е напълно безплатен под лиценза MIT — без демо ограничение от 10 звука, без абонамент, без регистрация и без реклами.',
        },
        {
          q: 'Мога ли да пускам няколко припокриващи се звука едновременно?',
          a: 'Да. От Настройки можете да превключвате между замяна на текущия клип и едновременно наслагване на множество звуци.',
        },
        {
          q: 'Кои macOS приложения работят със Soundpad за Mac?',
          a: 'Всяко приложение, което позволява избор на микрофон: Discord, Zoom, Microsoft Teams, Slack, Google Meet (в Safari/Chrome/Firefox), FaceTime, OBS Studio и игри за macOS.',
        },
      ],
    },
  },
};
