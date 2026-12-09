/**
 * PLACEHOLDER LISTINGS
 * --------------------
 * Walks and products. Prices are in AED and are placeholder values.
 * Replace them with the real prices from your two testers.
 */
import type { Experience, Product } from "./types";

export const experiences: Experience[] = [
  {
    id: "e1",
    guideId: "g1",
    title: "Mangrove line at low tide",
    titleAr: "خط القرم عند انخفاض المد",
    place: "Al Mirfa creek mouth",
    placeAr: "مصب خور المرفأ",
    story:
      "Ninety minutes on the water line where the mangroves hold the sand in place. You will see the roots, the birds that feed there, and the plastic that arrives with the tide. Your guide carries a bag and a salinity meter. Wear shoes you do not mind getting wet.",
    storyAr:
      "تسعون دقيقة على خط الماء حيث يثبت القرم الرمال. ترى الجذور والطيور التي تتغذى هناك والبلاستيك الذي يصل مع المد. يحمل الدليل كيسًا ومقياس ملوحة. ارتدِ حذاءً لا تخشى بلله.",
    minutes: 90,
    price: 120,
    groupMax: 6,
    months: "October to April, low tide only",
    monthsAr: "من أكتوبر إلى أبريل، عند انخفاض المد فقط",
    accent: "mangrove",
  },
  {
    id: "e2",
    guideId: "g1",
    title: "Morning at the harbour",
    titleAr: "صباح في الميناء",
    place: "Al Mirfa fishing harbour",
    placeAr: "ميناء الصيد في المرفأ",
    story:
      "Come at 5:30 and watch the boats land. Your guide translates the names of the catch, the nets and the weather talk. You leave with the fisherman's number, so you can order a catch after you fly home.",
    storyAr:
      "تعال في الخامسة والنصف وشاهد القوارب تعود. يترجم الدليل أسماء الصيد والشباك وأحاديث الطقس. تغادر ورقم الصياد معك، لتطلب صيدًا بعد عودتك إلى بلدك.",
    minutes: 60,
    price: 90,
    groupMax: 8,
    months: "All year, boats land daily",
    monthsAr: "طوال السنة، تعود القوارب يوميًا",
    accent: "sea",
  },
  {
    id: "e3",
    guideId: "g2",
    title: "Date farm and water",
    titleAr: "مزرعة النخيل والماء",
    place: "Farm edge, Ghayathi road",
    placeAr: "حافة المزرعة، طريق غياثي",
    story:
      "Two hours inside a working family farm. Your guide shows how the water is measured for salt, how the palms are pollinated by hand, and why a good season is quiet work. Tea and dates are included.",
    storyAr:
      "ساعتان داخل مزرعة عائلية عاملة. يوضح الدليل كيف يُقاس الملح في الماء، وكيف تُلقّح النخيل يدويًا، ولماذا الموسم الجيد عمل هادئ. الشاي والتمر مشمولان.",
    minutes: 120,
    price: 150,
    groupMax: 6,
    months: "November to March, morning",
    monthsAr: "من نوفمبر إلى مارس، صباحًا",
    accent: "sand",
  },
];
