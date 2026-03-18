import type { Product } from "../types";

export const automobileProducts: Product[] = [
  {
    id: "scooter_14",
    name: "Scooter Électrique Sport Performance",
    price: 0,
    category: "automobile",
    image: "/E-TLEx/images/MOTOS/1.jpeg",
    description: "Scooter électrique au design urbain et sportif, optimisé pour l'agilité avec des touches vert fluo distinctives.",
    features: [
      "Moteur électrique hautes performances",
      "Coloris blanc mat et noir avec accents vert néon",
      "Éclairage LED avant et arrière",
      "Disques de frein hydrauliques sport (étriers verts)",
      "Suspension arrière à ressort hélicoïdal vert",
      "Siège biplace ergonomique avec dosseret passager",
      "Tableau de bord numérique",
      "Jantes noires avec liseré bleu"
    ],
    stock: 1,
  },
  {
    id: "scooter_15",
    name: "Scooter Électrique SIJIING Confort",
    price: 0,
    category: "automobile",
    image: "/E-TLEx/images/MOTOS/2.jpeg",
    description: "Modèle polyvalent conçu pour le confort en ville, doté d'une selle large, d'un dosseret et d'un graphisme dynamique.",
    features: [
      "Moteur électrique silencieux",
      "Carrosserie blanche avec sérigraphies sport noires ('OG', 'SIJIING')",
      "Gros phare avant central LED",
      "Grande selle confortable avec dosseret passager intégré",
      "Roue avant avec frein à disque perforé",
      "Suspension arrière double",
      "Pneumatiques urbains larges"
    ],
    stock: 1,
  },
  {
    id: "scooter_16",
    name: "Scooter Électrique Robuste Adventure",
    price: 0,
    category: "automobile",
    image: "/E-TLEx/images/MOTOS/3.jpeg",
    description: "Scooter électrique robuste au style baroudeur, équipé de protections et de pneus mixtes pour affronter tous les chemins urbains.",
    features: [
      "Châssis et carrosserie noirs renforcés",
      "Double optique de phare avant ronde LED type 'Ruckus'",
      "Grilles de protection et porte-bagages avant métalliques",
      "Protections latérales de carrosserie (crash bars)",
      "Pneumatiques sculptés à crampons (style mixte)",
      "Double disque de frein (avant et arrière)",
      "Garde-boue avant haut et profilé",
      "Selle longue et plate"
    ],
    stock: 1,
  },

  // Éléments remplacés pour les vélos électriques :
  {
    id: "velo_electrique_1",
    name: "Vélo Électrique Urbain Confort Blanc & Noir",
    price: 0, // Ajustez le prix réel
    category: "automobile", // Nouvelle catégorie plus précise
    image: "/E-TLEx/images/MOTOS/Veloelectric1.jpg", // Exemple d'image : Vélo élec urbain blanc et noir (unsplash)
    description: "Le vélo électrique parfait pour vos trajets urbains quotidiens. Confortable, élégant et performant.",
    features: [
      "Moteur Bosch Active Line Plus 250W",
      "Batterie intégrée 500Wh (autonomie jusqu'à 100km)",
      "Cadre en aluminium léger blanc mat",
      "Garde-boue avant et arrière noirs",
      "Porte-bagages arrière robuste noir",
      "Éclairage LED intégré",
      "Freins à disque hydrauliques Shimano",
      "Selle royale confort noire"
    ],
    stock: 0, // Ajustez le stock réel
  },
  {
    id: "velo_electrique_2",
    name: "Vélo Électrique Tout Terrain Sport Tout Noir",
    price: 0, // Ajustez le prix réel
    category: "automobile", // Nouvelle catégorie plus précise
    image: "/E-TLEx/images/MOTOS/Veloelectric2.jpg", // Exemple d'image : VTT élec tout noir (unsplash)
    description: "Dominez tous les terrains avec ce VTT électrique puissant au design sobre et agressif tout en noir.",
    features: [
      "Moteur Yamaha PW-ST 70Nm",
      "Batterie externe 630Wh (autonomie jusqu'à 130km)",
      "Cadre en aluminium noir satiné",
      "Pneus mixtes robustes Schwalbe Smart Sam 29\"",
      "Fourche télescopique RockShox Recon 120mm noire",
      "Freins à disque hydrauliques Sram Level",
      "Transmission Shimano Deore 10 vitesses noir",
      "Design minimaliste tout en noir"
    ],
    stock: 0, // Ajustez le stock réel
  },

];