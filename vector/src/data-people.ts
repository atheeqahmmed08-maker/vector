/**
 * PLACEHOLDER PEOPLE
 * ------------------
 * Every name, town and phone number below is template data.
 * Replace it with your two real testers (one student guide, one seller)
 * before Milestone 3 on 15 December. Nothing else needs to change.
 */
import type { Guide, Seller } from "./types";

export const guides: Guide[] = [
  {
    id: "g1",
    name: "Placeholder Guide",
    nameAr: "دليل تجريبي",
    age: 16,
    school: "Secondary school, Al Mirfa",
    schoolAr: "مدرسة ثانوية، المرفأ",
    town: "Al Mirfa",
    townAr: "المرفأ",
    bio: "Builds with Vector since October. Walks the mangrove line twice a month and repairs the sensor pod on the aircraft.",
    bioAr: "تعمل مع فيكتور منذ أكتوبر. تزور خط القرم مرتين شهريًا وتصلح حاضنة المستشعرات على الطائرة.",
    phone: "+971500000001",
    since: "Oct 2026",
  },
  {
    id: "g2",
    name: "Placeholder Guide 2",
    nameAr: "دليل تجريبي ٢",
    age: 17,
    school: "Secondary school, Ghayathi",
    schoolAr: "مدرسة ثانوية، غياثي",
    town: "Ghayathi",
    townAr: "غياثي",
    bio: "Grew up on a date farm. Runs the farm visit and reads the soil salinity meter.",
    bioAr: "نشأ في مزرعة نخيل. يدير زيارة المزرعة ويقرأ مقياس ملوحة التربة.",
    phone: "+971500000002",
    since: "Nov 2026",
  },
];

export const sellers: Seller[] = [
  {
    id: "s1",
    name: "Placeholder Fisherman",
    nameAr: "صياد تجريبي",
    kind: "Fisherman",
    kindAr: "صياد",
    town: "Al Mirfa",
    townAr: "المرفأ",
    story:
      "Fishes the same water his father fished. Sells his catch directly now, because a guide brings visitors to the harbour in the morning.",
    storyAr:
      "يصيد في المياه التي صاد فيها والده. يبيع صيده مباشرة الآن، لأن دليلًا يأتي بالزوار إلى الميناء صباحًا.",
    phone: "+971500000003",
  },
  {
    id: "s2",
    name: "Placeholder Farm",
    nameAr: "مزرعة تجريبية",
    kind: "Family farm",
    kindAr: "مزرعة عائلية",
    town: "Ghayathi",
    townAr: "غياثي",
    story:
      "Three generations of palms and a small packing room. Ships dates anywhere in the UAE within two days.",
    storyAr: "ثلاثة أجيال من النخيل وغرفة تعبئة صغيرة. ترسل التمر إلى أي مكان في الدولة خلال يومين.",
    phone: "+971500000004",
  },
  {
    id: "s3",
    name: "Placeholder Weaver",
    nameAr: "حائكة تجريبية",
    kind: "Craftsperson",
    kindAr: "حرفية",
    town: "Al Mirfa",
    townAr: "المرفأ",
    story:
      "Sadu weaving, taught by her grandmother. Works with one student guide who tells the story behind each piece.",
    storyAr: "نسيج السدو، تعلمته من جدتها. تعمل مع دليل طالب يروي حكاية كل قطعة.",
    phone: "+971500000005",
  },
];
