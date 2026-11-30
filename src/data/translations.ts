export type Lang = 'en' | 'ar';
export type MenuCategoryId = 'breakfast' | 'mezze' | 'mains' | 'mixology';
export type SeatingZoneId = 'skyline' | 'canopy' | 'indoor' | 'vip';

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  priceJod: number;
  featured?: boolean;
  badge?: { en: string; ar: string };
  name: { en: string; ar: string };
  description: { en: string; ar: string };
  servingNote: { en: string; ar: string };
  imageKey?: 'breakfastSpread' | 'tenderloin' | 'crispyBites' | 'botanicalElixir' | 'culinaryArtistry';
}

export interface ReviewItem {
  id: string;
  initials: { en: string; ar: string };
  author: { en: string; ar: string };
  meta: { en: string; ar: string };
  headline: { en: string; ar: string };
  quote: { en: string; ar: string };
  rating: number;
  avatarTone: string;
}

export interface EventPackage {
  id: string;
  icon: 'heart' | 'cake' | 'building' | 'star';
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  priceTag: { en: string; ar: string };
  iconBg: string;
  iconColor: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Live Manaqeesh & Breakfast
  {
    id: 'm-thyme-halloumi',
    category: 'breakfast',
    priceJod: 4.0,
    name: {
      en: 'Green Thyme & Halloumi Manaqeesh',
      ar: 'منقوشة زعتر أخضر وجبنة حلوم',
    },
    description: {
      en: 'Fresh wild mountain thyme, toasted sesame, melted Cypriot halloumi from our live stone oven.',
      ar: 'زعتر جبلي بري طازج، سمسم محمص، مع جبنة حلوم قبارصية ذائبة من فرن الحجر الحي.',
    },
    servingNote: { en: 'Stone Oven • 9:00 AM – 2:00 PM', ar: 'فرن الحجر • 9:00 ص – 2:00 ظهراً' },
  },
  {
    id: 'm-kashkaval-turkey',
    category: 'breakfast',
    priceJod: 4.5,
    name: {
      en: 'Kashkaval Cheese & Smoked Turkey',
      ar: 'جبنة قشقوان وديك رومي مدخن',
    },
    description: {
      en: 'Rich aged golden kashkaval, premium cured turkey slices, stone baked with fresh basil.',
      ar: 'جبنة قشقوان ذهبية غنية مع شرائح الديك الرومي المدخن الفاخرة المخبوزة على الحجر.',
    },
    servingNote: { en: 'Stone Oven • 9:00 AM – 2:00 PM', ar: 'فرن الحجر • 9:00 ص – 2:00 ظهراً' },
  },
  {
    id: 'm-wild-zaatar',
    category: 'breakfast',
    priceJod: 3.0,
    name: {
      en: "Traditional Wild Thyme (Za'atar)",
      ar: 'منقوشة زعتر بلدي أصيل وزيت زيتون بكر',
    },
    description: {
      en: "Premium baladi mountain za'atar infused with cold-pressed Jordanian extra virgin olive oil.",
      ar: 'زعتر بلدي فاخر بنكهة تقليدية مع زيت زيتون بكر معصور على البارد.',
    },
    servingNote: { en: 'Stone Oven • 9:00 AM – 2:00 PM', ar: 'فرن الحجر • 9:00 ص – 2:00 ظهراً' },
  },
  {
    id: 'm-halloumi-tomato',
    category: 'breakfast',
    priceJod: 4.0,
    name: {
      en: 'Halloumi & Cherry Tomato Basil',
      ar: 'جبنة حلوم وطماطم كرزية مشوية',
    },
    description: {
      en: 'Seared halloumi, blistered local cherry tomatoes, aromatic garden basil, and olive drizzle.',
      ar: 'جبن الحلوم المشوح مع طماطم كرزية محلية وأوراق الريحان العطرة.',
    },
    servingNote: { en: 'Stone Oven • 9:00 AM – 2:00 PM', ar: 'فرن الحجر • 9:00 ص – 2:00 ظهراً' },
  },
  {
    id: 'm-levantine-spread',
    category: 'breakfast',
    priceJod: 14.5,
    name: {
      en: 'High Garden Levantine Morning Table (For 2)',
      ar: 'مائدة الفطور الشامي الفاخرة (لشخصين)',
    },
    description: {
      en: 'Whipped baladi labneh, creamy hummus, moutabal, marinated olives, warm flatbreads, and fresh mint tea.',
      ar: 'لبنة بلدية، حمص كريمي، متبل، زيتون متبل، خبز طازج ساخن، وإبريق شاي بالنعناع.',
    },
    servingNote: { en: 'Signature Morning Spread', ar: 'الأكثر طلباً للفطور الصباحي' },
  },

  // Artisan Mezze & Tapas
  {
    id: 'z-crispy-bites',
    category: 'mezze',
    priceJod: 7.5,
    featured: true,
    imageKey: 'crispyBites',
    badge: { en: 'Guest Favorite', ar: 'الأكثر طلباً' },
    name: {
      en: 'Golden Crispy Bites',
      ar: 'أصابع الدجاج الذهبية المقرمشة',
    },
    description: {
      en: 'Hand-breaded artisan crispy chicken bites with smoked honey mustard dip, chimichurri, and house seasoning.',
      ar: 'قطع دجاج مقرمشة بتتبيلة خاصة، تُقدم مع صوص الخردل بالعسل المدخن والتشيمي تشوري البيتي.',
    },
    servingNote: { en: 'Ideal for Sharing with Sunset Cocktails', ar: 'مثالية للمشاركة مع مشروبات الغروب' },
  },
  {
    id: 'z-truffle-hummus',
    category: 'mezze',
    priceJod: 5.5,
    name: {
      en: 'Truffle & Roasted Pine Nut Hummus',
      ar: 'حمص بالكمأة والصنوبر المحمص',
    },
    description: {
      en: 'Velvety stone-ground chickpea purée finished with black truffle oil, toasted pine nuts, and warm pita.',
      ar: 'حمص ناعم ممزوج بزيت الكمأة الأسود مع الصنوبر البلدي المحمص والخبز الساخن.',
    },
    servingNote: { en: 'Cold Mezze • All Day', ar: 'مقبلات باردة • طوال اليوم' },
  },
  {
    id: 'z-burrata-fig',
    category: 'mezze',
    priceJod: 9.0,
    name: {
      en: 'Garden Burrata & Caramelized Fig',
      ar: 'بوراتا الحديقة والتين المكرمل',
    },
    description: {
      en: 'Creamy Puglia burrata with roasted Jordan Valley figs, wild arugula, pomegranate molasses, and sourdough.',
      ar: 'جبنة بوراتا كريمية مع تين غور الأردن المشوي والجرجير البري ودبس الرمان.',
    },
    servingNote: { en: 'Artisan Tapas • Sunset & Dinner', ar: 'تاباس حرفي • الغروب والعشاء' },
  },
  {
    id: 'z-spiced-halloumi',
    category: 'mezze',
    priceJod: 6.5,
    name: {
      en: 'Sesame Crusted Halloumi & Sumac Honey',
      ar: 'حلوم مقرمش بالسمسم وعسل السماق',
    },
    description: {
      en: 'Golden seared halloumi ribbons glazed in mountain sumac honey with crushed pistachio.',
      ar: 'شرائح حلوم ذهبية مقرمشة مغطاة بعسل السماق الجبلي والفستق الحلبي.',
    },
    servingNote: { en: 'Hot Mezze • Sunset & Dinner', ar: 'مقبلات ساخنة • الغروب والعشاء' },
  },

  // Chef's Cuts & Mains
  {
    id: 'c-tenderloin',
    category: 'mains',
    priceJod: 18.5,
    featured: true,
    imageKey: 'tenderloin',
    badge: { en: 'Chef Signature', ar: 'توقيع الشيف' },
    name: {
      en: 'Herb Butter Tenderloin',
      ar: 'تندرلوين بصلصة زبدة الأعشاب',
    },
    description: {
      en: 'Char-grilled prime Black Angus beef fillet with roasted garden veggies, silky potato purée, and wild thyme reduction.',
      ar: 'فيليه بقري بلاك أنجوس مشوي على اللهب مع خضار الحديقة المشوية وبوريه البطاطا وصوص الزعتر البري.',
    },
    servingNote: { en: 'Dinner & Late Night Service', ar: 'يقدم في قائمة العشاء والمساء' },
  },
  {
    id: 'c-lamb-chops',
    category: 'mains',
    priceJod: 17.0,
    name: {
      en: 'Wood-Fired Rosemary Lamb Rack',
      ar: 'ريش خروف مشوية على الحطب بإكليل الجبل',
    },
    description: {
      en: 'Tender local lamb chops seared over olive wood with smoky eggplant moutabal and blistered baby tomatoes.',
      ar: 'ريش خروف بلدي مشوية على حطب الزيتون مع متبل الباذنجان المدخن والطماطم الكرزية.',
    },
    servingNote: { en: 'Wood-Fired Grill • 4:00 PM – Late', ar: 'شواية الحطب • 4:00 عصراً – متأخراً' },
  },
  {
    id: 'c-sea-bass',
    category: 'mains',
    priceJod: 15.5,
    name: {
      en: 'Citrus & Fennel Pan-Seared Sea Bass',
      ar: 'فيليه سيباس بالحمضيات والشمر',
    },
    description: {
      en: 'Crisp-skinned Mediterranean sea bass over saffron fennel purée, charred lemon, and garden herbs.',
      ar: 'فيليه سيباس متوسطي مقرمش يقدم مع بوريه الشمر بالزعفران والليمون المشوي.',
    },
    servingNote: { en: 'Lunch & Dinner', ar: 'الغداء والعشاء' },
  },
  {
    id: 'c-truffle-risotto',
    category: 'mains',
    priceJod: 12.5,
    name: {
      en: 'Wild Mushroom & Aged Parmesan Risotto',
      ar: 'ريزوتو الفطر البري والبارميزان المعتق',
    },
    description: {
      en: 'Slow-simmered Carnaroli rice folded with roasted porcini mushrooms, herb butter, and 24-month Parmigiano.',
      ar: 'أرز كارنارولي مطهو ببطء مع فطر البورشيني المشوي وزبدة الأعشاب وجبنة البارميزان.',
    },
    servingNote: { en: 'Vegetarian Favorite • All Day', ar: 'خيار نباتي مميز • طوال اليوم' },
  },

  // Botanical Mixology
  {
    id: 'b-botanical-elixir',
    category: 'mixology',
    priceJod: 5.5,
    featured: true,
    imageKey: 'botanicalElixir',
    badge: { en: 'Mixology Special', ar: 'ابتكار الموكتيل' },
    name: {
      en: 'High Garden Botanical Elixir',
      ar: 'موكتيل إكسير هاي جاردن النباتي',
    },
    description: {
      en: 'Layered fresh passion fruit purée, wild blackberry essence, crushed ice, cold-infused garden mint, and crisp soda.',
      ar: 'طبقات هريس الباشن فروت الطازج مع خلاصة التوت البري وثلج مجروش ونعناع الحديقة وصودا منعشة.',
    },
    servingNote: { en: 'Refreshing Non-Alcoholic Craft Drink', ar: 'مشروب موكتيل حرفي ومنعش' },
  },
  {
    id: 'b-jasmine-spritz',
    category: 'mixology',
    priceJod: 5.0,
    name: {
      en: 'Jabal Amman Jasmine & Peach Spritz',
      ar: 'سبريتز ياسمين جبل عمّان والخوخ',
    },
    description: {
      en: 'Cold-brewed jasmine blossom tea, white peach nectar, sparkling tonic, and rosemary smoke.',
      ar: 'شاي أزهار الياسمين المقطر على البارد مع رحيق الخوخ الأبيض وتونيك فوار وإكليل الجبل.',
    },
    servingNote: { en: 'Sunset Signature • Non-Alcoholic', ar: 'توقيع جلسات الغروب' },
  },
  {
    id: 'b-pomegranate-basil',
    category: 'mixology',
    priceJod: 5.0,
    name: {
      en: 'Ruby Pomegranate & Basil Smash',
      ar: 'سماش الرمان الياقوتي والريحان',
    },
    description: {
      en: 'Freshly pressed Ajloun pomegranate, muddled sweet basil, lime zest, and ginger botanical mist.',
      ar: 'رمان عجلون المعصور طازجاً مع أوراق الريحان المهروسة وبرش الليمون ورذاذ الزنجبيل.',
    },
    servingNote: { en: 'Botanical Cooler • All Day', ar: 'مشروب نباتي منعش • طوال اليوم' },
  },
  {
    id: 'b-cardamom-espresso',
    category: 'mixology',
    priceJod: 4.5,
    name: {
      en: 'Spiced Cardamom Cold Brew Tonic',
      ar: 'كولد برو بالهيل والتونيك المنعش',
    },
    description: {
      en: '18-hour single-origin cold brew infused with green cardamom pods, orange peel, and botanical tonic.',
      ar: 'قهوة مقطرة على البارد لـ 18 ساعة بنكهة الهيل الأخضر وقشر البرتقال والتونيك.',
    },
    servingNote: { en: 'Artisan Coffee Bar • 9:00 AM – Late', ar: 'بار القهوة المختصة • 9:00 ص – متأخراً' },
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    initials: { en: 'TR', ar: 'ط.ر' },
    author: { en: 'Tariq R.', ar: 'طارق الرواشدة' },
    meta: { en: 'Local Guide · Amman', ar: 'مرشد محلي · عمّان' },
    headline: {
      en: '"The Most Beautiful Rooftop in Amman"',
      ar: '"أجمل روف توب في عمّان بلا منازع"',
    },
    quote: {
      en: '"The greenery and wooden trellis make you forget you are in the middle of the capital. The manaqeesh was hot and fresh, and the sunset drinks are unbeatable. Highly recommend reserving ahead!"',
      ar: '"المساحات الخضراء والعرائش الخشبية تجعلك تنسى تماماً أنك وسط صخب المدينة. المناقيش ساخنة وطازجة ومشروبات الغروب خيالية. أنصح الجميع بالحجز المسبق!"',
    },
    rating: 5,
    avatarTone: 'bg-[#ebe8e2] text-[#062010]',
  },
  {
    id: 'rev-2',
    initials: { en: 'SL', ar: 'س.ل' },
    author: { en: 'Sarah & Luke', ar: 'سارة ولوك' },
    meta: { en: 'Couples Dining · London, UK', ar: 'عشاء رومانسي · لندن، بريطانيا' },
    headline: {
      en: '"Unforgettable Anniversary Evening"',
      ar: '"أمسية ذكرى زواج ساحرة وخدمة راقية جداً"',
    },
    quote: {
      en: '"We booked a corner table for sunset. The fairy lights create such a magical ambiance at night. The steak tenderloin melted like butter, and the service was attentive without being intrusive."',
      ar: '"حجزنا طاولة ركنية عند وقت الغروب، إضاءات الشموع والفوانيس تصنع أجواء رومانسية تأسر القلوب. شريحة اللحم تذوب كالحرير والخدمة ممتازة وراقية جداً."',
    },
    rating: 5,
    avatarTone: 'bg-[#ffdbcd] text-[#360f00]',
  },
  {
    id: 'rev-3',
    initials: { en: 'MA', ar: 'م.خ' },
    author: { en: 'Muna Al-Khatib', ar: 'منى الخطيب' },
    meta: { en: 'Verified Diner · Dubai, UAE', ar: 'زائر موثق · دبي، الإمارات' },
    headline: {
      en: '"Flawless Breakfast Table with a View"',
      ar: '"أروع مائدة فطور وإطلالة لا تُضاهى على عمّان"',
    },
    quote: {
      en: '"The breakfast spread with warm bread, fresh labneh, and herb tea overlooking Amman was the highlight of our stay. The staff arranged complimentary valet quickly upon arrival."',
      ar: '"مائدة الفطور مع الخبز الساخن واللبنة البلدية والشاي بالأعشاب مع منظر العاصمة عمّان كانت أجمل لحظات زيارتنا. خدمة الفاليه مجانية وسريعة جداً عند الوصول."',
    },
    rating: 5,
    avatarTone: 'bg-[#ccead1] text-[#072011]',
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'romantic-proposal',
    icon: 'heart',
    title: {
      en: 'Romantic Proposal & Date Night',
      ar: 'عروض الزواج والجلسات الرومانسية',
    },
    description: {
      en: 'Rose-petaled skyline table, dual signature mocktails, 3-course dinner & sparkling dessert.',
      ar: 'طاولة بتلات الورد بإطلالة الأفق، موكتيلان خاصان، عشاء من 3 أطباق وحلوى مميزة.',
    },
    priceTag: { en: 'Custom packages from 75 JOD', ar: 'باقات تبدأ من 75 د.أ' },
    iconBg: 'bg-[#ffddb1]/50',
    iconColor: 'text-[#99461c]',
  },
  {
    id: 'birthday-celebration',
    icon: 'cake',
    title: {
      en: 'Birthday Celebration Table',
      ar: 'احتفالات أعياد الميلاد الخاصة',
    },
    description: {
      en: 'Reserved botanical booth up to 14 guests, celebratory sparklers, shared artisan appetizers.',
      ar: 'مقصورة نباتية محجوزة حتى 14 ضيفاً، شموع واحتفالات ومقبلات مشكلة للمشاركة.',
    },
    priceTag: { en: 'Custom Group Minimums', ar: 'باقات مجموعات مخصصة' },
    iconBg: 'bg-[#ccead1]',
    iconColor: 'text-[#062010]',
  },
  {
    id: 'corporate-vip',
    icon: 'building',
    title: {
      en: 'Corporate & VIP Receptions',
      ar: 'لقاءات واستقبالات الشركات',
    },
    description: {
      en: 'Private terrace section, high-speed Wi-Fi, tailored executive finger food, valet included.',
      ar: 'قسم خاص على التراس، إنترنت فائق السرعة، بوفيه فينجر فود فاخر وخدمة فاليه مجانية.',
    },
    priceTag: { en: 'Bespoke Invoicing Available', ar: 'فواتير رسمية للشركات' },
    iconBg: 'bg-[#ffdbcd]',
    iconColor: 'text-[#99461c]',
  },
  {
    id: 'full-buyout',
    icon: 'star',
    title: {
      en: 'Full Terrace Buyout',
      ar: 'حجز الروف توب بالكامل للمناسبات',
    },
    description: {
      en: 'Complete exclusive access to 180+ person seating, DJ booth, and dedicated hospitality staff.',
      ar: 'حجز حصري كامل ليتسع حتى 180+ شخص مع مساحة دي جي وفريق خدمة مخصص بالكامل.',
    },
    priceTag: { en: 'Advance Reservation', ar: 'يتطلب حجزاً مسبقاً' },
    iconBg: 'bg-[#ebe8e2]',
    iconColor: 'text-[#062010]',
  },
];

export const COPY = {
  en: {
    brandName: 'High Garden',
    brandSub: 'Rooftop Lounge & Dining',
    nav: {
      experience: 'The Experience',
      culinary: 'Culinary & Drinks',
      events: 'Private Events',
      reviews: 'Reviews',
      location: 'Location & Hours',
      reserveCta: 'Reserve a Table',
      myBookings: 'My Bookings',
      langSwitch: 'العربية',
    },
    hero: {
      awardRibbon: "Tripadvisor 2023 Travelers' Choice · Top 10% Worldwide",
      urgency: 'Tables Filling Fast for This Evening',
      kicker: 'Jabal Amman · Elevated Escapes',
      headline: "Amman's Premier Botanical Rooftop Dining Experience",
      mobileHeadline: "Where Amman's Sky Meets Lush Verdant Calm",
      subhead:
        'Perched above the city with panoramic skyline views, lush living greenery, wood-fired artisan plates, signature botanical craft drinks, and an enchanting fairy-lit evening canopy.',
      metrics: [
        { value: '4.8★', label: '850+ Verified Reviews' },
        { value: '360°', label: 'Panoramic City View' },
        { value: 'Daily', label: '9:00 AM – 1:00 AM' },
      ],
      openDaily: 'Open Daily from 9:00 AM until Late',
      terraceTitle: 'Terrace & Botanical Canopy',
      terraceSub: 'Fresh breeze, morning sun & amber twilight',
      mustVisit: 'Must Visit',
      accoladeTitle: 'Tripadvisor Choice',
      accoladeSub: 'Top 10% Restaurants Globally',
      viewMenuBtn: 'View Menu',
    },
    booking: {
      title: 'Instant Rooftop Reservation',
      mobileTitle: 'Reserve Your High Garden Table',
      subtitle: 'Real-time table allocation with skyline or canopy seating',
      instantConfirm: 'Instant Confirmation',
      freeCancel: 'Free Cancellation',
      dateLabel: 'Date',
      timeLabel: 'Time Slot',
      guestsLabel: 'Party Size',
      zoneLabel: 'Seating Zone',
      customDateLabel: 'Select Date',
      ctaTitle: 'Check & Book',
      mobileCta: 'Confirm Rooftop Table',
      ctaSub: 'Immediate Table Confirmation',
      trendingPrefix: 'Trending in Amman:',
      trendingSuffix: 'tables booked in the last 20 minutes.',
      whatsappPrompt: 'Prefer WhatsApp Booking? Chat directly',
      dates: [
        { value: 'today', label: 'Tonight (Special Sunset)' },
        { value: 'tomorrow', label: 'Tomorrow Evening' },
        { value: 'friday', label: 'This Friday Brunch' },
        { value: 'saturday', label: 'Saturday Sunset Dinner' },
        { value: 'custom', label: 'Choose Custom Date...' },
      ],
      times: [
        { value: '10:00 AM', label: 'Botanical Breakfast (10:00 AM)' },
        { value: '12:30 PM', label: 'Artisan Lunch (12:30 PM)' },
        { value: '6:00 PM', label: 'Sunset Cocktails (6:00 PM)' },
        { value: '8:30 PM', label: 'Golden Dinner (8:30 PM)' },
        { value: '10:00 PM', label: 'Late Night Lounge (10:00 PM)' },
      ],
      guestOptions: [
        { value: '2', label: '2 Guests (Intimate Table)' },
        { value: '4', label: '4 Guests (Social Dining)' },
        { value: '6', label: '6 Guests (Veranda Booth)' },
        { value: '8+', label: '8+ Guests (Celebration Party)' },
      ],
      zones: [
        { value: 'skyline' as SeatingZoneId, label: 'Skyline Edge View', short: 'Skyline Edge' },
        { value: 'canopy' as SeatingZoneId, label: 'Pergola Botanical Booth', short: 'Canopy Pergola' },
        { value: 'indoor' as SeatingZoneId, label: 'Indoor Lounge Bar', short: 'Lounge Booth' },
        { value: 'vip' as SeatingZoneId, label: 'VIP Raised Terrace', short: 'VIP Terrace' },
      ],
      availabilityText: (count: number) =>
        count > 3
          ? `${count} tables open in this zone`
          : count > 0
            ? `Only ${count} ${count === 1 ? 'table' : 'tables'} left for this slot`
            : 'Waitlist open — concierge confirms within 15 min',
    },
    experience: {
      kicker: 'Unrivaled Atmosphere',
      title: "Why High Garden is Amman's Most Celebrated Rooftop",
      subtitle:
        'Designed as an elevated retreat from the urban pulse, harmonizing organic wood pergolas, lush living greenery, and Mediterranean gastronomy.',
      cards: [
        {
          id: 'oasis',
          tag: 'Botanical Sanctuary',
          title: 'Lush Botanical Oasis',
          description:
            'Escape the bustling city beneath hand-crafted timber pergolas enveloped in trailing foliage, blooming jasmine, and natural filtered sunlight.',
          bullets: ['Living vertical gardens & fresh flora', 'Natural breeze & climate-controlled canopy'],
        },
        {
          id: 'twilight',
          tag: 'Twilight & Nightlife',
          title: 'Golden Sunset & Fairy-Lit Nights',
          description:
            'As dusk falls over Jabal Amman, the terrace turns into an amber-lit romantic dream with bespoke candlelit service, curated acoustic vibes, and smooth shisha.',
          bullets: ['Unobstructed 360° Amman sunset vistas', 'Curated ambient & deep lounge sessions'],
        },
        {
          id: 'kitchen',
          tag: 'Culinary Artistry',
          title: 'Signature Craft & Wood-Fired Kitchen',
          description:
            'From morning stone-baked manaqeesh to prime grilled steak cuts and infused botanical coolers, every plate is prepared with culinary passion.',
          bullets: ['Farm-to-table Levantine and Continental fusion', 'Handcrafted botanical drinks & fresh infusions'],
        },
      ],
    },
    culinary: {
      kicker: 'From Sunrise to Starlight',
      title: 'Culinary Mastery on the Terrace',
      subtitle: 'Explore our artisan selections crafted with fresh herbs, authentic spices, and prime cuts.',
      categories: [
        { id: 'breakfast' as MenuCategoryId, label: 'Live Manaqeesh & Breakfast' },
        { id: 'mezze' as MenuCategoryId, label: 'Artisan Mezze & Tapas' },
        { id: 'mains' as MenuCategoryId, label: "Chef's Cuts & Mains" },
        { id: 'mixology' as MenuCategoryId, label: 'Botanical Mixology' },
      ],
      spotlights: {
        breakfast: {
          badgeTitle: 'Live Manaqeesh Oven',
          badgeHours: 'Daily 9:00 AM – 2:00 PM',
          kicker: 'Stone Hearth Oven Favorites',
          title: 'Botanical Breakfast & Warm Hearth',
          description:
            'Start your morning high above the Amman skyline with freshly baked dough, hand-pressed virgin olive oil, and regional dairy cheeses.',
          cta: 'Book a Breakfast Table',
          ctaNote: 'Available for groups & individual morning dining',
        },
        mezze: {
          badgeTitle: 'Sunset Tapas Bar',
          badgeHours: 'Daily 12:30 PM – Midnight',
          kicker: 'Levantine & Mediterranean Sharing Plates',
          title: 'Artisan Mezze & Warm Small Plates',
          description:
            'Crafted for lingering twilight conversations — silky truffle hummus, Jordan Valley burrata, and golden crispy bites.',
          cta: 'Book Sunset Mezze',
          ctaNote: 'Pairs effortlessly with our botanical coolers',
        },
        mains: {
          badgeTitle: 'Olive-Wood Grill',
          badgeHours: 'Daily 4:00 PM – 12:30 AM',
          kicker: 'Prime Cuts & Wood-Fired Classics',
          title: "Chef's Signature Grill & Mains",
          description:
            'Black Angus tenderloin seared in herb butter, olive-wood roasted lamb rack, and crisp Mediterranean sea bass.',
          cta: 'Book a Dinner Table',
          ctaNote: 'Candlelit terrace seating available nightly',
        },
        mixology: {
          badgeTitle: 'Garden Craft Bar',
          badgeHours: 'Daily 9:00 AM – 1:00 AM',
          kicker: 'Botanical Elixirs & Cold Infusions',
          title: 'Handcrafted Rooftop Mixology',
          description:
            'Freshly muddled mountain herbs, cold-pressed seasonal fruit purees, and aromatic spice infusions made to order.',
          cta: 'Reserve Lounge Seating',
          ctaNote: 'Non-alcoholic craft elixirs & specialty coffee bar',
        },
      },
      bannerTitle: 'Looking for the Complete Seasonal Offerings?',
      bannerSub: 'Includes our extensive shisha flavors, artisanal dessert treats, and hot infusions.',
      fullMenuBtn: 'Explore Full Menu',
      reserveBtn: 'Reserve a Table',
    },
    accolades: {
      verified: 'Verified Excellence',
      title: 'Ranked in the Top 10% of Restaurants Worldwide',
      subtitle:
        "Consistently rated as Amman's premier destination for sunset panoramic views, generous hospitable service, and extraordinary botanical ambiance by global travelers.",
      reviewsCount: '850+ Customer Reviews',
      rankTitle: '#1 Botanical Rooftop',
      rankSub: 'Jabal Amman & 5th Circle Corridor',
      tripTitle: 'Tripadvisor',
      tripYear: "2023 Travelers' Choice",
      tripQuote: '"Recognized for providing consistently outstanding hospitality and dining in Jordan."',
    },
    events: {
      kicker: 'VIP Private Experiences',
      title: 'Host Your Unforgettable Moments Under The Stars',
      subtitle:
        "Whether celebrating an intimate romantic proposal, an anniversary dinner, a milestone birthday, or an executive corporate reception, High Garden offers tailored buyouts and seamless hospitality.",
      features: [
        {
          title: 'Dedicated Event Concierge',
          desc: 'Customized floral arrangements, cake presentation, and personalized menus.',
        },
        {
          title: "Chef's Multi-Course Tasting",
          desc: 'Curated family-style mezze platters or plated multi-course fine dining.',
        },
        {
          title: 'Prime Corner Horizon Seating',
          desc: 'Exclusive perimeter placement with uninterrupted skyline photography angles.',
        },
      ],
      inquireBtn: 'Request Private Event Proposal',
      whatsappBtn: 'WhatsApp Event Coordinator',
      responseNote: 'Fast response within 30 minutes',
      selectHint: 'Select package to inquire',
    },
    location: {
      kicker: 'Visit Us',
      title: 'Easy to Find, Easy to Park',
      address: '5th Circle, Jabal Amman, Jordan',
      directions: 'Directions',
      valetTitle: 'Complimentary Valet Service',
      valetDesc: 'Hand your vehicle to our licensed valet team right at the main lobby entrance.',
      hoursTitle: 'Opening Hours',
      hoursLine1: 'Monday – Sunday: 9:00 AM – 1:00 AM',
      hoursLine2: 'Breakfast & Manaqeesh: 9:00 AM – 2:00 PM',
      hoursLine3: 'Sunset Mezze & Dinner: 4:00 PM – Late',
      conciergeTitle: 'Direct Concierge',
      reserveToday: 'Reserve for Today',
    },
    finalCta: {
      kicker: 'Limited Evening Capacity',
      title: 'Ready for an Extraordinary Dining Experience Above Amman?',
      subtitle:
        'Weekend tables and perimeter sunset booths fill quickly. Secure your spot in advance to enjoy uninterrupted skyline views and fresh botanical gastronomy.',
      primaryBtn: 'Book Your Rooftop Table Now',
      whatsappBtn: 'WhatsApp Direct Booking',
    },
    footer: {
      hoursTitle: 'Opening Hours',
      hoursSub: 'Daily Terrace & Canopy Service',
      hoursMain: '9:00 AM – 1:00 AM',
      hoursDetail1: 'Botanical Breakfast: 9:00 AM – 2:00 PM',
      hoursDetail2: 'Sunset Mezze & Dining: 4:00 PM – Late',
      locationTitle: 'Location & Access',
      addressFull: '5th Circle, Jabal Amman, Amman, Jordan',
      valetNote: 'Complimentary Valet Parking Available',
      mapsLink: 'Google Maps',
      instaLink: 'Instagram',
      deskTitle: 'Reservations Desk',
      directLine: 'Direct Line: +962 6 590 0000',
      whatsappLine: 'WhatsApp VIP Desk: +962 79 123 4567',
      guestbookTitle: 'Secret Tastings',
      guestbookSub: 'Join our private guestbook for seasonal botanical tasting menus and sunset session passes.',
      emailPlaceholder: 'Your email address',
      joinBtn: 'Join',
      joinedSuccess: 'Welcome to the High Garden Guestbook!',
      copyright: '© 2025 High Garden Rooftop Lounge & Dining. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Hospitality',
      press: 'Press Kit',
    },
    mobileDock: {
      menu: 'Menu',
      location: 'Location',
      reserve: 'Reserve',
      whatsapp: 'Concierge',
      events: 'Events',
    },
    modal: {
      bookingTitle: 'Confirm Your Table Request',
      bookingSub: 'High Garden Rooftop Lounge & Dining',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Zein Al-Majali',
      phone: 'Mobile / WhatsApp Number',
      phonePlaceholder: '+962 79 555 1234',
      notes: 'Special Occasion or Seating Notes',
      notesPlaceholder: 'Birthday, anniversary, preferred corner skyline view...',
      cancel: 'Cancel',
      submit: 'Submit Reservation',
      submitting: 'Confirming...',
      confirmedBadge: 'Reservation Confirmed',
      confirmedHeading: 'Your Rooftop Table Is Reserved',
      confirmationCode: 'Confirmation Code',
      viewMyBookings: 'View My Bookings',
      done: 'Done',
      myBookingsTitle: 'My Rooftop Reservations',
      myBookingsEmpty: 'No reservations yet. Select a date and seating zone to reserve your table above Amman.',
      cancelBooking: 'Cancel Reservation',
      fullMenuTitle: 'Complete Seasonal Menu',
      fullMenuSearch: 'Search dishes, ingredients, or drinks...',
      printMenu: 'Print / Save PDF',
      eventModalTitle: 'Private Event Proposal Request',
      eventPackageLabel: 'Celebration Package',
      eventGuestsLabel: 'Estimated Guests',
      eventDateLabel: 'Preferred Date',
      eventSubmit: 'Send Event Inquiry',
      eventConfirmed: 'Event Inquiry Received',
      eventConfirmedDesc: 'Our Private Events Coordinator will reach out within 30 minutes with a bespoke proposal.',
    },
    errors: {
      nameRequired: 'Please enter your full name (at least 2 characters).',
      phoneRequired: 'Please enter a valid phone or WhatsApp number.',
      emailInvalid: 'Please enter a valid email address.',
      guestsInvalid: 'Please enter a valid number of guests.',
    },
  },
  ar: {
    brandName: 'هاي جاردن روف توب',
    brandSub: 'لاونج وتناول الطعام فوق السحاب',
    nav: {
      experience: 'التجربة',
      culinary: 'المأكولات والمشروبات',
      events: 'الفعاليات الخاصة',
      reviews: 'آراء الزوار',
      location: 'الموقع وساعات العمل',
      reserveCta: 'احجز طاولة الآن',
      myBookings: 'حجوزاتي',
      langSwitch: 'EN',
    },
    hero: {
      awardRibbon: 'جائزة اختيار المسافرين 2023 من Tripadvisor · ضمن أفضل 10% عالمياً',
      urgency: 'الطاولات تمتلئ سريعاً لأمسية اليوم',
      kicker: 'جبل عمّان · تجربة استثنائية فوق السحاب',
      headline: 'الوجهة الأولى لتناول الطعام بإطلالة بانورامية وحديقة نباتية ساحرة في عمّان',
      mobileHeadline: 'الوجهة الأولى لتناول الطعام بإطلالة بانورامية وحديقة نباتية ساحرة',
      subhead:
        'استمتع بإطلالة خلابة بزاوية 360 درجة على أفق العاصمة عمّان، تحيط بك المساحات الخضراء والعرائش الطبيعية، مع أشهى أطباق الفرن الحجري والمشروبات المبتكرة وأمسيات ساحرة على ضوء الشموع.',
      metrics: [
        { value: '4.8★', label: '+850 تقييم موثق' },
        { value: '360°', label: 'إطلالة بانورامية كاملة' },
        { value: 'يومياً', label: '9:00 ص – 1:00 بعد منتصف الليل' },
      ],
      openDaily: 'مفتوح يومياً من 9:00 صباحاً حتى وقت متأخر',
      terraceTitle: 'التراس والعرائش النباتية',
      terraceSub: 'نسيم عليل، شمس الصباح وألوان الغروب الذهبية',
      mustVisit: 'وجهة لا تفوّت',
      accoladeTitle: 'اختيار المسافرين Tripadvisor',
      accoladeSub: 'ضمن أفضل 10% من المطاعم عالمياً',
      viewMenuBtn: 'استعراض القائمة',
    },
    booking: {
      title: 'محرك الحجز الفوري في الروف توب',
      mobileTitle: 'احجز طاولتك فوراً',
      subtitle: 'تخصيص مباشر للطاولات بإطلالة الأفق أو تحت العرائش الخضراء',
      instantConfirm: 'تأكيد فوري للحجز',
      freeCancel: 'إلغاء مجاني متاح',
      dateLabel: 'التاريخ',
      timeLabel: 'التوقيت المفضل',
      guestsLabel: 'عدد الضيوف',
      zoneLabel: 'منطقة الجلوس',
      customDateLabel: 'اختر التاريخ',
      ctaTitle: 'تحقق وتأكيد الحجز',
      mobileCta: 'تحقق وأكّد الحجز الفوري',
      ctaSub: 'تأكيد مباشر خلال لحظات',
      trendingPrefix: 'الأكثر طلباً في عمّان:',
      trendingSuffix: 'طاولات تم حجزها خلال العشرين دقيقة الماضية.',
      whatsappPrompt: 'تفضل الحجز السريع عبر واتساب؟ تواصل مباشرة',
      dates: [
        { value: 'today', label: 'الليلة (جلسة الغروب المميزة)' },
        { value: 'tomorrow', label: 'مساء الغد' },
        { value: 'friday', label: 'برانش يوم الجمعة' },
        { value: 'saturday', label: 'عشاء السبت عند الغروب' },
        { value: 'custom', label: 'اختيار تاريخ مخصص...' },
      ],
      times: [
        { value: '10:00 AM', label: 'الفطور النباتي (10:00 صباحاً)' },
        { value: '12:30 PM', label: 'غداء الشيف الحرفي (12:30 ظهراً)' },
        { value: '6:00 PM', label: 'مشروبات الغروب (6:00 مساءً)' },
        { value: '8:30 PM', label: 'الساعة الذهبية للعشاء (8:30 مساءً)' },
        { value: '10:00 PM', label: 'سهرة اللاونج الليلية (10:00 مساءً)' },
      ],
      guestOptions: [
        { value: '2', label: 'شخصان (طاولة حميمة)' },
        { value: '4', label: '4 أشخاص (جلسة عائلية/أصدقاء)' },
        { value: '6', label: '6 أشخاص (مقصورة الفراندا)' },
        { value: '8+', label: '+8 أشخاص (احتفال ومجموعات)' },
      ],
      zones: [
        { value: 'skyline' as SeatingZoneId, label: 'إطلالة حافة الأفق (Skyline Edge)', short: 'حافة الأفق' },
        { value: 'canopy' as SeatingZoneId, label: 'مقصورة العرائش النباتية (Pergola)', short: 'العريشة النباتية' },
        { value: 'indoor' as SeatingZoneId, label: 'الصالة الداخلية المكيفة', short: 'الصالة الداخلية' },
        { value: 'vip' as SeatingZoneId, label: 'تراس كبار الشخصيات VIP', short: 'تراس VIP' },
      ],
      availabilityText: (count: number) =>
        count > 3
          ? `تتوفر ${count} طاولات في هذه المنطقة`
          : count > 0
            ? `تبقّت ${count} طاولات فقط لهذا الموعد`
            : 'قائمة الانتظار مفتوحة — يؤكد الكونسيرج خلال 15 دقيقة',
    },
    experience: {
      kicker: 'أجواء استثنائية لا تُقارن',
      title: 'لماذا هاي جاردن هو الروف توب الأكثر تميزاً في عمّان؟',
      subtitle:
        'صُمم ليكون ملاذاً ساحراً يعلو صخب المدينة، جامعاً بين خشب البرغولا الدافئ والمساحات الخضراء الحية وفنون الطهي المتوسطية الراقية.',
      cards: [
        {
          id: 'oasis',
          tag: 'واحة نباتية طبيعية',
          title: 'واحة نباتية غنّاء',
          description:
            'عرائش خشبية مصنوعة يدوياً محاطة بالنباتات الطبيعية ورائحة الياسمين مع نسيم جبل عمّان اللطيف والضوء الطبيعي المنساب.',
          bullets: ['حدائق عمودية حية ونباتات عطرية فواحة', 'نسيم عليل ونظام تحكم مناخي متكامل'],
        },
        {
          id: 'twilight',
          tag: 'سحر الغروب والمساء',
          title: 'سحر الغروب والأضواء الليلية',
          description:
            'تتحول الأجواء عند الغسق إلى لوحة رومانسية هادئة على أضواء الشموع وسلاسل الإضاءة الساحرة مع أنغام موسيقية ونكهات الشيشة الفاخرة.',
          bullets: ['إطلالة مفتوحة 360 درجة على غروب شمس عمّان', 'موسيقى لاونج هادئة ومختارة بعناية'],
        },
        {
          id: 'kitchen',
          tag: 'إبداع المطبخ والبار',
          title: 'مطبخ الفرن الحجري ونكهات مبتكرة',
          description:
            'أشهى المناقيش المخبوزة على الحجر وشرائح اللحم الفاخرة المشوية والمشروبات المنعشة المحضرة من الأعشاب الطازجة.',
          bullets: ['أطباق بلاد الشام مع لمسات عصرية فاخرة', 'مشروبات وموكتيلات مبتكرة ومستخلصات عشبية'],
        },
      ],
    },
    culinary: {
      kicker: 'من شروق الشمس حتى ضياء النجوم',
      title: 'إبداعات الطهي فوق السحاب',
      subtitle: 'اكتشف اختياراتنا الحرفية المحضرة بالأعشاب الطبيعية والبهارات الأصيلة وأجود أنواع اللحوم الطازجة.',
      categories: [
        { id: 'breakfast' as MenuCategoryId, label: 'المناقيش الحية والفطور' },
        { id: 'mezze' as MenuCategoryId, label: 'المقبلات والمزة الحرفية' },
        { id: 'mains' as MenuCategoryId, label: 'أطباق الشيف واللحوم الفاخرة' },
        { id: 'mixology' as MenuCategoryId, label: 'المشروبات والكوكتيلات النباتية' },
      ],
      spotlights: {
        breakfast: {
          badgeTitle: 'فرن المناقيش الحي على الحجر',
          badgeHours: 'يومياً من 9:00 ص – 2:00 ظهراً',
          kicker: 'محطة الفطور والمناقيش الحية',
          title: 'الفطور النباتي ودفء المخبوزات الحجرية',
          description:
            'ابدأ صباحك فوق سماء عمّان مع العجين المخبوز طازجاً، وزيت الزيتون المعصور على البارد، وأشهى الأجبان البلدية المختارة.',
          cta: 'حجز مائدة فطور',
          ctaNote: 'متاح للمجموعات واللقاءات الصباحية الهادئة',
        },
        mezze: {
          badgeTitle: 'بار المقبلات والمزة',
          badgeHours: 'يومياً 12:30 ظهراً – منتصف الليل',
          kicker: 'أطباق مشاركة شامية ومتوسطية',
          title: 'المزة الحرفية والمقبلات الدافئة',
          description:
            'مُعدّة لجلسات الغروب والأصدقاء — حمص بالكمأة، بوراتا بالتين المشوي، وأصابع الدجاج الذهبية.',
          cta: 'احجز جلسة مزة الغروب',
          ctaNote: 'تتناغم مع مشروباتنا النباتية المنعشة',
        },
        mains: {
          badgeTitle: 'شواية حطب الزيتون',
          badgeHours: 'يومياً 4:00 عصراً – 12:30 ليلاً',
          kicker: 'أجود اللحوم وأطباق الشيف الرئيسية',
          title: 'مشويات الشيف والأطباق الفاخرة',
          description:
            'تندرلوين بلاك أنجوس بزبدة الأعشاب، ريش خروف بلدي على الحطب، وفيليه سيباس متوسطي طازج.',
          cta: 'حجز طاولة عشاء',
          ctaNote: 'تتوفر جلسات الشموع على التراس كل مساء',
        },
        mixology: {
          badgeTitle: 'بار المشروبات النباتية',
          badgeHours: 'يومياً 9:00 ص – 1:00 بعد منتصف الليل',
          kicker: 'إكسير الحديقة والمستخلصات الباردة',
          title: 'كوكتيلات ومشروبات الروف توب الحرفية',
          description:
            'أعشاب جبلية طازجة، فواكه موسمية معصورة يدوياً، وتوليفات عطرية منعشة تُحضّر عند الطلب.',
          cta: 'حجز جلسة لاونج',
          ctaNote: 'موكتيلات غير كحولية وبار قهوة مختصة',
        },
      },
      bannerTitle: 'ترغب في استعراض القائمة الموسمية الكاملة؟',
      bannerSub: 'تشمل نكهات الشيشة الفاخرة، أصناف الحلويات الحرفية، ومشروبات القهوة والشاي المتنوعة.',
      fullMenuBtn: 'استعراض المنيو الكامل',
      reserveBtn: 'حجز طاولة',
    },
    accolades: {
      verified: 'تميز فندقي معتمد',
      title: 'مصنف ضمن أفضل 10% من المطاعم حول العالم',
      subtitle:
        'نال هاي جاردن إشادة المسافرين ورواد المطاعم كأفضل وجهة في عمّان لمشاهدة الغروب، وكرم الضيافة الأردنية، والأجواء الطبيعية الخلابة.',
      reviewsCount: '+850 تقييم معتمد',
      rankTitle: 'الروف توب النباتي رقم #1',
      rankSub: 'جبل عمّان ومحيط الدوار الخامس',
      tripTitle: 'Tripadvisor',
      tripYear: "2023 Travelers' Choice",
      tripQuote: '"تكريم سنوي للخدمة المتميزة وتجارب الضيافة الاستثنائية في المملكة الأردنية الهاشمية."',
    },
    events: {
      kicker: 'تجارب خاصة لكبار الشخصيات',
      title: 'لحظاتك الخاصة تحت النجوم',
      subtitle:
        'سواء كنت تخطط لعرض زواج رومانسي، أو عشاء ذكرى سنوية، أو حفلة عيد ميلاد، أو استقبال لكبار الشخصيات والشركات؛ يوفر هاي جاردن حجوزات خاصة وتنسيقاً استثنائياً يلبي رغباتكم.',
      features: [
        {
          title: 'منسق فعاليات خاص بكل مناسبة',
          desc: 'تنسيقات الورد الطبيعي، قوالب الكيك الاحتفالية، وقوائم طعام مطبوعة خصيصاً.',
        },
        {
          title: 'قائمة تذوق خاصة من إعداد الشيف',
          desc: 'أطباق مقبلات عائلية فاخرة أو قائمة عشاء متعددة الأطباق معدة بعناية.',
        },
        {
          title: 'أفضل مواقع الجلوس على حافة الأفق',
          desc: 'أماكن جلوس حصرية بأفضل زوايا تصوير الأفق المعماري لمدينة عمّان.',
        },
      ],
      inquireBtn: 'اطلب عرض فعالية خاصة',
      whatsappBtn: 'تواصل عبر واتساب',
      responseNote: 'رد فوري خلال 30 دقيقة',
      selectHint: 'اختر الباقة للاستفسار',
    },
    location: {
      kicker: 'تفضل بزيارتنا',
      title: 'سهل الوصول ومواقف متوفرة',
      address: 'الدوار الخامس، جبل عمّان، المملكة الأردنية الهاشمية',
      directions: 'الاتجاهات',
      valetTitle: 'خدمة اصطفاف السيارات مجاناً (فاليه)',
      valetDesc: 'سلّم سيارتك مباشرة لفريق الفاليه المرخص عند المدخل الرئيسي للمبنى.',
      hoursTitle: 'ساعات العمل',
      hoursLine1: 'طيلة أيام الأسبوع: 9:00 صباحاً – 1:00 بعد منتصف الليل',
      hoursLine2: 'الفطور والمناقيش الحجرية: 9:00 صباحاً – 2:00 ظهراً',
      hoursLine3: 'عشاء الغروب والمزة: 4:00 عصراً – حتى وقت متأخر',
      conciergeTitle: 'هاتف الكونسيرج المباشر',
      reserveToday: 'احجز طاولة لليوم',
    },
    finalCta: {
      kicker: 'سعة محدودة لأمسيات نهاية الأسبوع',
      title: 'هل أنت جاهز لتجربة طعام استثنائية فوق أفق عمّان؟',
      subtitle:
        'تمتلئ طاولات نهاية الأسبوع وجلسات الغروب سريعاً. اضمن مكانك مسبقاً للاستمتاع بإطلالة بانورامية ساحرة وأشهى المأكولات والمشروبات المبتكرة.',
      primaryBtn: 'احجز طاولتك الآن',
      whatsappBtn: 'احجز عبر واتساب مباشرة',
    },
    footer: {
      hoursTitle: 'ساعات العمل',
      hoursSub: 'خدمة التراس والعرائش يومياً',
      hoursMain: '9:00 صباحاً – 1:00 بعد منتصف الليل',
      hoursDetail1: 'الفطور والمناقيش: 9:00 صباحاً – 2:00 ظهراً',
      hoursDetail2: 'جلسات الغروب والعشاء: 4:00 عصراً – حتى وقت متأخر',
      locationTitle: 'الموقع والوصول',
      addressFull: 'الدوار الخامس، جبل عمّان، عمّان، الأردن',
      valetNote: 'خدمة فاليه مجانية متوفرة عند المدخل',
      mapsLink: 'خرائط جوجل',
      instaLink: 'إنستغرام',
      deskTitle: 'مكتب الحجوزات',
      directLine: 'الهاتف المباشر: +962 6 590 0000',
      whatsappLine: 'واتساب كبار الشخصيات: +962 79 123 4567',
      guestbookTitle: 'قائمة الدعوات الخاصة',
      guestbookSub: 'انضم إلى قائمة ضيوفنا لتصلك دعوات تذوق الأطباق الموسمية وحفلات الغروب الحصرية.',
      emailPlaceholder: 'بريدك الإلكتروني',
      joinBtn: 'انضمام',
      joinedSuccess: 'أهلاً بك في قائمة ضيوف هاي جاردن!',
      copyright: '© 2025 هاي جاردن روف توب لاونج وتناول الطعام. جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الضيافة',
      press: 'الملف الصحفي',
    },
    mobileDock: {
      menu: 'القائمة',
      location: 'الموقع',
      reserve: 'احجز الآن',
      whatsapp: 'واتساب',
      events: 'الفعاليات',
    },
    modal: {
      bookingTitle: 'تأكيد طلب حجز الطاولة',
      bookingSub: 'هاي جاردن روف توب لاونج وتناول الطعام',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: زين المجالي',
      phone: 'رقم الهاتف / الواتساب',
      phonePlaceholder: '+962 79 555 1234',
      notes: 'مناسبة خاصة أو ملاحظات الجلوس',
      notesPlaceholder: 'عيد ميلاد، ذكرى زواج، تفضيل إطلالة الزاوية...',
      cancel: 'إلغاء',
      submit: 'إرسال طلب الحجز',
      submitting: 'جاري التأكيد...',
      confirmedBadge: 'تم تأكيد الحجز',
      confirmedHeading: 'طاولتك في الروف توب محجوزة الآن',
      confirmationCode: 'رمز التأكيد',
      viewMyBookings: 'عرض حجوزاتي',
      done: 'تم',
      myBookingsTitle: 'حجوزاتي في هاي جاردن',
      myBookingsEmpty: 'لا توجد حجوزات بعد. اختر التاريخ ومنطقة الجلوس لتأكيد طاولتك فوق عمّان.',
      cancelBooking: 'إلغاء الحجز',
      fullMenuTitle: 'القائمة الموسمية الكاملة',
      fullMenuSearch: 'ابحث عن الأطباق أو المكونات أو المشروبات...',
      printMenu: 'طباعة / حفظ PDF',
      eventModalTitle: 'طلب عرض لفعالية خاصة',
      eventPackageLabel: 'باقة المناسبة',
      eventGuestsLabel: 'العدد المتوقع للضيوف',
      eventDateLabel: 'التاريخ المفضل',
      eventSubmit: 'إرسال طلب الفعالية',
      eventConfirmed: 'تم استلام طلب الفعالية',
      eventConfirmedDesc: 'سيتواصل معك منسق الفعاليات الخاصة خلال 30 دقيقة بعرض مخصص.',
    },
    errors: {
      nameRequired: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
      phoneRequired: 'يرجى إدخال رقم هاتف أو واتساب صحيح.',
      emailInvalid: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
      guestsInvalid: 'يرجى إدخال عدد صحيح للضيوف.',
    },
  },
} as const;
