export const business = {
  name: "Oji Ramen",
  url: "https://ojiramen.in",
  tagline: "Cozy Japanese eatery serving authentic ramen and traditional dishes.",
  phone: "044 4775 9900",
  phoneHref: "tel:+914447759900",
  email: "support@ojiramen.in",
  address: {
    line1: "No. 103B (Old), New No. 50/A, Bava Street",
    locality: "Alwarpet",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600018",
  },
  features: ["Private dining room", "Vegetarian options", "Wi-Fi"],
};

export const fullAddress = `${business.address.line1}, ${business.address.locality}, ${business.address.city}, ${business.address.state} ${business.address.postalCode}`;

export type MenuItem = {
  name: string;
  price: string;
  desc?: string;
  veg?: boolean;
  isNew?: boolean;
};

export const appetizers: MenuItem[] = [
  { name: "Gyozas: Kimchi Cheese | Veg | Chicken | Pork | Prawn", price: "370 | 345 | 370 | 405 | 459", desc: "All the gyozas are served with ponzu." },
  { name: "Oyster Mushrooms Karaage", price: "370", veg: true, desc: "Crispy oyster mushrooms sprinkled with togarashi, served with Kewpie mayo and lime wedge." },
  { name: "Wasabi Edamame Sushi Stack", price: "680", veg: true, desc: "Sushi, reimagined. Avocado, cucumber and wasabi mayo tossed edamame layered over seasoned sushi rice, topped with crispy tempura flakes and sesame seeds." },
  { name: "Edamame Miso Butter", price: "440", veg: true },
  { name: "Chicken Karaage with Kewpie Mayo", price: "489", desc: "Crispy chicken karaage sprinkled with togarashi, served with Kewpie mayo and lime wedge." },
  { name: "Beef Tataki", price: "590", desc: "Tender sliced beef, ponzu sauce, garlic chips, scallions and spicy mayo." },
  { name: "Prawn Tempura", price: "690", desc: "Crispy golden fried prawns with tentsuyu and spicy mayo." },
  { name: "Creamy Salmon Sushi Stack", price: "795", desc: "Sushi, reimagined. Avocado, cucumber, and sriracha mayo tossed salmon layered over seasoned sushi rice, topped with shredded nori and sesame seeds." },
];

export const riceBowls: MenuItem[] = [
  { name: "Burnt Garlic Fried Rice", price: "590", desc: "Japanese style fried rice wok tossed with burnt garlic, scallions, scrambled eggs and topped with a fried egg." },
  { name: "Omu-Rice with Gravy", price: "695", desc: "Wok tossed Japanese-style fried rice covered with an omelette and topped with sweet and savoury gravy." },
  { name: "Katsu Curry (Veg | Chicken)", price: "595 | 690", desc: "Japanese style Katsu curry, jasmine rice, choice of crispy eggplant / crispy chicken." },
  { name: "Steak Don", price: "765", desc: "Buttered garlic rice, tender sliced steak, golden garlic sauce, cured egg yolk topped with sesame seeds and microgreens." },
];

export const ramen: MenuItem[] = [
  { name: "Veggie Tonkotsu Ramen", price: "790", veg: true, desc: "Umami rich soy milk and miso ramen with grilled mushrooms, sweet corn, scallions, and nori." },
  { name: "Shoyu Vegetable Ramen", price: "790", veg: true, desc: "Our clear vegetable and soy broth ramen with nori, broccoli, tofu, assorted mushrooms, scallions and grilled napa cabbage." },
  { name: "Truffle Butter Udon Mushroom", price: "605", veg: true, desc: "Udon noodles coated in truffle infused butter, tossed with portobello mushrooms." },
  { name: "Veg Miso Coconut Chilli Ramen", price: "790", veg: true, desc: "A rich and creamy coconut miso broth with a hint of chilli topped with bok choy, broccoli, shiitake and oyster mushrooms." },
  { name: "Oji Pork Ramen", price: "990", desc: "Our Tokyo style pork and soy ramen with chashu pork, scallions, nori, soft cooked egg." },
  { name: "Chicken Miso Soy Ramen", price: "880", desc: "Milky chicken ramen with chashu chicken, soft cooked egg, scallions, grilled onions, and nori." },
  { name: "Oji's Special Mix", price: "995", desc: "A carefully measured mix of chicken and pork ramen broths with soy milk, nori, soft cooked egg, scallions, chashu chicken and pork." },
  { name: "Shoyu Chicken Ramen", price: "885", desc: "Savoury chicken and soy broth, soft cooked egg, bok choy, chashu chicken, scallions and nori." },
  { name: "Chicken Miso Coconut Chilli Ramen", price: "895", desc: "A rich and creamy coconut miso broth with a hint of chilli topped with bok choy, chashu chicken, scallions and soft cooked egg." },
  { name: "Yaki Ramen (Veg | Egg | Chicken)", price: "530 | 575 | 595", desc: "Oji's special wok tossed ramen noodles in a savoury sauce, available with veg, egg or chicken." },
  { name: "Mountain Devil (Tofu | Chicken | Pork)", price: "790 | 895 | 995", desc: "Spicy and incredibly tasty Japanese noodle soup topped with spicy stir fried minced pork / chicken / tofu, scallions, bok choy and soft cooked eggs." },
];

export const addOns: MenuItem[] = [
  { name: "Chicken", price: "175" },
  { name: "Vegetables", price: "130" },
  { name: "Mushroom", price: "130" },
  { name: "Tofu", price: "150" },
  { name: "Eggs", price: "125" },
  { name: "Pork", price: "195" },
  { name: "Prawns", price: "195" },
  { name: "Noodles / Rice", price: "125" },
];

export const beverages: MenuItem[] = [
  { name: "Lemon Iced Tea", price: "155" },
  { name: "Fizzy Lemonade", price: "155" },
  { name: "Kombucha", price: "240" },
  { name: "Soft Beverages", price: "99" },
  { name: "Bottled Water", price: "55" },
];

export const desserts: MenuItem[] = [
  { name: "Japanese Cheesecake", price: "360" },
  { name: "Kakigori", price: "445", desc: "Strawberry Cream | Seasonal" },
  { name: "Miso Caramel Chocolate Cake", price: "475" },
];

export const menuNotes = [
  "Veg noodles option available.",
  "Prices in INR.",
  "Please inform our service associate if you are intolerant to any ingredient.",
];
