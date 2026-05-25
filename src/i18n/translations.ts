import type { LanguageCode } from './languages'

export type TranslationKey =
  // nav
  | 'nav.home'
  | 'nav.features'
  | 'nav.pricing'
  | 'nav.contact'

  // common
  | 'common.menu'
  | 'common.closeMenu'
  | 'common.language'

  // ctas
  | 'cta.exploreFeatures'
  | 'cta.viewPlans'
  | 'cta.comingSoon'
  | 'cta.joinEarly'

  // hero
  | 'hero.headline'
  | 'hero.subtitle'

  // business types
  | 'businessTypes.eyebrow'
  | 'businessTypes.title'
  | 'businessTypes.subtitle'
  | 'businessTypes.coffee.name'
  | 'businessTypes.coffee.desc'
  | 'businessTypes.restaurants.name'
  | 'businessTypes.restaurants.desc'
  | 'businessTypes.bakeries.name'
  | 'businessTypes.bakeries.desc'
  | 'businessTypes.buffets.name'
  | 'businessTypes.buffets.desc'
  | 'businessTypes.retail.name'
  | 'businessTypes.retail.desc'
  | 'businessTypes.online.name'
  | 'businessTypes.online.desc'
  | 'businessTypes.carWash.name'
  | 'businessTypes.carWash.desc'
  | 'businessTypes.garages.name'
  | 'businessTypes.garages.desc'
  | 'businessTypes.services.name'
  | 'businessTypes.services.desc'

  // product showcase — analytics
  | 'showcase.analytics.eyebrow'
  | 'showcase.analytics.title'
  | 'showcase.analytics.desc'
  | 'showcase.analytics.b1'
  | 'showcase.analytics.b2'
  | 'showcase.analytics.b3'
  | 'showcase.analytics.b4'

  // product showcase — items
  | 'showcase.items.eyebrow'
  | 'showcase.items.title'
  | 'showcase.items.desc'
  | 'showcase.items.b1'
  | 'showcase.items.b2'
  | 'showcase.items.b3'
  | 'showcase.items.b4'

  // product showcase — catalog
  | 'showcase.catalog.eyebrow'
  | 'showcase.catalog.title'
  | 'showcase.catalog.desc'
  | 'showcase.catalog.b1'
  | 'showcase.catalog.b2'
  | 'showcase.catalog.b3'
  | 'showcase.catalog.b4'

  // placeholders inside showcase visuals
  | 'showcase.placeholder.preview'

  // service labels (used in footer)
  | 'service.digitalMenu'
  | 'service.dashboard'
  | 'service.pos'
  | 'service.orders'
  | 'service.businessManagement'

  // pricing
  | 'pricing.eyebrow'
  | 'pricing.title'
  | 'pricing.subtitle'
  | 'pricing.monthly'
  | 'pricing.annual'
  | 'pricing.save'
  | 'pricing.perMonth'
  | 'pricing.perYear'
  | 'pricing.placeholder'
  | 'pricing.popular'
  | 'pricing.cta.contact'
  | 'pricing.starter.name'
  | 'pricing.starter.desc'
  | 'pricing.pro.name'
  | 'pricing.pro.desc'
  | 'pricing.pro.badge'
  | 'pricing.pro.helper'
  | 'pricing.custom.name'
  | 'pricing.custom.desc'
  | 'pricing.custom.price'
  | 'pricing.feature.menu'
  | 'pricing.feature.menuPro'
  | 'pricing.feature.dashboard'
  | 'pricing.feature.orders'
  | 'pricing.feature.itemMgmt'
  | 'pricing.feature.pos'
  | 'pricing.feature.multiBranch'
  | 'pricing.feature.support'
  | 'pricing.feature.prioritySupport'
  | 'pricing.feature.customWorkflow'

  // final cta
  | 'finalCta.eyebrow'
  | 'finalCta.title'
  | 'finalCta.subtitle'

  // footer
  | 'footer.brandSummary'
  | 'footer.quickLinks'
  | 'footer.services'
  | 'footer.contact'
  | 'footer.contactPlaceholder'
  | 'footer.rights'

  // not found
  | 'notFound.title'
  | 'notFound.description'
  | 'notFound.backHome'

type Dictionary = Record<TranslationKey, string>

export const TRANSLATIONS: Record<LanguageCode, Dictionary> = {
  en: {
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',

    'common.menu': 'Open menu',
    'common.closeMenu': 'Close menu',
    'common.language': 'Language',

    'cta.exploreFeatures': 'Explore Features',
    'cta.viewPlans': 'View Plans',
    'cta.comingSoon': 'Coming Soon',
    'cta.joinEarly': 'Join Early',

    'hero.headline': 'Run your business from one smart digital workspace',
    'hero.subtitle':
      'DT SaaS helps modern businesses present products, manage daily operations, and prepare for digital ordering, POS, and growth — all from one clean platform.',

    'businessTypes.eyebrow': 'Business Types',
    'businessTypes.title': 'Made for the way modern businesses sell',
    'businessTypes.subtitle':
      'From food and drinks to retail and services, DT SaaS helps you present offers clearly, reduce repeated customer questions, and prepare your business for digital operations.',
    'businessTypes.coffee.name': 'Coffee Shops',
    'businessTypes.coffee.desc':
      'Present drinks, add-ons, seasonal items, and prices in a clean digital menu.',
    'businessTypes.restaurants.name': 'Restaurants',
    'businessTypes.restaurants.desc':
      'Organize food, drinks, categories, and order-ready items for faster browsing.',
    'businessTypes.bakeries.name': 'Bakeries',
    'businessTypes.bakeries.desc':
      'Show fresh products, daily availability, and special items clearly.',
    'businessTypes.buffets.name': 'Buffets',
    'businessTypes.buffets.desc':
      'Display included menu items and extra paid items without confusing customers.',
    'businessTypes.retail.name': 'Retail Stores',
    'businessTypes.retail.desc':
      'Turn product lists into a structured catalog customers can browse anytime.',
    'businessTypes.online.name': 'Online Sellers',
    'businessTypes.online.desc':
      'Share one product catalog link instead of repeating product details in chat.',
    'businessTypes.carWash.name': 'Car Wash',
    'businessTypes.carWash.desc':
      'Show service packages, duration, and request-ready information clearly.',
    'businessTypes.garages.name': 'Garages',
    'businessTypes.garages.desc':
      'Present services, inspection packages, and contact-for-price options.',
    'businessTypes.services.name': 'Service Businesses',
    'businessTypes.services.desc':
      'Explain service packages, details, and request options in one simple page.',

    'showcase.analytics.eyebrow': 'Sales Analytics',
    'showcase.analytics.title':
      'Stay in control with clear real-time business reporting',
    'showcase.analytics.desc':
      'Understand what is selling, monitor daily performance, and make better decisions without waiting for manual reports.',
    'showcase.analytics.b1':
      'Track sales trends and daily business performance',
    'showcase.analytics.b2':
      'Identify best-selling products and categories',
    'showcase.analytics.b3':
      'View order, payment, and customer activity summaries',
    'showcase.analytics.b4':
      'Prepare for future POS and branch-level reporting',

    'showcase.items.eyebrow': 'Item Management',
    'showcase.items.title':
      'Manage products, services, prices, and availability with less effort',
    'showcase.items.desc':
      'Create a clean catalog for food, retail, service, or online businesses and update what customers see from one place.',
    'showcase.items.b1': 'Organize products or services by category',
    'showcase.items.b2':
      'Support fixed price, hidden price, and contact-for-price items',
    'showcase.items.b3':
      'Mark products as available, unavailable, or sold out',
    'showcase.items.b4':
      'Prepare catalog data for owner dashboard management',

    'showcase.catalog.eyebrow': 'Digital Catalog',
    'showcase.catalog.title':
      'Give customers a faster way to view what your business offers',
    'showcase.catalog.desc':
      'Let customers scan a QR code or open a shared link to browse your menu, products, services, or offers instantly.',
    'showcase.catalog.b1':
      'Share one public link across QR code, Telegram, Facebook, or posts',
    'showcase.catalog.b2':
      'Reduce repeated manual replies about products and prices',
    'showcase.catalog.b3':
      'Support restaurants, cafés, buffets, shops, garages, and service businesses',
    'showcase.catalog.b4':
      'Start with a digital catalog and grow into POS, dashboard, and operations',

    'showcase.placeholder.preview': 'Preview',

    'service.digitalMenu': 'Digital Menu',
    'service.dashboard': 'Business Dashboard',
    'service.pos': 'POS System',
    'service.orders': 'Orders & Requests',
    'service.businessManagement': 'Business Management',

    'pricing.eyebrow': 'Pricing',
    'pricing.title': 'Simple plans that grow with you',
    'pricing.subtitle':
      'Start small with a digital menu. Upgrade when you need a full business platform.',
    'pricing.monthly': 'Monthly',
    'pricing.annual': 'Annual',
    'pricing.save': 'Save ~17%',
    'pricing.perMonth': '/mo',
    'pricing.perYear': '/year',
    'pricing.placeholder':
      'Prices are placeholders and may change before launch.',
    'pricing.popular': 'Most popular',
    'pricing.cta.contact': 'Contact Us',
    'pricing.starter.name': 'Starter',
    'pricing.starter.desc':
      'For small businesses starting with a digital menu.',
    'pricing.pro.name': 'Pro',
    'pricing.pro.desc':
      'For growing businesses that need dashboard, orders, and team workflow.',
    'pricing.pro.badge': 'Best value for growing businesses',
    'pricing.pro.helper':
      'Includes the core tools most businesses need to start digital operations.',
    'pricing.custom.name': 'Custom',
    'pricing.custom.desc':
      'For businesses preparing for POS, multi-branch, advanced operations, or custom setup.',
    'pricing.custom.price': 'Custom',
    'pricing.feature.menu': 'Digital menu / catalog',
    'pricing.feature.menuPro': 'Advanced menu customization',
    'pricing.feature.dashboard': 'Business dashboard',
    'pricing.feature.orders': 'Orders & requests',
    'pricing.feature.itemMgmt': 'Product/service management',
    'pricing.feature.pos': 'POS-ready setup',
    'pricing.feature.multiBranch': 'Multi-branch support',
    'pricing.feature.support': 'Standard support',
    'pricing.feature.prioritySupport': 'Priority support',
    'pricing.feature.customWorkflow': 'Custom workflow support',

    'finalCta.eyebrow': 'Ready when you are',
    'finalCta.title':
      'Start with a digital catalog. Grow into a complete business platform.',
    'finalCta.subtitle':
      'Join early and shape the platform alongside other forward-thinking businesses.',

    'footer.brandSummary':
      'DT SaaS gives modern businesses everything they need to run operations — Digital Menu, POS, Dashboard, Orders, and more — in one unified platform.',
    'footer.quickLinks': 'Quick Links',
    'footer.services': 'Services',
    'footer.contact': 'Contact',
    'footer.contactPlaceholder': 'contact@dtsaas.com',
    'footer.rights': 'All rights reserved.',

    'notFound.title': 'Page not found',
    'notFound.description':
      'The page you are looking for does not exist or has been moved.',
    'notFound.backHome': 'Back to home',
  },
  km: {
    'nav.home': 'ទំព័រដើម',
    'nav.features': 'មុខងារ',
    'nav.pricing': 'តម្លៃ',
    'nav.contact': 'ទំនាក់ទំនង',

    'common.menu': 'បើកម៉ឺនុយ',
    'common.closeMenu': 'បិទម៉ឺនុយ',
    'common.language': 'ភាសា',

    'cta.exploreFeatures': 'មើលមុខងារ',
    'cta.viewPlans': 'មើលគម្រោង',
    'cta.comingSoon': 'មកដល់ឆាប់ៗ',
    'cta.joinEarly': 'ចូលរួមដំបូង',

    'hero.headline': 'គ្រប់គ្រងអាជីវកម្មរបស់អ្នកក្នុងកន្លែងឌីជីថលតែមួយ',
    'hero.subtitle':
      'DT SaaS ជួយអាជីវកម្មបង្ហាញផលិតផល គ្រប់គ្រងការងារប្រចាំថ្ងៃ និងត្រៀមខ្លួនសម្រាប់ការបញ្ជាទិញ POS និងការរីកចម្រើន។',

    'businessTypes.eyebrow': 'ប្រភេទអាជីវកម្ម',
    'businessTypes.title': 'រចនាសម្រាប់របៀបដែលអាជីវកម្មទំនើបលក់',
    'businessTypes.subtitle':
      'DT SaaS ជួយអាជីវកម្មបង្ហាញផលិតផល និងសេវាកម្មឱ្យច្បាស់ កាត់បន្ថយសំណួរដដែលៗពីអតិថិជន និងត្រៀមអាជីវកម្មសម្រាប់ការគ្រប់គ្រងបែបឌីជីថល។',
    'businessTypes.coffee.name': 'ហាងកាហ្វេ',
    'businessTypes.coffee.desc':
      'បង្ហាញភេសជ្ជៈ ចំណូលបន្ថែម មុខពិសេសតាមរដូវ និងតម្លៃ ក្នុងម៉ឺនុយឌីជីថលស្អាត។',
    'businessTypes.restaurants.name': 'ភោជនីយដ្ឋាន',
    'businessTypes.restaurants.desc':
      'រៀបចំអាហារ ភេសជ្ជៈ ប្រភេទ និងមុខអាហារដែលរួចរាល់ការបញ្ជា ដើម្បីការមើលលឿនជាងមុន។',
    'businessTypes.bakeries.name': 'ហាងនំ',
    'businessTypes.bakeries.desc':
      'បង្ហាញផលិតផលស្រស់ ភាពអាចរកបានប្រចាំថ្ងៃ និងមុខពិសេសច្បាស់លាស់។',
    'businessTypes.buffets.name': 'ប៊ូហ្វេ',
    'businessTypes.buffets.desc':
      'បង្ហាញម៉ឺនុយដែលរួមបញ្ចូល និងមុខបន្ថែមដែលគិតថ្លៃ ដោយមិនធ្វើឱ្យអតិថិជនច្រឡំ។',
    'businessTypes.retail.name': 'ហាងលក់រាយ',
    'businessTypes.retail.desc':
      'ប្តូរបញ្ជីផលិតផលឱ្យទៅជាកាតាឡុករៀបចំល្អ ដែលអតិថិជនអាចមើលបានគ្រប់ពេល។',
    'businessTypes.online.name': 'អ្នកលក់អនឡាញ',
    'businessTypes.online.desc':
      'ចែករំលែកតំណកាតាឡុកផលិតផលតែមួយ ជំនួសការនិយាយព័ត៌មានផលិតផលដដែលៗក្នុងការជជែក។',
    'businessTypes.carWash.name': 'លាងឡាន',
    'businessTypes.carWash.desc':
      'បង្ហាញកញ្ចប់សេវាកម្ម រយៈពេល និងព័ត៌មានសម្រាប់ការស្នើសុំច្បាស់លាស់។',
    'businessTypes.garages.name': 'ហាងជួសជុលឡាន',
    'businessTypes.garages.desc':
      'បង្ហាញសេវាកម្ម កញ្ចប់ត្រួតពិនិត្យ និងជម្រើសតម្លៃតាមការទាក់ទង។',
    'businessTypes.services.name': 'អាជីវកម្មសេវាកម្ម',
    'businessTypes.services.desc':
      'ពន្យល់កញ្ចប់សេវាកម្ម ព័ត៌មានលម្អិត និងជម្រើសសំណើ ក្នុងទំព័រសាមញ្ញតែមួយ។',

    'showcase.analytics.eyebrow': 'ការវិភាគការលក់',
    'showcase.analytics.title':
      'គ្រប់គ្រងអាជីវកម្មរបស់អ្នកបានច្បាស់ ដោយរបាយការណ៍ផ្ទាល់',
    'showcase.analytics.desc':
      'យល់ច្បាស់ពីផលិតផលលក់ដាច់ តាមដានដំណើរការប្រចាំថ្ងៃ និងសម្រេចចិត្តកាន់តែប្រសើរ ដោយមិនបាច់រង់ចាំរបាយការណ៍ដោយដៃ។',
    'showcase.analytics.b1':
      'តាមដាននិន្នាការការលក់ និងដំណើរការអាជីវកម្មប្រចាំថ្ងៃ',
    'showcase.analytics.b2':
      'កំណត់ផលិតផល និងប្រភេទដែលលក់ដាច់បំផុត',
    'showcase.analytics.b3':
      'មើលសរុបការបញ្ជាទិញ ការទូទាត់ និងសកម្មភាពអតិថិជន',
    'showcase.analytics.b4':
      'ត្រៀមសម្រាប់របាយការណ៍ POS និងសាខានាពេលអនាគត',

    'showcase.items.eyebrow': 'ការគ្រប់គ្រងផលិតផល',
    'showcase.items.title':
      'គ្រប់គ្រងផលិតផល សេវាកម្ម តម្លៃ និងភាពអាចរកបាន ដោយចំណាយកម្លាំងតិច',
    'showcase.items.desc':
      'បង្កើតកាតាឡុកស្អាតសម្រាប់អាជីវកម្មអាហារ ការលក់រាយ សេវាកម្ម ឬអនឡាញ ហើយធ្វើបច្ចុប្បន្នភាពអ្វីដែលអតិថិជនឃើញពីកន្លែងតែមួយ។',
    'showcase.items.b1': 'រៀបចំផលិតផល ឬសេវាកម្មតាមប្រភេទ',
    'showcase.items.b2':
      'គាំទ្រតម្លៃជាក់ស្តែង តម្លៃលាក់ និងតម្លៃតាមការទាក់ទង',
    'showcase.items.b3': 'សម្គាល់ផលិតផលថាមាន អស់ ឬមិនអាចរកបាន',
    'showcase.items.b4':
      'ត្រៀមទិន្នន័យកាតាឡុកសម្រាប់គ្រប់គ្រងតាមផ្ទាំងម្ចាស់',

    'showcase.catalog.eyebrow': 'កាតាឡុកឌីជីថល',
    'showcase.catalog.title':
      'ផ្តល់ឱ្យអតិថិជននូវវិធីលឿនជាងមុនក្នុងការមើលអ្វីដែលអាជីវកម្មរបស់អ្នកផ្តល់',
    'showcase.catalog.desc':
      'អនុញ្ញាតឱ្យអតិថិជនស្កេន QR ឬបើកតំណចែករំលែក ដើម្បីមើលម៉ឺនុយ ផលិតផល សេវាកម្ម ឬកម្មវិធីពិសេសភ្លាមៗ។',
    'showcase.catalog.b1':
      'ចែករំលែកតំណសាធារណៈតែមួយតាម QR Telegram Facebook ឬប្រកាស',
    'showcase.catalog.b2':
      'បន្ថយការឆ្លើយតបជាប្រចាំអំពីផលិតផល និងតម្លៃ',
    'showcase.catalog.b3':
      'គាំទ្រភោជនីយដ្ឋាន ហាងកាហ្វេ ប៊ូហ្វេ ហាងលក់ ហាងជួសជុល និងសេវាកម្ម',
    'showcase.catalog.b4':
      'ចាប់ផ្តើមពីកាតាឡុកឌីជីថល ហើយរីកលូតលាស់ទៅ POS ផ្ទាំងគ្រប់គ្រង និងប្រតិបត្តិការ',

    'showcase.placeholder.preview': 'ការមើលជាមុន',

    'service.digitalMenu': 'ម៉ឺនុយឌីជីថល',
    'service.dashboard': 'ផ្ទាំងគ្រប់គ្រងអាជីវកម្ម',
    'service.pos': 'ប្រព័ន្ធ POS',
    'service.orders': 'ការបញ្ជាទិញ និងសំណើ',
    'service.businessManagement': 'ការគ្រប់គ្រងអាជីវកម្ម',

    'pricing.eyebrow': 'តម្លៃ',
    'pricing.title': 'គម្រោងសាមញ្ញដែលរីកលូតលាស់ជាមួយអ្នក',
    'pricing.subtitle':
      'ចាប់ផ្តើមតូចជាមួយម៉ឺនុយឌីជីថល។ ដំឡើងពេលអ្នកត្រូវការប្រព័ន្ធអាជីវកម្មពេញលេញ។',
    'pricing.monthly': 'ប្រចាំខែ',
    'pricing.annual': 'ប្រចាំឆ្នាំ',
    'pricing.save': 'សន្សំ ~១៧%',
    'pricing.perMonth': '/ខែ',
    'pricing.perYear': '/ឆ្នាំ',
    'pricing.placeholder':
      'តម្លៃនេះគ្រាន់តែបណ្តោះអាសន្ន ហើយអាចផ្លាស់ប្តូរមុនពេលដាក់ឱ្យដំណើរការ។',
    'pricing.popular': 'ពេញនិយមបំផុត',
    'pricing.cta.contact': 'ទាក់ទងយើង',
    'pricing.starter.name': 'Starter',
    'pricing.starter.desc':
      'សម្រាប់អាជីវកម្មតូចដែលចាប់ផ្តើមជាមួយម៉ឺនុយឌីជីថល។',
    'pricing.pro.name': 'Pro',
    'pricing.pro.desc':
      'សម្រាប់អាជីវកម្មកំពុងរីកលូតលាស់ ដែលត្រូវការផ្ទាំងគ្រប់គ្រង ការបញ្ជាទិញ និងលំហូរការងារក្រុម។',
    'pricing.pro.badge': 'តម្លៃល្អបំផុតសម្រាប់អាជីវកម្មកំពុងរីកលូតលាស់',
    'pricing.pro.helper':
      'រួមបញ្ចូលឧបករណ៍សំខាន់ៗដែលអាជីវកម្មភាគច្រើនត្រូវការ ដើម្បីចាប់ផ្តើមប្រតិបត្តិការឌីជីថល។',
    'pricing.custom.name': 'Custom',
    'pricing.custom.desc':
      'សម្រាប់អាជីវកម្មដែលត្រៀមសម្រាប់ POS សាខាច្រើន ប្រតិបត្តិការកម្រិតខ្ពស់ ឬការរៀបចំតាមតម្រូវការ។',
    'pricing.custom.price': 'តាមតម្រូវការ',
    'pricing.feature.menu': 'ម៉ឺនុយ / កាតាឡុកឌីជីថល',
    'pricing.feature.menuPro': 'ការកំណត់ម៉ឺនុយកម្រិតខ្ពស់',
    'pricing.feature.dashboard': 'ផ្ទាំងគ្រប់គ្រងអាជីវកម្ម',
    'pricing.feature.orders': 'ការបញ្ជាទិញ និងសំណើ',
    'pricing.feature.itemMgmt': 'ការគ្រប់គ្រងផលិតផល និងសេវាកម្ម',
    'pricing.feature.pos': 'រៀបចំសម្រាប់ POS',
    'pricing.feature.multiBranch': 'គាំទ្រសាខាច្រើន',
    'pricing.feature.support': 'ការគាំទ្រស្តង់ដារ',
    'pricing.feature.prioritySupport': 'ការគាំទ្រអាទិភាព',
    'pricing.feature.customWorkflow': 'ការគាំទ្រលំហូរការងារតាមតម្រូវការ',

    'finalCta.eyebrow': 'ត្រៀមរួចរាល់សម្រាប់អ្នក',
    'finalCta.title':
      'ចាប់ផ្តើមពីកាតាឡុកឌីជីថល ហើយពង្រីកទៅជាប្រព័ន្ធគ្រប់គ្រងអាជីវកម្មពេញលេញ។',
    'finalCta.subtitle':
      'ចូលរួមតាំងពីដំបូង ហើយរួមចំណែករចនាប្រព័ន្ធជាមួយអាជីវកម្មដ៏ឆ្លាតវ័យដទៃទៀត។',

    'footer.brandSummary':
      'DT SaaS ផ្តល់ឱ្យអាជីវកម្មទំនើបនូវអ្វីៗដែលចាំបាច់សម្រាប់ប្រតិបត្តិការ — ម៉ឺនុយឌីជីថល POS ផ្ទាំងគ្រប់គ្រង ការបញ្ជាទិញ និងច្រើនទៀត — ក្នុងវេទិកាតែមួយ។',
    'footer.quickLinks': 'តំណភ្ជាប់រហ័ស',
    'footer.services': 'សេវាកម្ម',
    'footer.contact': 'ទំនាក់ទំនង',
    'footer.contactPlaceholder': 'contact@dtsaas.com',
    'footer.rights': 'រក្សាសិទ្ធិទាំងអស់។',

    'notFound.title': 'រកមិនឃើញទំព័រ',
    'notFound.description':
      'ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមាន ឬត្រូវបានផ្លាស់ប្តូរ។',
    'notFound.backHome': 'ត្រឡប់ទៅទំព័រដើម',
  },
}
