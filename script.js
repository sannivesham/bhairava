/* ==========================================================================
   SRI KALA BHAIRAVA DEVASTHANAM & SRI KALIKA MATHA TEMPLE
   Static Vanilla JS: Bilingual Support (EN/TE), Navigation, Gallery Lightbox,
   Image Placeholders, Live Darshan & Directions Configuration
   ========================================================================== */

(function () {
  'use strict';

  /**
   * OFFICIAL TEMPLE LINKS CONFIGURATION
   * Populate these fields once verified official URLs are available.
   */
  const TEMPLE_CONFIG = {
    // Example: 'https://www.youtube.com/embed/YOUR_STREAM_ID'
    liveDarshanEmbedUrl: '',
    // Example: 'https://www.youtube.com/watch?v=YOUR_STREAM_ID'
    liveDarshanExternalUrl: '',
    // Example: 'https://maps.google.com/?q=...'
    directionsUrl: 'https://maps.app.goo.gl/tZcJAQSwSMxMpE9b8',
    // Example: 'https://www.google.com/maps/embed?pb=...'
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4281.232103525128!2d78.5034360166918!3d15.080940147435763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb467b7fd713bb7%3A0xcdc87bb6b22f2fd9!2sKalabhairava%20Temple!5e0!3m2!1sen!2sin!4v1797515503302!5m2!1sen!2sin'
  };

  /* ==================== TRANSLATIONS (EN / TE) ==================== */
  const TRANSLATIONS = {
    en: {
      'a11y.skip': 'Skip to main content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.temples': 'Temples',
      'nav.timings': 'Darshan Timings',
      'nav.poojas': 'Poojas & Sevas',
      'nav.festivals': 'Festivals',
      'nav.gallery': 'Gallery',
      'nav.live': 'Live Darshan',
      'nav.donations': 'Donations',
      'nav.contact': 'Contact',
      'nav.privacy': 'Privacy Policy',
      'nav.languageLabel': 'Select Language',

      'hero.eyebrow': 'Official Devotional Information Portal',
      'hero.title': 'Sri Kala Bhairava Devasthanam',
      'hero.coTemple': 'Also featuring Sri Kalika Matha Temple • శ్రీ కాళికా మాత ఆలయం',
      'hero.tagline':
        'Welcome to the sacred kshetram of Sri Kala Bhairava Swami and Sri Kalika Matha in Patha Kandukuru, Allagadda Mandal. Revered as the protector of Dharma and bestower of fearlessness, this peaceful sanctuary unites Shiva–Shakti grace through daily archana, sacred festivals, and serene darshan for every visiting devotee.',
      'hero.chip1': 'Shiva–Shakti Kshetram',
      'hero.chip2': 'Daily Nitya Poojas',
      'hero.chip3': 'Patha Kandukuru, AP',
      'hero.ctaPrimary': 'Explore the Temples',
      'hero.ctaSecondary': 'Darshan Timings',
      'hero.quickPoojas': 'Poojas & Sevas',
      'hero.quickLive': 'Live Darshan',
      'hero.quickDonate': 'Donations',
      'hero.quickLocation': 'Temple Location',

      'intro.subtitle': 'Sri Kalika Matha Temple • Patha Kandukuru',
      'intro.entering': 'Entering Sacred Sanctum...',
      'intro.skip': 'Enter Temple →',

      'images.heroMainAlt': 'Sri Kala Bhairava Devasthanam Sacred Sanctum Photograph',
      'images.heroMainLabel': 'Sri Kala Bhairava Hero Photograph',
      'images.heroArchAlt': 'Sri Kala Bhairava Devasthanam Temple Architecture',
      'images.heroArchLabel': 'Temple Architecture',
      'images.aboutBhairavaAlt': 'Sri Kala Bhairava Devasthanam Premises',
      'images.aboutBhairavaLabel': 'Sri Kala Bhairava Devasthanam View',
      'images.aboutKalikaAlt': 'Sri Kalika Matha Temple Entrance',
      'images.aboutKalikaLabel': 'Sri Kalika Matha Temple Entrance',
      'images.bhairavaDeityAlt': 'Sri Kala Bhairava Swami Deity Photograph',
      'images.bhairavaDeityLabel': 'Sri Kala Bhairava — Deity Portrait',
      'images.kalikaDeityAlt': 'Sri Kalika Matha Deity Photograph',
      'images.kalikaDeityLabel': 'Sri Kalika Matha — Deity Portrait',
      'images.festivalMainAlt': 'Temple Annual Festival Celebration',
      'images.festivalMainLabel': 'Temple Festival Photograph',
      'images.poojaMainAlt': 'Special Temple Pooja Occasion',
      'images.poojaMainLabel': 'Special Pooja Photograph',

      'about.kicker': 'Sacred Heritage & Overview',
      'about.title': 'About the Temples',
      'about.subtitle':
        'Rooted in devotion and traditional worship, the sacred complex at Patha Kandukuru brings together the sanctums of Sri Kala Bhairava Swami and Sri Kalika Matha.',
      'about.bhairavaBadge': 'Primary Sanctum',
      'about.bhairavaTitle': 'Sri Kala Bhairava Devasthanam',
      'about.kalikaBadge': 'Sacred Shrine',
      'about.kalikaTitle': 'Sri Kalika Matha Temple',
      'about.labels.intro': 'Temple Introduction',
      'about.labels.history': 'Sacred Heritage',
      'about.labels.significance': 'Religious Significance',
      'about.labels.traditions': 'Temple Traditions',
      'about.labels.importance': 'Importance for Devotees',

      'about.bhairava.intro':
        'Sri Kala Bhairava Devasthanam (also revered locally as Sri Somula Kala Bhairava Swamy Temple) stands as a serene spiritual center in Patha Kandukuru village, welcoming pilgrims from across Nandyal district and neighboring regions.',
      'about.bhairava.history':
        'Maintained and nurtured with deep community devotion through the Sri Somula Kala Bhairava Swamy Development Committee, the temple has grown into a cherished place of worship with carved stone gopurams and dedicated sanctum halls.',
      'about.bhairava.significance':
        'Sri Kala Bhairava is worshipped as Kshetrapalaka and the guardian of cosmic time (Kala) and righteousness (Dharma), blessing devotees with fearlessness, clarity, and protection from obstacles.',
      'about.bhairava.traditions':
        'Daily worship follows sacred Hindu temple customs with floral and betel-leaf alankaram, deeparadhana, rudraksha offerings, and special prayers on Ashtami, Amavasya, and Sundays.',
      'about.bhairava.importance':
        'Devotees visit the sanctum seeking peace of mind, spiritual discipline, family well-being, and divine blessings before embarking on important life journeys.',

      'about.kalika.intro':
        'Located right beside the Sri Kala Bhairava sanctum within the same sacred courtyard, Sri Kalika Matha Temple offers a serene and powerful shrine dedicated to the Divine Mother.',
      'about.kalika.history':
        'Built with traditional black-stone architectural carving and golden kalasha shikharam, the shrine reflects enduring Shakti devotion and serves as an integral pillar of the temple complex.',
      'about.kalika.significance':
        'Sri Kalika Matha embodies the compassionate and protective grace of Adi Shakti, revered by devotees for inner strength, removal of negativity, and auspiciousness in family life.',
      'about.kalika.traditions':
        'Traditional Devi worship includes kumkumarchana, turmeric and vermilion offerings, fresh floral garlands, lemon garlands, and bangle offerings presented with devotion by visiting families.',
      'about.kalika.importance':
        'Pilgrims offer prayers to both Sri Kala Bhairava and Sri Kalika Matha together, experiencing a harmonious balance of Shiva-Shakti grace and spiritual tranquility.',

      'deities.kicker': 'Sacred Sanctums',
      'deities.title': 'Sri Kala Bhairava & Sri Kalika Matha',
      'deities.subtitle':
        'Dedicated sanctum profiles honoring both presiding deities worshipped at Patha Kandukuru.',
      'deities.labels.intro': 'Deity Introduction',
      'deities.labels.goddessIntro': 'Goddess Introduction',
      'deities.labels.significance': 'Religious Significance',
      'deities.labels.templeInfo': 'Relevant Temple Information',
      'deities.ctaTimings': 'View Darshan Timings',
      'deities.ctaSevas': 'Explore Poojas & Sevas →',

      'deities.bhairava.tag': 'Presiding Deity',
      'deities.bhairava.name': 'Sri Kala Bhairava',
      'deities.bhairava.intro':
        'Sri Kala Bhairava is revered in Hindu tradition as a sacred form of Lord Shiva associated with cosmic time (Kala), protection, and dharma. Devotees offer prayers seeking clarity, courage, and spiritual discipline.',
      'deities.bhairava.significance':
        'Within the sanctum, Sri Kala Bhairava Swami is adorned with a silver crown, rudraksha malas, fresh flower garlands, and a sacred betel-leaf arch, symbolizing vigilance, purity, and benevolent protection.',
      'deities.bhairava.templeInfo':
        'Devotees are requested to observe quiet reverence inside the garbhagriha premises. Traditional attire is encouraged, and archana or special sankalpam enquiries may be made at the temple office.',

      'deities.kalika.tag': 'Sacred Mother Shrine',
      'deities.kalika.name': 'Sri Kalika Matha',
      'deities.kalika.intro':
        'Sri Kalika Matha is worshipped as a compassionate yet transformative manifestation of the Divine Mother (Adi Shakti), venerated by devotees for inner strength, protection, and auspicious grace.',
      'deities.kalika.significance':
        'Adorned with silk robes, fresh hibiscus and jasmine garlands, lemon garlands, and sacred trishul offerings, Sri Kalika Matha showers courage, prosperity, and maternal protection upon sincere devotees.',
      'deities.kalika.templeInfo':
        'Devotees frequently offer turmeric, kumkum, flowers, and bangles as tokens of gratitude and prayer. Both Sri Kala Bhairava and Sri Kalika Matha sanctums are accessible within the same courtyard.',

      'timings.kicker': 'Temple Schedule',
      'timings.title': 'Darshan Timings',
      'timings.subtitle':
        'Daily sanctum darshan sessions for Sri Kala Bhairava Devasthanam and Sri Kalika Matha Temple.',
      'timings.pending': 'Open Daily • Confirm Slot at Temple Office',
      'timings.morning.title': 'Morning Darshan',
      'timings.morning.note': 'Suprabhatham, Morning Abhishekam & Nitya Darshan',
      'timings.evening.title': 'Evening Darshan',
      'timings.evening.note': 'Pradosha Kala, Deeparadhana & Evening Harathi',
      'timings.special.title': 'Special Darshan Days',
      'timings.special.note': 'Ashtami, Amavasya, Rahu Kaalam & Auspicious Sundays',
      'timings.occasion.title': 'Festival & Occasion Hours',
      'timings.occasion.note': 'Extended Darshan During Navaratri, Shivaratri & Annual Utsavams',
      'timings.noticeLabel': 'Devotee Note',
      'timings.noticeText':
        'Exact opening and closing hours may vary seasonally and on festival days. Visitors travelling from afar can check specific pooja or abhishekam times directly at the temple office.',

      'poojas.kicker': 'Sacred Offerings',
      'poojas.title': 'Poojas & Sevas',
      'poojas.subtitle':
        'Daily worship and special devotional sevas performed in accordance with traditional temple customs.',
      'poojas.schedulePlaceholder': 'Enquire at the Temple Seva Counter',
      'poojas.daily.tag': 'Nitya Seva',
      'poojas.daily.title': 'Daily Poojas',
      'poojas.daily.desc':
        'Regular daily worship including Suprabhatham, Naivedyam, and Deeparadhana performed at both Sri Kala Bhairava Devasthanam and Sri Kalika Matha Temple.',
      'poojas.special.tag': 'Vishesha Seva',
      'poojas.special.title': 'Special Poojas',
      'poojas.special.desc':
        'Dedicated poojas conducted on Kalabhairava Ashtami, Amavasya, Purnima, and auspicious Fridays and Sundays.',
      'poojas.abhishekam.tag': 'Sacred Bathing Ritual',
      'poojas.abhishekam.title': 'Abhishekam',
      'poojas.abhishekam.desc':
        'Traditional Rudrabhishekam and Panchamrita Abhishekam rituals offered with Vedic chants and sacred bilva/floral offerings.',
      'poojas.archana.tag': 'Devotee Prayer',
      'poojas.archana.title': 'Archana',
      'poojas.archana.desc':
        'Ashtottara Shatanama and Kumkumarchana offerings performed in the names and gotram of devotees at both sanctums.',
      'poojas.other.tag': 'Additional Sevas',
      'poojas.other.title': 'Other Temple Sevas & Sankalpam',
      'poojas.other.desc':
        'Special homams, vahanam pooja, and festival sponsorships are arranged directly through the temple office counter. Please reach out via our Contact page for assistance.',
      'poojas.enquiryBtn': 'Seva Enquiry & Temple Location',

      'festivals.kicker': 'Sacred Calendar',
      'festivals.title': 'Festivals & Special Occasions',
      'festivals.subtitle':
        'Major sacred occasions and devotional celebrations observed throughout the year according to the Telugu Panchangam.',
      'festivals.datePlaceholder': 'As per Telugu Panchangam',
      'festivals.important.title': 'Kalabhairava Ashtami & Mahashivaratri',
      'festivals.important.desc':
        'Marked by special abhishekams, floral alankaram, night-long bhajans, and deeparadhana attracting devotees from across the region.',
      'festivals.special.title': 'Devi Navaratri & Shakti Poojas',
      'festivals.special.desc':
        'Special Sri Kalika Matha alankaram, kumkumarchana, and lemon-garland offerings observed with great devotion during Navaratri and auspicious Fridays.',
      'festivals.annual.title': 'Annual Celebrations & Utsavams',
      'festivals.annual.desc':
        'Annual temple celebrations, special homams, and traditional processions uniting devotees in prayer and community spirit.',
      'festivals.events.title': 'Monthly Ashtami, Amavasya & Annadanam',
      'festivals.events.desc':
        'Monthly Krishna Ashtami, Amavasya, and Karthika Masam gatherings featuring Vedic chanting, deepotsavam, and anna prasadam.',

      'gallery.kicker': 'Visual Archive',
      'gallery.title': 'Temple Photo Gallery',
      'gallery.subtitle':
        'Browse photographs across Temple architecture, Deities, Festivals, Poojas, and Events. Select any frame to open the full-screen viewer.',
      'gallery.filters.all': 'All',
      'gallery.filters.temple': 'Temple',
      'gallery.filters.deities': 'Deities',
      'gallery.filters.festivals': 'Festivals',
      'gallery.filters.poojas': 'Poojas',
      'gallery.filters.events': 'Events',
      'gallery.items.arch': 'Temple Architecture',
      'gallery.items.bhairava': 'Sri Kala Bhairava Sanctum',
      'gallery.items.kalika': 'Sri Kalika Matha Sanctum',
      'gallery.items.interior': 'Temple Interior Mandapam',
      'gallery.items.g1': 'Temple Courtyard & Gopuram',
      'gallery.items.g2': 'Daily Pooja & Deeparadhana',
      'gallery.items.g3': 'Festival Illumination & Decor',
      'gallery.items.g4': 'Community & Religious Events',

      'live.badge': 'Live Broadcast',
      'live.title': 'Live Darshan',
      'live.desc':
        'Devotees wishing to join prayers remotely will be able to access official temple broadcasts here whenever live streaming is enabled by the Devasthanam.',
      'live.watchBtn': 'Watch Live',
      'live.externalBtn': 'Official Stream Updates',
      'live.placeholderTitle': 'Special Occasion Live Broadcast',
      'live.placeholderSub':
        'Live darshan streaming is activated during major festivals and auspicious occasions. Visit the temple in person for daily darshan.',
      'live.pendingNotice':
        'Live streaming is currently offline and goes live during special temple festivals and auspicious poojas.',

      'donations.kicker': 'Sacred Contributions',
      'donations.title': 'Donations & Seva Information',
      'donations.subtitle':
        'Donors wishing to contribute toward temple development may submit their offerings via the official temple bank account or QR code below.',
      'donations.offeringTitle': 'Temple Donations',
      'donations.offeringDesc':
        'Official account details for M/S Sri Somula Kala Bhairava Swamy Development Committee.',
      'donations.bankHeading': 'Official Bank Details',
      'donations.fields.accountName': 'Account Name',
      'donations.fields.bankName': 'Bank & Branch',
      'donations.fields.accountNo': 'Account Number',
      'donations.fields.ifsc': 'IFSC Code',
      'donations.values.accountName': 'M/S SRI SOMULA KALA BHAIRAVA SWAMY DEVELOPMENT COMMITTEE',
      'donations.values.bankName': 'UNION BANK, ALLAGADDA',
      'donations.values.accountNo': '002010100357260',
      'donations.values.ifsc': 'UBIN0800201',
      'donations.pending': 'To be updated once officially provided',
      'donations.upiHeading': 'Official Donation QR Code',
      'donations.qrAlt':
        'Official Temple Donation Bank Account and QR Code — M/S Sri Somula Kala Bhairava Swamy Development Committee',
      'donations.upiCaption':
        'Scan the official Sri Kala Bhairava Swamy QR code above using any UPI app.',
      'donations.upiPending':
        'Official UPI ID and verified QR code will be displayed here once provided by the temple administration.',
      'donations.instructionsTitle': 'Donation Instructions:',
      'donations.instructionsText':
        'Please verify the account name “M/S SRI SOMULA KALA BHAIRAVA SWAMY DEVELOPMENT COMMITTEE” before confirming your transfer.',
      'donations.sevaInfoTitle': 'Seva Information',
      'donations.sevaInfoDesc':
        'A dedicated guide for devotees wishing to participate in daily or special sevas at Sri Kala Bhairava Devasthanam and Sri Kalika Matha Temple.',
      'donations.sevaPoints.sankalpamTitle': 'Sankalpam & Gotram Details',
      'donations.sevaPoints.sankalpamText':
        'Guidance on providing devotee names and gotram at the temple seva counter will be updated.',
      'donations.sevaPoints.samagriTitle': 'Pooja Samagri & Attire',
      'donations.sevaPoints.samagriText':
        'Traditional attire recommendations and temple-specific pooja samagri instructions will be added here.',
      'donations.sevaPoints.receiptTitle': 'Official Seva Receipts',
      'donations.sevaPoints.receiptText':
        'All authorized sevas and donations are recorded exclusively through official temple receipts.',
      'donations.sevaPoints.enquiryTitle': 'Donation & Seva Enquiry Contact',
      'donations.sevaPoints.enquiryText':
        'Contact phone and email for donation & seva enquiries will be updated in the Contact section.',
      'donations.contactBtn': 'Contact Temple Office',

      'contact.kicker': 'Visit & Reach Us',
      'contact.title': 'Location & Contact',
      'contact.subtitle':
        'Patha Kandukuru Village, Allagadda Mandal, Nandyal District, Andhra Pradesh – 518543. Visit the temple in person or use Google Maps for directions.',
      'contact.detailsTitle': 'Temple Office & Address',
      'contact.addressLabel': 'Temple Address',
      'contact.addressValue':
        'Patha Kandukuru Village, Allagadda Mandal, Nandyal District, Andhra Pradesh – 518543, India',
      'contact.phoneLabel': 'Temple Office Desk',
      'contact.phoneValue': 'In-person enquiries available at the Temple Office Counter, Patha Kandukuru',
      'contact.emailLabel': 'Administration',
      'contact.emailValue': 'M/S Sri Somula Kala Bhairava Swamy Development Committee',
      'contact.officeLabel': 'Visiting Hours',
      'contact.officeValue': 'Open daily during Morning & Evening Darshan Sessions',
      'contact.directionsBtn': 'Get Directions',
      'contact.directionsPending':
        'Official Google Maps directions link will be activated once the verified temple location is supplied.',
      'contact.mapTitle': 'Google Maps Location',
      'contact.mapPlaceholder':
        'An interactive Google Maps embed will appear here once the verified temple location is supplied. No approximate or unrelated map is shown.',
      'contact.mapReady':
        'Official Google Maps directions link is connected. Tap below to open the temple location directly in Google Maps.',
      'contact.openMapBtn': 'Open in Google Maps',

      'footer.coTemple': 'Featuring Sri Kalika Matha Temple • శ్రీ కాళికా మాత ఆలయం',
      'footer.blessing': 'May peace, devotion, and auspiciousness grace every devotee.',
      'footer.quickLinks': 'Quick Links',
      'footer.devoteeLinks': 'Devotee Services',
      'footer.contactTitle': 'Temple Information',
      'footer.addressPlaceholder': 'Patha Kandukuru, Allagadda Mandal, Nandyal Dist., AP – 518543',
      'footer.phonePlaceholder': 'Open Daily • Morning & Evening Darshan',
      'footer.locationLink': 'View Location & Map →',
      'footer.copyright': '© 2026 Sri Kala Bhairava Devasthanam. All rights reserved.',
      'footer.closing': 'Subham Bhavatu • శుభం భవతు',

      'mobile.hero.intro':
        'Welcome to the sacred abode of Sri Kala Bhairava Swami & Sri Kalika Matha in Patha Kandukuru — a peaceful sanctuary of daily archana, timeless devotion, and divine grace.',
      'mobile.hero.cta': 'Explore Temple',
      'mobile.exploreTemples.title': 'Our Temples',
      'mobile.exploreTemples.bhairavaIntro':
        'Presiding sanctum of Sri Kala Bhairava. View deity details and temple timings.',
      'mobile.exploreTemples.kalikaIntro':
        'Sacred shrine of Sri Kalika Matha. Explore Goddess details and worship info.',
      'mobile.viewMore': 'View More →',
      'mobile.clickHere': 'Click here',
      'mobile.photoNext': 'Next →',
      'mobile.exploreSections.kicker': 'Devotee Services',
      'mobile.exploreSections.title': 'Temple Services & Gallery',
      'mobile.boxes.darshan': 'Check morning, evening, and special darshan schedules.',
      'mobile.boxes.poojas': 'View daily poojas, abhishekam, and archana details.',
      'mobile.boxes.festivals': 'Explore annual festivals and special pooja occasions.',
      'mobile.boxes.live': 'Access live darshan broadcast updates when available.',
      'mobile.boxes.donations': 'Official Temple Development Committee Bank & QR details available.',
      'mobile.boxes.contact': 'Patha Kandukuru Village, Allagadda Mandal, Nandyal Dist., AP – 518543.',
      'mobile.cards.history': 'Temple History',
      'mobile.cards.gallery': 'Photo Gallery',
      'mobile.cards.contact': 'Contact & Location',
      'mobile.nav.history': 'Temple History & About',
      'mobile.nav.contact': 'Contact & Location',
      'mobile.backHome': '← Back to Home',
      'mobile.visitKalika': 'Visit Sri Kalika Matha →',
      'mobile.visitBhairava': 'Visit Sri Kala Bhairava →',

      'privacy.kicker': 'Website & App Policy',
      'privacy.title': 'Privacy Policy',
      'privacy.subtitle':
        'How our official website and mobile app for Sri Kala Bhairava Devasthanam and Sri Kalika Matha Temple protect visitor and family privacy.',
      'privacy.updated': 'Effective Date: December 2026',
      'privacy.s1Title': '1. No Personal Data Collection',
      'privacy.s1Text':
        'Our website and mobile app serve as an informational portal for devotees. We do not require user accounts, logins, contact forms, or registration, and we do not collect, store, or sell personal information on any backend server.',
      'privacy.s2Title': '2. Browser Language Preference',
      'privacy.s2Text':
        'When you switch between English and Telugu, your selected language preference is saved locally inside your browser (localStorage) solely so pages stay in your chosen language. This preference never leaves your device.',
      'privacy.s3Title': '3. Advertisements (Google AdMob — Child-Safe)',
      'privacy.s3Text':
        'Advertisements displayed in our app are provided by Google AdMob. All ads are configured to be child-safe, family-friendly, and appropriate for all ages in accordance with Google AdMob and child-directed advertising policies. Google AdMob may process limited, non-personal technical signals as governed by Google’s Privacy Policy to serve safe, compliant advertisements.',
      'privacy.s4Title': '4. Safe for All Ages (App & Website)',
      'privacy.s4Text':
        'Both our mobile application and official website are dedicated to devotional temple information and are completely safe for all ages, including children and families.',
      'privacy.s5Title': '5. Third-Party Services & External Links',
      'privacy.s5Text':
        'To display English and Telugu fonts, interactive temple maps, and directions, this website uses Google Fonts and embeds or links to Google Maps. When you load the embedded map or open external links (such as Google Maps or official broadcasts), those services operate under their own privacy policies.',
      'privacy.s6Title': '6. Donations & Payments',
      'privacy.s6Text':
        'This website does not process online payments or collect card, bank, or UPI credentials. Please verify any official temple banking or offering details directly with the temple office before making a contribution.',
      'privacy.s7Title': '7. Policy Updates & Contact',
      'privacy.s7Text':
        'This policy may be updated as new official temple services are added. For any questions regarding temple information, our app, or this website, please visit our Location & Contact page.'
    },

    te: {
      'a11y.skip': 'ప్రధాన విషయానికి వెళ్లండి',
      'nav.home': 'ముఖపత్రం',
      'nav.about': 'ఆలయ వివరాలు',
      'nav.temples': 'ఆలయాలు',
      'nav.timings': 'దర్శన సమయాలు',
      'nav.poojas': 'పూజలు & సేవలు',
      'nav.festivals': 'ఉత్సవాలు',
      'nav.gallery': 'చిత్రమాలిక',
      'nav.live': 'ప్రత్యక్ష దర్శనం',
      'nav.donations': 'విరాళాలు',
      'nav.contact': 'సంప్రదించండి',
      'nav.privacy': 'గోప్యతా విధానం',
      'nav.languageLabel': 'భాషను ఎంచుకోండి',

      'hero.eyebrow': 'అధికారిక ఆలయ సమాచార వేదిక',
      'hero.title': 'శ్రీ కాలభైరవ దేవస్థానం',
      'hero.coTemple': 'శ్రీ కాళికా మాత ఆలయంతో కూడిన పవిత్ర క్షేత్రం • Sri Kalika Matha Temple',
      'hero.tagline':
        'నంద్యాల జిల్లా, ఆళ్లగడ్డ మండలం, పాత కందుకూరులో కొలువైన శ్రీ కాలభైరవ స్వామి మరియు శ్రీ కాళికా మాత దివ్య క్షేత్రానికి భక్తులకు సాదర స్వాగతం. ధర్మ రక్షకుడు, అభయప్రదాత అయిన శ్రీ కాలభైరవ స్వామి మరియు కరుణామయి శ్రీ కాళికా మాత శివశక్తి అనుగ్రహంతో నిత్య పూజలు, విశేష ఉత్సవాలు మరియు ప్రశాంత దర్శనాన్ని ప్రసాదిస్తున్నారు.',
      'hero.chip1': 'శివ–శక్తి క్షేత్రం',
      'hero.chip2': 'నిత్య పూజలు & హారతి',
      'hero.chip3': 'పాత కందుకూరు, ఆం.ప్ర.',
      'hero.ctaPrimary': 'ఆలయ విశేషాలు చూడండి',
      'hero.ctaSecondary': 'దర్శన సమయాలు',
      'hero.quickPoojas': 'పూజలు & సేవలు',
      'hero.quickLive': 'ప్రత్యక్ష దర్శనం',
      'hero.quickDonate': 'విరాళాలు',
      'hero.quickLocation': 'ఆలయ చిరునామా',

      'intro.subtitle': 'శ్రీ కాళికా మాత ఆలయం • పాత కందుకూరు',
      'intro.entering': 'పవిత్ర సన్నిధిలోకి ప్రవేశిస్తున్నాము...',
      'intro.skip': 'ఆలయంలోకి ప్రవేశించండి →',

      'images.heroMainAlt': 'శ్రీ కాలభైరవ దేవస్థానం ప్రధాన చిత్రం',
      'images.heroMainLabel': 'శ్రీ కాలభైరవ ప్రధాన చిత్రం',
      'images.heroArchAlt': 'శ్రీ కాలభైరవ దేవస్థానం ఆలయ నిర్మాణ శిల్పం',
      'images.heroArchLabel': 'ఆలయ నిర్మాణం',
      'images.aboutBhairavaAlt': 'శ్రీ కాలభైరవ దేవస్థానం ప్రాంగణం',
      'images.aboutBhairavaLabel': 'శ్రీ కాలభైరవ దేవస్థానం దృశ్యం',
      'images.aboutKalikaAlt': 'శ్రీ కాళికా మాత ఆలయ ప్రవేశ ద్వారం',
      'images.aboutKalikaLabel': 'శ్రీ కాళికా మాత ఆలయ ప్రవేశం',
      'images.bhairavaDeityAlt': 'శ్రీ కాలభైరవ స్వామి మూలవిరాట్ చిత్రం',
      'images.bhairavaDeityLabel': 'శ్రీ కాలభైరవ స్వామి — దివ్య రూపం',
      'images.kalikaDeityAlt': 'శ్రీ కాళికా మాత మూలవిరాట్ చిత్రం',
      'images.kalikaDeityLabel': 'శ్రీ కాళికా మాత — దివ్య రూపం',
      'images.festivalMainAlt': 'ఆలయ వార్షిక ఉత్సవ దృశ్యం',
      'images.festivalMainLabel': 'ఆలయ ఉత్సవ చిత్రం',
      'images.poojaMainAlt': 'ప్రత్యేక ఆలయ పూజా కార్యక్రమం',
      'images.poojaMainLabel': 'ప్రత్యేక పూజా చిత్రం',

      'about.kicker': 'పవిత్ర చరిత్ర & విశిష్టత',
      'about.title': 'ఆలయాల పరిచయం',
      'about.subtitle':
        'భక్తి మరియు సనాతన పూజా సంప్రదాయాలతో పాత కందుకూరులో శ్రీ కాలభైరవ స్వామి మరియు శ్రీ కాళికా మాత పవిత్ర సన్నిధులు కొలువై ఉన్నాయి.',
      'about.bhairavaBadge': 'ప్రధాన ఆలయం',
      'about.bhairavaTitle': 'శ్రీ కాలభైరవ దేవస్థానం',
      'about.kalikaBadge': 'పవిత్ర సన్నిధి',
      'about.kalikaTitle': 'శ్రీ కాళికా మాత ఆలయం',
      'about.labels.intro': 'ఆలయ పరిచయం',
      'about.labels.history': 'ఆలయ చరిత్ర & నేపథ్యం',
      'about.labels.significance': 'ఆధ్యాత్మిక విశిష్టత',
      'about.labels.traditions': 'ఆలయ సంప్రదాయాలు',
      'about.labels.importance': 'భక్తులకు ప్రాముఖ్యత',

      'about.bhairava.intro':
        'శ్రీ కాలభైరవ దేవస్థానం (శ్రీ సోముల కాలభైరవ స్వామి దేవాలయంగా కూడా ప్రసిద్ధి) నంద్యాల జిల్లా పాత కందుకూరు గ్రామంలో ప్రశాంతమైన ఆధ్యాత్మిక కేంద్రంగా భక్తులకు దర్శనమిస్తోంది.',
      'about.bhairava.history':
        'శ్రీ సోముల కాలభైరవ స్వామి డెవలప్‌మెంట్ కమిటీ మరియు భక్తుల సహకారంతో శిల్పకళా గోపురాలతో కూడిన పవిత్ర క్షేత్రంగా ఈ ఆలయం అభివృద్ధి చెందుతోంది.',
      'about.bhairava.significance':
        'శ్రీ కాలభైరవ స్వామిని క్షేత్రపాలకునిగా, కాలానికి మరియు ధర్మానికి అధిపతిగా ఆరాధిస్తారు. స్వామి కృపతో భక్తులకు అభయం, మనఃశాంతి మరియు కార్యసిద్ధి కలుగుతాయని విశ్వాసం.',
      'about.bhairava.traditions':
        'నిత్య పూజలతో పాటు తమలపాకుల తోరణం, పూల అలంకరణ, రుద్రాక్ష మాలలు మరియు అష్టమి, అమావాస్య, ఆదివారాలలో విశేష ఆరాధనలు నిర్వహించబడతాయి.',
      'about.bhairava.importance':
        'భక్తులు మనఃశాంతి, కుటుంబ క్షేమం మరియు ఆటంకాల నివారణ కోసం స్వామి సన్నిధిని దర్శించి ప్రార్థిస్తారు.',

      'about.kalika.intro':
        'శ్రీ కాలభైరవ స్వామి ఆలయ ప్రాంగణంలోనే పక్కన శ్రీ కాళికా మాత ఆలయం దివ్యమైన శక్తి పీఠంగా భక్తులను అనుగ్రహిస్తోంది.',
      'about.kalika.history':
        'నల్లరాతి శిల్పకళా గోపురం మరియు స్వర్ణ కలశంతో నిర్మితమైన ఈ సన్నిధి అమ్మవారి అఖండ శక్తి భక్తికి ప్రతీకగా నిలుస్తోంది.',
      'about.kalika.significance':
        'శ్రీ కాళికా మాత ఆదిశక్తి యొక్క కరుణామయ మరియు రక్షణాత్మక రూపం. అమ్మవారి ఆరాధన ఆంతరిక బలాన్ని, ధైర్యాన్ని మరియు శుభాలను ప్రసాదిస్తుంది.',
      'about.kalika.traditions':
        'నిమ్మకాయల దండలు, కుంకుమార్చన, గాజుల సమర్పణ మరియు విశేష పుష్పాలంకరణలతో అమ్మవారికి భక్తిశ్రద్ధలతో పూజలు నిర్వహిస్తారు.',
      'about.kalika.importance':
        'భక్తులు శ్రీ కాలభైరవ స్వామితో పాటు శ్రీ కాళికా మాతను దర్శించి శివశక్తి అనుగ్రహాన్ని పొందుతారు.',

      'deities.kicker': 'దివ్య సన్నిధులు',
      'deities.title': 'శ్రీ కాలభైరవ స్వామి & శ్రీ కాళికా మాత',
      'deities.subtitle':
        'పాత కందుకూరు క్షేత్రంలో కొలువైన శ్రీ కాలభైరవ స్వామి మరియు శ్రీ కాళికా మాత దివ్య స్వరూపాల వివరాలు.',
      'deities.labels.intro': 'దైవ పరిచయం',
      'deities.labels.goddessIntro': 'అమ్మవారి పరిచయం',
      'deities.labels.significance': 'ధార్మిక విశిష్టత',
      'deities.labels.templeInfo': 'ఆలయ సంబంధిత సమాచారం',
      'deities.ctaTimings': 'దర్శన సమయాలు చూడండి',
      'deities.ctaSevas': 'పూజలు & సేవలు చూడండి →',

      'deities.bhairava.tag': 'ప్రధాన దైవం',
      'deities.bhairava.name': 'శ్రీ కాలభైరవ స్వామి',
      'deities.bhairava.intro':
        'సనాతన ధర్మంలో శ్రీ కాలభైరవ స్వామి కాలానికి అధిపతిగా, ధర్మ రక్షకునిగా మరియు పరమశివుని పవిత్ర స్వరూపంగా పూజింపబడతారు. భక్తులు ధైర్యం, మనఃశాంతి మరియు సన్మార్గం కోసం స్వామిని ప్రార్థిస్తారు.',
      'deities.bhairava.significance':
        'గర్భగుడిలో వెండి కిరీటం, రుద్రాక్ష మాలలు, పుష్పహారాలు మరియు పచ్చని తమలపాకుల తోరణంతో శోభిల్లుతూ స్వామి భక్తులకు అభయప్రదానంగా దర్శనమిస్తారు.',
      'deities.bhairava.templeInfo':
        'భక్తులు గర్భాలయ ప్రాంగణంలో ప్రశాంతతను పాటిస్తూ సంప్రదాయ వస్త్రధారణతో దర్శనం చేసుకోవాలి. అర్చన మరియు ప్రత్యేక సేవల వివరాల కోసం ఆలయ కార్యాలయాన్ని సంప్రదించవచ్చు.',

      'deities.kalika.tag': 'పవిత్ర అమ్మవారి సన్నిధి',
      'deities.kalika.name': 'శ్రీ కాళికా మాత',
      'deities.kalika.intro':
        'శ్రీ కాళికా మాత ఆదిశక్తి యొక్క కరుణామయ మరియు రక్షణాత్మక దివ్య స్వరూపంగా ఆరాధింపబడుతుంది. భక్తులు ఆంతరిక శక్తి, అభయం మరియు శుభప్రదమైన అనుగ్రహం కోసం అమ్మవారిని సేవిస్తారు.',
      'deities.kalika.significance':
        'పట్టు వస్త్రాలు, మందార మరియు మల్లెపూల మాలలు, నిమ్మకాయల దండ మరియు త్రిశూల అలంకరణతో అమ్మవారు భక్తులకు ఐశ్వర్యాన్ని, రక్షణను ప్రసాదిస్తారు.',
      'deities.kalika.templeInfo':
        'భక్తులు అమ్మవారికి పసుపు, కుంకుమ, పుష్పాలు మరియు గాజులను భక్తితో సమర్పిస్తారు. ఒకే ఆలయ ప్రాంగణంలో ఇరు సన్నిధుల దర్శనం కలుగుతుంది.',

      'timings.kicker': 'ఆలయ వేళలు',
      'timings.title': 'దర్శన సమయాలు',
      'timings.subtitle':
        'శ్రీ కాలభైరవ దేవస్థానం మరియు శ్రీ కాళికా మాత ఆలయ నిత్య దర్శన వేళలు.',
      'timings.pending': 'ప్రతిరోజూ తెరిచి ఉంటుంది • ఆలయ కార్యాలయంలో నిర్ధారించుకోండి',
      'timings.morning.title': 'ఉదయ దర్శనం',
      'timings.morning.note': 'సుప్రభాతం, ఉదయకాల అభిషేకం & నిత్య దర్శనం',
      'timings.evening.title': 'సాయంత్ర దర్శనం',
      'timings.evening.note': 'ప్రదోష కాలం, దీపారాధన & సాయంకాల హారతి',
      'timings.special.title': 'ప్రత్యేక దర్శన దినాలు',
      'timings.special.note': 'అష్టమి, అమావాస్య, రాహుకాలం & విశేష ఆదివారాలు',
      'timings.occasion.title': 'పండుగ & విశేష సమయాలు',
      'timings.occasion.note': 'నవరాత్రులు, మహాశివరాత్రి & వార్షిక ఉత్సవాలలో విస్తృత దర్శనం',
      'timings.noticeLabel': 'భక్తులకు గమనిక',
      'timings.noticeText':
        'పండుగలు మరియు ప్రత్యేక పూజా దినాలలో దర్శన సమయాలలో మార్పులు ఉండవచ్చు. దూర ప్రాంతాల నుండి వచ్చే భక్తులు ప్రత్యేక పూజల వివరాలను ఆలయ కార్యాలయంలో తెలుసుకోవచ్చు.',

      'poojas.kicker': 'పవిత్ర సేవలు',
      'poojas.title': 'పూజలు & సేవలు',
      'poojas.subtitle':
        'సంప్రదాయ ఆలయ ఆచారాల ప్రకారం నిర్వహించే నిత్య పూజలు మరియు ప్రత్యేక సేవలు.',
      'poojas.schedulePlaceholder': 'ఆలయ సేవా కౌంటర్ వద్ద వివరాలు పొందవచ్చు',
      'poojas.daily.tag': 'నిత్య సేవ',
      'poojas.daily.title': 'నిత్య పూజలు',
      'poojas.daily.desc':
        'శ్రీ కాలభైరవ దేవస్థానం మరియు శ్రీ కాళికా మాత ఆలయంలో ప్రతిరోజూ సుప్రభాతం, నైవేద్యం మరియు దీపారాధన నిర్వహించబడతాయి.',
      'poojas.special.tag': 'విశేష సేవ',
      'poojas.special.title': 'ప్రత్యేక పూజలు',
      'poojas.special.desc':
        'కాలభైరవాష్టమి, అమావాస్య, పౌర్ణమి మరియు శుభ శుక్ర, ఆదివారాలలో నిర్వహించే ప్రత్యేక పూజలు.',
      'poojas.abhishekam.tag': 'పవిత్ర అభిషేకం',
      'poojas.abhishekam.title': 'అభిషేకం',
      'poojas.abhishekam.desc':
        'వేద మంత్రోచ్చారణల మధ్య సంప్రదాయ రుద్రాభిషేకం, పంచామృత అభిషేకం మరియు బిల్వార్చనలు నిర్వహించబడతాయి.',
      'poojas.archana.tag': 'భక్తుల ప్రార్థన',
      'poojas.archana.title': 'అర్చన',
      'poojas.archana.desc':
        'భక్తుల గోత్ర నామాలతో ఇరు సన్నిధులలో నిర్వహించే అష్టోత్తర శతనామ మరియు కుంకుమార్చన సేవలు.',
      'poojas.other.tag': 'ఇతర సేవలు',
      'poojas.other.title': 'ఇతర ఆలయ సేవలు & సంకల్పం',
      'poojas.other.desc':
        'హోమాలు, వాహన పూజలు మరియు ఉత్సవ సేవలను ఆలయ కార్యాలయ కౌంటర్ ద్వారా నేరుగా ఏర్పాటు చేసుకోవచ్చు.',
      'poojas.enquiryBtn': 'సేవా విచారణ & ఆలయ స్థానం',

      'festivals.kicker': 'పవిత్ర పంచాంగం',
      'festivals.title': 'ఉత్సవాలు & ప్రత్యేక సందర్భాలు',
      'festivals.subtitle':
        'తెలుగు పంచాంగం ప్రకారం సంవత్సరం పొడవునా నిర్వహించే ప్రధాన ఆలయ ఉత్సవాలు మరియు పర్వదినాలు.',
      'festivals.datePlaceholder': 'తెలుగు పంచాంగం ప్రకారం',
      'festivals.important.title': 'కాలభైరవాష్టమి & మహాశివరాత్రి',
      'festivals.important.desc':
        'విశేష అభిషేకాలు, పుష్పాలంకరణ, భజనలు మరియు మహా దీపారాధనలతో భక్తులు పెద్ద సంఖ్యలో పాల్గొనే ప్రధాన ఉత్సవాలు.',
      'festivals.special.title': 'దేవి నవరాత్రులు & శక్తి పూజలు',
      'festivals.special.desc':
        'శ్రీ కాళికా మాతకు ప్రత్యేక అలంకరణలు, కుంకుమార్చన మరియు నిమ్మకాయల దండ సమర్పణలతో నవరాత్రి వేడుకలు ఘనంగా జరుగుతాయి.',
      'festivals.annual.title': 'వార్షిక ఉత్సవాలు',
      'festivals.annual.desc':
        'ఆలయ వార్షికోత్సవాలు, విశేష హోమాలు మరియు భక్తుల సమిష్టి ప్రార్థనలతో ఆధ్యాత్మిక వాతావరణంలో నిర్వహించబడతాయి.',
      'festivals.events.title': 'మాసిక అష్టమి, అమావాస్య & అన్నదానం',
      'festivals.events.desc':
        'ప్రతి నెల కృష్ణాష్టమి, అమావాస్య మరియు కార్తీక మాసాలలో దీపోత్సవం, వేద పారాయణం మరియు అన్నప్రసాద వితరణ ఉంటాయి.',

      'gallery.kicker': 'చిత్ర సంపుటి',
      'gallery.title': 'ఆలయ చిత్రమాలిక',
      'gallery.subtitle':
        'ఆలయం, దేవతలు, ఉత్సవాలు, పూజలు మరియు కార్యక్రమాల చిత్రాలను వీక్షించండి. పెద్ద చిత్రంగా చూడటానికి ఏదైనా చిత్రాన్ని ఎంచుకోండి.',
      'gallery.filters.all': 'అన్నీ',
      'gallery.filters.temple': 'ఆలయం',
      'gallery.filters.deities': 'దేవతలు',
      'gallery.filters.festivals': 'ఉత్సవాలు',
      'gallery.filters.poojas': 'పూజలు',
      'gallery.filters.events': 'కార్యక్రమాలు',
      'gallery.items.arch': 'ఆలయ శిల్ప నిర్మాణం',
      'gallery.items.bhairava': 'శ్రీ కాలభైరవ సన్నిధి',
      'gallery.items.kalika': 'శ్రీ కాళికా మాత సన్నిధి',
      'gallery.items.interior': 'ఆలయ అంతర్గత మండపం',
      'gallery.items.g1': 'ఆలయ ప్రాంగణం & గోపురం',
      'gallery.items.g2': 'నిత్య పూజ & దీపారాధన',
      'gallery.items.g3': 'ఉత్సవ దీపాలంకరణ',
      'gallery.items.g4': 'భక్తుల ధార్మిక కార్యక్రమాలు',

      'live.badge': 'ప్రత్యక్ష ప్రసారం',
      'live.title': 'ప్రత్యక్ష దర్శనం',
      'live.desc':
        'దూర ప్రాంతాల భక్తులు ప్రార్థనలలో పాల్గొనేందుకు దేవస్థానం అధికారిక ప్రత్యక్ష ప్రసారాన్ని ప్రారంభించినప్పుడు ఇక్కడ వీక్షించవచ్చు.',
      'live.watchBtn': 'ప్రత్యక్ష దర్శనం చూడండి',
      'live.externalBtn': 'ప్రసార వివరాలకు సంప్రదించండి',
      'live.placeholderTitle': 'ప్రత్యక్ష దర్శనం ప్రసారం',
      'live.placeholderSub':
        'ప్రధాన ఉత్సవాలు మరియు విశేష పర్వదినాలలో ప్రత్యక్ష ప్రసారం అందుబాటులోకి వస్తుంది. నిత్య దర్శనం కోసం ఆలయాన్ని సందర్శించండి.',
      'live.pendingNotice':
        'ప్రస్తుతం ప్రత్యక్ష ప్రసారం ఆఫ్‌లైన్‌లో ఉంది. విశేష పండుగలు మరియు ప్రత్యేక పూజల సమయంలో ప్రారంభమవుతుంది.',

      'donations.kicker': 'పవిత్ర సమర్పణలు',
      'donations.title': 'విరాళాలు & సేవా సమాచారం',
      'donations.subtitle':
        'దేవస్థాన అభివృద్ధి కొరకు దాతలు తమ విరాళాలు ఈ అధికారిక బ్యాంక్ అకౌంట్ లేదా QR కోడ్ ద్వారా సమర్పించగలరు.',
      'donations.offeringTitle': 'ఆలయ విరాళాలు',
      'donations.offeringDesc':
        'M/S శ్రీ సోముల కాలభైరవ స్వామి డెవలప్‌మెంట్ కమిటీ అధికారిక బ్యాంకు వివరాలు.',
      'donations.bankHeading': 'అధికారిక బ్యాంకు వివరాలు',
      'donations.fields.accountName': 'ఖాతా పేరు',
      'donations.fields.bankName': 'బ్యాంకు & శాఖ',
      'donations.fields.accountNo': 'ఖాతా సంఖ్య',
      'donations.fields.ifsc': 'IFSC కోడ్',
      'donations.values.accountName': 'M/S SRI SOMULA KALA BHAIRAVA SWAMY DEVELOPMENT COMMITTEE',
      'donations.values.bankName': 'UNION BANK, ALLAGADDA',
      'donations.values.accountNo': '002010100357260',
      'donations.values.ifsc': 'UBIN0800201',
      'donations.pending': 'అధికారికంగా అందిన తర్వాత నవీకరించబడుతుంది',
      'donations.upiHeading': 'అధికారిక విరాళం QR కోడ్',
      'donations.qrAlt':
        'అధికారిక ఆలయ విరాళం బ్యాంకు ఖాతా మరియు QR కోడ్ — M/S శ్రీ సోముల కాలభైరవ స్వామి డెవలప్‌మెంట్ కమిటీ',
      'donations.upiCaption':
        'ఏదైనా UPI యాప్‌తో పైనున్న శ్రీ కాలభైరవ స్వామి అధికారిక QR కోడ్‌ను స్కాన్ చేయండి.',
      'donations.upiPending':
        'ఆలయ పాలకమండలి అందించిన తర్వాత అధికారిక UPI ID మరియు QR కోడ్ ఇక్కడ ప్రదర్శించబడతాయి.',
      'donations.instructionsTitle': 'విరాళ సూచనలు:',
      'donations.instructionsText':
        'విరాళం పంపే ముందు ఖాతా పేరు “M/S SRI SOMULA KALA BHAIRAVA SWAMY DEVELOPMENT COMMITTEE” సరిగ్గా ఉందో నిర్ధారించుకోండి.',
      'donations.sevaInfoTitle': 'సేవా సమాచారం',
      'donations.sevaInfoDesc':
        'శ్రీ కాలభైరవ దేవస్థానం మరియు శ్రీ కాళికా మాత ఆలయంలో నిత్య లేదా ప్రత్యేక సేవలలో పాల్గొనే భక్తుల కోసం మార్గదర్శి.',
      'donations.sevaPoints.sankalpamTitle': 'సంకల్పం & గోత్ర నామ వివరాలు',
      'donations.sevaPoints.sankalpamText':
        'ఆలయ సేవా కౌంటర్ వద్ద భక్తుల పేర్లు మరియు గోత్రం నమోదు చేసే విధానం త్వరలో నవీకరించబడుతుంది.',
      'donations.sevaPoints.samagriTitle': 'పూజా సామగ్రి & వస్త్రధారణ',
      'donations.sevaPoints.samagriText':
        'సంప్రదాయ వస్త్రధారణ సూచనలు మరియు ఆలయ పూజా సామగ్రి వివరాలు ఇక్కడ చేర్చబడతాయి.',
      'donations.sevaPoints.receiptTitle': 'అధికారిక సేవా రసీదులు',
      'donations.sevaPoints.receiptText':
        'అన్ని అధికారిక సేవలు మరియు విరాళాలు ఆలయ రసీదుల ద్వారా మాత్రమే నమోదు చేయబడతాయి.',
      'donations.sevaPoints.enquiryTitle': 'విరాళాలు & సేవా విచారణ',
      'donations.sevaPoints.enquiryText':
        'సేవలు మరియు విరాళాల సమాచారం కోసం ఫోన్ మరియు ఇమెయిల్ వివరాలు సంప్రదింపు విభాగంలో నవీకరించబడతాయి.',
      'donations.contactBtn': 'ఆలయ కార్యాలయాన్ని సంప్రదించండి',

      'contact.kicker': 'సందర్శన & సంప్రదింపు',
      'contact.title': 'చిరునామా & సంప్రదింపు వివరాలు',
      'contact.subtitle':
        'పాత కందుకూరు గ్రామం, ఆళ్లగడ్డ మండలం, నంద్యాల జిల్లా, ఆంధ్రప్రదేశ్ – 518543. నేరుగా సందర్శించండి లేదా గూగుల్ మ్యాప్స్ ద్వారా దారి చూడండి.',
      'contact.detailsTitle': 'ఆలయ కార్యాలయం & చిరునామా',
      'contact.addressLabel': 'ఆలయ చిరునామా',
      'contact.addressValue':
        'పాత కందుకూరు గ్రామం, ఆళ్లగడ్డ మండలం, నంద్యాల జిల్లా, ఆంధ్రప్రదేశ్ – 518543',
      'contact.phoneLabel': 'ఆలయ విచారణ',
      'contact.phoneValue': 'పాత కందుకూరు ఆలయ కార్యాలయ కౌంటర్ వద్ద నేరుగా సంప్రదించవచ్చు',
      'contact.emailLabel': 'నిర్వహణ కమిటీ',
      'contact.emailValue': 'M/S శ్రీ సోముల కాలభైరవ స్వామి డెవలప్‌మెంట్ కమిటీ',
      'contact.officeLabel': 'దర్శన సమయాలు',
      'contact.officeValue': 'ప్రతిరోజూ ఉదయం మరియు సాయంత్రం దర్శన వేళలలో తెరిచి ఉంటుంది',
      'contact.directionsBtn': 'దారి వివరాలు చూడండి',
      'contact.directionsPending':
        'ఆలయ ఖచ్చితమైన స్థానం అందిన వెంటనే గూగుల్ మ్యాప్స్ దారి లింక్ ఇక్కడ ప్రారంభించబడుతుంది.',
      'contact.mapTitle': 'గూగుల్ మ్యాప్స్ స్థానం',
      'contact.mapPlaceholder':
        'ఆలయ ప్రామాణిక స్థానం అందిన తర్వాత ఇక్కడ గూగుల్ మ్యాప్ ప్రదర్శించబడుతుంది. అంచనా లేదా సంబంధం లేని మ్యాప్‌లు చూపబడవు.',
      'contact.mapReady':
        'అధికారిక గూగుల్ మ్యాప్స్ లింక్ జతచేయబడింది. గూగుల్ మ్యాప్స్‌లో ఆలయ స్థానాన్ని చూడటానికి క్రింద నొక్కండి.',
      'contact.openMapBtn': 'గూగుల్ మ్యాప్స్‌లో తెరవండి',

      'footer.coTemple': 'శ్రీ కాళికా మాత ఆలయంతో • Sri Kalika Matha Temple',
      'footer.blessing': 'ప్రతి భక్తునిపై శాంతి, భక్తి మరియు శుభములు వర్షించుగాక.',
      'footer.quickLinks': 'త్వరిత లింకులు',
      'footer.devoteeLinks': 'భక్తుల సేవలు',
      'footer.contactTitle': 'ఆలయ సమాచారం',
      'footer.addressPlaceholder': 'పాత కందుకూరు, ఆళ్లగడ్డ మండలం, నంద్యాల జిల్లా – 518543',
      'footer.phonePlaceholder': 'ప్రతిరోజూ ఉదయం & సాయంత్రం దర్శనం',
      'footer.locationLink': 'స్థానం & మ్యాప్ చూడండి →',
      'footer.copyright': '© 2026 శ్రీ కాలభైరవ దేవస్థానం. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
      'footer.closing': 'శుభం భవతు • Subham Bhavatu',

      'mobile.hero.intro':
        'పాత కందుకూరులో కొలువైన శ్రీ కాలభైరవ స్వామి & శ్రీ కాళికా మాత పవిత్ర సన్నిధికి స్వాగతం — నిత్య అర్చన, భక్తి మరియు దైవ అనుగ్రహానికి నిలయం.',
      'mobile.hero.cta': 'ఆలయాన్ని అన్వేషించండి',
      'mobile.exploreTemples.title': 'ఆలయ సన్నిధులు',
      'mobile.exploreTemples.bhairavaIntro':
        'శ్రీ కాలభైరవ స్వామి ప్రధాన సన్నిధి, విశేషాలు మరియు దర్శన వివరాలు చూడండి.',
      'mobile.exploreTemples.kalikaIntro':
        'శ్రీ కాళికా మాత ఆలయ విశిష్టత మరియు అమ్మవారి పూజా వివరాలు చూడండి.',
      'mobile.viewMore': 'మరిన్ని వివరాలు →',
      'mobile.clickHere': 'ఇక్కడ క్లిక్ చేయండి',
      'mobile.photoNext': 'తదుపరి →',
      'mobile.exploreSections.kicker': 'భక్తుల సేవలు',
      'mobile.exploreSections.title': 'ఆలయ సేవలు & చిత్రమాలిక',
      'mobile.boxes.darshan': 'ఉదయం, సాయంత్రం మరియు ప్రత్యేక దర్శన సమయాలు చూడండి.',
      'mobile.boxes.poojas': 'నిత్య పూజలు, అభిషేకం మరియు అర్చన వివరాలు చూడండి.',
      'mobile.boxes.festivals': 'ఆలయ ఉత్సవాలు మరియు ప్రత్యేక పూజా దినాలు చూడండి.',
      'mobile.boxes.live': 'ప్రత్యక్ష దర్శనం ప్రసార వివరాలు అందుబాటులో ఉన్నప్పుడు చూడండి.',
      'mobile.boxes.donations': 'అధికారిక ఆలయ డెవలప్‌మెంట్ కమిటీ బ్యాంకు & QR వివరాలు ఇక్కడ చూడండి.',
      'mobile.boxes.contact': 'పాత కందుకూరు గ్రామం, ఆళ్లగడ్డ మండలం, నంద్యాల జిల్లా – 518543.',
      'mobile.cards.history': 'ఆలయ చరిత్ర',
      'mobile.cards.gallery': 'చిత్రమాలిక',
      'mobile.cards.contact': 'సంప్రదింపు & స్థానం',
      'mobile.nav.history': 'ఆలయ చరిత్ర & వివరాలు',
      'mobile.nav.contact': 'సంప్రదింపు & స్థానం',
      'mobile.backHome': '← ముఖపత్రానికి తిరిగి వెళ్లండి',
      'mobile.visitKalika': 'శ్రీ కాళికా మాత ఆలయానికి వెళ్లండి →',
      'mobile.visitBhairava': 'శ్రీ కాలభైరవ ఆలయానికి వెళ్లండి →',

      'privacy.kicker': 'వెబ్‌సైట్ & యాప్ విధానం',
      'privacy.title': 'గోప్యతా విధానం',
      'privacy.subtitle':
        'శ్రీ కాలభైరవ దేవస్థానం మరియు శ్రీ కాళికా మాత ఆలయ వెబ్‌సైట్ మరియు మొబైల్ యాప్ సందర్శకుల మరియు కుటుంబ గోప్యతను ఎలా కాపాడుతాయో తెలిపే వివరాలు.',
      'privacy.updated': 'అమలు తేదీ: డిసెంబర్ 2026',
      'privacy.s1Title': '1. వ్యక్తిగత సమాచార సేకరణ లేదు',
      'privacy.s1Text':
        'మా వెబ్‌సైట్ మరియు మొబైల్ యాప్ భక్తుల కోసం రూపొందించబడిన సమాచార వేదిక. ఇక్కడ ఖాతాలు, లాగిన్, సంప్రదింపు ఫారమ్‌లు లేదా రిజిస్ట్రేషన్ అవసరం లేదు మరియు మేము ఏ సర్వర్‌లోనూ వ్యక్తిగత సమాచారాన్ని సేకరించము లేదా నిల్వ చేయము.',
      'privacy.s2Title': '2. బ్రౌజర్ భాషా ఎంపిక',
      'privacy.s2Text':
        'మీరు ఇంగ్లీష్ మరియు తెలుగు మధ్య మారినప్పుడు, మీరు ఎంచుకున్న భాష ఇతర పేజీలలో కూడా కొనసాగడానికి మీ బ్రౌజర్‌లో (localStorage) మాత్రమే తాత్కాలికంగా నిల్వ చేయబడుతుంది. ఈ వివరాలు మీ పరికరాన్ని దాటి బయటకు వెళ్లవు.',
      'privacy.s3Title': '3. ప్రకటనలు (Google AdMob — పిల్లలకు సురక్షితమైనవి)',
      'privacy.s3Text':
        'మా యాప్‌లో కనిపించే ప్రకటనలు Google AdMob ద్వారా అందించబడతాయి. అన్ని ప్రకటనలు పిల్లలకు సురక్షితమైనవి (child-safe), కుటుంబాలకు అనుకూలమైనవి మరియు అన్ని వయసుల వారికి తగినవిగా Google AdMob విధానాలకు అనుగుణంగా ఉంటాయి. సురక్షితమైన ప్రకటనలు చూపించడానికి Google తన గోప్యతా విధానానికి అనుగుణంగా పరిమిత సాంకేతిక సమాచారాన్ని మాత్రమే ఉపయోగించవచ్చు.',
      'privacy.s4Title': '4. అన్ని వయసుల వారికి సురక్షితం (యాప్ & వెబ్‌సైట్)',
      'privacy.s4Text':
        'మా మొబైల్ యాప్ మరియు అధికారిక వెబ్‌సైట్ రెండూ పవిత్రమైన ఆలయ సమాచారానికి అంకితమైనవి మరియు పిల్లలు, కుటుంబాలతో సహా అన్ని వయసుల వారికి పూర్తిగా సురక్షితమైనవి.',
      'privacy.s5Title': '5. మూడవ పక్ష సేవలు & బాహ్య లింకులు',
      'privacy.s5Text':
        'ఇంగ్లీష్ మరియు తెలుగు ఫాంట్లు, గూగుల్ మ్యాప్ మరియు దారి వివరాలను చూపించడానికి ఈ వెబ్‌సైట్ Google Fonts మరియు Google Maps ను ఉపయోగిస్తుంది. మీరు మ్యాప్ లేదా బాహ్య లింకులను తెరిచినప్పుడు ఆయా సేవల గోప్యతా విధానాలు వర్తిస్తాయి.',
      'privacy.s6Title': '6. విరాళాలు & చెల్లింపులు',
      'privacy.s6Text':
        'ఈ వెబ్‌సైట్ ఆన్‌లైన్ చెల్లింపులను నిర్వహించదు మరియు బ్యాంకు, కార్డు లేదా UPI వివరాలను సేకరించదు. ఏదైనా విరాళం సమర్పించే ముందు ఆలయ కార్యాలయంలో నేరుగా వివరాలు నిర్ధారించుకోండి.',
      'privacy.s7Title': '7. మార్పులు & సంప్రదింపు',
      'privacy.s7Text':
        'కొత్త ఆలయ సేవలు చేర్చబడినప్పుడు ఈ గోప్యతా విధానం నవీకరించబడవచ్చు. మా యాప్ లేదా వెబ్‌సైట్ గురించి ఏవైనా ప్రశ్నల కోసం దయచేసి సంప్రదింపు విభాగాన్ని సందర్శించండి.'
    }
  };

  let currentLang = 'en';

  function getText(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || '';
  }

  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;

    try {
      localStorage.setItem('skb_temple_lang', lang);
    } catch (_err) {
      // Ignore storage restrictions
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = getText(key);
      if (translated) {
        el.textContent = translated;
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      const translated = getText(key);
      if (translated) {
        el.setAttribute('alt', translated);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Clear stale transient feedback messages on language switch
    const liveFeedback = document.getElementById('live-feedback');
    if (liveFeedback && liveFeedback.textContent) {
      liveFeedback.textContent = getText('live.pendingNotice');
    }
    const dirFeedback = document.getElementById('directions-feedback');
    if (dirFeedback && dirFeedback.textContent) {
      dirFeedback.textContent = getText('contact.directionsPending');
    }

    // Update active lightbox caption if currently open
    if (lightbox && !lightbox.hidden) {
      renderLightboxSlide();
    }

    // Update mobile single photo preview caption if present
    if (typeof renderMobilePhotoCard === 'function') {
      renderMobilePhotoCard();
    }
  }

  function initLanguageSwitcher() {
    let initial = 'en';
    try {
      const saved = localStorage.getItem('skb_temple_lang');
      if (saved && TRANSLATIONS[saved]) initial = saved;
    } catch (_err) {
      // Ignore storage restrictions
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    applyLanguage(initial);
  }

  /* ==================== IMAGE PLACEHOLDERS ==================== */
  function initImagePlaceholders() {
    const frames = document.querySelectorAll('.image-frame');
    frames.forEach((frame) => {
      const img = frame.querySelector('img');
      if (!img) return;

      const markPlaceholder = () => frame.classList.add('is-placeholder');
      const markLoaded = () => frame.classList.remove('is-placeholder');

      img.addEventListener('error', markPlaceholder);
      img.addEventListener('load', () => {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markPlaceholder();
        }
      });

      if (img.complete && img.naturalWidth === 0) {
        markPlaceholder();
      }
    });
  }

  /* ==================== HEADER & MOBILE DRAWER ==================== */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const backdrop = document.getElementById('drawer-backdrop');
    const backToTop = document.getElementById('back-to-top');
    const navLinks = Array.from(document.querySelectorAll('.nav-link, .drawer-link'));

    const updateScrollUI = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (backToTop) backToTop.hidden = y < 480;
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const openDrawer = () => {
      if (!drawer || !backdrop || !menuToggle) return;
      backdrop.hidden = false;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      drawerClose && drawerClose.focus();
    };

    const closeDrawer = () => {
      if (!drawer || !backdrop || !menuToggle) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      backdrop.hidden = true;
      document.body.style.overflow = '';
    };

    menuToggle && menuToggle.addEventListener('click', openDrawer);
    drawerClose && drawerClose.addEventListener('click', closeDrawer);
    backdrop && backdrop.addEventListener('click', closeDrawer);

    document.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
        menuToggle && menuToggle.focus();
      }
    });

    // Active nav tracking via IntersectionObserver
    const sectionIds = [
      'home',
      'about',
      'temples',
      'darshan-timings',
      'poojas-sevas',
      'festivals',
      'gallery',
      'live-darshan',
      'contact'
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('active', isMatch);
            });
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ==================== GALLERY FILTER & LIGHTBOX ==================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxPlaceholder = document.getElementById('lightbox-placeholder');
  const lightboxPlaceholderTitle = document.getElementById('lightbox-placeholder-title');
  const lightboxPlaceholderFile = document.getElementById('lightbox-placeholder-file');

  let visibleGalleryItems = [];
  let activeLightboxPos = 0;
  let lastFocusedTrigger = null;

  function getVisibleItems() {
    return Array.from(document.querySelectorAll('.gallery-item')).filter((item) => !item.hidden);
  }

  function renderLightboxSlide() {
    if (!visibleGalleryItems.length) return;
    const item = visibleGalleryItems[activeLightboxPos];
    const frame = item.querySelector('.image-frame');
    const img = item.querySelector('img');
    const captionKey = item.getAttribute('data-caption-key');
    const caption = getText(captionKey) || (img ? img.alt : '');
    const fileLabel = item.querySelector('.placeholder-file');
    const isPlaceholder =
      !img || (frame && frame.classList.contains('is-placeholder')) || (img.complete && img.naturalWidth === 0);

    lightboxCounter.textContent = `${activeLightboxPos + 1} / ${visibleGalleryItems.length}`;
    lightboxTitle.textContent = caption;

    if (isPlaceholder) {
      lightboxImg.hidden = true;
      lightboxImg.removeAttribute('src');
      lightboxPlaceholder.hidden = false;
      lightboxPlaceholderTitle.textContent = caption;
      lightboxPlaceholderFile.textContent = fileLabel
        ? `assets/images/${fileLabel.textContent.trim()}`
        : '';
    } else {
      lightboxPlaceholder.hidden = true;
      lightboxImg.hidden = false;
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = caption;
    }
  }

  function openLightbox(triggerItem) {
    visibleGalleryItems = getVisibleItems();
    const pos = visibleGalleryItems.indexOf(triggerItem);
    if (pos === -1 || !lightbox) return;

    lastFocusedTrigger = triggerItem;
    activeLightboxPos = pos;
    renderLightboxSlide();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = document.getElementById('lightbox-close');
    closeBtn && closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  function stepLightbox(delta) {
    if (!visibleGalleryItems.length) return;
    activeLightboxPos = (activeLightboxPos + delta + visibleGalleryItems.length) % visibleGalleryItems.length;
    renderLightboxSlide();
  }

  function initGallery() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });

        galleryItems.forEach((item) => {
          const matches = filter === 'all' || item.dataset.category === filter;
          item.hidden = !matches;
        });
      });
    });

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => openLightbox(item));
    });

    document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    closeBtn && closeBtn.addEventListener('click', closeLightbox);
    prevBtn && prevBtn.addEventListener('click', () => stepLightbox(-1));
    nextBtn && nextBtn.addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    // Mobile swipe support inside lightbox
    let touchStartX = 0;
    const stage = document.getElementById('lightbox-media');
    if (stage) {
      stage.addEventListener(
        'touchstart',
        (e) => {
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );
      stage.addEventListener(
        'touchend',
        (e) => {
          const diff = e.changedTouches[0].screenX - touchStartX;
          if (Math.abs(diff) > 45) {
            stepLightbox(diff > 0 ? -1 : 1);
          }
        },
        { passive: true }
      );
    }
  }

  /* ==================== LIVE DARSHAN & DIRECTIONS ==================== */
  function initConfiguredEmbedsAndActions() {
    const videoContainer = document.getElementById('live-video-container');
    const watchBtn = document.getElementById('watch-live-btn');
    const liveExtLink = document.getElementById('live-external-link');
    const liveFeedback = document.getElementById('live-feedback');

    if (TEMPLE_CONFIG.liveDarshanExternalUrl && liveExtLink) {
      liveExtLink.href = TEMPLE_CONFIG.liveDarshanExternalUrl;
      liveExtLink.target = '_blank';
      liveExtLink.rel = 'noopener noreferrer';
    }

    if (TEMPLE_CONFIG.liveDarshanEmbedUrl && videoContainer) {
      const iframe = document.createElement('iframe');
      iframe.src = TEMPLE_CONFIG.liveDarshanEmbedUrl;
      iframe.title = 'Sri Kala Bhairava Devasthanam Live Darshan';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      videoContainer.replaceChildren(iframe);
    }

    if (watchBtn) {
      watchBtn.addEventListener('click', () => {
        if (TEMPLE_CONFIG.liveDarshanExternalUrl) {
          window.open(TEMPLE_CONFIG.liveDarshanExternalUrl, '_blank', 'noopener,noreferrer');
        } else if (TEMPLE_CONFIG.liveDarshanEmbedUrl && videoContainer) {
          videoContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else if (liveFeedback) {
          liveFeedback.textContent = getText('live.pendingNotice');
        }
      });
    }

    const mapContainer = document.getElementById('map-container');
    if (TEMPLE_CONFIG.googleMapsEmbedUrl && mapContainer && !mapContainer.querySelector('iframe')) {
      const mapIframe = document.createElement('iframe');
      mapIframe.src = TEMPLE_CONFIG.googleMapsEmbedUrl;
      mapIframe.title = 'Sri Kala Bhairava Devasthanam Location Map';
      mapIframe.loading = 'lazy';
      mapIframe.referrerPolicy = 'strict-origin-when-cross-origin';
      mapContainer.replaceChildren(mapIframe);
    }

    const dirBtn = document.getElementById('directions-btn');
    const dirFeedback = document.getElementById('directions-feedback');
    if (dirBtn && dirBtn.tagName === 'BUTTON') {
      dirBtn.addEventListener('click', () => {
        if (TEMPLE_CONFIG.directionsUrl) {
          window.open(TEMPLE_CONFIG.directionsUrl, '_blank', 'noopener,noreferrer');
        } else if (dirFeedback) {
          dirFeedback.textContent = getText('contact.directionsPending');
        }
      });
    }
  }

  /* ==================== MOBILE SINGLE PHOTO PREVIEW ==================== */
  let mobilePhotoIndex = 0;

  function renderMobilePhotoCard() {
    const box = document.getElementById('m-photo-box');
    const galleryItems = document.querySelectorAll('#gallery-grid .gallery-item');
    if (!box || !galleryItems.length) return;

    const item = galleryItems[mobilePhotoIndex];
    const sourceImg = item.querySelector('img');
    const captionKey = item.getAttribute('data-caption-key');
    const caption = getText(captionKey) || (sourceImg ? sourceImg.alt : '');
    const fileLabel = item.querySelector('.placeholder-file');

    const previewFrame = document.getElementById('m-photo-frame');
    const previewImg = document.getElementById('m-photo-img');
    const previewCount = document.getElementById('m-photo-count');
    const previewCaption = document.getElementById('m-photo-caption');
    const placeholderTitle = document.getElementById('m-photo-placeholder-title');
    const placeholderFile = document.getElementById('m-photo-placeholder-file');

    if (previewCount) previewCount.textContent = `${mobilePhotoIndex + 1} / ${galleryItems.length}`;
    if (previewCaption) previewCaption.textContent = caption;
    if (placeholderTitle) placeholderTitle.textContent = caption;
    if (placeholderFile && fileLabel) placeholderFile.textContent = fileLabel.textContent.trim();

    if (previewImg && sourceImg && previewFrame) {
      previewFrame.classList.remove('is-placeholder');
      previewImg.src = sourceImg.getAttribute('src');
      previewImg.alt = caption;
      if (previewImg.complete && previewImg.naturalWidth === 0) {
        previewFrame.classList.add('is-placeholder');
      }
    }
  }

  function initMobilePhotoPreview() {
    const box = document.getElementById('m-photo-box');
    const nextBtn = document.getElementById('m-photo-next');
    const openBtn = document.getElementById('m-photo-open');
    const galleryItems = Array.from(document.querySelectorAll('#gallery-grid .gallery-item'));
    if (!box || !galleryItems.length) return;

    renderMobilePhotoCard();

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        mobilePhotoIndex = (mobilePhotoIndex + 1) % galleryItems.length;
        renderMobilePhotoCard();
      });
    }

    if (openBtn) {
      openBtn.addEventListener('click', () => {
        openLightbox(galleryItems[mobilePhotoIndex]);
      });
    }
  }

  /* ==================== SCROLL REVEAL ==================== */
  function initScrollReveal() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = document.querySelectorAll('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-enhanced');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.08 }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  /* ==================== DEVOTIONAL WELCOME INTRO ==================== */
  function initSiteIntro() {
    const intro = document.getElementById('site-intro');
    if (!intro || intro.hidden) return;

    const skipBtn = document.getElementById('intro-skip-btn');
    let autoTimer = null;
    let dismissed = false;

    const dismissIntro = () => {
      if (dismissed) return;
      dismissed = true;
      if (autoTimer) clearTimeout(autoTimer);
      intro.classList.add('is-leaving');
      setTimeout(() => {
        intro.hidden = true;
        document.body.classList.remove('intro-open');
      }, 720);
    };

    if (skipBtn) {
      skipBtn.addEventListener('click', dismissIntro);
    }

    document.addEventListener('keydown', (e) => {
      if (!intro.hidden && e.key === 'Escape') {
        dismissIntro();
      }
    });

    autoTimer = setTimeout(dismissIntro, 2900);
  }

  /* ==================== INITIALIZE ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    initImagePlaceholders();
    initLanguageSwitcher();
    initSiteIntro();
    initNavigation();
    initGallery();
    initMobilePhotoPreview();
    initConfiguredEmbedsAndActions();
    initScrollReveal();
  });
})();
