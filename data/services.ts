import { Service } from "@/types";

export const services: Service[] = [
  // Coupes
  {
    id: "coupe-classique",
    name: "Coupe Classique",
    description: "Coupe aux ciseaux, shampoing et coiffage inclus",
    duration: "30 min",
    price: 25,
    category: "coupe",
  },
  {
    id: "degrade-americain",
    name: "Dégradé Américain",
    description: "Fade progressif à la tondeuse, finitions précises au rasoir",
    duration: "40 min",
    price: 30,
    category: "coupe",
  },
  {
    id: "coupe-enfant",
    name: "Coupe Enfant",
    description: "Coupe adaptée pour les moins de 12 ans",
    duration: "20 min",
    price: 18,
    category: "coupe",
  },
  {
    id: "coloration",
    name: "Coloration",
    description: "Coloration complète ou mèches, conseil couleur inclus",
    duration: "60 min",
    price: 45,
    category: "coupe",
  },

  // Barbe
  {
    id: "taille-barbe",
    name: "Taille de Barbe",
    description: "Sculpture et taille de la barbe, contours nets au rasoir",
    duration: "20 min",
    price: 15,
    category: "barbe",
  },
  {
    id: "rasage-traditionnel",
    name: "Rasage Traditionnel",
    description: "Rasage au blaireau et au coupe-chou, serviette chaude incluse",
    duration: "30 min",
    price: 25,
    category: "barbe",
  },
  {
    id: "soin-barbe",
    name: "Soin Barbe Premium",
    description: "Taille + huile chaude + massage facial + serviette chaude",
    duration: "40 min",
    price: 35,
    category: "barbe",
  },

  // Combos
  {
    id: "combo-classique",
    name: "Combo Coupe + Barbe",
    description: "Coupe classique et taille de barbe — notre best-seller",
    duration: "45 min",
    price: 35,
    category: "combo",
  },
  {
    id: "combo-premium",
    name: "Combo Premium",
    description: "Dégradé + rasage traditionnel + soin visage + serviette chaude",
    duration: "75 min",
    price: 55,
    category: "combo",
  },

  // Soins
  {
    id: "soin-visage",
    name: "Soin Visage",
    description: "Nettoyage en profondeur, gommage, masque et hydratation",
    duration: "30 min",
    price: 30,
    category: "soin",
  },
  {
    id: "black-mask",
    name: "Black Mask",
    description: "Masque charbon purifiant, extraction points noirs, hydratation",
    duration: "20 min",
    price: 20,
    category: "soin",
  },
  {
    id: "autre",
    name: "Autre demande",
    description: "Prestation sur mesure, demande spéciale ou service non listé — contactez-nous ou parlez-en à votre barbier",
    duration: "Variable",
    price: 0,
    category: "autre",
  },
];
