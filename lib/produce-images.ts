// Produce image mapping — uses Unsplash photos (free, properly licensed)
// Format: produce name (lowercase) -> Unsplash photo URL

const PRODUCE_IMAGES: Record<string, string> = {
  // Vegetables
  "tomato": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80",
  "tomatoes": "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=800&q=80",
  "potato": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
  "potatoes": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
  "onion": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
  "onions": "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
  "spinach": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80",
  "palak": "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=800&q=80",
  "carrot": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80",
  "carrots": "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=800&q=80",
  "cabbage": "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=800&q=80",
  "cauliflower": "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=800&q=80",
  "broccoli": "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=800&q=80",
  "cucumber": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800&q=80",
  "cucumbers": "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=800&q=80",
  "pepper": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80",
  "peppers": "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=800&q=80",
  "chili": "https://images.unsplash.com/photo-1583506522440-b2639ef4c1d8?auto=format&fit=crop&w=800&q=80",
  "chillies": "https://images.unsplash.com/photo-1583506522440-b2639ef4c1d8?auto=format&fit=crop&w=800&q=80",

  // Fruits
  "mango": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80",
  "mangoes": "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80",
  "banana": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80",
  "bananas": "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=800&q=80",
  "apple": "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=800&q=80",
  "apples": "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?auto=format&fit=crop&w=800&q=80",
  "orange": "https://images.unsplash.com/photo-1599076480086-fd46f116eb8c?auto=format&fit=crop&w=800&q=80",
  "oranges": "https://images.unsplash.com/photo-1599076480086-fd46f116eb8c?auto=format&fit=crop&w=800&q=80",
  "grapes": "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80",
  "strawberry": "https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&w=800&q=80",
  "strawberries": "https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&w=800&q=80",
  "watermelon": "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&w=800&q=80",
  "pineapple": "https://images.unsplash.com/photo-1587883012610-e3df17d41270?auto=format&fit=crop&w=800&q=80",
  "pomegranate": "https://images.unsplash.com/photo-1580636521086-7b0c742dd567?auto=format&fit=crop&w=800&q=80",

  // Grains
  "rice": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
  "wheat": "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80",
  "corn": "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80",
  "maize": "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80",
  "lentil": "https://images.unsplash.com/photo-1770617475579-db217d1c6059?auto=format&fit=crop&w=800&q=80",
  "lentils": "https://images.unsplash.com/photo-1770617475579-db217d1c6059?auto=format&fit=crop&w=800&q=80",

  // Dairy
  "milk": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80",
  "cheese": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80",
  "butter": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=800&q=80",
  "yogurt": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
  "curd": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
  "paneer": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
};

// Category fallback images (when produce name doesn't match)
const CATEGORY_IMAGES: Record<string, string> = {
  "Vegetables": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
  "Fruits": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80",
  "Grains": "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80",
  "Dairy": "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=800&q=80",
};

// Generic fallback (if category doesn't match either)
const GENERIC_FALLBACK = "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80";

/**
 * Get the best image URL for a produce listing.
 * Priority:
 * 1. First image in imageUrls array (if farmer provided one)
 * 2. Mapping by produce name (lowercase, trimmed)
 * 3. Category fallback
 * 4. Generic fallback
 */
export function getProduceImageUrl(
  produceName: string,
  categoryName?: string | null,
  imageUrls?: string[]
): string {
  // 1. If farmer provided an image URL, use it
  if (imageUrls && imageUrls.length > 0 && imageUrls[0]) {
    return imageUrls[0];
  }

  // 2. Try mapping by name
  const normalized = produceName.toLowerCase().trim();
  if (PRODUCE_IMAGES[normalized]) {
    return PRODUCE_IMAGES[normalized];
  }

  // 3. Try partial match (e.g., "Cherry Tomatoes" contains "tomatoes")
  for (const key of Object.keys(PRODUCE_IMAGES)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return PRODUCE_IMAGES[key];
    }
  }

  // 4. Category fallback
  if (categoryName && CATEGORY_IMAGES[categoryName]) {
    return CATEGORY_IMAGES[categoryName];
  }

  // 5. Generic fallback
  return GENERIC_FALLBACK;
}
