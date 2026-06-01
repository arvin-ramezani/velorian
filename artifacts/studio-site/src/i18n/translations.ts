export type Locale = "en" | "fa";

export const translations = {
  en: {
    nav: {
      work: "Work",
      services: "Services",
      process: "Process",
      contact: "Contact",
      bookCall: "Book a Call",
    },
    hero: {
      eyebrow: "PRODUCT-FOCUSED WEB STUDIO",
      headline: "Building digital products people actually enjoy using.",
      description:
        "We design and build scalable web platforms, SaaS products, and internal systems with strong UX foundations and reliable engineering.",
      bookCall: "Book Discovery Call",
      viewWork: "View Work",
    },
    trust: {
      items: [
        "UX-Driven Design",
        "Scalable Architecture",
        "SaaS MVP Development",
        "Internal Platforms",
        "Modern Web Applications",
      ],
    },
    services: {
      title: "What we build",
      items: [
        {
          num: "01",
          title: "SaaS MVP Development",
          desc: "Launch scalable products without overbuilding. We focus on core mechanics to validate your product.",
        },
        {
          num: "02",
          title: "Business Platform Modernization",
          desc: "Replace outdated systems with modern workflows, increasing efficiency and reducing technical debt.",
        },
        {
          num: "03",
          title: "Internal Tools & Dashboards",
          desc: "Improve operations with custom business software tailored exactly to how your team works.",
        },
        {
          num: "04",
          title: "UX-Focused Frontend Systems",
          desc: "Interfaces designed for usability, clarity, and growth, bridging the gap between design and engineering.",
        },
      ],
    },
    work: {
      title: "Selected Work",
      challengeLabel: "Challenge",
      outcomeLabel: "Outcome",
      cases: [
        {
          category: "Enterprise SaaS",
          title: "Logistics Operations Platform",
          challenge: "Fragmented tracking across 12+ carrier integrations",
          outcome: "Unified platform reduced ops overhead by 60%",
        },
        {
          category: "Health Tech",
          title: "Healthcare Management Dashboard",
          challenge: "Clinical staff navigating 3 separate legacy systems",
          outcome: "Single platform, 40% reduction in administrative time",
        },
        {
          category: "B2B SaaS",
          title: "B2B SaaS Analytics Suite",
          challenge: "No visibility into product usage and revenue attribution",
          outcome: "Real-time funnel and cohort views for product decisions",
        },
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { num: "1", title: "Discovery", desc: "Understand goals and constraints." },
        { num: "2", title: "Strategy", desc: "Define product and technical direction." },
        { num: "3", title: "UX & System Design", desc: "Design flows, interfaces, and architecture." },
        { num: "4", title: "Development", desc: "Build reliable, scalable software." },
        { num: "5", title: "Launch & Iteration", desc: "Deploy, improve, and support." },
      ],
    },
    cta: {
      headline: "Have an idea, product, or system to build?",
      description: "Let's discuss how we can help bring it to life.",
      button: "Start a Conversation",
    },
    contact: {
      title: "Let's build something.",
      description:
        "We work with a select number of clients at a time to ensure high quality and focused attention. Tell us about your project, and we'll see if it's a good fit.",
      name: "Name",
      namePlaceholder: "John Doe",
      email: "Email",
      emailPlaceholder: "john@example.com",
      company: "Company (Optional)",
      companyPlaceholder: "Acme Corp",
      type: "Project Type",
      typePlaceholder: "Select type",
      budget: "Budget Range",
      budgetPlaceholder: "Select budget",
      summary: "Project Summary",
      summaryPlaceholder: "Tell us what you're trying to build...",
      submit: "Send Message",
      typeOptions: [
        { value: "saas", label: "SaaS MVP" },
        { value: "modernization", label: "Platform Modernization" },
        { value: "internal", label: "Internal Tool" },
        { value: "frontend", label: "Frontend System" },
        { value: "other", label: "Other" },
      ],
      budgetOptions: [
        { value: "under20k", label: "<$20k" },
        { value: "20k-50k", label: "$20k–$50k" },
        { value: "50k-100k", label: "$50k–$100k" },
        { value: "over100k", label: "$100k+" },
      ],
      successTitle: "Message Sent",
      successDescription: "We'll get back to you within 24 hours.",
    },
    footer: {
      tagline: "Product-Focused Web Studio.",
      description:
        "Designing thoughtful user experiences and building scalable software products.",
      copyright: "All rights reserved.",
      nav: { work: "Work", services: "Services", process: "Process", contact: "Contact" },
    },
  },

  fa: {
    nav: {
      work: "نمونه کارها",
      services: "خدمات",
      process: "فرآیند همکاری",
      contact: "تماس",
      bookCall: "درخواست جلسه",
    },
    hero: {
      eyebrow: "استودیوی طراحی و توسعه محصولات دیجیتال",
      headline: "ساخت محصولات دیجیتالی که کاربران واقعاً از استفاده از آن‌ها لذت می‌برند.",
      description:
        "ما پلتفرم‌های وب مقیاس‌پذیر، محصولات SaaS و سیستم‌های داخلی را با تمرکز بر تجربه کاربری و معماری فنی قابل اعتماد طراحی و توسعه می‌دهیم.",
      bookCall: "درخواست جلسه آشنایی",
      viewWork: "مشاهده نمونه کارها",
    },
    trust: {
      items: [
        "طراحی مبتنی بر تجربه کاربری",
        "معماری مقیاس‌پذیر",
        "توسعه MVP محصولات SaaS",
        "پلتفرم‌های داخلی سازمانی",
        "اپلیکیشن‌های وب مدرن",
      ],
    },
    services: {
      title: "چه می‌سازیم",
      items: [
        {
          num: "۰۱",
          title: "توسعه MVP محصولات SaaS",
          desc: "راه‌اندازی محصولات مقیاس‌پذیر بدون پیچیدگی‌های غیرضروری.",
        },
        {
          num: "۰۲",
          title: "نوسازی پلتفرم‌های کسب‌وکار",
          desc: "جایگزینی سیستم‌های قدیمی با فرایندهای کاری مدرن و کارآمد.",
        },
        {
          num: "۰۳",
          title: "ابزارهای داخلی و داشبوردهای مدیریتی",
          desc: "بهبود فرآیندهای عملیاتی با نرم‌افزارهای سفارشی.",
        },
        {
          num: "۰۴",
          title: "سیستم‌های فرانت‌اند مبتنی بر UX",
          desc: "رابط‌های کاربری طراحی‌شده برای سهولت استفاده، شفافیت و رشد.",
        },
      ],
    },
    work: {
      title: "نمونه پروژه‌های منتخب",
      challengeLabel: "چالش",
      outcomeLabel: "نتیجه",
      cases: [
        {
          category: "نرم‌افزار سازمانی",
          title: "پلتفرم مدیریت عملیات لجستیک",
          challenge: "پراکندگی ردیابی در بیش از ۱۲ سرویس حمل‌ونقل مختلف",
          outcome: "پلتفرم یکپارچه هزینه‌های عملیاتی را ۶۰٪ کاهش داد",
        },
        {
          category: "فناوری سلامت",
          title: "داشبورد مدیریت خدمات درمانی",
          challenge: "کارکنان بالینی در حال کار با ۳ سیستم قدیمی جداگانه",
          outcome: "یک پلتفرم واحد، کاهش ۴۰٪ در زمان اداری",
        },
        {
          category: "SaaS سازمانی",
          title: "سامانه تحلیل داده SaaS سازمانی",
          challenge: "فقدان دید کافی به استفاده از محصول و منابع درآمدی",
          outcome: "نمایش آنی قیف فروش و تحلیل کوهورت برای تصمیم‌گیری محصول",
        },
      ],
    },
    process: {
      title: "فرآیند همکاری",
      steps: [
        { num: "۱", title: "شناخت و بررسی", desc: "بررسی اهداف، نیازها و محدودیت‌های پروژه." },
        { num: "۲", title: "استراتژی", desc: "تعیین مسیر محصول و راهکار فنی." },
        { num: "۳", title: "طراحی UX و معماری سیستم", desc: "طراحی جریان‌ها، رابط‌ها و ساختار سیستم." },
        { num: "۴", title: "توسعه", desc: "پیاده‌سازی نرم‌افزارهای پایدار و مقیاس‌پذیر." },
        { num: "۵", title: "انتشار و بهبود مستمر", desc: "استقرار، بهینه‌سازی و پشتیبانی." },
      ],
    },
    cta: {
      headline: "ایده، محصول یا سیستمی برای توسعه دارید؟",
      description: "بیایید درباره راهکار مناسب برای طراحی و توسعه آن گفتگو کنیم.",
      button: "شروع گفتگو",
    },
    contact: {
      title: "تماس با ما",
      description: "درباره پروژه و اهداف خود برای ما بنویسید.",
      name: "نام",
      namePlaceholder: "نام و نام خانوادگی",
      email: "ایمیل",
      emailPlaceholder: "آدرس ایمیل",
      company: "شرکت",
      companyPlaceholder: "نام شرکت",
      type: "نوع پروژه",
      typePlaceholder: "انتخاب کنید",
      budget: "بازه بودجه",
      budgetPlaceholder: "انتخاب کنید",
      summary: "توضیحات پروژه",
      summaryPlaceholder: "توضیح دهید که چه می‌خواهید بسازید...",
      submit: "ارسال درخواست",
      typeOptions: [
        { value: "saas", label: "MVP محصول SaaS" },
        { value: "modernization", label: "نوسازی پلتفرم" },
        { value: "internal", label: "ابزار داخلی" },
        { value: "frontend", label: "سیستم فرانت‌اند" },
        { value: "other", label: "سایر" },
      ],
      budgetOptions: [
        { value: "under20k", label: "کمتر از ۲۰ هزار دلار" },
        { value: "20k-50k", label: "۲۰–۵۰ هزار دلار" },
        { value: "50k-100k", label: "۵۰–۱۰۰ هزار دلار" },
        { value: "over100k", label: "بیش از ۱۰۰ هزار دلار" },
      ],
      successTitle: "درخواست ارسال شد",
      successDescription: "ظرف ۲۴ ساعت با شما تماس خواهیم گرفت.",
    },
    footer: {
      tagline: "استودیوی طراحی و توسعه محصولات دیجیتال",
      description: "طراحی تجربه‌های کاربری هدفمند و توسعه محصولات نرم‌افزاری مقیاس‌پذیر.",
      copyright: "تمامی حقوق محفوظ است.",
      nav: { work: "نمونه کارها", services: "خدمات", process: "فرآیند", contact: "تماس" },
    },
  },
} as const;

export type Translations = typeof translations.en;
