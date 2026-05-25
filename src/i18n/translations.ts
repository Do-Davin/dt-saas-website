import type { LanguageCode } from "./languages";

export type TranslationKey =
  // nav
  | "nav.home"
  | "nav.features"
  | "nav.pricing"
  | "nav.contact"

  // common
  | "common.menu"
  | "common.closeMenu"
  | "common.language"

  // ctas
  | "cta.exploreFeatures"
  | "cta.viewPlans"
  | "cta.comingSoon"
  | "cta.joinEarly"

  // hero
  | "hero.headline"
  | "hero.subtitle"

  // business types
  | "businessTypes.eyebrow"
  | "businessTypes.title"
  | "businessTypes.subtitle"
  | "businessTypes.coffee.name"
  | "businessTypes.coffee.desc"
  | "businessTypes.restaurants.name"
  | "businessTypes.restaurants.desc"
  | "businessTypes.bakeries.name"
  | "businessTypes.bakeries.desc"
  | "businessTypes.buffets.name"
  | "businessTypes.buffets.desc"
  | "businessTypes.retail.name"
  | "businessTypes.retail.desc"
  | "businessTypes.online.name"
  | "businessTypes.online.desc"
  | "businessTypes.carWash.name"
  | "businessTypes.carWash.desc"
  | "businessTypes.garages.name"
  | "businessTypes.garages.desc"
  | "businessTypes.services.name"
  | "businessTypes.services.desc"

  // product showcase — analytics
  | "showcase.analytics.eyebrow"
  | "showcase.analytics.title"
  | "showcase.analytics.desc"
  | "showcase.analytics.b1"
  | "showcase.analytics.b2"
  | "showcase.analytics.b3"
  | "showcase.analytics.b4"

  // product showcase — items
  | "showcase.items.eyebrow"
  | "showcase.items.title"
  | "showcase.items.desc"
  | "showcase.items.b1"
  | "showcase.items.b2"
  | "showcase.items.b3"
  | "showcase.items.b4"

  // product showcase — catalog
  | "showcase.catalog.eyebrow"
  | "showcase.catalog.title"
  | "showcase.catalog.desc"
  | "showcase.catalog.b1"
  | "showcase.catalog.b2"
  | "showcase.catalog.b3"
  | "showcase.catalog.b4"

  // placeholders inside showcase visuals
  | "showcase.placeholder.preview"

  // service labels (used in footer)
  | "service.digitalMenu"
  | "service.dashboard"
  | "service.pos"
  | "service.orders"
  | "service.businessManagement"

  // pricing
  | "pricing.eyebrow"
  | "pricing.title"
  | "pricing.subtitle"
  | "pricing.monthly"
  | "pricing.annual"
  | "pricing.save"
  | "pricing.perMonth"
  | "pricing.perYear"
  | "pricing.placeholder"
  | "pricing.popular"
  | "pricing.cta.contact"
  | "pricing.starter.name"
  | "pricing.starter.desc"
  | "pricing.pro.name"
  | "pricing.pro.desc"
  | "pricing.pro.badge"
  | "pricing.pro.helper"
  | "pricing.custom.name"
  | "pricing.custom.desc"
  | "pricing.custom.price"
  | "pricing.feature.menu"
  | "pricing.feature.menuPro"
  | "pricing.feature.dashboard"
  | "pricing.feature.orders"
  | "pricing.feature.itemMgmt"
  | "pricing.feature.pos"
  | "pricing.feature.multiBranch"
  | "pricing.feature.support"
  | "pricing.feature.prioritySupport"
  | "pricing.feature.customWorkflow"

  // final cta
  | "finalCta.eyebrow"
  | "finalCta.title"
  | "finalCta.subtitle"

  // footer
  | "footer.brandSummary"
  | "footer.quickLinks"
  | "footer.services"
  | "footer.contact"
  | "footer.contactPlaceholder"
  | "footer.rights"

  // not found
  | "notFound.title"
  | "notFound.description"
  | "notFound.backHome";

type Dictionary = Record<TranslationKey, string>;

export const TRANSLATIONS: Record<LanguageCode, Dictionary> = {
  en: {
    "nav.home": "Home",
    "nav.features": "Features",
    "nav.pricing": "Pricing",
    "nav.contact": "Contact",

    "common.menu": "Open menu",
    "common.closeMenu": "Close menu",
    "common.language": "Language",

    "cta.exploreFeatures": "Explore Features",
    "cta.viewPlans": "View Plans",
    "cta.comingSoon": "Coming Soon",
    "cta.joinEarly": "Get Early Access",

    "hero.headline": "Run your entire business from one intelligent workspace",
    "hero.subtitle":
      "DT SaaS empowers modern enterprises to showcase products, streamline daily operations, and scale seamlessly with integrated digital ordering, POS capabilities, and real-time analytics.",

    "businessTypes.eyebrow": "Tailored Solutions",
    "businessTypes.title": "Engineered for modern commerce",
    "businessTypes.subtitle":
      "Whether you command hospitality, retail, or professional services, DT SaaS structures your offerings, minimizes customer friction, and accelerates your digital transformation.",
    "businessTypes.coffee.name": "Cafés & Coffee Shops",
    "businessTypes.coffee.desc":
      "Elevate your brand with a polished digital menu highlighting artisanal brews, add-ons, and seasonal specials.",
    "businessTypes.restaurants.name": "Restaurants",
    "businessTypes.restaurants.desc":
      "Optimize your dining operations by categorizing menus and enabling frictionless, order-ready browsing.",
    "businessTypes.bakeries.name": "Bakeries & Pastry Shops",
    "businessTypes.bakeries.desc":
      "Showcase freshly baked goods, real-time daily availability, and custom orders with high visual appeal.",
    "businessTypes.buffets.name": "Buffets & Eateries",
    "businessTypes.buffets.desc":
      "Clearly delineate all-inclusive selections from premium add-ons to enhance guest clarity.",
    "businessTypes.retail.name": "Retail Stores",
    "businessTypes.retail.desc":
      "Transform traditional inventory into a beautifully structured digital catalog accessible anytime, anywhere.",
    "businessTypes.online.name": "E-commerce & Online Brands",
    "businessTypes.online.desc":
      "Replace tedious chat interactions with a single, dynamic catalog link that drives direct conversions.",
    "businessTypes.carWash.name": "Car Wash & Detailing",
    "businessTypes.carWash.desc":
      "Present premium service packages, durations, and booking options with ultimate clarity.",
    "businessTypes.garages.name": "Garages & Auto Centers",
    "businessTypes.garages.desc":
      "Streamline service menus, preventative maintenance packages, and quotation requests.",
    "businessTypes.services.name": "Service Professionals",
    "businessTypes.services.desc":
      "Consolidate service tiers, detailed scopes of work, and consultation requests into a sleek, unified landing page.",

    "showcase.analytics.eyebrow": "Advanced Analytics",
    "showcase.analytics.title":
      "Command your enterprise with real-time operational insights",
    "showcase.analytics.desc":
      "Track sales velocity, monitor performance trends, and execute data-driven decisions instantly without manual reporting overhead.",
    "showcase.analytics.b1":
      "Monitor live sales trends and high-level performance metrics",
    "showcase.analytics.b2":
      "Pinpoint top-performing products, services, and categories",
    "showcase.analytics.b3":
      "Consolidate orders, cross-channel payments, and user activity",
    "showcase.analytics.b4":
      "Seamlessly scale to multi-branch management and POS reporting",

    "showcase.items.eyebrow": "Inventory Management",
    "showcase.items.title":
      "Control items, pricing, and availability with absolute precision",
    "showcase.items.desc":
      "Curate an elegant catalog for your offerings and instantly synchronize what customers see from one central dashboard.",
    "showcase.items.b1":
      "Organize complex product or service hierarchies intuitively",
    "showcase.items.b2":
      "Support flexible pricing dynamics: fixed, dynamic, or quote-on-request",
    "showcase.items.b3":
      "Update stock status instantly (Available, Limited, or Out of Stock)",
    "showcase.items.b4":
      "Centralize core master data ready for administrative oversight",

    "showcase.catalog.eyebrow": "Digital Catalog",
    "showcase.catalog.title":
      "Deliver an immersive, frictionless browsing experience",
    "showcase.catalog.desc":
      "Enable customers to scan a QR code or access a dedicated link to instantly explore your menu, products, and exclusive offers.",
    "showcase.catalog.b1":
      "Deploy a unified public link across QR codes, Telegram, Facebook, and social campaigns",
    "showcase.catalog.b2":
      "Eliminate repetitive manual replies regarding item specifications and pricing",
    "showcase.catalog.b3":
      "Versatile layouts optimized for hospitality, retail, and service ecosystems",
    "showcase.catalog.b4":
      "Begin with an intuitive digital catalog and scale up to full POS and operations",

    "showcase.placeholder.preview": "Live Preview",

    "service.digitalMenu": "Digital Menu",
    "service.dashboard": "Business Dashboard",
    "service.pos": "POS System",
    "service.orders": "Orders & Requests",
    "service.businessManagement": "Business Management",

    "pricing.eyebrow": "Transparent Pricing",
    "pricing.title": "Scalable plans designed for your growth",
    "pricing.subtitle":
      "Establish your digital presence with an elegant menu. Unlock full operational power as you scale.",
    "pricing.monthly": "Monthly Billing",
    "pricing.annual": "Annual Billing",
    "pricing.save": "Save ~17%",
    "pricing.perMonth": "/mo",
    "pricing.perYear": "/yr",
    "pricing.placeholder":
      "Pricing reflected is introductory and subject to adjustments prior to official launch.",
    "pricing.popular": "Most Popular",
    "pricing.cta.contact": "Contact Enterprise Sales",
    "pricing.starter.name": "Starter",
    "pricing.starter.desc":
      "Essential tools for small businesses transitioning to a professional digital menu.",
    "pricing.pro.name": "Pro",
    "pricing.pro.desc":
      "Advanced features for expanding brands requiring centralized dashboards, order flows, and team collaboration.",
    "pricing.pro.badge": "Maximum Value",
    "pricing.pro.helper":
      "Equipped with core operational tools engineered to digitize workflows and drive revenue.",
    "pricing.custom.name": "Custom",
    "pricing.custom.desc":
      "Tailored enterprise infrastructure supporting multi-branch syndication, POS integration, and dedicated deployments.",
    "pricing.custom.price": "Enterprise",
    "pricing.feature.menu": "Digital menu & dynamic catalog",
    "pricing.feature.menuPro": "Premium menu customization & layout control",
    "pricing.feature.dashboard": "Centralized business intelligence dashboard",
    "pricing.feature.orders": "Integrated order & request tracking",
    "pricing.feature.itemMgmt":
      "Advanced product & service inventory management",
    "pricing.feature.pos": "Omnichannel POS-ready architecture",
    "pricing.feature.multiBranch": "Multi-branch & multi-location syndication",
    "pricing.feature.support": "Standard customer support",
    "pricing.feature.prioritySupport": "24/7 Priority SLA support",
    "pricing.feature.customWorkflow": "Bespoke operational workflows",

    "finalCta.eyebrow": "The Future of Your Business",
    "finalCta.title":
      "Launch your digital catalog today. Shape your entire business ecosystem tomorrow.",
    "finalCta.subtitle":
      "Secure early access and co-author the next wave of commerce innovation alongside industry leaders.",

    "footer.brandSummary":
      "DT SaaS delivers a unified enterprise ecosystem — encompassing Digital Menus, POS architectures, Operational Dashboards, and Order Management — built for modern commerce.",
    "footer.quickLinks": "Quick Links",
    "footer.services": "Solutions",
    "footer.contact": "Contact Us",
    "footer.contactPlaceholder": "contact@dtsaas.com",
    "footer.rights": "All rights reserved.",

    "notFound.title": "Page Not Found",
    "notFound.description":
      "The requested URL does not exist or has been permanently migrated.",
    "notFound.backHome": "Return to Dashboard",
  },
  km: {
    "nav.home": "ទំព័រដើម",
    "nav.features": "មុខងារ",
    "nav.pricing": "តម្លៃ",
    "nav.contact": "ទំនាក់ទំនង",

    "common.menu": "បើកមេនុយ",
    "common.closeMenu": "បិទមេនុយ",
    "common.language": "ភាសា",

    "cta.exploreFeatures": "ស្វែងយល់ពីមុខងារ",
    "cta.viewPlans": "ពិនិត្យមើលគម្រោង",
    "cta.comingSoon": "មកដល់ឆាប់ៗនេះ",
    "cta.joinEarly": "ចុះឈ្មោះចូលរួមដំបូង",

    "hero.headline":
      "គ្រប់គ្រងអាជីវកម្មទាំងមូល លើផ្ទាំងការងារឌីជីថលឆ្លាតវ័យតែមួយ",
    "hero.subtitle":
      "DT SaaS ជួយឱ្យអាជីវកម្មទំនើបអាចបង្ហាញផលិតផល គ្រប់គ្រងប្រតិបត្តិការប្រចាំថ្ងៃ និងត្រៀមខ្លួនសម្រាប់ការបញ្ជាទិញបែបឌីជីថល ប្រព័ន្ធ POS រួមទាំងការរីកចម្រើនទៅថ្ងៃអនាគត តាមរយៈការគ្រប់គ្រងលើបណ្តាញតែមួយ។",

    "businessTypes.eyebrow": "ដំណោះស្រាយសម្រាប់អាជីវកម្ម",
    "businessTypes.title": "រចនាឡើងយ៉ាងម៉ត់ចត់ ស្របតាមនិន្នាការលក់បែបទំនើប",
    "businessTypes.subtitle":
      "ចាប់ពីអាជីវកម្មម្ហូបអាហារ ភេសជ្ជៈ រហូតដល់ការលក់រាយ និងសេវាកម្ម DT SaaS ជួយរៀបចំរចនាសម្ព័ន្ធផលិតផលឱ្យមានរបៀបរៀបរយ កាត់បន្ថយការឆ្លើយសំណួរដដែលៗ និងជំរុញអាជីវកម្មរបស់អ្នកទៅកាន់ប្រព័ន្ធគ្រប់គ្រងឌីជីថលឈានមុខ។",
    "businessTypes.coffee.name": "ហាងកាហ្វេ និងភេសជ្ជៈ",
    "businessTypes.coffee.desc":
      "បង្ហាញមុខទំនិញ ជម្រើសបន្ថែម (Add-ons) ម៉ឺនុយពិសេសតាមរដូវកាល និងតម្លៃយ៉ាងទាក់ទាញនៅលើម៉ឺនុយឌីជីថល។",
    "businessTypes.restaurants.name": "ភោជនីយដ្ឋាន",
    "businessTypes.restaurants.desc":
      "រៀបចំប្រភេទទំនិញ អាហារ និងភេសជ្ជៈឱ្យមានសណ្តាប់ធ្នាប់ ងាយស្រួលសម្រាប់អតិថិជនក្នុងការជ្រើសរើស និងកុម្ម៉ង់បានរហ័ស។",
    "businessTypes.bakeries.name": "ហាងនំបុ័ង និងនំខេក",
    "businessTypes.bakeries.desc":
      "បង្ហាញផលិតផលថ្មីៗប្រចាំថ្ងៃ ស្ថានភាពស្តុក និងមុខទំនិញកម្ម៉ង់ពិសេស (Special Items) ឱ្យបានច្បាស់លាស់។",
    "businessTypes.buffets.name": "អាជីវកម្មប៊ូហ្វេ",
    "businessTypes.buffets.desc":
      "បង្ហាញមុខម្ហូបដែលរួមបញ្ចូលក្នុងកញ្ចប់ និងមុខទំនិញដែលត្រូវគិតថ្លៃបន្ថែម ដោយមិនធ្វើឱ្យអតិថិជនមានការភាន់ច្រឡំ។",
    "businessTypes.retail.name": "ហាងលក់រាយ",
    "businessTypes.retail.desc":
      "ផ្លាស់ប្តូរបញ្ជីផលិតផលធម្មតា ឱ្យទៅជាកាតាឡុកឌីជីថលដែលមានរចនាសម្ព័ន្ធច្បាស់លាស់ ងាយស្រួលចូលមើលគ្រប់ពេលវេល។",
    "businessTypes.online.name": "អាជីវកម្មអនឡាញ",
    "businessTypes.online.desc":
      "ចែករំលែកតំណភ្ជាប់ (Link) កាតាឡុកតែមួយទៅកាន់អតិថិជន ជំនួសឱ្យការផ្ញើរូបភាព និងពន្យល់ព័ត៌មានដដែលៗក្នុងប្រអប់សារ។",
    "businessTypes.carWash.name": "សេវាកម្មលាងរថយន្ត",
    "businessTypes.carWash.desc":
      "បង្ហាញកញ្ចប់សេវាកម្ម រយៈពេលនៃការបំពេញការងារ និងព័ត៌មានលម្អិតសម្រាប់ការស្នើសុំសេវាកម្មយ៉ាងច្បាស់លាស់។",
    "businessTypes.garages.name": "យានដ្ឋានជួសជុលរថយន្ត",
    "businessTypes.garages.desc":
      "បង្ហាញប្រភេទសេវាកម្ម កញ្ចប់ត្រួតពិនិត្យបច្ចេកទេស និងជម្រើសសាកសួរតម្លៃសម្រាប់ការជួសជុល។",
    "businessTypes.services.name": "អាជីវកម្មផ្នែកសេវាកម្ម",
    "businessTypes.services.desc":
      "ពន្យល់ពីកញ្ចប់សេវាកម្ម ព័ត៌មានលម្អិត និងលក្ខខណ្ឌនៃការស្នើសុំនៅលើទំព័រ (Landing Page) តែមួយយ៉ាងសាមញ្ញ និងមានវិជ្ជាជីវៈ។",

    "showcase.analytics.eyebrow": "ប្រព័ន្ធវិភាគទិន្នន័យលក់",
    "showcase.analytics.title":
      "គ្រប់គ្រង និងក្តោបក្តាប់អាជីវកម្មបានទាំងស្រុង តាមរយៈរបាយការណ៍ផ្ទាល់ (Real-time)",
    "showcase.analytics.desc":
      "យល់ដឹងច្បាស់ពីមុខទំនិញដែលលក់ដាច់បំផុត តាមដានលទ្ធផលការងារប្រចាំថ្ងៃ និងធ្វើការសម្រេចចិត្តបានត្រឹមត្រូវ ដោយមិនបាច់ចំណាយពេលរង់ចាំរបាយការណ៍ដែលធ្វើឡើងដោយដៃ (Manual)។",
    "showcase.analytics.b1":
      "តាមដាននិន្នាការនៃការលក់ និងលទ្ធផលប្រតិបត្តិការអាជីវកម្មប្រចាំថ្ងៃ",
    "showcase.analytics.b2":
      "កំណត់អត្តសញ្ញាណផលិតផល និងប្រភេទទំនិញដែលលក់ដាច់បំផុត",
    "showcase.analytics.b3":
      "ពិនិត្យមើលទិន្នន័យសរុបនៃការបញ្ជាទិញ ការទូទាត់ប្រាក់ និងសកម្មភាពរបស់អតិថិជន",
    "showcase.analytics.b4":
      "ត្រៀមលក្ខណៈរួចរាល់សម្រាប់ប្រព័ន្ធ POS និងរបាយការណ៍កម្រិតខ្ពស់រវាងបណ្តាសាខា",

    "showcase.items.eyebrow": "ការគ្រប់គ្រងបញ្ជីទំនិញ",
    "showcase.items.title":
      "គ្រប់គ្រងផលិតផល សេវាកម្ម តម្លៃ និងស្ថានភាពស្តុក ដោយចំណាយកម្លាំងតិចបំផុត",
    "showcase.items.desc":
      "បង្កើតកាតាឡុកដ៏ទាក់ទាញសម្រាប់អាជីវកម្មរបស់អ្នក ហើយធ្វើបច្ចុប្បន្នភាពទិន្នន័យដែលត្រូវបង្ហាញជូនអតិថិជនបានភ្លាមៗពីទីតាំងកណ្តាលតែមួយ។",
    "showcase.items.b1":
      "រៀបចំ និងបែងចែកប្រភេទផលិតផល ឬសេវាកម្មឱ្យមានលំដាប់លំដោយងាយស្រួលរក",
    "showcase.items.b2":
      "គាំទ្រការកំណត់តម្លៃថេរ តម្លៃលាក់ ឬជម្រើសសាកសួរតម្លៃផ្ទាល់",
    "showcase.items.b3":
      "កំណត់សម្គាល់ស្ថានភាពទំនិញបានរហ័ស (មានក្នុងស្តុក, ជិតអស់ ឬអស់ពីស្តុក)",
    "showcase.items.b4":
      "រៀបចំប្រព័ន្ធទិន្នន័យកាតាឡុកឱ្យរួចរាល់សម្រាប់ការគ្រប់គ្រងតាមរយៈផ្ទាំងបញ្ជា (Admin Dashboard)",

    "showcase.catalog.eyebrow": "កាតាឡុកឌីជីថល",
    "showcase.catalog.title":
      "ផ្តល់បទពិសោធន៍ដ៏រហ័សជូនអតិថិជន ក្នុងការស្វែងយល់ពីអាជីវកម្មរបស់អ្នក",
    "showcase.catalog.desc":
      "អនុញ្ញាតឱ្យអតិថិជនស្កេនកូដ QR ឬបើកតំណភ្ជាប់ដែលបានចែករំលែក ដើម្បីចូលមើលម៉ឺនុយ ផលិតផល ឬសេវាកម្មផ្សេងៗបានភ្លាមៗ។",
    "showcase.catalog.b1":
      "ចែករំលែកតំណភ្ជាប់សាធារណៈតែមួយតាមរយៈកូដ QR, Telegram, Facebook ឬការបង្ហោះផ្សេងៗ",
    "showcase.catalog.b2":
      "កាត់បន្ថយការឆ្លើយសារដដែលៗទៅកាន់អតិថិជនអំពីព័ត៌មានលម្អិត និងតម្លៃទំនិញ",
    "showcase.catalog.b3":
      "គាំទ្រទម្រង់រៀបចំសម្រាប់ភោជនីយដ្ឋាន ហាងកាហ្វេ ហាងលក់ទំនិញ យានដ្ឋាន និងអាជីវកម្មសេវាកម្ម",
    "showcase.catalog.b4":
      "ចាប់ផ្តើមដំបូងពីកាតាឡុកឌីជីថល ហើយពង្រីកទៅជាប្រព័ន្ធ POS ផ្ទាំងគ្រប់គ្រង និងប្រតិបត្តិការពេញលេញ",

    "showcase.placeholder.preview": "ការមើលជាមុន",

    "service.digitalMenu": "ម៉ឺនុយឌីជីថល",
    "service.dashboard": "ផ្ទាំងបញ្ជាគ្រប់គ្រងអាជីវកម្ម",
    "service.pos": "ប្រព័ន្ធ POS",
    "service.orders": "ប្រព័ន្ធគ្រប់គ្រងការបញ្ជាទិញ",
    "service.businessManagement": "ការគ្រប់គ្រងប្រតិបត្តិការអាជីវកម្ម",

    "pricing.eyebrow": "តម្លៃតម្លាភាព",
    "pricing.title": "គម្រោងតម្លៃសមស្រប ដែលរីកលូតលាស់ទៅតាមអាជីវកម្មរបស់អ្នក",
    "pricing.subtitle":
      "ចាប់ផ្តើមបង្កើតវត្តមានឌីជីថលដំបូងជាមួយម៉ឺនុយឌីជីថល ហើយធ្វើបច្ចុប្បន្នភាពទៅកាន់មុខងារគ្រប់គ្រងពេញលេញនៅពេលអាជីវកម្មរីកធំធាត់។",
    "pricing.monthly": "ទូទាត់ប្រចាំខែ",
    "pricing.annual": "ទូទាត់ប្រចាំឆ្នាំ",
    "pricing.save": "សន្សំសំចៃប្រមាណ ~១៧%",
    "pricing.perMonth": "/ខែ",
    "pricing.perYear": "/ឆ្នាំ",
    "pricing.placeholder":
      "តម្លៃទាំងនេះគ្រាន់តែជាតម្លៃគំរូសាកល្បង និងអាចមានការប្រែប្រួលមុនពេលដាក់ឱ្យដំណើរការជាផ្លូវការ។",
    "pricing.popular": "ទទួលបានការនិយមបំផុត",
    "pricing.cta.contact": "ទាក់ទងផ្នែកលក់អាជីវកម្ម",
    "pricing.starter.name": "Starter",
    "pricing.starter.desc":
      "សមស្របសម្រាប់អាជីវកម្មខ្នាតតូច ដែលចាប់ផ្តើមប្រើប្រាស់ម៉ឺនុយឌីជីថលជាដំបូង។",
    "pricing.pro.name": "Pro",
    "pricing.pro.desc":
      "សម្រាប់អាជីវកម្មដែលកំពុងរីកចម្រើន និងត្រូវការផ្ទាំងគ្រប់គ្រងកម្រិតខ្ពស់ ប្រព័ន្ធបញ្ជាទិញ និងការគ្រប់គ្រងការងារជាក្រុម។",
    "pricing.pro.badge": "ជម្រើសល្អបំផុតសម្រាប់អាជីវកម្ម",
    "pricing.pro.helper":
      "រួមបញ្ចូលឧបករណ៍ស្នូលសំខាន់ៗដែលអាជីវកម្មទូទៅត្រូវការ ដើម្បីចាប់ផ្តើមប្រតិបត្តិការឌីជីថល។",
    "pricing.custom.name": "Custom",
    "pricing.custom.desc":
      "ហេដ្ឋារចនាសម្ព័ន្ធកម្រិតសហគ្រាស គាំទ្រការតភ្ជាប់ប្រព័ន្ធ POS គ្រប់គ្រងសាខាច្រើន និងការរៀបចំតាមតម្រូវការជាក់លាក់។",
    "pricing.custom.price": "តម្លៃតាមតម្រូវការ",
    "pricing.feature.menu": "ម៉ឺនុយ និងកាតាឡុកឌីជីថល",
    "pricing.feature.menuPro": "ការកំណត់ និងរចនាម៉ឺនុយកម្រិតខ្ពស់",
    "pricing.feature.dashboard": "ផ្ទាំងទិន្នន័យវិភាគអាជីវកម្មកណ្តាល",
    "pricing.feature.orders": "ប្រព័ន្ធតាមដានការបញ្ជាទិញ និងសំណើ",
    "pricing.feature.itemMgmt": "ការគ្រប់គ្រងបញ្ជីទំនិញ និងសេវាកម្មកម្រិតខ្ពស់",
    "pricing.feature.pos": "រចនាសម្ព័ន្ធប្រព័ន្ធដែលអាចតភ្ជាប់ទៅកាន់ POS",
    "pricing.feature.multiBranch": "មុខងារគាំទ្រ និងគ្រប់គ្រងសាខាច្រើន",
    "pricing.feature.support": "សេវាកម្មគាំទ្រអតិថិជនកម្រិតស្តង់ដារ",
    "pricing.feature.prioritySupport": "សេវាកម្មគាំទ្រអាទិភាពពិសេស ២៤/៧",
    "pricing.feature.customWorkflow":
      "គាំទ្រលំហូរការងារកែច្នៃតាមតម្រូវការជាក់ស្តែង",

    "finalCta.eyebrow": "ត្រៀមខ្លួនជាស្រេចសម្រាប់អ្នក",
    "finalCta.title":
      "ចាប់ផ្តើមពីកាតាឡុកឌីជីថលនៅថ្ងៃនេះ ហើយពង្រីកទៅជាប្រព័ន្ធគ្រប់គ្រងអាជីវកម្មដ៏ពេញលេញនៅថ្ងៃស្អែក។",
    "finalCta.subtitle":
      "ចូលរួមជាមួយយើងតាំងពីដំបូង ដើម្បីរួមចំណែកអភិវឌ្ឍប្រព័ន្ធការងាររួមគ្នាជាមួយអាជីវកម្មឈានមុខដទៃទៀត។",

    "footer.brandSummary":
      "DT SaaS ផ្តល់ជូននូវប្រព័ន្ធអេកូឡូស៊ីរួមបញ្ចូលគ្នាតែមួយ សម្រាប់អាជីវកម្មទំនើប រួមមាន ម៉ឺនុយឌីជីថល ប្រព័ន្ធ POS ផ្ទាំងគ្រប់គ្រងប្រតិបត្តិការ និងការគ្រប់គ្រងការបញ្ជាទិញ។",
    "footer.quickLinks": "តំណភ្ជាប់រហ័ស",
    "footer.services": "ដំណោះស្រាយអាជីវកម្ម",
    "footer.contact": "ទំនាក់ទំនងមកយើងខ្ញុំ",
    "footer.contactPlaceholder": "contact@dtsaas.com",
    "footer.rights": "រក្សាសិទ្ធិគ្រប់យ៉ាង។",

    "notFound.title": "រកមិនឃើញទំព័រឡើយ",
    "notFound.description":
      "ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមានក្នុងប្រព័ន្ធ ឬត្រូវបានផ្លាស់ប្តូរទីតាំងជាអចិន្ត្រៃយ៍។",
    "notFound.backHome": "ត្រឡប់ទៅផ្ទាំងគ្រប់គ្រងវិញ",
  },
};
