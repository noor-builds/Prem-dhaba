import { MenuItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Shahi Paneer",
    price: 140.00,
    category: "Special",
    englishName: "Royal Paneer in Rich Gravy",
    description: "Rich, luxurious cottage cheese cubes cooked in a mildly sweet, creamy, aromatic tomato and cashew gravy.",
    isVegetarian: true,
    spicyLevel: 1
  },
  {
    id: "m2",
    name: "Paneer Bhurji",
    price: 160.00,
    category: "Special",
    englishName: "Spiced Scrambled Cottage Cheese",
    description: "Freshly scrambled paneer sautéed with onions, tomatoes, green chilies, cilantro, and warm Punjabi spices.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m3",
    name: "Kadai Paneer",
    price: 150.00,
    category: "Special",
    englishName: "Wok-Tossed Cottage Cheese",
    description: "Bold and spicy cottage cheese chunks stir-fried with bell peppers and onions in a freshly ground Kadai spices masala.",
    isVegetarian: true,
    spicyLevel: 3
  },
  {
    id: "m4",
    name: "Rajma Fry",
    price: 100.00,
    category: "Curry",
    englishName: "Spiced Red Kidney Beans",
    description: "Comforting, slow-simmered Punjabi red kidney beans in a savory, onion-tomato gravy with ginger-garlic.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m5",
    name: "Chana Masala",
    price: 100.00,
    category: "Curry",
    englishName: "Spiced Chickpea Curry",
    description: "Tangy, dark chickpeas cooked in a thick onion-tomato gravy infused with classic Amritsari spices.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m6",
    name: "Dal Fry",
    price: 80.00,
    category: "Dal",
    englishName: "Tempered Lentils",
    description: "Wholesome yellow split lentils slow-cooked and tempered with ghee, cumin, onions, garlic, and fresh coriander.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m7",
    name: "Dal",
    price: 60.00,
    category: "Dal",
    englishName: "Homestyle Yellow Lentils",
    description: "Simple, light, yellow lentil soup tempered with cumin and mild spices, perfect with warm steamed rice or rotis.",
    isVegetarian: true,
    spicyLevel: 1
  },
  {
    id: "m8",
    name: "Mushroom Matar",
    price: 80.00,
    category: "Curry",
    englishName: "Mushroom & Green Peas",
    description: "A perfect blend of earthy button mushrooms and sweet green peas cooked together in an onion-tomato reduction.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m9",
    name: "Mix Veg",
    price: 80.00,
    category: "Curry",
    englishName: "Assorted Garden Vegetables",
    description: "A nutritious, dry dish loaded with colorful seasonal vegetables cooked with cumin and traditional powdered spices.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m10",
    name: "Karhi",
    price: 60.00,
    category: "Curry",
    englishName: "Punjabi Yogurt Kadhi with Pakoras",
    description: "A tangy yogurt-based gravy thickened with gram flour and packed with deep-fried onion fritters (pakoras).",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m11",
    name: "White Chana Gravy",
    price: 60.00,
    category: "Curry",
    englishName: "White Chickpeas in Gravy",
    description: "Soft white chickpeas cooked in a savory, well-seasoned homestyle Punjabi gravy.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m12",
    name: "Black Chana",
    price: 60.00,
    category: "Curry",
    englishName: "Black Chickpeas Broth",
    description: "Highly nutritious and light black chickpea stew prepared with local herbs and spices.",
    isVegetarian: true,
    spicyLevel: 1
  },
  {
    id: "m13",
    name: "Aloo Matar",
    price: 60.00,
    category: "Curry",
    englishName: "Potato & Green Peas",
    description: "Classic potato cubes and fresh green peas cooked in a rich, warm curry sauce.",
    isVegetarian: true,
    spicyLevel: 1
  },
  {
    id: "m14",
    name: "Aloo Soybean",
    price: 60.00,
    category: "Curry",
    englishName: "Potato & Soya Chunks Curry",
    description: "Nutritious protein-rich soybean chunks and soft potato chunks sautéed in authentic local spices.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m15",
    name: "Chana Dal",
    price: 60.00,
    category: "Dal",
    englishName: "Gram Lentils",
    description: "Nutty chana dal simmered with cumin seeds, ginger, dynamic spices and cilantro.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m16",
    name: "Stuffed Naan",
    price: 50.00,
    category: "Bread",
    englishName: "Classic Clay-Oven Stuffed Naan",
    description: "Fluffy, leavened fine flour bread stuffed with minced seasoned potatoes and cottage cheese, baked in a clay tandoor.",
    isVegetarian: true,
    spicyLevel: 1
  },
  {
    id: "m17",
    name: "Lachha Parantha",
    price: 35.00,
    category: "Bread",
    englishName: "Flaky Multi-Layered Bread",
    description: "Delectable multi-layered, crispy, flaky tandoor-baked flatbread brushed with pure butter.",
    isVegetarian: true,
    spicyLevel: 1
  },
  {
    id: "m18",
    name: "Aloo Parantha",
    price: 40.00,
    category: "Bread",
    englishName: "Potato Stuffed Flatbread",
    description: "Crispy griddle flatbread filled with standard mashed potatoes seasoned with roasted carom, cumin seeds, and fresh chilies.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m19",
    name: "Gobi Parantha",
    price: 40.00,
    category: "Bread",
    englishName: "Cauliflower Stuffed Flatbread",
    description: "Tasty Indian flatbread stuffed with high-quality spiced grated cauliflower and herbs.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m20",
    name: "Pyaz Parantha",
    price: 40.00,
    category: "Bread",
    englishName: "Onion Stuffed Flatbread",
    description: "Wholesome flatbread stuffed with finely chopped onions, roasted spices, and fresh herbs.",
    isVegetarian: true,
    spicyLevel: 2
  },
  {
    id: "m21",
    name: "Missi Roti",
    price: 25.00,
    category: "Bread",
    englishName: "Gram Flour Spiced Flatbread",
    description: "Gram-flour and whole wheat blend roti, highly seasoned with red onions, dry fenugreek leaves, and coriander seeds.",
    isVegetarian: true,
    spicyLevel: 1
  },
  {
    id: "m22",
    name: "Tandoori Roti",
    price: 10.00,
    category: "Bread",
    englishName: "Clay-Oven Whole Wheat Flatbread",
    description: "Soft and smoky homestyle flatbread baked fresh directly against the walls of our brick Tandoor.",
    isVegetarian: true,
    spicyLevel: 1
  }
];
