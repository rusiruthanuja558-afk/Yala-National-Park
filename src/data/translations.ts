import { Language } from '../types/yala';

export interface TranslationPack {
  langLabel: string;
  brand: string;
  tagline: string;
  secondaryTagline: string;
  heroDescription: string;
  nav: {
    home: string;
    about: string;
    wildlife: string;
    birds: string;
    flora: string;
    safari: string;
    destinations: string;
    gallery: string;
    conservation: string;
    travelGuide: string;
    blog: string;
    contact: string;
    more: string;
    planSafari: string;
  };
  cta: {
    exploreYala: string;
    discoverWildlife: string;
    planYourSafari: string;
    viewAllSpecies: string;
    openMap: string;
    downloadChecklist: string;
    submitInquiry: string;
    readArticle: string;
    backToTop: string;
    scrollDown: string;
  };
  sections: {
    aboutTitle: string;
    aboutLead: string;
    blocksTitle: string;
    leopardKingTitle: string;
    leopardKingSubtitle: string;
    elephantsTitle: string;
    birdsTitle: string;
    floraTitle: string;
    ecosystemsTitle: string;
    wildlifeTitle: string;
    locationsTitle: string;
    safariTitle: string;
    jeepTitle: string;
    seasonTitle: string;
    visitorRulesTitle: string;
    travelTitle: string;
    stayTitle: string;
    photoGuideTitle: string;
    galleryTitle: string;
    videoTitle: string;
    conservationBanner: string;
    conservationLead: string;
    heritageTitle: string;
    educationTitle: string;
    blogTitle: string;
    faqTitle: string;
    contactTitle: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    wildlifeHeading: string;
    visitorHeading: string;
    officialHeading: string;
    copyright: string;
  };
  stats: {
    area: string;
    areaLabel: string;
    blocks: string;
    blocksLabel: string;
    mammals: string;
    mammalsLabel: string;
    birds: string;
    birdsLabel: string;
    established: string;
    establishedLabel: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationPack> = {
  en: {
    langLabel: 'EN',
    brand: 'YALA NATIONAL PARK',
    tagline: 'Discover the Wild Heart of Sri Lanka.',
    secondaryTagline: 'Experience Nature. Discover Wildlife. Explore the Wilderness.',
    heroDescription:
      "Explore one of Sri Lanka's most remarkable wildlife destinations. Discover extraordinary biodiversity, breathtaking landscapes and unforgettable safari experiences.",
    nav: {
      home: 'Home',
      about: 'About Yala',
      wildlife: 'Wildlife',
      birds: 'Birds',
      flora: 'Flora',
      safari: 'Safari',
      destinations: 'Destinations',
      gallery: 'Gallery',
      conservation: 'Conservation',
      travelGuide: 'Travel Guide',
      blog: 'Blog',
      contact: 'Contact',
      more: 'Explore',
      planSafari: 'Plan Safari',
    },
    cta: {
      exploreYala: 'Explore Yala',
      discoverWildlife: 'Discover Wildlife',
      planYourSafari: 'Plan Your Safari',
      viewAllSpecies: 'View Encyclopedia',
      openMap: 'Explore Park Map',
      downloadChecklist: 'Download Visitor Checklist',
      submitInquiry: 'Send Safari Inquiry',
      readArticle: 'Read Essay',
      backToTop: 'Back to top',
      scrollDown: 'Scroll to explore',
    },
    sections: {
      aboutTitle: 'About Yala National Park',
      aboutLead:
        'Spanning roughly 979 square kilometres along Sri Lanka’s southeastern coast, Yala (Ruhunu National Park) protects dry monsoon forests, thorn scrub, brackish lagoons, rocky outcrops, and wild Indian Ocean shores.',
      blocksTitle: 'Five Distinct Park Blocks',
      leopardKingTitle: 'The King of the Yala Wilderness',
      leopardKingSubtitle: 'The Sri Lankan Leopard · Panthera pardus kotiya',
      elephantsTitle: 'Elephants of Yala',
      birdsTitle: 'Birds of Yala',
      floraTitle: 'Flora & Dry-Zone Plant Life',
      ecosystemsTitle: 'Ecosystems & Natural Environment',
      wildlifeTitle: 'Complete Wildlife Encyclopedia',
      locationsTitle: 'Famous Locations & Heritage',
      safariTitle: 'Yala Safari Experiences',
      jeepTitle: 'Safari Jeep & Field Etiquette',
      seasonTitle: 'Best Time to Visit Yala',
      visitorRulesTitle: 'Visitor Information & Park Rules',
      travelTitle: 'How to Reach Yala',
      stayTitle: 'Accommodation & Places to Stay',
      photoGuideTitle: 'Photography & Videography Guide',
      galleryTitle: 'Yala Photo Gallery',
      videoTitle: 'Field Film & Documentary Archive',
      conservationBanner: 'Protect Wildlife. Preserve Nature. Save Our Future.',
      conservationLead:
        'Conservation in Yala safeguards apex predators, migratory flyways, coastal nesting beaches, and ancient forested corridors managed by Sri Lanka’s Department of Wildlife Conservation.',
      heritageTitle: 'History & Cultural Heritage',
      educationTitle: 'Wildlife Learning Centre',
      blogTitle: 'Field Notes & Journal',
      faqTitle: 'Frequently Asked Questions',
      contactTitle: 'Contact & Official Information',
    },
    footer: {
      description:
        'An editorial wildlife and tourism guide dedicated to Yala National Park, Sri Lanka—celebrating its biodiversity, cultural heritage, and responsible wilderness travel.',
      quickLinks: 'Navigation',
      wildlifeHeading: 'Biodiversity',
      visitorHeading: 'Visitor Guide',
      officialHeading: 'Official Resources',
      copyright: '© 2026 YALA NATIONAL PARK. ALL RIGHTS RESERVED.',
    },
    stats: {
      area: '979',
      areaLabel: 'Square Kilometres',
      blocks: '5',
      blocksLabel: 'Park Blocks',
      mammals: '44',
      mammalsLabel: 'Mammal Species',
      birds: '215+',
      birdsLabel: 'Bird Species',
      established: '1938',
      establishedLabel: 'National Park Year',
    },
  },
  si: {
    langLabel: 'සිං',
    brand: 'යාල ජාතික වනෝද්‍යානය',
    tagline: 'ශ්‍රී ලංකාවේ වනගත හදවත සොයා යන්න.',
    secondaryTagline: 'සොබාදහම අත්විඳින්න. වනජීවීන් හඳුනාගන්න. වනාන්තරය ගවේෂණය කරන්න.',
    heroDescription:
      'ශ්‍රී ලංකාවේ සුවිශේෂීම වනජීවී ගමනාන්තයක් ගවේෂණය කරන්න. අසාමාන්‍ය ජෛව විවිධත්වය, විශ්මයජනක ස්වභාවික භූ දර්ශන සහ අමතක නොවන සෆාරි අත්දැකීම් විඳගන්න.',
    nav: {
      home: 'මුල් පිටුව',
      about: 'යාල ගැන',
      wildlife: 'වනජීවීන්',
      birds: 'පක්ෂීන්',
      flora: 'ශාක ලෝකය',
      safari: 'සෆාරි',
      destinations: 'ස්ථාන',
      gallery: 'ගැලරිය',
      conservation: 'සංරක්ෂණය',
      travelGuide: 'සංචාරක මගපෙන්වීම',
      blog: 'ලිපි',
      contact: 'සම්බන්ධතා',
      more: 'ගවේෂණය',
      planSafari: 'සෆාරි සැලසුම් කරන්න',
    },
    cta: {
      exploreYala: 'යාල ගවේෂණය කරන්න',
      discoverWildlife: 'වනජීවීන් බලන්න',
      planYourSafari: 'සෆාරිය සැලසුම් කරන්න',
      viewAllSpecies: 'විශ්වකෝෂය බලන්න',
      openMap: 'සිතියම විවෘත කරන්න',
      downloadChecklist: 'සංචාරක ලැයිස්තුව බාගන්න',
      submitInquiry: 'විමසීම යවන්න',
      readArticle: 'ලිපිය කියවන්න',
      backToTop: 'ඉහළට යන්න',
      scrollDown: 'පහළට ගවේෂණය කරන්න',
    },
    sections: {
      aboutTitle: 'යාල ජාතික වනෝද්‍යානය පිළිබඳව',
      aboutLead:
        'ශ්‍රී ලංකාවේ ගිනිකොනදිග වෙරළ තීරයේ වර්ග කිලෝමීටර් 979ක් පමණ පුරා පැතිරී ඇති යාල (රුහුණු ජාතික වනෝද්‍යානය) වියළි මෝසම් වනාන්තර, කටු පඳුරු, කලපු, ගල් තලා සහ වෙරළබඩ පරිසර පද්ධති ආරක්ෂා කරයි.',
      blocksTitle: 'වනෝද්‍යාන කලාප පහ (Blocks I–V)',
      leopardKingTitle: 'යාල වනාන්තරයේ රජු',
      leopardKingSubtitle: 'ශ්‍රී ලංකා කොටියා · Panthera pardus kotiya',
      elephantsTitle: 'යාල අලි ඇතුන්',
      birdsTitle: 'යාල පක්ෂීන්',
      floraTitle: 'වියළි කලාපීය ශාක සම්පත',
      ecosystemsTitle: 'පරිසර පද්ධති සහ සොබාදහම',
      wildlifeTitle: 'සම්පූර්ණ වනජීවී විශ්වකෝෂය',
      locationsTitle: 'ප්‍රසිද්ධ ස්ථාන සහ උරුමය',
      safariTitle: 'යාල සෆාරි අත්දැකීම්',
      jeepTitle: 'සෆාරි ජීප් සහ ආචාර ධර්ම',
      seasonTitle: 'යාල නැරඹීමට හොඳම කාලය',
      visitorRulesTitle: 'සංචාරක තොරතුරු සහ නීතිරීති',
      travelTitle: 'යාල වෙත ළඟා වන ආකාරය',
      stayTitle: 'නවාතැන් පහසුකම්',
      photoGuideTitle: 'ඡායාරූප සහ වීඩියෝ මගපෙන්වීම',
      galleryTitle: 'යාල ඡායාරූප ගැලරිය',
      videoTitle: 'වනජීවී වාර්තා දර්ශන',
      conservationBanner: 'වනජීවීන් රකිමු. සොබාදහම සුරකිමු. අනාගතය රැකගනිමු.',
      conservationLead:
        'ශ්‍රී ලංකා වනජීවී සංරක්ෂණ දෙපාර්තමේන්තුව විසින් කළමනාකරණය කරනු ලබන යාල වනෝද්‍යානය කොටින්, අලි ඇතුන්, පර්යටනික පක්ෂීන් සහ වෙරළබඩ ජෛව පද්ධති ආරක්ෂා කරයි.',
      heritageTitle: 'ඉතිහාසය සහ සංස්කෘතික උරුමය',
      educationTitle: 'වනජීවී අධ්‍යාපන මධ්‍යස්ථානය',
      blogTitle: 'ක්ෂේත්‍ර සටහන් සහ ලිපි',
      faqTitle: 'නිතර අසන ප්‍රශ්න',
      contactTitle: 'සම්බන්ධතා සහ නිල තොරතුරු',
    },
    footer: {
      description:
        'ශ්‍රී ලංකාවේ යාල ජාතික වනෝද්‍යානයේ ජෛව විවිධත්වය, සංස්කෘතික උරුමය සහ වගකිවයුතු වනජීවී සංචාරක කර්මාන්තය වෙනුවෙන් වෙන් වූ තොරතුරු වේදිකාවකි.',
      quickLinks: 'ප්‍රධාන පිටු',
      wildlifeHeading: 'ජෛව විවිධත්වය',
      visitorHeading: 'සංචාරක මගපෙන්වීම',
      officialHeading: 'නිල මූලාශ්‍ර',
      copyright: '© 2026 යාල ජාතික වනෝද්‍යානය. සියලුම හිමිකම් ඇවිරිණි.',
    },
    stats: {
      area: '979',
      areaLabel: 'වර්ග කිලෝමීටර්',
      blocks: '5',
      blocksLabel: 'වනෝද්‍යාන කලාප',
      mammals: '44',
      mammalsLabel: 'ක්ෂීරපායී විශේෂ',
      birds: '215+',
      birdsLabel: 'පක්ෂි විශේෂ',
      established: '1938',
      establishedLabel: 'ජාතික වනෝද්‍යානය වූ වර්ෂය',
    },
  },
  ta: {
    langLabel: 'தமி',
    brand: 'யால தேசிய பூங்கா',
    tagline: 'இலங்கையின் வன இதயத்தைக் கண்டறியுங்கள்.',
    secondaryTagline: 'இயற்கையை உணருங்கள். வனவிலங்குகளை அறிந்துகொள்ளுங்கள். வனப்பகுதியை ஆராயுங்கள்.',
    heroDescription:
      'இலங்கையின் மிகச்சிறந்த வனவிலங்கு இடங்களில் ஒன்றை ஆராயுங்கள். அரிய உயிரியல் பல்வகைமை, அழகான நிலப்பரப்புகள் மற்றும் மறக்க முடியாத சஃபாரி அனுபவங்களைப் பெறுங்கள்.',
    nav: {
      home: 'முகப்பு',
      about: 'யால பற்றி',
      wildlife: 'வனவிலங்கு',
      birds: 'பறவைகள்',
      flora: 'தாவரங்கள்',
      safari: 'சஃபாரி',
      destinations: 'இடங்கள்',
      gallery: 'படத்தொகுப்பு',
      conservation: 'பாதுகாப்பு',
      travelGuide: 'பயண வழிகாட்டி',
      blog: 'கட்டுரைகள்',
      contact: 'தொடர்பு',
      more: 'ஆராய்க',
      planSafari: 'சஃபாரி திட்டமிடு',
    },
    cta: {
      exploreYala: 'யாலவை ஆராயுங்கள்',
      discoverWildlife: 'வனவிலங்குகளைக் காண்க',
      planYourSafari: 'சஃபாரி திட்டமிடுங்கள்',
      viewAllSpecies: 'கலைக்களஞ்சியம்',
      openMap: 'பூங்கா வரைபடம்',
      downloadChecklist: 'பயணப் பட்டியல் பதிவிறக்கம்',
      submitInquiry: 'விசாரணையை அனுப்புக',
      readArticle: 'கட்டுரையைப் படிக்க',
      backToTop: 'மேலே செல்க',
      scrollDown: 'கீழே ஆராயுங்கள்',
    },
    sections: {
      aboutTitle: 'யால தேசிய பூங்கா பற்றி',
      aboutLead:
        'இலங்கையின் தென்கிழக்குக் கடற்கரையில் சுமார் 979 சதுர கிலோமீட்டர் பரப்பளவில் அமைந்துள்ள யால (ருகுணு தேசிய பூங்கா) உலர் பருவமழைக் காடுகள், புதர்நிலங்கள், உப்புநீர் ஏரிகள் மற்றும் கடற்கரை சூழலமைப்புகளைப் பாதுகாக்கிறது.',
      blocksTitle: 'ஐந்து பூங்கா பிரிவுகள் (Blocks I–V)',
      leopardKingTitle: 'யால வனப்பகுதியின் அரசன்',
      leopardKingSubtitle: 'இலங்கை சிறுத்தை · Panthera pardus kotiya',
      elephantsTitle: 'யால யானைகள்',
      birdsTitle: 'யால பறவைகள்',
      floraTitle: 'உலர் வலயத் தாவரங்கள்',
      ecosystemsTitle: 'சூழலமைப்புகள் மற்றும் இயற்கை',
      wildlifeTitle: 'முழு வனவிலங்குக் கலைக்களஞ்சியம்',
      locationsTitle: 'பிரபலமான இடங்கள் மற்றும் பாரம்பரியம்',
      safariTitle: 'யால சஃபாரி அனுபவங்கள்',
      jeepTitle: 'சஃபாரி ஜீப் மற்றும் நெறிமுறைகள்',
      seasonTitle: 'யால செல்ல சிறந்த காலம்',
      visitorRulesTitle: 'பார்வையாளர் தகவல் மற்றும் விதிகள்',
      travelTitle: 'யால செல்வது எப்படி',
      stayTitle: 'தங்கும் இடங்கள்',
      photoGuideTitle: 'புகைப்பட மற்றும் காணொளி வழிகாட்டி',
      galleryTitle: 'யால புகைப்படத் தொகுப்பு',
      videoTitle: 'வனவிலங்கு ஆவணப் படங்கள்',
      conservationBanner: 'வனவிலங்குகளைக் காப்போம். இயற்கையைப் பாதுகாப்போம். எதிர்காலத்தைக் காப்போம்.',
      conservationLead:
        'இலங்கை வனவிலங்குப் பாதுகாப்புத் திணைக்களத்தால் நிர்வகிக்கப்படும் யால பூங்கா, சிறுத்தைகள், யானைகள் மற்றும் புலம்பெயர் பறவைகளின் வாழ்விடங்களைப் பாதுகாக்கிறது.',
      heritageTitle: 'வரலாறு மற்றும் கலாச்சார பாரம்பரியம்',
      educationTitle: 'வனவிலங்கு கல்வி மையம்',
      blogTitle: 'களக் குறிப்புகள் மற்றும் கட்டுரைகள்',
      faqTitle: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      contactTitle: 'தொடர்பு மற்றும் அதிகாரப்பூர்வ தகவல்கள்',
    },
    footer: {
      description:
        'இலங்கையின் யால தேசிய பூங்காவின் உயிரியல் பல்வகைமை, வரலாறு மற்றும் பொறுப்பான வனவிலங்கு சுற்றுலாவிற்கான விரிவான வழிகாட்டி.',
      quickLinks: 'வழிசெலுத்தல்',
      wildlifeHeading: 'உயிரியல் பல்வகைமை',
      visitorHeading: 'பார்வையாளர் வழிகாட்டி',
      officialHeading: 'அதிகாரப்பூர்வ ஆதாரங்கள்',
      copyright: '© 2026 யால தேசிய பூங்கா. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
    stats: {
      area: '979',
      areaLabel: 'சதுர கிலோமீட்டர்',
      blocks: '5',
      blocksLabel: 'பூங்கா பிரிவுகள்',
      mammals: '44',
      mammalsLabel: 'பாலூட்டி இனங்கள்',
      birds: '215+',
      birdsLabel: 'பறவை இனங்கள்',
      established: '1938',
      establishedLabel: 'தேசிய பூங்காவான ஆண்டு',
    },
  },
};
