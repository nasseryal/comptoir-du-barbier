// Types pour Le Comptoir du Barbier

export interface Barber {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  category: "coupe" | "barbe" | "combo" | "soin" | "autre";
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}
