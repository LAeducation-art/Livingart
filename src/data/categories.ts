export interface CategoryImage {
  id: string;
  src: string;
  alt: string;
}

export interface Category {
  slug: string;
  title: string;
  image: string;
  description: string;
  images: CategoryImage[];
}

const generatePlaceholders = (category: string, count: number): CategoryImage[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `${category}-${i + 1}`,
    src: `https://images.unsplash.com/photo-${getImageId(category, i)}?w=1200&q=90`,
    alt: `${category} artwork ${i + 1}`,
  }));

function getImageId(category: string, index: number): string {
  const imageMap: Record<string, string[]> = {
    "wall-art-graffiti": [
      "1578301978018-3005759f48f7",
      "1561059488-916d69792237",
      "1460661419-5b76e4b0f050",
      "1499781350-2e85070ab01f",
      "1499781350-2e85070ab01f",
      "1551913902-c04bfaf9e82d",
    ],
    portraits: [
      "1513364776144-60967b0f800f",
      "1507003211169-0a1dd7228f2d",
      "1494790108377-be9c29b29330",
      "1438761681033-6461ffad8d80",
      "1500648767791-00dcc994a43e",
      "1534528741775-53994a69daeb",
    ],
    "plein-air": [
      "1501472312651-726aeae3ca0b",
      "1470071459604-3b5ec3a7fe05",
      "1441974231531-c6227db76b6e",
      "1465056836666-e81008613442",
      "1500534623283-1a0ee89747e0",
      "1472214103451-9374bd1c798e",
    ],
    birds: [
      "1552083974-186346191183",
      "1444464666168-49d633b86797",
      "1470114716159-e389f8712861",
      "1452570053594-1b985d6ea890",
      "1474511320723-9a56873e38b3",
      "1522926193341-e9ffd686c60f",
    ],
    "urban-canvas": [
      "1578301978018-3005759f48f7",
      "1514539079130-387e3cfc033b",
      "1480714378408-67cf0d13bc1b",
      "1449824913935-59a10b8d2000",
      "1477959858617-67f85cf4f1df",
      "1519501025264-65ba15a82390",
    ],
    "cultural-fusion": [
      "1577083552431-6e5fd01988ec",
      "1518998053901-5348d3961a04",
      "1533669955142-6a73332af4db",
      "1504893524553-b855bce32c67",
      "1558618666-fcd25c85f82e",
      "1545987796-200677ee1011",
    ],
    "portrait-series": [
      "1531746020798-e6953c6e8e04",
      "1544005313-94ddf0286df2",
      "1521119989659-a83eee488004",
      "1506794778202-cad84cf45f1d",
      "1517841905240-472988babdf9",
      "1524504388940-b1c1722653e1",
    ],
    "landscape-dreams": [
      "1501472312651-726aeae3ca0b",
      "1506744038136-46273834b3fb",
      "1470252649378-9c29740c9fa8",
      "1433086966358-54859d0ed716",
      "1469474968028-56623f02e42e",
      "1464822759023-fed622ff2c3b",
    ],
    "abstract-motion": [
      "1547891654-e66ed7ebb968",
      "1541701494587-cb58502866ab",
      "1507908708918-778587c9e563",
      "1549317661-bd32c8ce0db2",
      "1550684376-efcbd6e3f031",
      "1604076913837-52ab5f15bcbc",
    ],
  };

  const ids = imageMap[category] || imageMap["abstract-motion"];
  return ids[index % ids.length];
}

export const categories: Category[] = [
  {
    slug: "wall-art-graffiti",
    title: "Wall Art / Graffiti",
    image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=800&q=80",
    description: "Bold expressions on urban walls",
    images: generatePlaceholders("wall-art-graffiti", 6),
  },
  {
    slug: "portraits",
    title: "Portraits",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
    description: "Capturing the human essence",
    images: generatePlaceholders("portraits", 6),
  },
  {
    slug: "plein-air",
    title: "Plein Air",
    image: "https://images.unsplash.com/photo-1501472312651-726aeae3ca0b?w=800&q=80",
    description: "Painting in the open air",
    images: generatePlaceholders("plein-air", 6),
  },
  {
    slug: "birds",
    title: "Birds",
    image: "https://images.unsplash.com/photo-1552083974-186346191183?w=800&q=80",
    description: "Nature's winged wonders",
    images: generatePlaceholders("birds", 6),
  },
  {
    slug: "urban-canvas",
    title: "Urban Canvas",
    image: "https://images.unsplash.com/photo-1514539079130-387e3cfc033b?w=800&q=80",
    description: "City as the canvas",
    images: generatePlaceholders("urban-canvas", 6),
  },
  {
    slug: "cultural-fusion",
    title: "Cultural Fusion",
    image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=800&q=80",
    description: "Where traditions meet modernity",
    images: generatePlaceholders("cultural-fusion", 6),
  },
  {
    slug: "portrait-series",
    title: "Portrait Series",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
    description: "An evolving study of faces",
    images: generatePlaceholders("portrait-series", 6),
  },
  {
    slug: "landscape-dreams",
    title: "Landscape Dreams",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80",
    description: "Dreamy vistas and horizons",
    images: generatePlaceholders("landscape-dreams", 6),
  },
  {
    slug: "abstract-motion",
    title: "Abstract Motion",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&q=80",
    description: "Movement captured in abstraction",
    images: generatePlaceholders("abstract-motion", 6),
  },
];
