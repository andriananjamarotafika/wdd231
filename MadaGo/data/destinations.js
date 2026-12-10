// Backup copy of destinations.json, used only when the page is opened from a folder.
const backupDestinations = [
  {
    "id": "antananarivo",
    "name": "Antananarivo",
    "region": "Highlands",
    "tags": [
      "culture",
      "city"
    ],
    "bestMonths": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -18.91,
    "lon": 47.54,
    "image": "images/antananarivo.webp",
    "alt": "Terraced houses climbing a hill under a dusk sky",
    "summary": "The capital sits on a ridge of 12 hills at about 1,280 m. Cool dry winters make it comfortable for walking its stairs, markets and palaces.",
    "highlights": [
      "Rova of Antananarivo (royal hill)",
      "Analakely market",
      "Lemurs' Park day trip"
    ],
    "climate": {
      "dry": {
        "high": 22,
        "low": 9
      },
      "wet": {
        "high": 27,
        "low": 17
      }
    }
  },
  {
    "id": "nosy-be",
    "name": "Nosy Be",
    "region": "North",
    "tags": [
      "beach",
      "wildlife"
    ],
    "bestMonths": [
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "lat": -13.31,
    "lon": 48.26,
    "image": "images/nosybe.webp",
    "alt": "Palm tree on a sandy beach with turquoise water and a low sun",
    "summary": "Madagascar's main beach island has warm water, snorkelling and boat trips to nearby islets. The rainy season runs from December to March.",
    "highlights": [
      "Nosy Tanikely marine reserve",
      "Lokobe Reserve",
      "Mount Passot sunset"
    ],
    "climate": {
      "dry": {
        "high": 30,
        "low": 22
      },
      "wet": {
        "high": 31,
        "low": 24
      }
    }
  },
  {
    "id": "morondava",
    "name": "Morondava",
    "region": "West",
    "tags": [
      "landscapes",
      "culture"
    ],
    "bestMonths": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -20.28,
    "lon": 44.32,
    "image": "images/morondava.webp",
    "alt": "Tall baobab trees against an orange sunset sky",
    "summary": "Home of the Avenue of the Baobabs, a dirt road lined with trees up to 800 years old. Sunset is the time to be there.",
    "highlights": [
      "Avenue of the Baobabs",
      "Kirindy Forest (fossa)",
      "Belo sur Mer boat building"
    ],
    "climate": {
      "dry": {
        "high": 30,
        "low": 18
      },
      "wet": {
        "high": 33,
        "low": 24
      }
    }
  },
  {
    "id": "andasibe-mantadia",
    "name": "Andasibe-Mantadia",
    "region": "East",
    "tags": [
      "wildlife",
      "hiking"
    ],
    "bestMonths": [
      9,
      10,
      11,
      12
    ],
    "lat": -18.94,
    "lon": 48.42,
    "image": "images/andasibe.webp",
    "alt": "Misty green rainforest hills with tall trees",
    "summary": "Misty rainforest about 3 hours east of the capital. It is the easiest place to hear and see the indri, the largest living lemur.",
    "highlights": [
      "Indri lemur calls at dawn",
      "Night walks for mouse lemurs",
      "Mantadia forest trails"
    ],
    "climate": {
      "dry": {
        "high": 22,
        "low": 11
      },
      "wet": {
        "high": 27,
        "low": 18
      }
    }
  },
  {
    "id": "tsingy-de-bemaraha",
    "name": "Tsingy de Bemaraha",
    "region": "West",
    "tags": [
      "landscapes",
      "hiking"
    ],
    "bestMonths": [
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "lat": -18.78,
    "lon": 44.72,
    "image": "images/tsingy.webp",
    "alt": "Sharp grey limestone spires rising from dry forest",
    "summary": "A UNESCO World Heritage site of limestone needles, canyons and suspension bridges. The access road is often impassable from December to March.",
    "highlights": [
      "Great Tsingy circuit",
      "Manambolo Gorge by pirogue",
      "Via ferrata and bridges"
    ],
    "climate": {
      "dry": {
        "high": 31,
        "low": 15
      },
      "wet": {
        "high": 34,
        "low": 23
      }
    }
  },
  {
    "id": "isalo",
    "name": "Isalo National Park",
    "region": "South",
    "tags": [
      "hiking",
      "landscapes"
    ],
    "bestMonths": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -22.55,
    "lon": 45.37,
    "image": "images/isalo.webp",
    "alt": "Red sandstone canyon walls and mesas under a clear sky",
    "summary": "Sandstone massifs, canyons and natural pools in the south. Trails range from a half-day walk to multi-day treks.",
    "highlights": [
      "Natural Pool (Piscine Naturelle)",
      "Canyon des Rats",
      "Ring-tailed lemurs at camp"
    ],
    "climate": {
      "dry": {
        "high": 28,
        "low": 10
      },
      "wet": {
        "high": 34,
        "low": 22
      }
    }
  },
  {
    "id": "ile-sainte-marie",
    "name": "Île Sainte-Marie",
    "region": "East",
    "tags": [
      "beach",
      "wildlife"
    ],
    "bestMonths": [
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -17.0,
    "lon": 49.86,
    "image": "images/ile-sainte-marie.webp",
    "alt": "A whale tail rising from calm turquoise water beside a palm-fringed shore",
    "summary": "A long, thin island off the east coast with calm beaches, pirate history and humpback whales that pass between July and September.",
    "highlights": [
      "Humpback whale watching (Jul–Sep)",
      "Pirates' Cemetery",
      "Île aux Nattes beaches"
    ],
    "climate": {
      "dry": {
        "high": 28,
        "low": 20
      },
      "wet": {
        "high": 31,
        "low": 24
      }
    }
  },
  {
    "id": "ranomafana",
    "name": "Ranomafana National Park",
    "region": "East",
    "tags": [
      "hiking",
      "wildlife"
    ],
    "bestMonths": [
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11
    ],
    "lat": -21.25,
    "lon": 47.42,
    "image": "images/ranomafana.webp",
    "alt": "Bamboo and misty forested mountains with a river in the valley",
    "summary": "A mountain rainforest in the south-east with about a dozen lemur species, including the golden bamboo lemur, plus hot springs and waterfalls.",
    "highlights": [
      "Golden bamboo lemur treks",
      "Night walks",
      "Ranomafana hot springs"
    ],
    "climate": {
      "dry": {
        "high": 23,
        "low": 11
      },
      "wet": {
        "high": 27,
        "low": 18
      }
    }
  },
  {
    "id": "ambohimanga",
    "name": "Ambohimanga Royal Hill",
    "region": "Highlands",
    "tags": [
      "culture"
    ],
    "bestMonths": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -18.76,
    "lon": 47.56,
    "image": "images/ambohimanga.webp",
    "alt": "A round stone gate in an old wall on a hilltop at dusk",
    "summary": "The fortified royal hill north of the capital, a UNESCO World Heritage site with stone gates, royal houses and wide views over the highlands.",
    "highlights": [
      "Stone gates and walls",
      "Royal houses",
      "Views over the highlands"
    ],
    "climate": {
      "dry": {
        "high": 22,
        "low": 9
      },
      "wet": {
        "high": 27,
        "low": 17
      }
    }
  },
  {
    "id": "antsirabe",
    "name": "Antsirabe",
    "region": "Highlands",
    "tags": [
      "culture",
      "city"
    ],
    "bestMonths": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -19.87,
    "lon": 47.03,
    "image": "images/antsirabe.webp",
    "alt": "Green terraced hills with a small town and a crater lake",
    "summary": "A cool highland spa town known for wide avenues, pousse-pousse rickshaws and craft workshops, about 170 km south of the capital.",
    "highlights": [
      "Pousse-pousse ride",
      "Lake Tritriva crater lake",
      "Craft workshops"
    ],
    "climate": {
      "dry": {
        "high": 21,
        "low": 6
      },
      "wet": {
        "high": 26,
        "low": 16
      }
    }
  },
  {
    "id": "diego-suarez",
    "name": "Diego Suarez (Antsiranana)",
    "region": "North",
    "tags": [
      "beach",
      "landscapes"
    ],
    "bestMonths": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -12.28,
    "lon": 49.29,
    "image": "images/diego-suarez.webp",
    "alt": "A turquoise bay with a steep rock rising from the water",
    "summary": "A large bay at the northern tip of the island, known for the Sugar Loaf rock, windsurfing and the Emerald Sea lagoon.",
    "highlights": [
      "Emerald Sea boat trip",
      "Sugar Loaf (Pain de Sucre)",
      "Red Tsingy"
    ],
    "climate": {
      "dry": {
        "high": 29,
        "low": 20
      },
      "wet": {
        "high": 32,
        "low": 24
      }
    }
  },
  {
    "id": "ankarana",
    "name": "Ankarana Reserve",
    "region": "North",
    "tags": [
      "hiking",
      "wildlife",
      "landscapes"
    ],
    "bestMonths": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -12.9,
    "lon": 49.1,
    "image": "images/ankarana.webp",
    "alt": "Pale limestone spires and a dark cave opening",
    "summary": "Sharp limestone tsingy, canyons and caves in the north, with crowned lemurs and large bat colonies.",
    "highlights": [
      "Tsingy and canyon trails",
      "Bat caves",
      "Crowned lemurs"
    ],
    "climate": {
      "dry": {
        "high": 31,
        "low": 18
      },
      "wet": {
        "high": 34,
        "low": 24
      }
    }
  },
  {
    "id": "masoala",
    "name": "Masoala National Park",
    "region": "East",
    "tags": [
      "wildlife",
      "beach"
    ],
    "bestMonths": [
      9,
      10,
      11,
      12
    ],
    "lat": -15.43,
    "lon": 49.74,
    "image": "images/masoala.webp",
    "alt": "Dense green rainforest meeting a sandy bay",
    "summary": "Madagascar's largest national park, where rainforest meets the sea. Home to the red ruffed lemur, with kayaking and snorkelling on the coast.",
    "highlights": [
      "Red ruffed lemur",
      "Sea kayaking",
      "Snorkelling in the marine park"
    ],
    "climate": {
      "dry": {
        "high": 27,
        "low": 20
      },
      "wet": {
        "high": 30,
        "low": 23
      }
    }
  },
  {
    "id": "ifaty",
    "name": "Ifaty and Mangily",
    "region": "South",
    "tags": [
      "beach",
      "wildlife"
    ],
    "bestMonths": [
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -23.15,
    "lon": 43.61,
    "image": "images/ifaty.webp",
    "alt": "Spiny trees on dry ground with a blue sea behind",
    "summary": "A dry, sunny coast near Toliara with a coral reef for snorkelling and diving, and a spiny forest of baobabs and octopus trees.",
    "highlights": [
      "Snorkelling on the reef",
      "Reniala spiny forest",
      "Humpback whales (Jul–Sep)"
    ],
    "climate": {
      "dry": {
        "high": 28,
        "low": 16
      },
      "wet": {
        "high": 33,
        "low": 24
      }
    }
  },
  {
    "id": "berenty",
    "name": "Berenty Reserve",
    "region": "South",
    "tags": [
      "wildlife"
    ],
    "bestMonths": [
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "lat": -25.0,
    "lon": 46.3,
    "image": "images/berenty.webp",
    "alt": "A black and white ringed lemur tail curled over a branch",
    "summary": "A private reserve in the far south, famous for ring-tailed lemurs and dancing sifakas that are easy to see.",
    "highlights": [
      "Ring-tailed lemurs",
      "Verreaux's sifaka",
      "Night walk for mouse lemurs"
    ],
    "climate": {
      "dry": {
        "high": 27,
        "low": 12
      },
      "wet": {
        "high": 34,
        "low": 22
      }
    }
  }
];
