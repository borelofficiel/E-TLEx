export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  features: string[];
  stock: number;
}

export const categories = [
  { id: "construction", name: "Construction", icon: "" },
  { id: "electronique", name: "Électronique", icon: "" },
  { id: "cuisine", name: "Cuisine", icon: "" },
  { id: "autres", name: "Autres", icon: "" },
];

export const products: Product[] = [
  // Construction
  {
    id: "1",
    name: "Ciment Portland 50kg",
    price: 6500,
    category: "construction",
    image: "https://images.unsplash.com/photo-1581094271901-8022df4466f9",
    description: "Ciment de haute qualité pour tous vos travaux de construction.",
    features: ["Sac de 50kg", "Résistance élevée", "Séchage rapide", "Certification ISO"],
    stock: 150,
  },
  {
    id: "2",
    name: "Peinture Blanche 10L",
    price: 15000,
    category: "construction",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828",
    description: "Peinture acrylique mate pour murs intérieurs et extérieurs.",
    features: ["10 litres", "Finition mate", "Lavable", "Sans odeur"],
    stock: 85,
  },
  {
    id: "3",
    name: "Perceuse Électrique Pro",
    price: 45000,
    category: "construction",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407",
    description: "Perceuse professionnelle avec batterie lithium 18V.",
    features: ["18V", "2 batteries incluses", "13mm mandrin", "Mallette de transport"],
    stock: 32,
  },
  {
    id: "4",
    name: "Briques Rouges (100 pcs)",
    price: 25000,
    category: "construction",
    image: "https://images.unsplash.com/photo-1615529328331-f8917597711f",
    description: "Briques de construction standard en terre cuite.",
    features: ["Lot de 100 pièces", "20x10x5 cm", "Résistant au gel", "Terre cuite"],
    stock: 200,
  },

  // Électronique
  {
    id: "5",
    name: "Smartphone Galaxy S23",
    price: 285000,
    category: "electronique",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c",
    description: "Smartphone haut de gamme avec écran AMOLED 6.1 pouces.",
    features: ["128GB stockage", "8GB RAM", "Triple caméra 50MP", "5G"],
    stock: 45,
  },
  {
    id: "6",
    name: "Télévision LED 55 pouces",
    price: 320000,
    category: "electronique",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
    description: "Smart TV 4K UHD avec HDR et applications intégrées.",
    features: ["55 pouces", "4K UHD", "Smart TV", "HDR10+"],
    stock: 28,
  },
  {
    id: "7",
    name: "Ordinateur Portable HP",
    price: 425000,
    category: "electronique",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    description: "PC portable 15.6 pouces idéal pour le travail et les études.",
    features: ["Intel Core i5", "8GB RAM", "512GB SSD", "Windows 11"],
    stock: 18,
  },
  {
    id: "8",
    name: "Écouteurs Bluetooth",
    price: 35000,
    category: "electronique",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    description: "Écouteurs sans fil avec réduction de bruit active.",
    features: ["Bluetooth 5.0", "30h autonomie", "Réduction de bruit", "Étui de charge"],
    stock: 67,
  },

  // Cuisine
  {
    id: "9",
    name: "Réfrigérateur 350L",
    price: 245000,
    category: "cuisine",
    image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5",
    description: "Réfrigérateur double porte avec compartiment congélateur.",
    features: ["350L capacité", "Classe A++", "No Frost", "LED intérieur"],
    stock: 12,
  },
  {
    id: "10",
    name: "Micro-ondes 25L",
    price: 45000,
    category: "cuisine",
    image: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d",
    description: "Four micro-ondes avec grill et fonction décongélation.",
    features: ["25L", "900W", "Grill 1000W", "12 programmes"],
    stock: 38,
  },
  {
    id: "11",
    name: "Batterie de Cuisine 12 pcs",
    price: 35000,
    category: "cuisine",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba",
    description: "Set complet de casseroles et poêles antiadhésives.",
    features: ["12 pièces", "Antiadhésif", "Tous feux", "Garantie 2 ans"],
    stock: 54,
  },
  {
    id: "12",
    name: "Robot Multifonction",
    price: 85000,
    category: "cuisine",
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b",
    description: "Robot de cuisine 1000W avec 15 accessoires.",
    features: ["1000W", "15 accessoires", "Bol 3.5L", "Inox"],
    stock: 22,
  },

  // Autres
  {
    id: "13",
    name: "Ventilateur sur Pied",
    price: 18000,
    category: "autres",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64",
    description: "Ventilateur oscillant silencieux avec télécommande.",
    features: ["3 vitesses", "Télécommande", "Oscillation 90°", "Hauteur réglable"],
    stock: 76,
  },
  {
    id: "14",
    name: "Aspirateur Sans Fil",
    price: 95000,
    category: "autres",
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001",
    description: "Aspirateur balai sans fil haute performance.",
    features: ["Sans fil", "45min autonomie", "Filtre HEPA", "Multi-surfaces"],
    stock: 29,
  },
  {
    id: "15",
    name: "Lampe LED Design",
    price: 12000,
    category: "autres",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15",
    description: "Lampe de bureau LED avec intensité variable.",
    features: ["LED économique", "3 niveaux", "USB rechargeable", "Design moderne"],
    stock: 91,
  },
  {
    id: "16",
    name: "Chaise de Bureau Ergonomique",
    price: 65000,
    category: "autres",
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8",
    description: "Chaise de bureau confortable avec support lombaire.",
    features: ["Ergonomique", "Hauteur réglable", "Accoudoirs 3D", "Roulettes silencieuses"],
    stock: 34,
  },
];