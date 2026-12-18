export type ExperienceCategory = "nature" | "harbour" | "farm";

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
  since: string;
  image?: string;
  imageAlt?: string;
  imageAltAr?: string;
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
  category: ExperienceCategory;
  image?: string;
  imageAlt?: string;
  imageAltAr?: string;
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
  image?: string;
  imageAlt?: string;
  imageAltAr?: string;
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
  image?: string;
  imageAlt?: string;
  imageAltAr?: string;
};
