export const cafes = [
  {
    slug: "Best Strawberry Cake!",
    name: "Rafre Fruit",
    neighborhood: "Seoul, South Korea",
    rating: 5,
    tag: "Recommended",
    date: "2026-03-03",
    ordered: "Strawberry Shortcake",
    review: "Hands down, best strawberry shortcake. Go during season! ",
    mapsQuery: "라프레플루트 | Rafre Fruit Dessert Cafe Seongsu | 圣水 Rafre 果实咖啡店",
    photos: [],
    featured: false,
    sample: false,
  },
  {
    slug: "KOKO",
    name: "KOKO",
    neighborhood: "Middle Rd, Bugis",
    rating: 4,
    tag: "Recommended",
    date: "2026-06-12",
    ordered: "Seasonal Pastry",
    review: "The seasonal pastries rotates every few months! They have multiple layers and complexity.",
    mapsQuery: "KOKO Middle rd, Singapore",
    photos: ["/cafes/koko_1.JPG", "/cafes/koko_2.JPG"],
    featured: true,
    sample: false,
  },
  {
    slug: "grey area",
    name: "Grey Area Coffee Roasters",
    neighborhood: "Kampong Bahru Rd, Outram Park",
    rating: 5,
    tag: "Recommended",
    date: "2025-01-20",
    ordered: "Filter Coffee",
    review: "Roast their own beans, had one of the most complex one here!",
    mapsQuery: "Grey Area Coffee Roasters, Singapore",
    photos: ["/cafes/grey-area.jpg"],
    featured: true,
    sample: false,
  },
    {
    slug: "daejeon salim",
    name: "Coffee Sallim",
    neighborhood: "Daejeon, South Korea",
    rating: 5,
    tag: "Recommended",
    date: "2023-02-20",
    ordered: "Filter Coffee",
    review: "Specialty Coffee Roaster in Korea, very good with white peaches!",
    mapsQuery: "Coffee Sallim, 155 Daehak-ro, Gung-dong, Yuseong District, Daejeon, South Korea",
    photos: ["/cafes/salim_1.jpg", "/cafes/salim_2.jpg", "/cafes/salim_3.jpg"],
    featured: true,
    sample: false,
  },
];

export function getAllCafes() {
  return cafes;
}

export function getFeaturedCafes(limit = 3) {
  return cafes.filter((cafe) => cafe.featured).slice(0, limit);
}

export function getMapsUrl(cafe) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.mapsQuery)}`;
}

export const CAFE_SORTERS = {
  date: (a, b) => new Date(b.date) - new Date(a.date),
  rating: (a, b) => b.rating - a.rating,
};
