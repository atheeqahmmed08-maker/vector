/**
 * PILOT CONTENT
 * ------------
 * Every name, price and story below is placeholder template data.
 * Replace it with your two real testers (one student guide, one seller)
 * before Milestone 3 on 15 December. Nothing else needs to change.
 *
 * When the real names are in, run the app with VECTOR_SAMPLE=0
 * so the "sample profiles" note disappears from the footer.
 */

export type Guide = {
  id: string;
  name: string;
  nameAr: string;
  age: number;
  school: string;
  schoolAr: string;
  town: string;
  townAr: string;
  bio: string;
  bioAr: string;
  phone: string;
  since: string;
};

export type Experience = {
  id: string;
  guideId: string;
  title: string;
  titleAr: string;
  place: string;
  placeAr: string;
  story: string;
  storyAr: string;
  minutes: number;
  price: number;
  groupMax: number;
  months: string;
  monthsAr: string;
  accent: string;
};

export type Seller = {
  id: string;
  name: string;
  nameAr: string;
  kind: string;
  kindAr: string;
  town: string;
  townAr: string;
  story: string;
  storyAr: string;
  phone: string;
};

export type Product = {
  id: string;
  sellerId: string;
  name: string;
  nameAr: string;
  detail: string;
  detailAr: string;
  price: number;
  unit: string;
  unitAr: string;
  season: string;
  seasonAr: string;
};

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
