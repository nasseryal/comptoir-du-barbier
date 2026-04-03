import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "huile-barbe",
    name: "Huile à Barbe — Bois de Cèdre",
    description: "Nourrit et assouplit la barbe. Parfum boisé subtil. Flacon compte-gouttes 30ml.",
    price: 22,
    image: "/images/products/huile-barbe.jpg",
    category: "Barbe",
  },
  {
    id: "cire-coiffante",
    name: "Cire Coiffante — Tenue Forte",
    description: "Fixation forte, finition mate. Reformulable toute la journée. Pot 100ml.",
    price: 18,
    image: "/images/products/cire-coiffante.jpg",
    category: "Cheveux",
  },
  {
    id: "baume-barbe",
    name: "Baume à Barbe — Karité & Jojoba",
    description: "Hydrate la barbe et la peau en dessous. Texture fondante, sans résidu. Pot 50ml.",
    price: 19,
    image: "/images/products/baume-barbe.jpg",
    category: "Barbe",
  },
  {
    id: "shampoing-barbe",
    name: "Shampoing à Barbe",
    description: "Nettoie en douceur sans dessécher. Mousse légère, rinçage facile. Flacon 200ml.",
    price: 15,
    image: "/images/products/shampoing-barbe.jpg",
    category: "Barbe",
  },
  {
    id: "peigne-bois",
    name: "Peigne en Bois de Santal",
    description: "Anti-statique, démêle sans casser. Parfum naturel de santal. Taille poche.",
    price: 12,
    image: "/images/products/peigne-bois.jpg",
    category: "Accessoire",
  },
];
