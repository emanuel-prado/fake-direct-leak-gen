export const franchises = [
  { id: "mario", label: "Mario", titleBits: ["Super Mario", "Mario Kart", "Paper Mario", "Mario & Luigi"] },
  { id: "zelda", label: "Zelda", titleBits: ["The Legend of Zelda", "Hyrule", "The Wind Waker", "Oracle"] },
  { id: "metroid", label: "Metroid", titleBits: ["Metroid Prime", "Metroid", "Federation Force", "Metroid Hunters"] },
  { id: "pokemon", label: "Pokémon", titleBits: ["Pokémon", "Pokémon Legends", "Pokémon Mystery Dungeon", "Pokémon Stadium"] },
  { id: "kirby", label: "Kirby", titleBits: ["Kirby", "Kirby's Dream Land", "Kirby Air Ride", "Kirby Super Star"] },
  { id: "donkey-kong", label: "Donkey Kong", titleBits: ["Donkey Kong Country", "Donkey Kong", "Diddy Kong Racing", "Donkey Kong Land"] },
  { id: "fire-emblem", label: "Fire Emblem", titleBits: ["Fire Emblem", "Fire Emblem Warriors", "Fire Emblem Echoes", "Fire Emblem Heroes"] },
  { id: "xenoblade", label: "Xenoblade", titleBits: ["Xenoblade Chronicles", "Xenoblade", "Project Xeno", "Monolith's new RPG"] },
  { id: "animal-crossing", label: "Animal Crossing", titleBits: ["Animal Crossing", "Happy Home Designer", "Nook's Getaway", "Animal Crossing Plaza"] },
  { id: "smash", label: "Smash Bros.", titleBits: ["Super Smash Bros.", "Smash Ultimate", "Smash Bros. Remix", "a new crossover fighter"] },
  { id: "f-zero", label: "F-Zero", titleBits: ["F-Zero", "F-Zero GX", "F-Zero GP", "Captain Falcon Racing"] },
  { id: "star-fox", label: "Star Fox", titleBits: ["Star Fox", "Star Fox Assault", "Lylat Wars", "Project Corneria"] },
  { id: "pikmin", label: "Pikmin", titleBits: ["Pikmin", "Hey! Pikmin", "Pikmin Garden", "Project Onion"] },
  { id: "splatoon", label: "Splatoon", titleBits: ["Splatoon", "Splatoon: Side Order", "Inkopolis Live", "Project Splat"] },
  { id: "mother", label: "Mother / EarthBound", titleBits: ["Mother", "EarthBound", "Mother Collection", "Project PSI"] },
  { id: "wario", label: "Wario", titleBits: ["WarioWare", "Wario Land", "Wario World", "Wario & Waluigi"] },
  { id: "third-party", label: "Third-party surprises", titleBits: ["a major third-party port", "an impossible cloud-free port", "a classic RPG collection", "a surprise crossover"] },
  { id: "indies", label: "Indie games", titleBits: ["an indie shadow drop", "a cozy farming game", "a pixel-art RPG", "a very loud roguelike"] },
  { id: "retro", label: "Retro revivals", titleBits: ["a dormant arcade series", "a forgotten puzzle game", "an unreleased prototype", "a 16-bit revival"] },
] as const;

export type FranchiseId = (typeof franchises)[number]["id"];

export const franchiseById = new Map<FranchiseId, (typeof franchises)[number]>(
  franchises.map((franchise) => [franchise.id, franchise]),
);

export const isFranchiseId = (value: string): value is FranchiseId => franchiseById.has(value as FranchiseId);
