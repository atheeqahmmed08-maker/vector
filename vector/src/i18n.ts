export type Lang = "en" | "ar";

export function readLang(url: URL): Lang {
  return url.searchParams.get("lang") === "ar" ? "ar" : "en";
}

type Dict = Record<string, { en: string; ar: string }>;

export const strings: Dict = {
  tagline: { en: "by Project Phantom", ar: "من مشروع فانتوم" },
  nav_book: { en: "Book", ar: "احجز" },
  nav_market: { en: "Buy", ar: "اشترِ" },
  nav_goods: { en: "Marketplace", ar: "السوق المحلي" },
  nav_sellers: { en: "Sellers", ar: "البائعون" },
  nav_seller_join: { en: "Join as a seller", ar: "انضم كبائع" },
  nav_impact: { en: "Impact", ar: "الأثر" },
  lang_switch: { en: "العربية", ar: "English" },

  hero_kicker: { en: "Al Dhafra · Liwa season 2026", ar: "الظفرة · موسم ليوا ٢٠٢٦" },
  hero_title: {
    en: "The season ends. The work stays.",
    ar: "ينتهي الموسم. ويبقى العمل.",
  },
  hero_lede: {
    en: "Students from Al Dhafra guide visitors to the mangroves, the harbour and the farms. They keep the customer after you fly home.",
    ar: "طلبة من الظفرة يرافقون الزوار إلى القرم والميناء والمزارع. ويحتفظون بالعميل بعد عودتك إلى بلدك.",
  },
  cta_book: { en: "Walk with a student guide", ar: "امشِ مع دليل من الطلبة" },
  cta_buy: { en: "Buy from Al Dhafra", ar: "اشترِ من الظفرة" },

  stat_guides: { en: "student guides", ar: "دليل من الطلبة" },
  stat_sellers: { en: "local sellers", ar: "بائع محلي" },
  stat_kept: { en: "AED kept here", ar: "درهم بقي هنا" },

  how_title: { en: "How the loop works", ar: "كيف تعمل الحلقة" },
  how_sub: {
    en: "One guide, one seller, one visitor. No agency in the middle.",
    ar: "دليل واحد، بائع واحد، زائر واحد. بلا وسيط.",
  },
  how_1: {
    en: "A student from the region takes you out and tells the story in Arabic and English.",
    ar: "طالب من المنطقة يصحبك ويروي الحكاية بالعربية والإنجليزية.",
  },
  how_2: {
    en: "He introduces you to a fisherman, a farm or a craftsperson at the source.",
    ar: "يعرّفك على صياد أو مزرعة أو حرفي عند المصدر.",
  },
  how_3: {
    en: "You order again from home. The same student answers you in June.",
    ar: "تطلب مرة أخرى من بلدك. ويجيبك الطالب نفسه في يونيو.",
  },

  guides_title: { en: "Guides working this season", ar: "أدلة يعملون هذا الموسم" },
  guides_sub: {
    en: "Every guide is a student from an Al Dhafra school. They built the aircraft. Now they run the season.",
    ar: "كل دليل طالب من مدرسة في الظفرة. بنوا الطائرة، وهم الآن يديرون الموسم.",
  },
  market_title: { en: "Buy straight from the source", ar: "اشترِ من المصدر مباشرة" },
  market_sub: {
    en: "The catch, the dates, the weaving. Delivered where you are.",
    ar: "الصيد والتمر والنسيج. يُسلَّم حيث أنت.",
  },
  after_title: { en: "After you fly home", ar: "بعد عودتك إلى بلدك" },
  after_body: {
    en: "The page stays open. Order the same catch, the same dates, the same weaving. Your guide still lives here, so the order has someone to answer it.",
    ar: "تبقى الصفحة مفتوحة. اطلب الصيد نفسه والتمر نفسه والنسيج نفسه. دليلك ما زال هنا، فيجد طلبك من يجيبه.",
  },

  view_all: { en: "See all", ar: "اطّلع على الكل" },
  from: { en: "from", ar: "من" },
  per_person: { en: "per person", ar: "للشخص" },
  minutes: { en: "minutes", ar: "دقيقة" },
  max_group: { en: "group of", ar: "مجموعة" },
  book_this: { en: "Book this walk", ar: "احجز هذه الجولة" },
  meets: { en: "Meets at", ar: "نقطة اللقاء" },
  season: { en: "Season", ar: "الموسم" },
  language: { en: "Language", ar: "اللغة" },
  guide_word: { en: "Your guide", ar: "دليلك" },

  form_name: { en: "Your name", ar: "اسمك" },
  form_email: { en: "Email", ar: "البريد الإلكتروني" },
  form_phone: { en: "Phone", ar: "الهاتف" },
  form_date: { en: "Date", ar: "التاريخ" },
  form_people: { en: "People", ar: "عدد الأشخاص" },
  form_note: { en: "Anything we should know?", ar: "هل من شيء نحتاج معرفته؟" },
  form_qty: { en: "How many", ar: "الكمية" },
  form_address: { en: "Delivery address", ar: "عنوان التسليم" },
  confirm: { en: "Confirm", ar: "تأكيد" },
  pay_note: {
    en: "For illustration, choose online or direct payment to your guide. The site will not collect payment. The guide keeps the full fee.",
    ar: "للتوضيح، اختر الدفع عبر الإنترنت أو مباشرة للدليل. لن يحصّل الموقع أي مبلغ. يحتفظ الدليل بالرسوم كاملة.",
  },
  order_note: {
    en: "Pay on delivery. The seller packs it and the guide follows up.",
    ar: "الدفع عند التسليم. يعبئه البائع ويتابعه الدليل.",
  },

  receipt_booked: { en: "Your walk is booked", ar: "تم حجز جولتك" },
  receipt_ordered: { en: "Your order is with the seller", ar: "طلبك عند البائع" },
  receipt_ref: { en: "Reference", ar: "المرجع" },
  receipt_where: { en: "Where your money goes", ar: "إلى أين يذهب مالك" },
  receipt_guide: { en: "to your guide", ar: "إلى دليلك" },
  receipt_platform: { en: "platform fee in the pilot", ar: "عمولة المنصة في التجربة" },
  receipt_call: { en: "Call your guide", ar: "اتصل بدليلك" },
  receipt_keep: {
    en: "Keep this link. It is how you order from Al Mirfa in June.",
    ar: "احتفظ بهذا الرابط. منه تطلب من المرفأ في يونيو.",
  },
  receipt_orders: { en: "Order from the market", ar: "اطلب من السوق" },
  receipt_back: { en: "Back to the start", ar: "العودة إلى البداية" },

  dash_bookings: { en: "Bookings", ar: "الحجوزات" },
  dash_earned: { en: "Earned this season", ar: "المكتسب هذا الموسم" },
  dash_guests: { en: "Visitors hosted", ar: "زوار استضفتهم" },
  dash_share: { en: "Your page", ar: "صفحتك" },
  dash_none: { en: "No bookings yet. Send your link to a visitor.", ar: "لا حجوزات بعد. أرسل رابطك إلى زائر." },
  dash_orders: { en: "Orders after the trip", ar: "طلبات بعد الرحلة" },
  dash_seller_none: { en: "No orders yet.", ar: "لا طلبات بعد." },
  seller_card_title: { en: "Seller ID Card", ar: "بطاقة بائع" },
  seller_card_qr_label: { en: "QR Code", ar: "كود QR" },
  seller_card_name: { en: "Name", ar: "اسم" },
  seller_card_kind: { en: "Kind", ar: "النوع" },
  seller_card_town: { en: "Town", ar: "المدينة" },
  seller_card_share: { en: "Share", ar: "مشاركة" },
  seller_card_copied: { en: "Copied!", ar: "تم النسخ!" },
  seller_card_no_orders: { en: "No orders yet", ar: "لا توجد طلبات بعد" },

  impact_title: { en: "What stayed in Al Dhafra", ar: "ما بقي في الظفرة" },
  impact_sub: {
    en: "Every dirham on this page went to a student or a family business here.",
    ar: "كل درهم في هذه الصفحة ذهب إلى طالب أو عمل عائلي هنا.",
  },
  impact_guides: { en: "Paid to student guides", ar: "دُفع لأدلة الطلبة" },
  impact_sellers: { en: "Paid to local sellers", ar: "دُفع للبائعين المحليين" },
  impact_after: { en: "Orders placed after the trip", ar: "طلبات بعد الرحلة" },
  impact_note: {
    en: "Vector is an NGO and takes no platform fee or commission. The guide or seller keeps the full amount; Vector does not plan to take a cut in 2027 or later.",
    ar: "فيكتور منظمة غير ربحية ولا تأخذ أي رسوم أو عمولة من المنصة الآن ولا من عام ٢٠٢٧ فصاعدًا. يحتفظ الدليل أو البائع بالمبلغ كاملًا.",
  },

  not_found: { en: "That page is not here.", ar: "هذه الصفحة غير موجودة." },
  footer_built: {
    en: "Vector is built by Project Phantom, a youth-led aerospace team in the UAE.",
    ar: "فيكتور من بناء مشروع فانتوم، فريق طيران شاب في الإمارات.",
  },
  footer_contact: { en: "Contact", ar: "تواصل" },
  sample_note: {
    en: "Sample profiles.",
    ar: "ملفات تجريبية.",
  },
  placeholder_notice: {
    en: "Template content — replace the names in src/content.ts.",
    ar: "محتوى تجريبي — استبدل الأسماء في src/content.ts.",
  },
};

export function t(lang: Lang, key: string): string {
  const row = strings[key];
  if (!row) return key;
  return row[lang] ?? row.en;
}
