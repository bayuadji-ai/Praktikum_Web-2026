// Gambar header dari CDN Steam: https://cdn.akamai.steamstatic.com/steam/apps/<APPID>/header.jpg
const steam = (appId) =>
  `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`;

const dataAwal = [
  {
    id: 1,
    judul: "Valorant",
    genre: "Shooter",
    platform: "PC",
    status: "Dimainkan",
    rating: 8,
    gambar: null,
  },
  {
    id: 2,
    judul: "Hollow Knight",
    genre: "Metroidvania",
    platform: "PC",
    status: "Tamat",
    rating: 10,
    gambar: steam(367520),
  },
  {
    id: 3,
    judul: "Elden Ring",
    genre: "Action RPG",
    platform: "Konsol",
    status: "Wishlist",
    rating: null,
    gambar: steam(1245620),
  },
  {
    id: 4,
    judul: "Stardew Valley",
    genre: "Simulasi",
    platform: "PC",
    status: "Tamat",
    rating: 9,
    gambar: steam(413150),
  },
  {
    id: 5,
    judul: "Hades",
    genre: "Roguelike",
    platform: "PC",
    status: "Dimainkan",
    rating: 9,
    gambar: steam(1145360),
  },
  {
    id: 6,
    judul: "Baldur's Gate 3",
    genre: "RPG",
    platform: "PC",
    status: "Wishlist",
    rating: null,
    gambar: steam(1086940),
  },
  {
    id: 7,
    judul: "Apex Legends",
    genre: "Battle Royale",
    platform: "PC",
    status: "Dimainkan",
    rating: 7,
    gambar: steam(1172470),
  },
  {
    id: 8,
    judul: "Mobile Legends",
    genre: "MOBA",
    platform: "Mobile",
    status: "Dimainkan",
    rating: 6,
    gambar: null,
  },
];

export const PLATFORM = ["PC", "Mobile", "Konsol"];
export const STATUS = ["Wishlist", "Dimainkan", "Tamat"];

if (!globalThis.koleksiStore) {
  globalThis.koleksiStore = [...dataAwal];
}

export function getSemuaGame() {
  return globalThis.koleksiStore;
}

export function setSemuaGame(daftarBaru) {
  globalThis.koleksiStore = daftarBaru;
}
