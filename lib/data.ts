export const WA = "6285211221669";
export const wa = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
export const MAP = "https://maps.app.goo.gl/ij2uYRgegHZqWPDo7";

export const nav = [
  ["#classes", "Daily Classes"],
  ["#menu", "Menu"],
  ["#farm", "Farm & Chefs"],
  ["#catalogue", "More Classes"],
  ["#guests", "Reviews"],
  ["#faq", "FAQ"],
] as const;

export const sessions = [
  { id: "Morning Balinese Class", name: "Morning with Market Tour", time: "7:30 am – 1:00 pm", price: "Rp 480,000", img: "market", pos: "38% 50%", alt: "A Taman Dukuh chef explaining spices to guests at a Balinese market" },
  { id: "Afternoon Organic Class", name: "Afternoon", time: "12:30 pm – 5:30 pm", price: "Rp 450,000", img: "harvest", pos: "50% 50%", alt: "Guests harvesting greens with a chef on the organic farm" },
  { id: "Evening Sunset Class", name: "Evening", time: "4:00 pm – 9:00 pm", price: "Rp 450,000", img: "handson", pos: "50% 50%", alt: "Guests preparing ingredients together in the teak kitchen" },
];

export const spices = [
  { name: "Chillies", local: "Cabe" },
  { name: "Shallots", local: "Bawang Merah" },
  { name: "Garlic", local: "Bawang Putih" },
  { name: "Turmeric", local: "Kunyit" },
  { name: "Ginger and Galangal", local: "Jahe, Isen" },
];

export const groups = [
  { name: "Balinese", img: "feast", pos: "50% 60%", alt: "A shared table of Balinese dishes", classes: ["Advanced Balinese", "Balinese Home Cooking", "Virgin Coconut Oil Making"] },
  { name: "Vegan, Meat and Indonesian", img: "vegan", pos: "50% 60%", alt: "A table of vegan Balinese dishes", classes: ["Vegan & Vegetarian", "Meat-Lovers Balinese", "Indonesian Home Cooking"] },
  { name: "Private and Family", img: "couple", pos: "50% 30%", alt: "A couple cooking together in the teak kitchen", classes: ["Private Class", "Kids & Family", "Couples Romantic Dinner"] },
  { name: "Groups", img: "team", pos: "50% 50%", alt: "A large group preparing food at a long table", classes: ["Corporate Team Building", "School Educational Tours"] },
];

export const menus = {
  Regular: [
    ["d-tempeh", "Tempe Asam Manis", "Sweet and sour tempeh"],
    ["d-urab", "Sayur Urab", "Vegetable salad with coconut"],
    ["d-curry", "Opor Ayam", "Balinese chicken curry"],
    ["d-satay", "Sate Lilit", "Minced meat satay"],
    ["d-matah", "Ayam Sambal Matah", "Fried chicken, fresh raw sambal"],
    ["d-pisang", "Pisang Goreng or Bubur Injin", "Banana fritters or black rice pudding"],
  ],
  Vegan: [
    ["d-tempeh", "Tempe Asam Manis", "Sweet and sour tempeh"],
    ["d-gado", "Gado Gado", "Blanched vegetables, peanut sauce"],
    ["d-vcurry", "Opor Tempe", "Tempeh curry"],
    ["d-vsatay", "Vegan Sate Lilit", "The vegan version of the satay"],
    ["d-corn", "Bergedel Jagung", "Corn fritters"],
    ["d-pisang", "Pisang Goreng or Bubur Injin", "Banana fritters or black rice pudding"],
  ],
} as const;

export const chefs = [
  { name: "Nyoman Deren", img: "deren" },
  { name: "Ketut Fira", img: "fira" },
  { name: "Wayan Widika", img: "widika" },
  { name: "Luh Depi", img: "depi" },
  { name: "Buda Wardana", img: "buda" },
];

export const reviews = [
  { q: "This class was amazing for beginners and experienced cooks… top of the list!", by: "Paula Morris", via: "Google" },
  { q: "A ‘whole package’ of hospitality, skill building, and instruction…", by: "Carmel", via: "GetYourGuide" },
  { q: "We even received a special vegan version of the recipe book to take home.", by: "Meveg", via: "TripAdvisor" },
];

export const faqs = [
  { q: "New to cooking?", a: "Our chefs guide every step, in English.", img: "q-chef", pos: "60% 20%", alt: "A guest slicing greens in the open-air kitchen" },
  { q: "Vegan or gluten-free?", a: "Yes, just ask when you book.", img: "q-herbs", pos: "50% 50%", alt: "Chillies, shallots, garlic, lemongrass and turmeric on a clay plate" },
  { q: "Bringing children?", a: "Choose the private Kids & Family class.", img: "kids", pos: "56% 22%", alt: "Two young guests in aprons and woven hats in the garden" },
  { q: "Getting here?", a: "Free shuttle from Pura Dalem Puri Peliatan, Ubud.", img: "arrive", pos: "50% 72%", alt: "Guests walking up the garden path to the farm kitchen" },
];
