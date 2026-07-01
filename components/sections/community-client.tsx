"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { BlurReveal } from "@/components/effects/blur-reveal";
import { useTransition } from "@/providers/transition-provider";
import { 
  ArrowLeft, 
  Share2, 
  Terminal, 
  Code2, 
  Cpu, 
  Rocket, 
  FileCode, 
  Sparkles, 
  Database,
  ExternalLink,
  Layers,
  CheckCircle2
} from "lucide-react";

const LOCALIZED_TEXT = {
  en: {
    title: "MUGHAL.DEV",
    subtitle: "The AI Orchestration Community",
    description: "Master the transition from manual coding to high-level orchestration. Learn to leverage advanced prompt engineering and 'Vibe Coding' to ship functional products at 10x speed.",
    joinButton: "Join WhatsApp Channel",
    joinSub: "Get exclusive drops, source code, and premium templates.",
    whatsInside: "What's Inside the Community",
    proCode: "Pro Source Code",
    proCodeDesc: "70% ready-to-ship, functional web components and custom modules.",
    vibeCoding: "Vibe Coding Guides",
    vibeCodingDesc: "Custom system instructions and prompt chains to turn AI into your Lead Developer.",
    saasAlpha: "SaaS Alpha UI",
    saasAlphaDesc: "Fresh, premium user interface designs and hidden AI developer utilities.",
    portfolioGold: "Portfolio Gold",
    portfolioGoldDesc: "High-impact, client-winning codebases to launch your freelance business.",
    wpTemplates: "WordPress Premium Templates",
    wpTemplatesDesc: "Directly downloaded premium templates and custom themes from Envato Elements.",
    mernTemplates: "Full-Stack MERN",
    mernTemplatesDesc: "Highly secure and scalable MongoDB, Express, React, and Node.js templates.",
    phasesTitle: "The AI Orchestration Roadmap",
    phases: [
      {
        id: "01",
        year: "PHASE 01",
        title: "Context Engineering & AI Info",
        description: "Move beyond basic prompts. Learn how AI models process data, define persona constraints, and design custom system instructions.",
        stack: ["AI Info", "Prompt Design", "System Prompts"]
      },
      {
        id: "02",
        year: "PHASE 02",
        title: "Loop Prompts & Vibe Coding",
        description: "Discover loop prompt formulas that force AI engines to self-correct code. Learn the one-file development workflow for instant app execution.",
        stack: ["Loop Prompts", "Vibe Coding", "Self-Correction"]
      },
      {
        id: "03",
        year: "PHASE 03",
        title: "Solution Building & Core Logic",
        description: "Bridge the gap between frontend mockups and working production logic. Write database integrations and server APIs using clean AI orchestration.",
        stack: ["Solution Building", "APIs", "Database"]
      },
      {
        id: "04",
        year: "PHASE 04",
        title: "Chrome Extensions & Automation",
        description: "Build custom Chrome extensions, automation widgets, and browser side-panels. Learn to hook into pages to parse DOM and automate workflows.",
        stack: ["Chrome Extensions", "DOM Scripting", "Automation"]
      },
      {
        id: "05",
        year: "PHASE 05",
        title: "Product Launch & Premium Drops",
        description: "Launch functional SaaS MVPs, download Envato premium WordPress templates, and use MERN stack kits to deploy client-ready portfolios.",
        stack: ["MERN Kits", "WordPress", "Envato Drops"]
      }
    ],
    backToHome: "Back to Portfolio"
  },
  tr: {
    title: "MUGHAL.DEV",
    subtitle: "Yapay Zeka Orkestrasyon Topluluğu",
    description: "Manuel kodlamadan üst düzey orkestrasyona geçişte uzmanlaşın. Gelişmiş istem mühendisliği (prompt) ve 'Vibe Coding' kullanarak işlevsel ürünleri 10 kat hızla dağıtın.",
    joinButton: "WhatsApp Kanalına Katıl",
    joinSub: "Özel kaynak kodları, şablonlar ve tasarım dosyaları alın.",
    whatsInside: "Toplulukta Neler Var?",
    proCode: "Profesyonel Kaynak Kodları",
    proCodeDesc: "%70 dağıtıma hazır işlevsel bileşenler ve tam yığın MERN şablonları.",
    vibeCoding: "Vibe Coding Rehberleri",
    vibeCodingDesc: "Yapay zekayı Baş Geliştiricinize dönüştüren özel sistem yönergeleri.",
    saasAlpha: "SaaS Alfa Arayüzleri",
    saasAlphaDesc: "Modern, premium kullanıcı arayüz tasarımları ve gizli yapay zeka araçları.",
    portfolioGold: "Portföy Hazineleri",
    portfolioGoldDesc: "Müşteri kazanmanızı sağlayacak yüksek etkili kod tabanları.",
    wpTemplates: "WordPress Premium Şablonları",
    wpTemplatesDesc: "Envato Elements'ten doğrudan indirilen premium şablonlar ve özel temalar.",
    mernTemplates: "Full-Stack MERN Şablonları",
    mernTemplatesDesc: "Yüksek derecede güvenli ve ölçeklenebilir MongoDB, Express, React ve Node.js şablonları.",
    phasesTitle: "Yapay Zeka Orkestrasyon Yol Haritası",
    phases: [
      {
        id: "01",
        year: "AŞAMA 01",
        title: "Bağlam Mühendisliği ve Yapay Zeka Bilgisi",
        description: "Temel istemlerin ötesine geçin. Yapay zeka modellerinin verileri nasıl işlediğini öğrenin, rol kısıtlamaları tanımlayın ve özel sistem yönergeleri tasarlayın.",
        stack: ["YZ Bilgisi", "İstem Tasarımı", "Sistem Yönergeleri"]
      },
      {
        id: "02",
        year: "AŞAMA 02",
        title: "Döngüsel İstemler ve Vibe Coding",
        description: "Yapay zeka motorlarını kodu kendi kendine düzeltmeye zorlayan döngüsel istem formüllerini keşfedin. Anında çalıştırma için tek dosya iş akışını öğrenin.",
        stack: ["Döngüsel İstemler", "Vibe Coding", "Hata Düzeltme"]
      },
      {
        id: "03",
        year: "AŞAMA 03",
        title: "Çözüm Geliştirme ve Çekirdek Mantık",
        description: "Ön uç prototipleri ile çalışan üretim mantığı arasındaki boşluğu doldurun. Yapay zeka orkestrasyonunu kullanarak veritabanı entegrasyonları ve sunucu API'leri yazın.",
        stack: ["Çözüm Geliştirme", "API", "Veritabanı"]
      },
      {
        id: "04",
        year: "AŞAMA 04",
        title: "Chrome Uzantıları ve Otomasyon",
        description: "Özel Chrome uzantıları, otomasyon araçları ve tarayıcı yan panelleri oluşturun. DOM'u ayrıştırmak ve iş akışlarını otomatikleştirmek için sayfalara bağlanmayı öğrenin.",
        stack: ["Chrome Uzantıları", "DOM Otomasyonu", "İş Akışları"]
      },
      {
        id: "05",
        year: "AŞAMA 05",
        title: "Ürün Lansmanı ve Premium Paylaşımlar",
        description: "İşlevsel SaaS MVP'leri başlatın, Envato premium WordPress şablonlarını indirin ve müşteri odaklı portföyleri dağıtmak için MERN yığın kitlerini kullanın.",
        stack: ["MERN Kitleri", "WordPress", "Envato Paylaşımları"]
      }
    ],
    backToHome: "Portföye Geri Dön"
  },
  ja: {
    title: "MUGHAL.DEV",
    subtitle: "AIオーケストレーションコミュニティ",
    description: "手動コーディングから高レベルのオーケストレーションへの移行をマスターします。高度なプロンプトエンジニアリングと「Vibe Coding」を活用し、機能的なプロダクトを10倍の速度で構築しましょう。",
    joinButton: "WhatsAppチャンネルに参加する",
    joinSub: "限定のソースコード、デザインファイル、最新アップデートを受け取りましょう。",
    whatsInside: "コミュニティで提供されるもの",
    proCode: "プロ品質のソースコード",
    proCodeDesc: "70%構築済みの実用的なWebコンポーネントおよびMERNテンプレート。",
    vibeCoding: "Vibe Coding ガイド",
    vibeCodingDesc: "AIをリードデベロッパーに変えるカスタムシステムインストラクション。",
    saasAlpha: "SaaS アルファ UI",
    saasAlphaDesc: "洗練されたプレミアムなUIデザインと、隠されたAI開発ユーティリティツール。",
    portfolioGold: "クライアント獲得ポートフォリオ",
    portfolioGoldDesc: "フリーランス案件を獲得するための、インパクトのある高品質コードベース。",
    wpTemplates: "WordPressプレミアムテンプレート",
    wpTemplatesDesc: "Envato Elementsから直接ダウンロードされたプレミアムテーマとテンプレート。",
    mernTemplates: "MERNフルスタック",
    mernTemplatesDesc: "極めて安全でスケーラブルなMongoDB、Express、React、Node.jsテンプレート。",
    phasesTitle: "AIオーケストレーション・ロードマップ",
    phases: [
      {
        id: "01",
        year: "フェーズ 01",
        title: "コンテキストエンジニアリング & AIの仕組み",
        description: "基本的なプロンプトを超えて、AIモデルがデータを処理する方法、役割の制約、カスタムシステム指示書の設計について学びます。",
        stack: ["AIの仕組み", "プロンプト設計", "システムプロンプト"]
      },
      {
        id: "02",
        year: "フェーズ 02",
        title: "ループプロンプト & Vibe Coding",
        description: "AIエンジンにコードを自己修正させるループプロンプトの公式を発見します。即座に実行できるワンファイル開発ワークフローを学びます。",
        stack: ["ループプロンプト", "Vibe Coding", "コード自己修正"]
      },
      {
        id: "03",
        year: "フェーズ 03",
        title: "ソリューション構築 & コアロジック",
        description: "フロントエンドのモックアップと実際のプロダクションロジックのギャップを埋めます。AIオーケストレーションを使用して、データベース連携とサーバーAPIを構築します。",
        stack: ["ソリューション構築", "API", "データベース"]
      },
      {
        id: "04",
        year: "フェーズ 04",
        title: "Chrome拡張機能 & 自動化",
        description: "カスタムChrome拡張機能、自動化ウィジェット、ブラウザサイドパネルを構築します。DOMを解析しワークフローを自動化する方法を学びます。",
        stack: ["Chrome拡張機能", "DOM操作", "自動化"]
      },
      {
        id: "05",
        year: "フェーズ 05",
        title: "プロダクトローンチ & プレミアム特典",
        description: "機能的なSaaS MVPを起動し、EnvatoのプレミアムWordPressテンプレートをダウンロードし、MERNスタックキットを利用してクライアント向けのポートフォリオを展開します。",
        stack: ["MERNキット", "WordPress", "Envatoドロップ"]
      }
    ],
    backToHome: "ポートフォリオに戻る"
  },
  id: {
    title: "MUGHAL.DEV",
    subtitle: "Komunitas Orkestrasi AI",
    description: "Kuasai transisi dari pengodean manual ke orkestrasi tingkat tinggi. Pelajari cara memanfaatkan prompt engineering tingkat lanjut dan 'Vibe Coding' untuk merilis produk fungsional dengan kecepatan 10x.",
    joinButton: "Gabung Saluran WhatsApp",
    joinSub: "Dapatkan kiriman eksklusif, kode sumber, dan file desain.",
    whatsInside: "Apa yang Ada di Dalam Komunitas",
    proCode: "Kode Sumber Pro",
    proCodeDesc: "Komponen web fungsional 70% siap pakai dan templat MERN full-stack.",
    vibeCoding: "Panduan Vibe Coding",
    vibeCodingDesc: "Instruksi sistem khusus untuk mengubah AI menjadi Lead Developer Anda.",
    saasAlpha: "SaaS Alpha UI",
    saasAlphaDesc: "Desain antarmuka pengguna premium dan utilitas pengembang AI tersembunyi.",
    portfolioGold: "Portofolio Emas",
    portfolioGoldDesc: "Basis kode berdampak tinggi yang memenangkan hati klien untuk bisnis lepas Anda.",
    wpTemplates: "Templat WordPress Premium",
    wpTemplatesDesc: "Unduhan langsung templat premium Envato Elements dan tema kustom.",
    mernTemplates: "MERN Full-Stack",
    mernTemplatesDesc: "Templat MongoDB, Express, React, dan Node.js yang sangat aman dan dapat diskalakan.",
    phasesTitle: "Roadmap Orkestrasi AI",
    phases: [
      {
        id: "01",
        year: "FASE 01",
        title: "Context Engineering & Info AI",
        description: "Melampaui prompt dasar. Pelajari cara model AI memproses data, menentukan batasan persona, dan merancang instruksi sistem khusus.",
        stack: ["Info AI", "Desain Prompt", "Sistem Prompt"]
      },
      {
        id: "02",
        year: "FASE 02",
        title: "Loop Prompts & Vibe Coding",
        description: "Temukan formula loop prompt yang memaksa mesin AI untuk memperbaiki kode secara mandiri. Pelajari alur kerja satu file untuk eksekusi instan.",
        stack: ["Loop Prompts", "Vibe Coding", "Koreksi Mandiri"]
      },
      {
        id: "03",
        year: "FASE 03",
        title: "Solution Building & Logika Inti",
        description: "Jembatani celah antara mockup frontend dan logika produksi yang berfungsi. Tulis integrasi database dan API server menggunakan orkestrasi AI.",
        stack: ["Solution Building", "API", "Database"]
      },
      {
        id: "04",
        year: "FASE 04",
        title: "Ekstensi Chrome & Otomatisasi",
        description: "Bangun ekstensi Chrome kustom, widget otomatisasi, dan panel samping browser. Pelajari cara masuk to halaman untuk mengurai DOM dan mengotomatiskan alur kerja.",
        stack: ["Ekstensi Chrome", "Scripting DOM", "Otomatisasi"]
      },
      {
        id: "05",
        year: "FASE 05",
        title: "Peluncuran Produk & Drop Premium",
        description: "Luncurkan SaaS MVP fungsional, unduh templat WordPress premium Envato, dan gunakan kit tumpukan MERN untuk menerapkan portofolio siap klien.",
        stack: ["MERN Kit", "WordPress", "Envato Drop"]
      }
    ],
    backToHome: "Kembali ke Portofolio"
  },
  "zh-CN": {
    title: "MUGHAL.DEV",
    subtitle: "AI 协同开发与管理社区",
    description: "掌握从手动编写代码到高层协同管理的转变。学会利用高级提示词工程和“氛围编码”（Vibe Coding）以 10 倍的速度发布功能完备的产品。",
    joinButton: "加入 WhatsApp 频道",
    joinSub: "获取专属代码包、UI 模板及最新干货分享。",
    whatsInside: "社区专属权益",
    proCode: "专业级源代码",
    proCodeDesc: "70% 开箱即用的功能性 Web 组件和 MERN 全栈模板。",
    vibeCoding: "氛围编码指南",
    vibeCodingDesc: "定制化系统指令，将 AI 打造为您的资深技术主管。",
    saasAlpha: "SaaS Alpha UI",
    saasAlphaDesc: "前沿、高端的 UI 界面设计以及隐藏的 AI 开发辅助工具。",
    portfolioGold: "接单级精选项目",
    portfolioGoldDesc: "高含金量、直接打动客户的项目代码库，助力自由职业起步。",
    wpTemplates: "WordPress 优质模板",
    wpTemplatesDesc: "直接从 Envato Elements 下载的高级 WordPress 主题与模块模板。",
    mernTemplates: "MERN 全栈基础包",
    mernTemplatesDesc: "基于 MongoDB、Express、React 和 Node.js 的高安全性、高扩展性项目模板。",
    phasesTitle: "AI 协同开发成长路线图",
    phases: [
      {
        id: "01",
        year: "阶段 01",
        title: "上下文工程与 AI 运行机制",
        description: "超越基础提示词。学习 AI 模型如何处理数据，定义角色约束并设计定制系统指令。",
        stack: ["AI 机制", "提示词设计", "系统指令"]
      },
      {
        id: "02",
        year: "阶段 02",
        title: "循环提示词与氛围编码",
        description: "掌握促使 AI 引擎自动诊断并修复代码错误的循环提示词公式。学习单文件即时部署的工作流。",
        stack: ["循环提示词", "氛围编码", "自动修复"]
      },
      {
        id: "03",
        year: "阶段 03",
        title: "全栈解决方案与核心业务逻辑",
        description: "连接前端原型与可用于生产的后端逻辑。使用 AI 协同编写数据库交互和服务器 API 接口。",
        stack: ["解决方案构建", "API 联调", "数据库开发"]
      },
      {
        id: "04",
        year: "阶段 04",
        title: "Chrome 浏览器插件与自动化脚本",
        description: "开发定制化 Chrome 浏览器插件、侧边栏扩展及自动化流程工具。学会解析 DOM 树并执行自动化流。",
        stack: ["Chrome 插件", "DOM 脚本", "流程自动化"]
      },
      {
        id: "05",
        year: "阶段 05",
        title: "产品上线与高级资源分享",
        description: "快速启动实用的 SaaS MVP，下载 Envato Elements 优质 WordPress 主题模板，并利用 MERN 模板快速搭建接单项目。",
        stack: ["MERN 模板", "WordPress 主题", "Envato Elements"]
      }
    ],
    backToHome: "返回个人画册"
  },
  ur: {
    title: "MUGHAL.DEV",
    subtitle: "مصنوعی ذہانت (AI) اورکیسٹریشن کمیونٹی",
    description: "دستی کوڈنگ سے اعلیٰ سطحی اورکیسٹریشن میں منتقلی میں مہارت حاصل کریں۔ اعلیٰ درجے کی پرامپٹ انجینئرنگ اور 'وائب کوڈنگ' کے ذریعے 10 گنا تیز رفتار سے پروڈکٹس تیار کرنا سیکھیں۔",
    joinButton: "واٹس ایپ چینل جوائن کریں",
    joinSub: "خصوصی سورس کوڈ، ڈیزائن فائلز، اور پریمیم ٹیمپلیٹس حاصل کریں۔",
    whatsInside: "کمیونٹی کے اندر کیا ہے؟",
    proCode: "پیشہ ورانہ سورس کوڈ",
    proCodeDesc: "70٪ تیار اور فعال ویب اجزاء اور مکمل MERN ٹیمپلیٹس۔",
    vibeCoding: "وائب کوڈنگ گائیڈز",
    vibeCodingDesc: "خصوصی ہدایات جو AI کو آپ کے لیڈ ڈویلپر میں تبدیل کر دیتی ہیں۔",
    saasAlpha: "SaaS الفا UI",
    saasAlphaDesc: "جدید پریمیم انٹرفیس ڈیزائنز اور پوشیدہ AI ٹولز۔",
    portfolioGold: "پورٹ فولیو گولڈ",
    portfolioGoldDesc: "کلائنٹس کو راغب کرنے والے اعلیٰ درجے کے سورس کوڈز اور پروجیکٹس۔",
    wpTemplates: "ورڈپریس پریمیم ٹیمپلیٹس",
    wpTemplatesDesc: "Envato Elements سے براہ راست ڈاؤن لوڈ کردہ پریمیم ٹیمپلیٹس اور کسٹم تھیمز۔",
    mernTemplates: "مکمل MERN ٹیمپلیٹس",
    mernTemplatesDesc: "اعلیٰ سیکیورٹی اور کارکردگی کے ظاہر والے MongoDB، Express، React اور Node.js کے پروجیکٹ ٹیمپلیٹس۔",
    phasesTitle: "اے آئی اورکیسٹریشن روڈ میپ",
    phases: [
      {
        id: "01",
        year: "مرحلہ 01",
        title: "کانٹیکسٹ انجینئرنگ اور اے آئی معلومات",
        description: "بنیادی پرامپٹس سے آگے بڑھیں۔ سیکھیں کہ AI ماڈلز ڈیٹا پر کیسے کام کرتے ہیں، کردار اور سسٹم انسٹرکشنز کیسے ڈیزائن کرتے ہیں۔",
        stack: ["اے آئی معلومات", "پرامپٹ ڈیزائن", "سسٹم انسٹرکشنز"]
      },
      {
        id: "02",
        year: "مرحلہ 02",
        title: "لوپ پرامپٹس اور وائب کوڈنگ",
        description: "ایسے لوپ پرامپٹ فارمولے تلاش کریں جو AI انجن کو خود کوڈ ٹھیک کرنے پر مجبور کریں۔ ایک فائل میں کام بحال کرنا سیکھیں۔",
        stack: ["لوپ پرامپٹس", "وائب کوڈنگ", "سیلف کریکشن"]
      },
      {
        id: "03",
        year: "مرحلہ 03",
        title: "سلوشن بلڈنگ اور بنیادی لاجک",
        description: "فرنٹ اینڈ ڈیزائن اور پروڈکشن لاجک کے درمیان فاصلہ ختم کریں۔ ڈیٹا بیس اور سرور APIs بنانا سیکھیں۔",
        stack: ["سلوشن بلڈنگ", "APIs", "ڈیٹا بیس"]
      },
      {
        id: "04",
        year: "مرحلہ 04",
        title: "کروم ایکسٹینشنز اور خودکاریت",
        description: "کسٹم کروم ایکسٹینشنز اور براؤزر سائیڈ پینلز بنائیں۔ DOM کو خودکار بنانے اور ویب پیجز کے ساتھ کام کرنے کے طریقے سیکھیں۔",
        stack: ["کروم ایکسٹینشنز", "DOM اسکرپٹنگ", "خودکاریت"]
      },
      {
        id: "05",
        year: "مرحلہ 05",
        title: "پروڈکٹ لانچ اور پریمیم ریسورسز",
        description: "فعال SaaS MVPs لانچ کریں، Envato پریمیم ورڈپریس ٹیمپلیٹس ڈاؤن لوڈ کریں، اور MERN کٹ کا استعمال۔",
        stack: ["MERN کٹس", "ورڈپریس تھیمز", "Envato ڈراپس"]
      }
    ],
    backToHome: "پورٹ فولیو پر واپس جائیں"
  }
};

const RESOURCES_TEXT = {
  en: {
    toolsTitle: "Curated Tools & Templates Hub",
    toolsDesc: "A library of specialized developer web utilities, full-stack MERN configurations, and premium WordPress templates designed to speed up your builds.",
    toolsBtn: "Browse Templates Hub",
    notionTitle: "Notion Resource Center",
    notionDesc: "Our dedicated Notion workspace for advanced prompt guides, context engineering docs, and system instruction recipes.",
    notionBtn: "Access Notion Workspace",
    comingSoon: "SOON",
    launchingSoon: "LAUNCHING SOON"
  },
  tr: {
    toolsTitle: "Seçilmiş Araçlar ve Şablon Merkezi",
    toolsDesc: "Geliştirme süreçlerinizi hızlandırmak için tasarlanmış özel geliştirici web araçları, tam yığın MERN yapılandırmaları ve premium WordPress şablonları kütüphanesi.",
    toolsBtn: "Şablon Merkezine Git",
    notionTitle: "Notion Kaynak Merkezi",
    notionDesc: "Gelişmiş istem kılavuzları, bağlam mühendisliği dokümanları ve sistem yönergesi formülleri için ayrılmış Notion çalışma alanımız.",
    notionBtn: "Notion Çalışma Alanına Git",
    comingSoon: "YAKINDA",
    launchingSoon: "YAKINDA YAYINDA"
  },
  ja: {
    toolsTitle: "厳選ツール & テンプレートハブ",
    toolsDesc: "開発ビルドを加速するために設計された、専門的な開発者用Webユーティリティ、フルスタックMERN構成、およびプレミアムWordPressテンプレートのライブラリ。",
    toolsBtn: "テンプレートハブを探索",
    notionTitle: "Notion リソースセンター",
    notionDesc: "高度なプロンプトガイド、コンテキストエンジニアリング文書、システム指示レシピ専用のNotionワークスペース。",
    notionBtn: "Notionワークスペースにアクセス",
    comingSoon: "近日公開",
    launchingSoon: "間もなくローンチ"
  },
  id: {
    toolsTitle: "Hub Alat & Templat Terkurasi",
    toolsDesc: "Perpustakaan utilitas web pengembang khusus, konfigurasi MERN full-stack, dan templat WordPress premium yang dirancang untuk mempercepat build Anda.",
    toolsBtn: "Jelajahi Hub Templat",
    notionTitle: "Pusat Sumber Daya Notion",
    notionDesc: "Ruang kerja Notion khusus kami untuk panduan prompt tingkat lanjut, dokumen rekayasa konteks, dan resep instruksi sistem.",
    notionBtn: "Akses Ruang Kerja Notion",
    comingSoon: "SEGERA",
    launchingSoon: "SEGERA DILUNCURKAN"
  },
  "zh-CN": {
    toolsTitle: "精选工具与模板中心",
    toolsDesc: "专为加速您的项目构建而设计的开发者 Web 实用工具、全栈 MERN 框架包及高级 WordPress 模板资源库。",
    toolsBtn: "浏览模板中心",
    notionTitle: "Notion 知识中心",
    notionDesc: "专属 Notion 工作空间，汇集高级提示词指南、上下文工程文档和系统指令秘籍。",
    notionBtn: "访问 Notion 空间",
    comingSoon: "即将上线",
    launchingSoon: "即将发布"
  },
  ur: {
    toolsTitle: "منتخب ٹولز اور ٹیمپلیٹس ہب",
    toolsDesc: "ڈیولپر ویب یوٹیلیٹیز، فل اسٹیک MERN کنفیگریشنز، اور پریمیم ورڈپریس ٹیمپلیٹس کی لائبریری جو آپ کے کام کو تیز کرنے کے لیے ڈیزائن کی گئی ہے۔",
    toolsBtn: "ٹیمپلیٹس ہب دیکھیں",
    notionTitle: "Notion ریسورس سینٹر",
    notionDesc: "پرامپٹ گائیڈز، کانٹیکسٹ انجینئرنگ دستاویزات، اور سسٹم انسٹرکشنز کے لیے ہمارا مخصوص Notion ورک اسپیس۔",
    notionBtn: "Notion ورک اسپیس دیکھیں",
    comingSoon: "جلد آرہا ہے",
    launchingSoon: "جلد فعال ہوگا"
  }
};

export function CommunityClient() {
  const params = useParams();
  const rawLang = params?.lang as string;
  const lang = (rawLang === "en-US" || rawLang === "en-GB") ? "en" : (rawLang || "en");
  const text = LOCALIZED_TEXT[lang as keyof typeof LOCALIZED_TEXT] || LOCALIZED_TEXT.en;
  const resText = RESOURCES_TEXT[lang as keyof typeof RESOURCES_TEXT] || RESOURCES_TEXT.en;
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
      stiffness: 100,
      damping: 30,
      restDelta: 0.001
  });

  const features = [
    { title: text.proCode, desc: text.proCodeDesc, icon: Code2 },
    { title: text.vibeCoding, desc: text.vibeCodingDesc, icon: Terminal },
    { title: text.saasAlpha, desc: text.saasAlphaDesc, icon: Sparkles },
    { title: text.portfolioGold, desc: text.portfolioGoldDesc, icon: Rocket },
    { title: text.wpTemplates, desc: text.wpTemplatesDesc, icon: Layers },
    { title: text.mernTemplates, desc: text.mernTemplatesDesc, icon: Database },
  ];

  const { navigate } = useTransition();

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(`/${rawLang || "en"}`);
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans pt-28 pb-20 overflow-hidden transition-colors duration-300">
      {/* Background Grids & Ambient Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(120,120,120,0.05),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 dark:opacity-100 pointer-events-none transition-opacity duration-300" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Navigation Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <Link
            href={`/${rawLang || "en"}`}
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {text.backToHome}
          </Link>
        </motion.div>

        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-foreground/10 text-foreground border border-foreground/10 mb-6">
              <Sparkles className="h-3 w-3 animate-pulse" /> WHATSAPP CHANNEL DROPS
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tighter uppercase mb-4 leading-none">
              {text.title}
            </h1>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground/75 mb-6">
              {text.subtitle}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-xl leading-relaxed mb-8">
              {text.description}
            </p>
          </motion.div>

          {/* CTA Banner Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-96 shrink-0"
          >
            <div className="relative group p-8 rounded-3xl border border-border/40 bg-background/50 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-foreground/[0.03] to-transparent pointer-events-none" />
              <div className="absolute -inset-px rounded-3xl bg-linear-to-r from-foreground/0 via-foreground/10 to-foreground/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-foreground flex items-center justify-center mb-6 shadow-xl relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                  <Share2 className="h-8 w-8 text-background" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground mb-2">
                  mughal.dev channel
                </h3>
                <p className="text-xs text-muted-foreground mb-6 max-w-[240px]">
                  {text.joinSub}
                </p>

                {/* WhatsApp Link Button */}
                <a
                  href="https://whatsapp.com/channel/0029VbBUVv35fM5eAnXw3w2D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-foreground text-background font-bold text-sm tracking-wide uppercase transition-all duration-300 hover:bg-foreground/90 hover:scale-[1.02] active:scale-[0.98] shadow-lg relative overflow-hidden group/btn"
                >
                  {text.joinButton}
                  <ExternalLink className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>

                <span className="text-[10px] font-mono text-muted-foreground mt-4 uppercase tracking-widest">
                  no fluff. just tools.
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="mb-32">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-black uppercase tracking-tight text-center mb-12 text-foreground"
          >
            {text.whatsInside}
          </motion.h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 rounded-2xl border border-border/40 bg-background/20 backdrop-blur-sm hover:border-foreground/20 hover:bg-foreground/[0.01] transition-all duration-500 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center mb-5 group-hover:bg-foreground/10 transition-colors duration-300">
                    <Icon className="h-5 w-5 text-foreground/80 group-hover:text-foreground transition-colors duration-300" />
                  </div>
                  <h4 className="text-base font-bold text-foreground mb-2 uppercase tracking-wide">
                    {feat.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feat.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Roadmap Roadmap Section */}
        <section ref={containerRef} className="relative overflow-hidden py-24">
          <div className="flex flex-col items-center mb-24 gap-4 text-center">
            <BlurReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-foreground">
                {text.phasesTitle}
              </h2>
            </BlurReveal>
          </div>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border/40 -translate-x-1/2" />

            <motion.div
              style={{ scaleY, originY: 0 }}
              className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-linear-to-b from-primary via-primary to-transparent shadow-[0_0_10px_rgba(var(--primary),0.5)] -translate-x-1/2 z-10"
            />

            <div className="flex flex-col w-full gap-8 md:gap-24 relative z-20">
              {text.phases.map((phase, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={phase.id} className={cn("relative flex items-center justify-between w-full", isEven ? "flex-row" : "flex-row-reverse")}>
                    
                    <div className="w-[calc(50%-3rem)] hidden md:block" />

                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full border border-border/50 bg-background z-20 flex items-center justify-center shadow-lg hover:border-primary/50 transition-colors duration-500">
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.8)]" />
                    </div>

                    <div className={cn("w-full md:w-[calc(50%-3rem)] pl-16 md:pl-0 relative group")}>
                      <BlurReveal>
                        <div className={cn(
                          "relative p-8 md:p-10 border border-border/50 bg-secondary/5 backdrop-blur-md overflow-hidden transition-all duration-700 ease-out",
                          "hover:bg-secondary/20 hover:border-border hover:shadow-2xl",
                          isEven ? "md:text-right" : "md:text-left"
                        )}>
                          <span className={cn(
                            "max-sm:hidden text-xs font-mono tracking-widest text-muted-foreground uppercase flex mb-4",
                            isEven ? "md:justify-end" : "md:justify-start"
                          )}>
                            MODULE {phase.id}
                          </span>

                          <div className="flex flex-col gap-3 relative z-10">
                            <h3 className="text-4xl md:text-5xl lg:text-6xl tracking-tighter font-serif italic font-semibold text-foreground uppercase mt-2 group-hover:text-primary transition-colors duration-500">
                              {phase.year}
                            </h3>

                            <h4 className="text-lg font-bold uppercase tracking-wide text-foreground/80 mt-1">
                              {phase.title}
                            </h4>

                            <p className="text-muted-foreground text-sm md:text-base leading-relaxed mt-2 max-w-sm ml-0 md:max-w-md"
                              style={{ marginLeft: isEven ? 'auto' : '0' }}>
                              {phase.description}
                            </p>

                            <div className={cn("flex flex-wrap gap-2 mt-6", isEven ? "md:justify-end" : "justify-start")}>
                              {phase.stack.map((tag) => (
                                <span
                                  key={tag}
                                  className="text-xs uppercase tracking-wider text-muted-foreground font-medium px-3 py-1 rounded-full border border-border/40 bg-background/50 shadow-sm"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className={cn(
                            "absolute top-1/2 -translate-y-1/2 text-[10rem] font-black italic text-foreground/3 select-none pointer-events-none transition-all duration-700",
                            isEven ? "-left-12" : "-right-12 text-right"
                          )}>
                            {phase.id}
                          </div>
                        </div>
                      </BlurReveal>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Curated Tools & Notion Resources Section */}
        <div className="mt-32 pt-20 border-t border-border/20">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Tools Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative group p-8 rounded-3xl border border-border/40 bg-background/30 backdrop-blur-md overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-foreground/[0.02] to-transparent pointer-events-none" />
              <div className="absolute -inset-px rounded-3xl bg-linear-to-r from-foreground/0 via-foreground/5 to-foreground/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center group-hover:bg-foreground/10 transition-colors duration-300">
                    <Layers className="h-6 w-6 text-foreground/80 group-hover:text-foreground transition-colors duration-300" />
                  </div>
                  <span className="text-[9px] font-mono tracking-widest uppercase bg-foreground/10 text-foreground px-2 py-0.5 rounded border border-foreground/15">
                    {resText.comingSoon}
                  </span>
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground mb-3">
                  {resText.toolsTitle}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  {resText.toolsDesc}
                </p>
              </div>

              <a
                href="https://templates.mughal.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 rounded-lg border border-foreground/10 bg-background/50 hover:bg-foreground hover:text-background font-bold text-xs tracking-wide uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                {resText.toolsBtn}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </motion.div>

            {/* Notion Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative group p-8 rounded-3xl border border-border/40 bg-background/30 backdrop-blur-md overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-foreground/[0.02] to-transparent pointer-events-none" />
              <div className="absolute -inset-px rounded-3xl bg-linear-to-r from-foreground/0 via-foreground/5 to-foreground/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-foreground/5 flex items-center justify-center group-hover:bg-foreground/10 transition-colors duration-300">
                    <FileCode className="h-6 w-6 text-foreground/80 group-hover:text-foreground transition-colors duration-300" />
                  </div>
                  <span className="text-[9px] font-mono tracking-widest uppercase bg-foreground/10 text-foreground px-2 py-0.5 rounded border border-foreground/15">
                    {resText.comingSoon}
                  </span>
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight text-foreground mb-3">
                  {resText.notionTitle}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8">
                  {resText.notionDesc}
                </p>
              </div>

              <a
                href="https://notion.mughal.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 rounded-lg border border-foreground/10 bg-background/50 hover:bg-foreground hover:text-background font-bold text-xs tracking-wide uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                {resText.notionBtn}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  );
}
