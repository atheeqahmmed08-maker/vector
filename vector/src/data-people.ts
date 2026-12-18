/**
 * SAMPLE PEOPLE
 * -------------
 * These are sample profile records for the prototype. Assistant names and
 * towns follow the names already shown on discover.html; ages, schools, bios,
 * and "since" dates are examples and must be confirmed before live use.
 * No phone numbers are stored here. The profile images are AI-generated demo
 * visuals and are labelled as illustrations, not real people.
 *
 * Replace an entry only with details a real person has confirmed and agreed
 * to publish. Until then, keep every sample label on the site.
 */
import type { Guide, Seller } from "./types";

export const guides: Guide[] = [
  {
    id: "g1",
    name: "Rithish",
    nameAr: "ريثيش",
    age: 16,
    school: "Sample school, Al Mirfa",
    schoolAr: "مدرسة تجريبية، المرفأ",
    town: "Al Mirfa",
    townAr: "المرفأ",
    bio: "Sample profile. A student guide from Al Mirfa would show the mangrove line and the morning harbour.",
    bioAr: "ملف تجريبي. دليل من الطلبة في المرفأ يعرض خط القرم والميناء في الصباح.",
    since: "Sample",
    image: "/img/g1.jpg",
    imageAlt: "Illustration of a young guide standing outdoors, not a real person",
    imageAltAr: "رسم توضيحي لدليل شاب في الخارج، وليس شخصًا حقيقيًا",
  },
  {
    id: "g2",
    name: "Aaqib",
    nameAr: "عاقب",
    age: 17,
    school: "Sample school, Ghayathi",
    schoolAr: "مدرسة تجريبية، غياثي",
    town: "Ghayathi",
    townAr: "غياثي",
    bio: "Sample profile. A student guide from Ghayathi would show a working family date farm.",
    bioAr: "ملف تجريبي. دليل من الطلبة في غياثي يعرض مزرعة نخيل عائلية عاملة.",
    since: "Sample",
    image: "/img/g2.jpg",
    imageAlt: "Illustration of a young guide at a date farm, not a real person",
    imageAltAr: "رسم توضيحي لدليل شاب في مزرعة نخيل، وليس شخصًا حقيقيًا",
  },
  {
    id: "g3",
    name: "Atheeq",
    nameAr: "عتيق",
    age: 18,
    school: "Sample school, Liwa",
    schoolAr: "مدرسة تجريبية، ليوا",
    town: "Liwa",
    townAr: "ليوا",
    bio: "Sample profile. A local tour assistant in Liwa would introduce visitors to the oasis and desert landscape.",
    bioAr: "ملف تجريبي. يعرّف مساعد جولات محلي في ليوا الزوار بالواحة والمناظر الصحراوية.",
    since: "Sample",
    image: "/img/g2.jpg",
    imageAlt: "Illustration of a tour assistant in a desert landscape, not a real person",
    imageAltAr: "رسم توضيحي لمساعد جولات في منظر صحراوي، وليس شخصًا حقيقيًا",
  },
];

export const sellers: Seller[] = [
  {
    id: "s1",
    name: "Demo Fisherman",
    nameAr: "صياد تجريبي",
    kind: "Fisherman",
    kindAr: "صياد",
    town: "Al Mirfa",
    townAr: "المرفأ",
    story: "Sample profile. A fisherman at Al Mirfa harbour would sell the morning catch directly.",
    storyAr: "ملف تجريبي. صياد في ميناء المرفأ يبيع صيد الصباح مباشرة.",
    image: "/img/s1.jpg",
    imageAlt: "Illustration of a fisherman at a harbour, not a real person",
    imageAltAr: "رسم توضيحي لصياد في ميناء، وليس شخصًا حقيقيًا",
  },
  {
    id: "s2",
    name: "Demo Farm",
    nameAr: "مزرعة تجريبية",
    kind: "Family farm",
    kindAr: "مزرعة عائلية",
    town: "Ghayathi",
    townAr: "غياثي",
    story: "Sample profile. A family date farm in Ghayathi would pack dates and farm goods to order.",
    storyAr: "ملف تجريبي. مزرعة نخيل عائلية في غياثي تعبئ التمر ومنتجات المزرعة حسب الطلب.",
    image: "/img/s2.jpg",
    imageAlt: "Illustration of a farmer at a date farm, not a real person",
    imageAltAr: "رسم توضيحي لمزارع في مزرعة نخيل، وليس شخصًا حقيقيًا",
  },
  {
    id: "s3",
    name: "Demo Weaver",
    nameAr: "حائكة تجريبية",
    kind: "Craftsperson",
    kindAr: "حرفية",
    town: "Al Mirfa",
    townAr: "المرفأ",
    story: "Sample profile. A craftsperson in Al Mirfa would weave Sadu pieces by hand.",
    storyAr: "ملف تجريبي. حرفية في المرفأ تنسج قطع السدو يدويًا.",
    image: "/img/s3.jpg",
    imageAlt: "Illustration of a craftsperson weaving Sadu, not a real person",
    imageAltAr: "رسم توضيحي لحرفية تنسج السدو، وليست شخصًا حقيقيًا",
  },
];
