// Curated free-to-use photos used as catalog placeholder photography
// until the client supplies real product photos.

// Unsplash photo IDs (format: timestamp-hash → images.unsplash.com/photo-{id})
const unsplashIds: Record<string, string> = {
  "granite-headstone-1": "1774872160313-2e9727d59eb3",
  "granite-headstone-2": "1774872160309-0e8b9e388f05",
  "granite-headstone-3": "1774872160184-150e7f1fbcb6",
  "granite-headstone-4": "1774872160295-a2c5a5123ea2",
  "granite-headstone-5": "1776270126907-f2c11255ccec",
  "granite-headstone-6": "1779908783906-3e5ff06f6090",
  "granite-headstone-7": "1776270126832-8a9fc6562b80",
  "granite-headstone-8": "1776270126850-9b28a173d6c0",
  "granite-headstone-9": "1776272108986-e5ee597cc537",
  "cemetery-monument-1": "1734816833318-dcc0e661d08e",
  "cemetery-monument-2": "1675821423366-c1e4b48fa81d",
  "cemetery-monument-3": "1654866555003-4504470e4ba8",
  "cemetery-monument-4": "1596536502031-b640d652aae5",
  "cemetery-monument-5": "1596536502036-fe644130389d",
  "cemetery-monument-6": "1734816833253-597dd3f0c41c",
  "cemetery-monument-7": "1734816833230-e9d79c8ebb8b",
  "cemetery-monument-8": "1694705393673-17699aaa7c8d",
  "cemetery-monument-9": "1734816831998-c0f0fb4e9c90",
  "cemetery-monument-10": "1634187491854-d25fa92201d5",
  "cemetery-monument-11": "1720756118949-7ff200f3dc37",
  "cemetery-monument-12": "1697216011577-bb87bb3f041e",
  "cemetery-monument-13": "1654865751800-d0b6a4bf4781",
  "cemetery-monument-14": "1582560858822-71e2e9030afc",
  "cemetery-monument-15": "1583625468141-7cdc014238c3",
  "black-granite-texture-1": "1602475063211-3d98d60e3b1f",
  "black-granite-texture-2": "1529753253655-470be9a42781",
  "black-granite-texture-3": "1550053808-52a75a05955d",
  "black-granite-texture-4": "1635789146064-ffa7966c32e3",
  "black-granite-texture-5": "1566198602184-30a482db864a",
  "black-granite-texture-6": "1584403293325-756fc1786516",
  "black-granite-texture-7": "1526655805340-274e69922288",
  "black-granite-texture-8": "1747696766706-5485b39bf358",
  "black-granite-texture-9": "1776278515592-08b921859c20",
  "black-granite-texture-10": "1592551464508-b057af88682f",
  "marble-angel-1": "1663605392178-540bca77c2ba",
  "marble-angel-2": "1610633706070-fec011042351",
  "marble-angel-3": "1556658083-367f69a1d55a",
  "marble-angel-4": "1587930610005-cc8d7345170f",
  "marble-angel-5": "1622411529043-6bc294910162",
  "marble-angel-6": "1570451789368-b951cf5534f6",
  "granite-dark-1": "1659362549741-c32157cc71f4",
  "granite-dark-2": "1652305461546-bf0a76934433",
  "granite-dark-3": "1573156667488-5c0cec674762",
  "granite-dark-4": "1612476477553-ec93b571bfe4",
  "granite-dark-5": "1667841712928-6372a8bb1f3f",
  "granite-dark-6": "1733085097228-548654f926c1",
};

// Pexels photo IDs — numeric, url: images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg
const pexelsIds: Record<string, number> = {
  // Category hero photos
  "px-single":      6841226,  // granite tombstone with engraving, close-up
  "px-double":      33503477, // collection of gravestones
  "px-complex":     8607519,  // stone memorial monument exterior
  "px-military":    35566480, // stone cross/monument against sky
  "px-cremation":   6803635,  // carved epitaph on tombstone at night
  "px-landscaping": 8700692,  // cemetery with floral arrangements
  "px-art":         8877424,  // decorative cross detail on granite
  "px-children":    6769863,  // stone cross winter cemetery
  "px-premium":     34627344, // ornate close-up stone monument
  // Hero / backgrounds
  "px-hero-1":      8350474,  // dark marble/granite texture
  "px-hero-2":      937491,   // polished granite sphere monument
  "px-hero-3":      20707404, // hand on granite tombstone, moody vertical

  // Product catalog pools (per category, cycled across products)
  "px-single-1":      6841226,
  "px-single-2":      6841692,
  "px-single-3":      6841381,
  "px-single-4":      6841258,
  "px-single-5":      6494473,
  "px-single-6":      6841579,
  "px-double-1":      33503477,
  "px-double-2":      6841641,
  "px-complex-1":     8865414,
  "px-complex-2":     12551950,
  "px-military-1":    16308745,
  "px-military-2":    6841684,
  "px-cremation-1":   6803635,
  "px-cremation-2":   8986949,
  "px-landscaping-1": 8700692,
  "px-landscaping-2": 6769818,
  "px-art-1":         13626848,
  "px-art-2":         28540409,
  "px-children-1":    6769863,
  "px-children-2":    6841347,
  "px-premium-1":     34627344,
  "px-premium-2":     937491,

  // Real stone material textures for the "materials" home section
  "px-mat-grey":      11255146,
  "px-mat-red":       5506212,
  "px-mat-white":     3847494,
};

export const imageKeys = Object.keys(unsplashIds);

export function img(key: string, width = 1200, height = 1200, quality = 80): string {
  // Pexels key
  if (key.startsWith("px-")) {
    const id = pexelsIds[key];
    if (id) return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}&h=${height}&fit=crop`;
  }
  // Unsplash key
  const id = unsplashIds[key] ?? unsplashIds["granite-headstone-1"];
  return `https://images.unsplash.com/photo-${id}?w=${width}&h=${height}&fit=crop&q=${quality}&auto=format`;
}

export function pickImage(seed: number) {
  return imageKeys[seed % imageKeys.length];
}
