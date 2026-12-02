import { Property } from "./types";
import { matchesPropertyQuery, matchesPropertyCategory } from "./searchUtils";

export const PROPERTIES: Property[] = [
  {
    "id": "prop-5",
    "slug": "amalfi-coastline-cliffside-haven-positano",
    "title": "Amalfi Coastline Cliffside Haven & Suites",
    "description": "Perché sur les spectaculaires falaises de Positano, cet hôtel 5 étoiles d'exception offre une vue panoramique sur la mer Tyrrhénienne, une piscine à débordement d'eau de mer, un restaurant étoilé Michelin et un accès privé à la crique.",
    "type": "hotel",
    "stars": 5,
    "rating": 4.95,
    "reviewCount": 280,
    "city": "Positano",
    "country": "Italie",
    "address": "Via Cristoforo Colombo 30, 84017 Positano",
    "latitude": 40.628,
    "longitude": 14.485,
    "featuredImage": "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "ocean_view",
      "pool",
      "spa",
      "restaurant",
      "bar",
      "wifi",
      "air_conditioning",
      "concierge",
      "room_service",
      "breakfast"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "11:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-hotel-1-1",
        "title": "Suite Panoramique Falaise & Balcon",
        "description": "Lit King size, balcon privatif surplombant la baie de Positano, salle de bain en marbre de Carrare avec bain à remous.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 245,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Mer",
          "Balcon Privatif",
          "Baignoire Spa",
          "Minibar Inclus"
        ]
      },
      {
        "id": "room-hotel-1-2",
        "title": "Deluxe Sea-View Double Room",
        "description": "Chambre lumineuse avec sol en céramique de Vietri artisanale, terrasse privative et petit-déjeuner gourmand servi en chambre.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 195,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Lit Queen",
          "Wifi Fibre",
          "Cafetière Nespresso",
          "Peignoirs Frette"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 245,
        "perks": [
          "Best Price Guarantee",
          "Free Sunset Spritz & Tapas",
          "Free Cancellation",
          "Late Check-out Included"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 279,
        "perks": [
          "Genius discount",
          "Free Cancellation"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Expedia",
        "pricePerNight": 289,
        "perks": [
          "Standard rate",
          "Includes guest service fee"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://expedia.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-h1-1",
        "authorName": "Camilla Rossi",
        "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Italie",
        "rating": 5,
        "comment": "Une expérience magique ! La vue depuis le balcon au réveil est à couper le souffle. Le service de conciergerie a été irréprochable.",
        "date": "Juin 2026"
      },
      {
        "id": "rev-h1-2",
        "authorName": "Alexander Wright",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Royaume-Uni",
        "rating": 5,
        "comment": "Unmatched location. Booking directly through Zirigo saved us 34€ per night compared to other portals.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-hotel-2",
    "slug": "hotel-le-saint-germain-spa-paris",
    "title": "Hôtel Le Saint-Germain & Spa Historique",
    "description": "Joyau d'élégance haussmannienne niché au cœur de Saint-Germain-des-Prés. Spa bien-être sous voûtes médiévales, cour intérieure arborée, salon de thé littéraire et service de conciergerie Clés d'Or.",
    "type": "hotel",
    "stars": 5,
    "rating": 4.92,
    "reviewCount": 195,
    "city": "Paris",
    "country": "France",
    "address": "Rue Jacob, 75006 Paris",
    "latitude": 48.855,
    "longitude": 2.333,
    "featuredImage": "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "spa",
      "wifi",
      "air_conditioning",
      "concierge",
      "room_service",
      "elevator",
      "bar",
      "breakfast",
      "coffee_machine"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "12:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-hotel-2-1",
        "title": "Suite Junior Prestige Jacob",
        "description": "Hauts plafonds avec moulures d'époque, parquet en point de Hongrie, lit King et accès illimité au spa sous voûtes.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 320,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Accès Spa Inclus",
          "Lit King",
          "Machine Espresso",
          "Produits Diptyque"
        ]
      },
      {
        "id": "room-hotel-2-2",
        "title": "Chambre Supérieure Rive Gauche",
        "description": "Atmosphère feutrée, literie d'artisan français, vue sur la cour fleurie au calme absolu en plein Paris.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 260,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Cour Calme",
          "Bureau Design",
          "Insonorisation Maximale"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 320,
        "perks": [
          "Best Price Guarantee",
          "Free Breakfast",
          "Free Cancellation",
          "Early Check-in"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 365,
        "perks": [
          "Genius discount",
          "Free Cancellation"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Hotels.com",
        "pricePerNight": 375,
        "perks": [
          "OneKey Rewards",
          "Includes guest service fee"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://hotels.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-h2-1",
        "authorName": "Laurent de Saint-Priest",
        "authorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "France",
        "rating": 5,
        "comment": "Un havre de paix confidentiel à deux pas de Saint-Germain. Le spa dans les caves médiévales est absolument grandiose.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-hotel-3",
    "slug": "royal-tulip-waterfront-oran",
    "title": "Royal Tulip Waterfront & Grand Palace",
    "description": "Hôtel de grand prestige dominant le boulevard du Front de Mer d'Oran. Offrant une vue spectaculaire sur la Méditerranée et le Fort de Santa Cruz, plusieurs piscines, un centre d'affaires international et des restaurants gastronomiques.",
    "type": "hotel",
    "stars": 5,
    "rating": 4.88,
    "reviewCount": 310,
    "city": "Oran",
    "country": "Algérie",
    "address": "Boulevard Front de Mer, 31000 Oran",
    "latitude": 35.703,
    "longitude": -0.645,
    "featuredImage": "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "ocean_view",
      "spa",
      "restaurant",
      "bar",
      "gym",
      "free_parking",
      "wifi",
      "air_conditioning",
      "concierge"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "12:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-hotel-3-1",
        "title": "Executive Suite Baie d'Oran",
        "description": "Vue panoramique front de mer, salon séparé, lit King impérial et accès au Club Lounge VIP.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 135,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Mer & Fort",
          "Accès Lounge",
          "Petit-Déjeuner Buffet",
          "Transfert Aéroport"
        ]
      },
      {
        "id": "room-hotel-3-2",
        "title": "Chambre Deluxe Front de Mer",
        "description": "Chambre spacieuse de 42m² tout confort, balcon avec vue sur le port et la corniche oranaise.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 105,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Lit Queen Confort",
          "Bureau Travail",
          "Vue Port & Mer"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 135,
        "perks": [
          "Best Price Guarantee",
          "Free Airport Shuttle",
          "Free Breakfast",
          "Free Cancellation"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 159,
        "perks": [
          "Genius discount",
          "Standard Cancellation"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Expedia",
        "pricePerNight": 170,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://expedia.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-h3-1",
        "authorName": "Karim Benali",
        "authorAvatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "Le meilleur hôtel d'Oran sans hésitation. Le coucher de soleil sur Santa Cruz depuis la terrasse est inoubliable.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-hotel-4",
    "slug": "boutique-hotel-casa-del-sol-seville",
    "title": "Boutique Hotel Casa Del Sol & Rooftop",
    "description": "Palais seigneurial andalou du XVIIIe siècle magnifiquement restauré dans le quartier historique de Santa Cruz. Magnifique patio fleuri de jasmins, piscine solarium sur le toit avec vue imprenable sur la Giralda et bar à tapas privatif.",
    "type": "hotel",
    "stars": 4,
    "rating": 4.85,
    "reviewCount": 160,
    "city": "Séville",
    "country": "Espagne",
    "address": "Calle Mateos Gago, 41004 Séville",
    "latitude": 37.387,
    "longitude": -5.991,
    "featuredImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "rooftop",
      "bar",
      "restaurant",
      "wifi",
      "air_conditioning",
      "breakfast",
      "concierge",
      "terrace"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "11:30",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-hotel-4-1",
        "title": "Chambre Patio Andalou & Azulejos",
        "description": "Plafonds en bois sculpté, carrelage traditionnel en azulejos, accès direct au patio arboré avec fontaine chantante.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 115,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Patio Privé",
          "Cafetière Nespresso",
          "Lit Queen",
          "Air Conditionné"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 115,
        "perks": [
          "Best Price Guarantee",
          "Free Sunset Spritz & Tapas",
          "Free Cancellation"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 135,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-h4-1",
        "authorName": "Maria Garcia",
        "authorAvatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Espagne",
        "rating": 5,
        "comment": "Un charme fou ! La terrasse sur le toit offre une vue féerique sur la cathédrale illuminée la nuit.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-2",
    "slug": "le-marais-designer-loft-paris",
    "title": "Le Marais Designer Loft & Rooftop Panoramique",
    "description": "Niché dans le quartier historique du Marais, ce loft d'architecte allie poutres d'époque apparentes du XVIIe siècle, design épuré, terrasse privative sur les toits avec vue sur Notre-Dame et cuisine de chef entièrement équipée.",
    "type": "apartment",
    "stars": 4,
    "rating": 4.95,
    "reviewCount": 184,
    "city": "Paris",
    "country": "France",
    "address": "Rue des Francs-Bourgeois, 75004 Paris",
    "latitude": 48.857,
    "longitude": 2.362,
    "featuredImage": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502005229762-ee1b2b8ab00f?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "wifi",
      "air_conditioning",
      "kitchen",
      "elevator",
      "terrace",
      "coffee_machine",
      "workspace",
      "washer"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "11:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-2-1",
        "title": "Penthouse Loft Entier avec Rooftop",
        "description": "85m² de grand confort avec mezzanine chambre de maître, verrière d'atelier et terrasse solarium privée fleurie.",
        "capacityGuests": 4,
        "capacityBedrooms": 2,
        "capacityBeds": 2,
        "capacityBathrooms": 2,
        "basePricePerNight": 189,
        "cleaningFee": 45,
        "images": [
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Toit-Terrasse",
          "Cuisine Îlot",
          "Fibre Optique 1 Gbps",
          "Literie Hôtelière"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 189,
        "perks": [
          "Best Price Guarantee",
          "Zero Service Fees",
          "Free Cancellation",
          "Late Check-out Included"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 225,
        "perks": [
          "Superhost",
          "AirCover"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 230,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-2-1",
        "authorName": "Antoine de B.",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "France",
        "rating": 5,
        "comment": "Un appartement d'exception, lumineux et idéalement situé. Le petit café au lever du soleil sur le toit terrasse est divin.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-6",
    "slug": "algiers-bay-panoramic-waterfront-residence",
    "title": "Résidence Marina Bay & Vue Front de Mer",
    "description": "Appartement de haut standing surplombant la magnifique baie d'Alger et le Mémorial du Martyr. Balcon filant face à la mer, finitions contemporaines en marbre, cuisine américaine intégrée et parking souterrain sécurisé.",
    "type": "apartment",
    "stars": 4,
    "rating": 4.92,
    "reviewCount": 110,
    "city": "Alger",
    "country": "Algérie",
    "address": "Boulevard Zighout Youcef, 16000 Alger",
    "latitude": 36.776,
    "longitude": 3.061,
    "featuredImage": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502005229762-ee1b2b8ab00f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "ocean_view",
      "wifi",
      "air_conditioning",
      "free_parking",
      "kitchen",
      "terrace",
      "elevator",
      "washer"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "12:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-6-1",
        "title": "Grand Appartement 3 Pièces Face Mer",
        "description": "Appartement traversant de 110m² avec salon panoramique, suite parentale, 2e chambre et cuisine équipée.",
        "capacityGuests": 5,
        "capacityBedrooms": 2,
        "capacityBeds": 3,
        "capacityBathrooms": 2,
        "basePricePerNight": 85,
        "cleaningFee": 25,
        "images": [
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Panoramique Baie",
          "Parking Sous-Sol Inclus",
          "Climatisation Inverter",
          "Fibre Haut Débit"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 85,
        "perks": [
          "Best Price Guarantee",
          "Free Parking Included",
          "Zero Booking Fee",
          "Flexible Check-in"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 102,
        "perks": [
          "Superhost"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 110,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-6-1",
        "authorName": "Yacine Cherif",
        "authorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "Emplacement exceptionnel ! La vue sur la baie d'Alger illuminée la nuit est simplement splendide. Hôte très serviable et disponible.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-apt-3",
    "slug": "penthouse-gracia-rooftop-jacuzzi-barcelone",
    "title": "Penthouse Gràcia & Rooftop Jacuzzi",
    "description": "Superbe penthouse contemporain situé dans le quartier bohème et animé de Gràcia. Terrasse de 40m² avec jacuzzi privatif chauffé, vue dégagée sur les flèches de la Sagrada Família et salon baigné de lumière méditerranéenne.",
    "type": "apartment",
    "stars": 5,
    "rating": 4.91,
    "reviewCount": 142,
    "city": "Barcelone",
    "country": "Espagne",
    "address": "Carrer del Torrent de l'Olla, 08012 Barcelone",
    "latitude": 41.402,
    "longitude": 2.158,
    "featuredImage": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "hot_tub",
      "rooftop",
      "terrace",
      "bbq",
      "wifi",
      "air_conditioning",
      "kitchen",
      "coffee_machine",
      "washer"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "11:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-apt-3-1",
        "title": "Penthouse avec Jacuzzi Privé",
        "description": "Appartement haut de gamme de 90m² avec bain à remous extérieur, lit King, cuisine équipée et canapé d'angle en cuir.",
        "capacityGuests": 4,
        "capacityBedrooms": 2,
        "capacityBeds": 2,
        "capacityBathrooms": 2,
        "basePricePerNight": 165,
        "cleaningFee": 40,
        "images": [
          "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Bain à Remous Extérieur",
          "Terrasse Teck",
          "Barbecue Bar",
          "Vue Sagrada"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 165,
        "perks": [
          "Best Price Guarantee",
          "Free Welcome Wine & Breakfast",
          "Free Cancellation"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 195,
        "perks": [
          "Superhost"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 205,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-apt3-1",
        "authorName": "Jordi Prat",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Espagne",
        "rating": 5,
        "comment": "El jacuzzi en la terraza con vistas a la puesta de sol sobre Barcelona es impagable. Muy recomendable.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-apt-4",
    "slug": "duplex-du-canal-vieille-ville-annecy",
    "title": "Duplex du Canal & Vue Vieille Ville",
    "description": "Appartement de charme au bord du Thiou dans la Petite Venise des Alpes. À 3 minutes à pied du Lac d'Annecy, ce duplex allie pierres apparentes, poêle contemporain, balcon surplombant le canal et calme absolu.",
    "type": "apartment",
    "stars": 4,
    "rating": 4.96,
    "reviewCount": 126,
    "city": "Annecy",
    "country": "France",
    "address": "Quai de l'Île, 74000 Annecy",
    "latitude": 45.899,
    "longitude": 6.128,
    "featuredImage": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "mountain_view",
      "wifi",
      "kitchen",
      "coffee_machine",
      "fireplace",
      "washer",
      "workspace",
      "terrace"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "16:00",
    "checkOutTime": "10:30",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-apt-4-1",
        "title": "Duplex 4 Personnes Face Canal",
        "description": "Deux chambres confortables, salon cathédrale avec poêle à granules, cuisine équipée et local à vélos/skis sécurisé.",
        "capacityGuests": 4,
        "capacityBedrooms": 2,
        "capacityBeds": 2,
        "capacityBathrooms": 1,
        "basePricePerNight": 140,
        "cleaningFee": 35,
        "images": [
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Canal",
          "Casier Vélos/Skis",
          "Machine Nespresso",
          "Fibre Rapide"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 140,
        "perks": [
          "Best Price Guarantee",
          "Zero Booking Fee",
          "Free Cancellation up to 48h"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 168,
        "perks": [
          "AirCover Included"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-apt4-1",
        "authorName": "Claire Morel",
        "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "France",
        "rating": 5,
        "comment": "Un séjour féerique à Annecy ! L'appartement est encore plus beau en vrai que sur les photos.",
        "date": "Avril 2026"
      }
    ]
  },
  {
    "id": "prop-1",
    "slug": "villa-luminescence-cassis",
    "title": "Villa Luminescence & Piscine à Débordement",
    "description": "Suspendue au-dessus des calanques azur de la Méditerranée, la Villa Luminescence allie vue panoramique sur les falaises de Cassis, piscine à débordement chauffée privée, immenses terrasses en teck et architecture contemporaine.",
    "type": "villa",
    "stars": 5,
    "rating": 4.96,
    "reviewCount": 142,
    "city": "Cassis",
    "country": "France",
    "address": "Route des Crêtes, 13260 Cassis",
    "latitude": 43.214,
    "longitude": 5.539,
    "featuredImage": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "ocean_view",
      "pool",
      "wifi",
      "air_conditioning",
      "free_parking",
      "kitchen",
      "terrace",
      "bbq",
      "concierge",
      "garden"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "16:00",
    "checkOutTime": "11:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-1-1",
        "title": "Master Sea-View Suite",
        "description": "Lit King size, terrasse privative face à la mer, baignoire îlot ouverte sur le panorama des calanques.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 389,
        "cleaningFee": 60,
        "images": [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Lit King",
          "Vue Mer Panoramique",
          "Baignoire Îlot",
          "Terrasse Privative"
        ]
      },
      {
        "id": "room-1-2",
        "title": "Domaine Privé Intégral (4 Suites)",
        "description": "Accès exclusif à la villa de 350m², 4 suites parentales, piscine à débordement de 15m et jardin méditerranéen de 2500m².",
        "capacityGuests": 8,
        "capacityBedrooms": 4,
        "capacityBeds": 5,
        "capacityBathrooms": 4,
        "basePricePerNight": 1150,
        "cleaningFee": 180,
        "images": [
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Piscine Chauffée Privée",
          "Cuisine Extérieure BBQ",
          "Jardin d'Agrumes",
          "Home Cinema"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 389,
        "perks": [
          "Best Price Guarantee",
          "Free Welcome Champagne",
          "No Booking Fees",
          "Free Cancellation up to 48h"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 445,
        "perks": [
          "Genius Discount",
          "Free Cancellation"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 462,
        "perks": [
          "AirCover Included",
          "Superhost"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-1-1",
        "authorName": "Éléonore de Montmirail",
        "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "France",
        "rating": 5,
        "comment": "Un séjour inoubliable ! Les calanques sous nos yeux au coucher du soleil depuis la piscine à débordement.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-villa-2",
    "slug": "villa-cap-carbon-panoramique-bejaia",
    "title": "Villa Cap Carbon & Domaine Panoramique",
    "description": "Somptueuse villa méditerranéenne bâtie sur les hauteurs du golfe de Béjaïa face au célèbre Cap Carbon. Immense piscine lagon, oliveraie séculaire privée, terrasses en pierre de taille et vue plongeante féerique sur la mer.",
    "type": "villa",
    "stars": 5,
    "rating": 4.93,
    "reviewCount": 85,
    "city": "Béjaïa",
    "country": "Algérie",
    "address": "Route Touristique des Falaises, 06000 Béjaïa",
    "latitude": 36.772,
    "longitude": 5.093,
    "featuredImage": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "ocean_view",
      "pool",
      "garden",
      "bbq",
      "wifi",
      "air_conditioning",
      "free_parking",
      "kitchen",
      "terrace"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "11:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-villa-2-1",
        "title": "Villa Entière 4 Chambres & Piscine Lagon",
        "description": "Villa complète de 280m², 4 chambres, salon avec baies vitrées coulissantes sur la piscine, cuisine équipée et barbecue d'extérieur.",
        "capacityGuests": 8,
        "capacityBedrooms": 4,
        "capacityBeds": 5,
        "capacityBathrooms": 3,
        "basePricePerNight": 195,
        "cleaningFee": 50,
        "images": [
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Piscine Lagon Privée",
          "Vue Mer Panoramique",
          "Oliveraie Privée",
          "Barbecue Pierre"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 195,
        "perks": [
          "Best Price Guarantee",
          "Free Traditional Pastries & Mint Tea",
          "Zero Booking Fee",
          "Free Cancellation"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 230,
        "perks": [
          "Superhost"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 245,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-v2-1",
        "authorName": "Sofiane Amrani",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "La vue sur Cap Carbon est tout simplement prodigieuse. La piscine est parfaite pour les familles.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-villa-3",
    "slug": "villa-ocre-palmeraie-marrakech",
    "title": "Villa Ocre & Oliveraie Privée Palmeraie",
    "description": "Propriété de maître au cœur de la Palmeraie de Marrakech. 1 hectare de jardins andalous, piscine chauffée de 20 mètres, hammam en marbre traditionnel, service de majordome et cuisinière gastronomique marocaine dédiés.",
    "type": "villa",
    "stars": 5,
    "rating": 4.97,
    "reviewCount": 118,
    "city": "Marrakech",
    "country": "Maroc",
    "address": "Circuit de la Palmeraie, 40000 Marrakech",
    "latitude": 31.668,
    "longitude": -7.962,
    "featuredImage": "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "spa",
      "garden",
      "wifi",
      "air_conditioning",
      "free_parking",
      "kitchen",
      "concierge",
      "breakfast",
      "terrace"
    ],
    "cancellationPolicy": "moderate",
    "checkInTime": "15:00",
    "checkOutTime": "12:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-villa-3-1",
        "title": "Villa Privée Intégrale 5 Suites & Hammam",
        "description": "5 suites avec salles de bain privatives en tadelakt, grand salon marocain avec cheminée, piscine 20m et personnel de maison inclus.",
        "capacityGuests": 10,
        "capacityBedrooms": 5,
        "capacityBeds": 6,
        "capacityBathrooms": 5,
        "basePricePerNight": 290,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Piscine 20m",
          "Hammam Privé",
          "Personnel de Maison Inclus",
          "Jardin 1 Hectare"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 290,
        "perks": [
          "Best Price Guarantee",
          "Free Hammam Session & Breakfast",
          "Free Cancellation",
          "Airport VIP Transfer"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 345,
        "perks": [
          "Superhost"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 360,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-v3-1",
        "authorName": "Sarah Alami",
        "authorAvatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Maroc",
        "rating": 5,
        "comment": "Un paradis sur terre ! Les repas préparés par la cuisinière étaient succulents et le calme de la palmeraie est ressourçant.",
        "date": "Avril 2026"
      }
    ]
  },
  {
    "id": "prop-villa-4",
    "slug": "villa-blue-horizon-caldeira-santorin",
    "title": "Villa Blue Horizon & Caldeira Sunset",
    "description": "Villa cycladique d'architecte creusée dans la roche d'Oia. Offrant une vue directe sans obstacle sur la Caldeira et le coucher de soleil le plus célèbre du monde, jacuzzi chauffé à débordement et terrasse enchanteresse.",
    "type": "villa",
    "stars": 5,
    "rating": 4.98,
    "reviewCount": 210,
    "city": "Santorin",
    "country": "Grèce",
    "address": "Nikolaou Nomikou, Oia, 84702 Santorin",
    "latitude": 36.461,
    "longitude": 25.375,
    "featuredImage": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "ocean_view",
      "hot_tub",
      "pool",
      "terrace",
      "wifi",
      "air_conditioning",
      "breakfast",
      "concierge",
      "coffee_machine"
    ],
    "cancellationPolicy": "moderate",
    "checkInTime": "15:00",
    "checkOutTime": "11:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-villa-4-1",
        "title": "Villa Troglodyte Deluxe & Jacuzzi Caldeira",
        "description": "Deux chambres voûtées, lit King face au bleu égéen, salon troglodyte et bain bouillonnant sur terrasse panoramique.",
        "capacityGuests": 4,
        "capacityBedrooms": 2,
        "capacityBeds": 2,
        "capacityBathrooms": 2,
        "basePricePerNight": 420,
        "cleaningFee": 70,
        "images": [
          "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Jacuzzi Extérieur Face Mer",
          "Vue Coucher de Soleil",
          "Petit-Déjeuner Servi sur Terrasse"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 420,
        "perks": [
          "Best Price Guarantee",
          "Free Welcome Champagne",
          "Free Cancellation",
          "Early Check-in"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 495,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 510,
        "perks": [
          "Superhost"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-v4-1",
        "authorName": "Dimitri Papadopoulos",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Grèce",
        "rating": 5,
        "comment": "Breathtaking sunset. You literally have front-row seats without any crowds around you.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-3",
    "slug": "chalet-mont-blanc-chamonix",
    "title": "Chalet Mont-Blanc Alpine Lodge & Spa",
    "description": "Chalet d'exception en vieux mélèze situé aux Bossons face au Mont-Blanc et à l'Aiguille du Midi. Bain nordique extérieur en cèdre chauffé au feu de bois, sauna vitré, cheminée monumentale et accès direct aux pistes.",
    "type": "chalet",
    "stars": 5,
    "rating": 4.97,
    "reviewCount": 215,
    "city": "Chamonix-Mont-Blanc",
    "country": "France",
    "address": "Route des Tissours, 74400 Chamonix-Mont-Blanc",
    "latitude": 45.918,
    "longitude": 6.862,
    "featuredImage": "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "mountain_view",
      "fireplace",
      "sauna",
      "hot_tub",
      "ski_in_out",
      "wifi",
      "free_parking",
      "kitchen",
      "terrace",
      "bbq"
    ],
    "cancellationPolicy": "moderate",
    "checkInTime": "16:00",
    "checkOutTime": "10:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-3-1",
        "title": "Chalet Entier Grand Confort (4 Chambres)",
        "description": "220m² de raffinement alpin, 4 chambres dont 2 suites parentales, sauna, bain scandinave extérieur et cave à vin.",
        "capacityGuests": 8,
        "capacityBedrooms": 4,
        "capacityBeds": 6,
        "capacityBathrooms": 3,
        "basePricePerNight": 340,
        "cleaningFee": 90,
        "images": [
          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Bain Nordique Extérieur",
          "Sauna Privé",
          "Départ Skis aux Pieds",
          "Cheminée Centrale"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 340,
        "perks": [
          "Best Price Guarantee",
          "Free Firewood & Ski Pass Discount",
          "Free Cancellation up to 7d",
          "No Booking Fees"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 395,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 410,
        "perks": [
          "Superhost"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-3-1",
        "authorName": "Thomas Lindqvist",
        "authorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Suède",
        "rating": 5,
        "comment": "Un des plus beaux chalets des Alpes. Le bain nordique après une journée de ski face aux glaciers est magique.",
        "date": "Février 2026"
      }
    ]
  },
  {
    "id": "prop-chalet-2",
    "slug": "chalet-matterhorn-glacier-zermatt",
    "title": "Chalet Matterhorn Glacier & Spa Alpin",
    "description": "Chalet contemporain de prestige dans la station sans voiture de Zermatt. Vue panoramique spectaculaire sur l'emblématique Cervin, spa privatif avec sauna bio et bain à remous, salon cathédrale et ascenseur intérieur.",
    "type": "chalet",
    "stars": 5,
    "rating": 4.96,
    "reviewCount": 165,
    "city": "Zermatt",
    "country": "Suisse",
    "address": "Riedweg 45, 3920 Zermatt",
    "latitude": 45.976,
    "longitude": 7.749,
    "featuredImage": "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "mountain_view",
      "fireplace",
      "sauna",
      "hot_tub",
      "ski_in_out",
      "wifi",
      "kitchen",
      "terrace",
      "concierge"
    ],
    "cancellationPolicy": "moderate",
    "checkInTime": "16:00",
    "checkOutTime": "10:30",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-chalet-2-1",
        "title": "Chalet Entier 3 Étages & Vue Cervin",
        "description": "300m² habitables, 4 suites avec balcon individuel, spa bien-être complet, cheminée centrale suspendue et ski-room chauffé.",
        "capacityGuests": 8,
        "capacityBedrooms": 4,
        "capacityBeds": 5,
        "capacityBathrooms": 4,
        "basePricePerNight": 410,
        "cleaningFee": 120,
        "images": [
          "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Cervin Frontale",
          "Spa & Sauna Privés",
          "Navette Électrique Zermatt",
          "Cheminée Suspendue"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 410,
        "perks": [
          "Best Price Guarantee",
          "Free Firewood & Ski Pass Discount",
          "Free Cancellation"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 480,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-c2-1",
        "authorName": "Hans Meier",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Suisse",
        "rating": 5,
        "comment": "Die Aussicht auf das Matterhorn direkt vom Whirlpool aus ist unübertrefflich. Perfekter Aufenthalt.",
        "date": "Janvier 2026"
      }
    ]
  },
  {
    "id": "prop-chalet-3",
    "slug": "chalet-les-cedres-du-djurdjura-tikjda",
    "title": "Chalet Les Cèdres du Djurdjura & Refuge Éco",
    "description": "Chalet écologique chaleureux niché à 1500m d'altitude au cœur de la cédraie millénaire du parc national du Djurdjura. Vue splendide sur les crêtes rocheuses, poêle à bois traditionnel, terrasse d'observation et départ des chemins de randonnée.",
    "type": "chalet",
    "stars": 4,
    "rating": 4.89,
    "reviewCount": 74,
    "city": "Tikjda",
    "country": "Algérie",
    "address": "Parc National du Djurdjura, 10000 Tikjda",
    "latitude": 36.452,
    "longitude": 4.133,
    "featuredImage": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "mountain_view",
      "fireplace",
      "free_parking",
      "kitchen",
      "terrace",
      "bbq",
      "wifi"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "11:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-chalet-3-1",
        "title": "Chalet en Bois Massif 6 Personnes",
        "description": "Chalet de montagne tout équipé, salon avec poêle à bois, 3 chambres mansardées et terrasse avec vue sur les cimes du Djurdjura.",
        "capacityGuests": 6,
        "capacityBedrooms": 3,
        "capacityBeds": 4,
        "capacityBathrooms": 2,
        "basePricePerNight": 95,
        "cleaningFee": 30,
        "images": [
          "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Poêle à Bois Inclus",
          "Vue Sommets Enneigés",
          "Départ Randonnées",
          "Barbecue Extérieur"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 95,
        "perks": [
          "Best Price Guarantee",
          "Free Firewood & Ski Pass Discount",
          "Free Cancellation",
          "Zero Booking Fee"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Airbnb",
        "pricePerNight": 115,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://airbnb.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-c3-1",
        "authorName": "Mourad Belkacem",
        "authorAvatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "L'air pur des cèdres et le feu de cheminée le soir... Un véritable coin de paradis pour se ressourcer en pleine nature.",
        "date": "Mars 2026"
      }
    ]
  },
  {
    "id": "prop-chalet-4",
    "slug": "dolomiti-panorama-alpine-lodge-cortina",
    "title": "Dolomiti Panorama Alpine Lodge",
    "description": "Chalet d'alpage luxueux dominant la vallée de Cortina d'Ampezzo. Baigné de lumière avec ses immenses baies vitrées face aux Tofane, spa avec sauna en pin cembro, bain à remous bouillonnant et grand salon convivial.",
    "type": "chalet",
    "stars": 5,
    "rating": 4.94,
    "reviewCount": 130,
    "city": "Cortina d'Ampezzo",
    "country": "Italie",
    "address": "Località Chiave, 32043 Cortina d'Ampezzo",
    "latitude": 46.541,
    "longitude": 12.138,
    "featuredImage": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "mountain_view",
      "fireplace",
      "sauna",
      "hot_tub",
      "wifi",
      "free_parking",
      "kitchen",
      "terrace",
      "ski_in_out"
    ],
    "cancellationPolicy": "moderate",
    "checkInTime": "15:00",
    "checkOutTime": "10:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-chalet-4-1",
        "title": "Lodge Alpin 8 Personnes avec Spa",
        "description": "Chalet de 240m², 4 chambres doubles, sauna panoramique, salon cathédrale avec cheminée et ski-room avec sèche-chaussures.",
        "capacityGuests": 8,
        "capacityBedrooms": 4,
        "capacityBeds": 5,
        "capacityBathrooms": 3,
        "basePricePerNight": 315,
        "cleaningFee": 90,
        "images": [
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Frontale Dolomites",
          "Sauna & Bain Bouillonnant",
          "Ski-Room Chauffé",
          "Cheminée Granit"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 315,
        "perks": [
          "Best Price Guarantee",
          "Free Firewood & Ski Pass Discount",
          "Free Cancellation"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 365,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-c4-1",
        "authorName": "Matteo Bianchi",
        "authorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Italie",
        "rating": 5,
        "comment": "Le Dolomiti al tramonto tingendosi di rosa viste dal salotto sono uno spettacolo indimenticabile.",
        "date": "Février 2026"
      }
    ]
  },
  {
    "id": "prop-4",
    "slug": "the-grand-royal-palace-marrakech",
    "title": "The Grand Royal Palace & Botanical Gardens",
    "description": "Palace resort d'exception étendu sur 8 hectares de jardins botaniques et d'orangers. Spa sensoriel de 2000m² avec bains romains, parcours de golf 18 trous attenant, 3 piscines lagon et cuisine raffinée par de grands chefs.",
    "type": "resort",
    "stars": 5,
    "rating": 4.98,
    "reviewCount": 340,
    "city": "Marrakech",
    "country": "Maroc",
    "address": "Route de l'Ourika Km 7, 40000 Marrakech",
    "latitude": 31.579,
    "longitude": -7.982,
    "featuredImage": "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "spa",
      "restaurant",
      "bar",
      "gym",
      "free_parking",
      "wifi",
      "air_conditioning",
      "concierge",
      "breakfast"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "12:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-4-1",
        "title": "Royal Pavillon Suite & Plunge Pool",
        "description": "Pavillon privé de 120m² au cœur de la roseraie, bassin de nage privatif chauffé, terrasse et majordome dédié.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 2,
        "basePricePerNight": 275,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Piscine Privée Chauffée",
          "Majordome Dédié",
          "Accès Illimité Spa",
          "Petit-Déjeuner Gastronomique"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 275,
        "perks": [
          "Best Price Guarantee",
          "Free Hammam Session & Breakfast",
          "Free Cancellation",
          "Airport VIP Transfer"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 325,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Expedia",
        "pricePerNight": 340,
        "perks": [
          "Member price"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://expedia.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-4-1",
        "authorName": "Nadia Tazi",
        "authorAvatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Maroc",
        "rating": 5,
        "comment": "Un palace digne des mille et une nuits. Les jardins sont somptueux et le personnel aux petits soins.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-resort-2",
    "slug": "sidi-fredj-thalasso-resort-marina-alger",
    "title": "Sidi Fredj Thalasso Resort & Marina",
    "description": "Resort balnéaire emblématique de la presqu'île de Sidi Fredj à l'ouest d'Alger. Centre de thalassothérapie d'eau de mer réputé, plage privée de sable doré, marina de plaisance, club nautique et 4 restaurants gastronomiques.",
    "type": "resort",
    "stars": 5,
    "rating": 4.87,
    "reviewCount": 185,
    "city": "Alger",
    "country": "Algérie",
    "address": "Presqu'île de Sidi Fredj, 16093 Alger",
    "latitude": 36.759,
    "longitude": 2.846,
    "featuredImage": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "ocean_view",
      "beach_access",
      "spa",
      "restaurant",
      "bar",
      "gym",
      "free_parking",
      "wifi",
      "air_conditioning"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "12:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-resort-2-1",
        "title": "Suite Thalasso Front de Mer",
        "description": "Vue directe sur la marina et la mer Méditerranée, cure bien-être incluse, balcon spacieux et lit King grand confort.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 145,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Marina & Mer",
          "Cure Thalasso 2 Soins/Jour",
          "Accès Plage Privée",
          "Petit-Déjeuner Buffet"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 145,
        "perks": [
          "Best Price Guarantee",
          "Free Airport Shuttle",
          "Free Cancellation",
          "Early Check-in"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 175,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-r2-1",
        "authorName": "Amina Saïdi",
        "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "Les soins de thalasso sont extraordinaires et la promenade sur le port le soir est très agréable.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-resort-3",
    "slug": "djerba-palm-beach-spa-oasien",
    "title": "Djerba Palm Beach & Spa Oasien",
    "description": "Resort paradisiaque posé sur l'une des plus belles plages de sable blanc de Djerba la douce. Piscine lagon turquoise au milieu des palmiers, centre de balnéothérapie marine, cuisine méditerranéenne et animations sportives variées.",
    "type": "resort",
    "stars": 5,
    "rating": 4.9,
    "reviewCount": 220,
    "city": "Djerba",
    "country": "Tunisie",
    "address": "Zone Touristique Midoun, 4116 Djerba",
    "latitude": 33.821,
    "longitude": 10.992,
    "featuredImage": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "ocean_view",
      "beach_access",
      "spa",
      "restaurant",
      "bar",
      "gym",
      "free_parking",
      "wifi",
      "air_conditioning"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "12:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-resort-3-1",
        "title": "Bungalow Plage Supérieur & Terrasse Privée",
        "description": "Accès direct au sable blanc en quelques pas, lit King size, décoration djerbienne élégante et terrasse sous les palmiers.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 120,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Accès Direct Plage",
          "Piscine Lagon",
          "Demi-Pension Incluse",
          "Wifi Gratuit"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 120,
        "perks": [
          "Best Price Guarantee",
          "Free Welcome Wine & Breakfast",
          "Free Cancellation",
          "Zero Booking Fee"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 145,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-r3-1",
        "authorName": "Selim Mansour",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Tunisie",
        "rating": 5,
        "comment": "Plage magnifique, mer translucide et ambiance très chaleureuse. On reviendra l'été prochain sans faute !",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-resort-4",
    "slug": "costa-adeje-luxury-eco-resort-tenerife",
    "title": "Costa Adeje Luxury Eco-Resort & Ocean Spa",
    "description": "Sanctuaire insulaire 5 étoiles dominant l'océan Atlantique à Tenerife. Cascades de piscines chauffées d'eau de mer, suites bioclimatiques privatives avec plunge pool, spa thermal d'inspiration volcanique et cuisine canarienne bio.",
    "type": "resort",
    "stars": 5,
    "rating": 4.95,
    "reviewCount": 290,
    "city": "Tenerife",
    "country": "Espagne",
    "address": "Calle Alcalá 12, 38670 Costa Adeje, Tenerife",
    "latitude": 28.118,
    "longitude": -16.732,
    "featuredImage": "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "ocean_view",
      "spa",
      "restaurant",
      "bar",
      "gym",
      "wifi",
      "air_conditioning",
      "concierge",
      "breakfast"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "12:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-resort-4-1",
        "title": "Suite Océan avec Plunge Pool Privatif",
        "description": "Bassin privé sur terrasse solarium, vue panoramique sur l'île de La Gomera, lit King size et baignoire vue mer.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 260,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Bassin Privé Plunge Pool",
          "Vue Coucher de Soleil",
          "Accès Spa Volcanique",
          "Petit-Déjeuner Bio"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 260,
        "perks": [
          "Best Price Guarantee",
          "Free Sunset Spritz & Tapas",
          "Free Cancellation",
          "Early Check-in"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 310,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-r4-1",
        "authorName": "Carlos Delgado",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Espagne",
        "rating": 5,
        "comment": "El mejor resort de Canarias. Ver la puesta de sol en tu piscina privada frente al océano no tiene comparación.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-dorm-1",
    "slug": "the-surf-nomad-hub-backpackers-taghazout",
    "title": "The Surf & Nomad Hub Backpackers",
    "description": "Auberge de jeunesse bohème et moderne au bord de la plage du spot mythique de Taghazout. Dortoirs capsules climatisés avec rideaux d'intimité et prises USB, terrasse rooftop avec cours de yoga et cuisine partagée ultra conviviale.",
    "type": "dormitory",
    "stars": 3,
    "rating": 4.91,
    "reviewCount": 412,
    "city": "Taghazout",
    "country": "Maroc",
    "address": "Rue Principale du Surf, 80022 Taghazout",
    "latitude": 30.543,
    "longitude": -9.708,
    "featuredImage": "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520277739336-7bf67edfa768?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "ocean_view",
      "rooftop",
      "wifi",
      "air_conditioning",
      "kitchen",
      "terrace",
      "workspace",
      "coffee_machine"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "11:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-dorm-1-1",
        "title": "Lit Pod Capsule en Dortoir Océan (6 Lits)",
        "description": "Capsule individuelle avec rideau occultant, liseuse LED, prise USB/220V, casier fermé à clé et casier à planche de surf.",
        "capacityGuests": 1,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 2,
        "basePricePerNight": 24,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Prise & USB Individuels",
          "Casier Sécurisé",
          "Rideau Intimité",
          "Rooftop Yoga"
        ]
      },
      {
        "id": "room-dorm-1-2",
        "title": "Chambre Privée Double Surf View",
        "description": "Chambre privative avec lit Queen size, vue imprenable sur les vagues de l'Atlantique et salle d'eau privative.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 58,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1520277739336-7bf67edfa768?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Lit Queen",
          "Salle de Bain Privée",
          "Vue Mer Directe"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 24,
        "perks": [
          "Best Price Guarantee",
          "Free Traditional Pastries & Mint Tea",
          "Free Cancellation",
          "Zero Service Fees"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Hostelworld",
        "pricePerNight": 29,
        "perks": [
          "Flexible booking"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://hostelworld.com"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 32,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-d1-1",
        "authorName": "Liam Johnson",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Australie",
        "rating": 5,
        "comment": "Best surf hostel ever! Pods are super quiet and comfy. Sunset dinners on the roof are magical.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-dorm-2",
    "slug": "auberge-el-kantara-randonneurs-biskra",
    "title": "Auberge El-Kantara & Randonneurs des Gorges",
    "description": "Étape authentique et chaleureuse pour voyageurs et randonneurs à la Porte d'Or du Sahara. Dortoirs traditionnels restaurés en pisé et briques de terre, cour ombragée sous les palmiers, cuisine généreuse du terroir et soirées contes berbères.",
    "type": "dormitory",
    "stars": 3,
    "rating": 4.88,
    "reviewCount": 95,
    "city": "Biskra",
    "country": "Algérie",
    "address": "Route des Gorges d'El-Kantara, 07000 Biskra",
    "latitude": 35.225,
    "longitude": 5.701,
    "featuredImage": "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "mountain_view",
      "terrace",
      "garden",
      "wifi",
      "free_parking",
      "kitchen",
      "breakfast",
      "restaurant"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "13:00",
    "checkOutTime": "11:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-dorm-2-1",
        "title": "Lit Simple en Dortoir Oasis (4 Lits)",
        "description": "Lit douillet avec literie artisanale en laine, casier personnel, salle d'eau partagée et petit-déjeuner du terroir inclus.",
        "capacityGuests": 1,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 2,
        "basePricePerNight": 19,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Petit-Déjeuner Inclus",
          "Casier Personnel",
          "Thé à la Menthe Offert",
          "Guides Randonnée"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 19,
        "perks": [
          "Best Price Guarantee",
          "Free Traditional Pastries & Mint Tea",
          "Free Cancellation",
          "Zero Booking Fee"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Hostelworld",
        "pricePerNight": 24,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://hostelworld.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-d2-1",
        "authorName": "Tariq Mansouri",
        "authorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "Un accueil d'une générosité exceptionnelle. Les gorges d'El Kantara au lever du soleil sont à voir absolument.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-dorm-3",
    "slug": "central-station-eco-hostel-barcelone",
    "title": "Central Station Eco-Hostel & Social Pods",
    "description": "Auberge de jeunesse nouvelle génération ultra design au centre de Barcelone. Pods insonorisés avec climatisation individuelle, grande cuisine conviviale, espace coworking nomade et terrasse sur cour pour échanger entre voyageurs.",
    "type": "dormitory",
    "stars": 3,
    "rating": 4.87,
    "reviewCount": 520,
    "city": "Barcelone",
    "country": "Espagne",
    "address": "Carrer d'Aragó 140, 08011 Barcelone",
    "latitude": 41.385,
    "longitude": 2.159,
    "featuredImage": "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "wifi",
      "air_conditioning",
      "kitchen",
      "workspace",
      "elevator",
      "terrace",
      "bar",
      "coffee_machine"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "11:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-dorm-3-1",
        "title": "Pod Individuel Insonorisé (Dortoir 8 Lits)",
        "description": "Cabine fermée par store coulissant, matelas à mémoire de forme, ventilation silencieuse, casier à badge électronique.",
        "capacityGuests": 1,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 3,
        "basePricePerNight": 29,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Pod Fermé Insonorisé",
          "Badge RFID Sécurisé",
          "Wifi Ultra Rapide",
          "Cuisine Ouverte 24/7"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 29,
        "perks": [
          "Best Price Guarantee",
          "Zero Service Fees",
          "Free Cancellation",
          "Late Check-out Included"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Hostelworld",
        "pricePerNight": 35,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://hostelworld.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-d3-1",
        "authorName": "Anna Schultz",
        "authorAvatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Allemagne",
        "rating": 5,
        "comment": "Super modern and spotlessly clean pods. Perfect location right in the center of Barcelona.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-dorm-4",
    "slug": "le-refuge-urbain-coworking-hostel-lyon",
    "title": "Le Refuge Urbain & Coworking Hostel",
    "description": "Établissement écoresponsable certifié Clé Verte au cœur de la Presqu'île de Lyon. Dortoirs intimistes mixtes et non-mixtes, café-bistrot de quartier avec produits locaux, wifi fibre et local vélos sécurisé pour cyclotouristes.",
    "type": "dormitory",
    "stars": 3,
    "rating": 4.85,
    "reviewCount": 310,
    "city": "Lyon",
    "country": "France",
    "address": "Rue de la Bourse, 69002 Lyon",
    "latitude": 45.764,
    "longitude": 4.835,
    "featuredImage": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "wifi",
      "air_conditioning",
      "kitchen",
      "bar",
      "restaurant",
      "workspace",
      "elevator",
      "coffee_machine"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:30",
    "checkOutTime": "11:00",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-dorm-4-1",
        "title": "Lit en Dortoir Confort (6 Lits)",
        "description": "Lit superposé sur-mesure en chêne, rideau opaque, casier personnel grande contenance et salle de bain privative au dortoir.",
        "capacityGuests": 1,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 28,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Lit Bois Éco-conçu",
          "Salle de Bain Intégrée",
          "Local Vélo Sécurisé",
          "Fibre Dédiée"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 28,
        "perks": [
          "Best Price Guarantee",
          "Zero Service Fees",
          "Free Cancellation",
          "Early Check-in"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Hostelworld",
        "pricePerNight": 34,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://hostelworld.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-d4-1",
        "authorName": "Julien Mercier",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "France",
        "rating": 5,
        "comment": "Auberge très propre, ambiance feutrée et conviviale. Le café au rez-de-chaussée est excellent pour télétravailler.",
        "date": "Avril 2026"
      }
    ]
  },
  {
    "id": "prop-7",
    "slug": "complexe-touristique-andalouses-oran",
    "title": "Complexe Touristique & Balnéaire Les Andalouses",
    "description": "Complexe touristique et balnéaire d'envergure bordant la prestigieuse baie des Andalouses à Oran. Plus de 1200 mètres de plage privée, parc aquatique avec toboggans géants, village de bungalows, 6 restaurants et marina de loisirs.",
    "type": "complex",
    "stars": 4,
    "rating": 4.86,
    "reviewCount": 240,
    "city": "Oran",
    "country": "Algérie",
    "address": "Baie des Andalouses, El Ançor, 31000 Oran",
    "latitude": 35.733,
    "longitude": -0.852,
    "featuredImage": "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "ocean_view",
      "beach_access",
      "restaurant",
      "bar",
      "gym",
      "free_parking",
      "wifi",
      "air_conditioning",
      "terrace"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "11:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-7-1",
        "title": "Bungalow Familial Front de Mer (4 Personnes)",
        "description": "Bungalow indépendant de plain-pied à 30 mètres de la plage, terrasse privée avec salon de jardin et vue sur mer.",
        "capacityGuests": 4,
        "capacityBedrooms": 2,
        "capacityBeds": 3,
        "capacityBathrooms": 1,
        "basePricePerNight": 110,
        "cleaningFee": 30,
        "images": [
          "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Accès Direct Plage",
          "Piscines & Aquaparc Inclus",
          "Terrasse Privative",
          "Climatisation"
        ]
      },
      {
        "id": "room-7-2",
        "title": "Suite Duplex Vue Panoramique Baie",
        "description": "Suite en duplex moderne avec grand séjour, balcon terrasse surplombant la Méditerranée et petit-déjeuner inclus.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 145,
        "cleaningFee": 30,
        "images": [
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Mer Panoramique",
          "Accès VIP Aquaparc",
          "Petit-Déjeuner Inclus",
          "Parking Gratuit"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 110,
        "perks": [
          "Best Price Guarantee",
          "Free Aquapark Access",
          "No Booking Fees",
          "Free Cancellation up to 48h"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 135,
        "perks": [
          "Genius discount",
          "Standard Cancellation"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      },
      {
        "platformName": "Expedia",
        "pricePerNight": 140,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://expedia.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-7-1",
        "authorName": "Khaled Mansouri",
        "authorAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "Le lieu parfait pour les vacances en famille. Les enfants ont adoré l'aquaparc et la plage est magnifique.",
        "date": "Juin 2026"
      }
    ]
  },
  {
    "id": "prop-complex-2",
    "slug": "complexe-oasien-palmeraie-saoura-taghit",
    "title": "Complexe Oasien & Palmeraie Saoura de Taghit",
    "description": "Complexe touristique d'architecture néo-ksourienne situé face à la Grande Dune du Sahara à Taghit. Bâti en pisé et pierre du désert, vaste piscine au milieu des palmiers dattiers, centre équestre de méharées, excursions quads et soirées astronomie.",
    "type": "complex",
    "stars": 4,
    "rating": 4.94,
    "reviewCount": 175,
    "city": "Taghit",
    "country": "Algérie",
    "address": "Palmeraie de Taghit, 08000 Taghit",
    "latitude": 30.922,
    "longitude": -2.032,
    "featuredImage": "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "mountain_view",
      "restaurant",
      "bar",
      "garden",
      "free_parking",
      "wifi",
      "air_conditioning",
      "breakfast",
      "terrace"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "14:00",
    "checkOutTime": "12:00",
    "isFeatured": true,
    "rooms": [
      {
        "id": "room-complex-2-1",
        "title": "Pavillon Saharien Vue sur la Grande Dune",
        "description": "Pavillon individuel climatisé avec décoration saharienne raffinée, lit King, salle de bain en pierre et terrasse face aux dunes dorées.",
        "capacityGuests": 2,
        "capacityBedrooms": 1,
        "capacityBeds": 1,
        "capacityBathrooms": 1,
        "basePricePerNight": 125,
        "cleaningFee": 0,
        "images": [
          "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Grande Dune",
          "Piscine dans la Palmeraie",
          "Excursion Méharée Incluse",
          "Demi-Pension Saharienne"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 125,
        "perks": [
          "Best Price Guarantee",
          "Free Traditional Pastries & Mint Tea",
          "Free Cancellation",
          "Zero Booking Fee"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 150,
        "perks": [
          "Standard rate"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-cx2-1",
        "authorName": "Rachid Djaout",
        "authorAvatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Algérie",
        "rating": 5,
        "comment": "La magie du désert absolu avec un confort moderne parfait. Le ciel étoilé la nuit depuis la terrasse est inoubliable.",
        "date": "Mars 2026"
      }
    ]
  },
  {
    "id": "prop-complex-3",
    "slug": "port-el-kantaoui-marina-golf-complex-sousse",
    "title": "Port El Kantaoui Marina & Golf Complex",
    "description": "Complexe touristique intégré d'envergure bordant la marina de plaisance de Port El Kantaoui. Comprend un parcours de golf de championnat 36 trous, des résidences de vacances avec piscines lagons, accès direct à la plage et rue piétonne commerçante.",
    "type": "complex",
    "stars": 5,
    "rating": 4.89,
    "reviewCount": 380,
    "city": "Sousse",
    "country": "Tunisie",
    "address": "Port El Kantaoui, 4089 Sousse",
    "latitude": 35.894,
    "longitude": 10.598,
    "featuredImage": "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "ocean_view",
      "beach_access",
      "restaurant",
      "bar",
      "spa",
      "gym",
      "free_parking",
      "wifi",
      "air_conditioning"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "15:00",
    "checkOutTime": "11:30",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-complex-3-1",
        "title": "Appart-Hôtel 2 Chambres Vue Marina & Golf",
        "description": "Appartement de 85m² avec terrasse sur les yachts de la marina, 2 chambres confortables, cuisine équipée et accès aux installations du complexe.",
        "capacityGuests": 4,
        "capacityBedrooms": 2,
        "capacityBeds": 3,
        "capacityBathrooms": 1,
        "basePricePerNight": 98,
        "cleaningFee": 25,
        "images": [
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Marina & Mer",
          "Green Fee Golf Réduit",
          "Piscines Lagons",
          "Plage Privée"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 98,
        "perks": [
          "Best Price Guarantee",
          "Free Welcome Wine & Breakfast",
          "Free Cancellation",
          "Zero Booking Fee"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 120,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-cx3-1",
        "authorName": "Inès Jaziri",
        "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "Tunisie",
        "rating": 5,
        "comment": "Le golf est impeccable et la proximité du port rend les soirées très animées et agréables.",
        "date": "Mai 2026"
      }
    ]
  },
  {
    "id": "prop-complex-4",
    "slug": "cote-basque-village-thalasso-resort-biarritz",
    "title": "Côte Basque Village & Thalasso Resort",
    "description": "Complexe touristique et résidentiel familial surplombant l'océan Atlantique sur la côte basque entre Biarritz et Saint-Jean-de-Luz. Maisons basques traditionnelles, institut de thalassothérapie marine, club enfants, école de surf et parcours de golf.",
    "type": "complex",
    "stars": 4,
    "rating": 4.87,
    "reviewCount": 210,
    "city": "Biarritz",
    "country": "France",
    "address": "Corniche Basque, 64200 Biarritz",
    "latitude": 43.483,
    "longitude": -1.558,
    "featuredImage": "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
    "images": [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=80"
    ],
    "amenities": [
      "pool",
      "ocean_view",
      "beach_access",
      "spa",
      "restaurant",
      "bar",
      "gym",
      "free_parking",
      "wifi",
      "terrace"
    ],
    "cancellationPolicy": "flexible",
    "checkInTime": "16:00",
    "checkOutTime": "10:30",
    "isFeatured": false,
    "rooms": [
      {
        "id": "room-complex-4-1",
        "title": "Maisonnette Basque Vue Océan (6 Personnes)",
        "description": "Maisonnette indépendante de 90m² aux colombages rouges, 3 chambres, cuisine équipée, terrasse en bois face aux vagues et jardin.",
        "capacityGuests": 6,
        "capacityBedrooms": 3,
        "capacityBeds": 4,
        "capacityBathrooms": 2,
        "basePricePerNight": 175,
        "cleaningFee": 45,
        "images": [
          "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=1000&q=80"
        ],
        "amenities": [
          "Vue Océan Directe",
          "Piscines Chauffées",
          "Club Enfants Inclus",
          "École de Surf sur Place"
        ]
      }
    ],
    "rates": [
      {
        "platformName": "Zirigo Direct",
        "pricePerNight": 175,
        "perks": [
          "Best Price Guarantee",
          "Free Welcome Wine & Breakfast",
          "Free Cancellation",
          "No Booking Fees"
        ],
        "isBestPrice": true,
        "bookingUrl": "#book"
      },
      {
        "platformName": "Booking.com",
        "pricePerNight": 210,
        "perks": [
          "Genius discount"
        ],
        "isBestPrice": false,
        "bookingUrl": "https://booking.com"
      }
    ],
    "reviews": [
      {
        "id": "rev-cx4-1",
        "authorName": "Maïlys Etcheverry",
        "authorAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        "authorCountry": "France",
        "rating": 5,
        "comment": "Le cadre basque est authentique et magnifique. Les piscines chauffées face à l'océan sont un pur bonheur.",
        "date": "Juin 2026"
      }
    ]
  }
];

export function searchProperties(
  properties: Property[],
  query: string,
  category: string
): Property[] {
  return properties.filter((p) => {
    return matchesPropertyCategory(p, category) && matchesPropertyQuery(p, query);
  });
}

export function getProperties(filter?: {
  query?: string;
  type?: string | string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  amenities?: string[];
  sortBy?: "price_asc" | "price_desc" | "rating" | "popular";
}): Property[] {
  let list = [...PROPERTIES];

  if (filter?.query && filter.query.trim().length > 0) {
    list = list.filter((p) => matchesPropertyQuery(p, filter.query!));
  }

  if (filter?.type) {
    list = list.filter((p) => matchesPropertyCategory(p, filter.type!));
  }

  if (filter?.minPrice !== undefined) {
    list = list.filter((p) => {
      const bestRate = Math.min(...p.rates.map((r) => r.pricePerNight));
      return bestRate >= (filter.minPrice ?? 0);
    });
  }

  if (filter?.maxPrice !== undefined) {
    list = list.filter((p) => {
      const bestRate = Math.min(...p.rates.map((r) => r.pricePerNight));
      return bestRate <= (filter.maxPrice ?? 99999);
    });
  }

  if (filter?.minRating !== undefined) {
    list = list.filter((p) => p.rating >= (filter.minRating ?? 0));
  }

  if (filter?.amenities && filter.amenities.length > 0) {
    list = list.filter((p) =>
      filter.amenities!.every((amenity) => p.amenities.includes(amenity))
    );
  }

  if (filter?.sortBy) {
    switch (filter.sortBy) {
      case "price_asc":
        list.sort(
          (a, b) =>
            Math.min(...a.rates.map((r) => r.pricePerNight)) -
            Math.min(...b.rates.map((r) => r.pricePerNight))
        );
        break;
      case "price_desc":
        list.sort(
          (a, b) =>
            Math.min(...b.rates.map((r) => r.pricePerNight)) -
            Math.min(...a.rates.map((r) => r.pricePerNight))
        );
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "popular":
      default:
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }
  }

  return list;
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getPropertyById(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}

// Currency Conversion Utility
export const CURRENCY_SYMBOLS: Record<string, string> = {
  EUR: "€",
  USD: "$",
  DZD: "DZD ",
  GBP: "£",
};

export const EXCHANGE_RATES: Record<string, number> = {
  EUR: 1.0,
  USD: 1.08,
  DZD: 145.0,
  GBP: 0.85,
};

export const DEFAULT_CURRENCY = "DZD";

export function formatCurrency(amount: number, currency: string = DEFAULT_CURRENCY): string {
  const rate = EXCHANGE_RATES[currency] || 1.0;
  const converted = Math.round(amount * rate);
  const formattedNumber = converted.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const symbol = CURRENCY_SYMBOLS[currency] || "€";

  if (currency === "DZD") {
    return `${formattedNumber} DZD`;
  }
  return `${symbol}${formattedNumber}`;
}
