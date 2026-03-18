import type { Product } from "../types";

export const constructionProducts: Product[] = [

    //sample wood bois
  {
    id: "wood_1",
    name: "Sample Wood Premium Oak",
    price: 0,
    category: "construction",
    image: "/E-TLEx/images/construction/samplewood1.jpeg",
    description: "Échantillon de bois de chêne premium, idéal pour les projets de menuiserie, de décoration intérieure et de mobilier haut de gamme.",
    features: [
      "Bois naturel de haute qualité",
      "Texture lisse et finition élégante",
      "Résistant à l'usure et durable",
      "Couleur brun clair naturelle",
      "Facile à travailler et à découper",
      "Adapté aux meubles et revêtements"
    ],
    stock: 1,
  },
  {
    id: "wood_2",
    name: "Sample Wood Dark Walnut",
    price: 0,
    category: "construction",
    image: "/E-TLEx/images/construction/samplewood2.jpg",
    description: "Échantillon de bois noyer foncé avec une finition riche et moderne, parfait pour les designs contemporains et élégants.",
    features: [
      "Bois de noyer foncé authentique",
      "Finition lisse et raffinée",
      "Haute résistance et durabilité",
      "Aspect moderne et luxueux",
      "Idéal pour meubles design",
      "Bonne résistance à l'humidité"
    ],
    stock: 1,
  },
];