const PRODUCTS = [
  {
    id: 1, name: "Tropical Floral Sundress", category: "dresses", price: 1299, originalPrice: 1899,
    rating: 4.5, reviews: 128, badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80",
    description: "A stunning tropical floral sundress crafted from breathable cotton, perfect for beach days and summer outings. The vibrant floral print and flowing silhouette make it a must-have for your summer wardrobe.",
    features: ["100% Breathable Cotton", "Machine Washable", "Available in 3 colors", "Side pockets", "Adjustable straps", "Knee-length cut"],
    colors: ["#FFD700", "#FF6B6B", "#98D8C8"], sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 2, name: "Breezy Linen Shirt", category: "shirts", price: 849, originalPrice: 1199,
    rating: 4.3, reviews: 89, badge: "New",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80",
    description: "A relaxed-fit linen shirt designed for hot summer days. Ultra-breathable and stylish, it pairs perfectly with shorts or chinos for a smart-casual summer look.",
    features: ["Pure Linen Fabric", "Relaxed Fit", "Wrinkle Resistant", "UPF 30+ Protection", "Button-down collar", "Quick Dry"],
    colors: ["#FFFFFF", "#F5DEB3", "#87CEEB"], sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 3, name: "Sunset Denim Shorts", category: "casuals", price: 699, originalPrice: 999,
    rating: 4.1, reviews: 67, badge: null,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=500&q=80",
    description: "Trendy denim shorts with a raw hem finish. Perfect for casual summer outings, beach parties, or just lounging in style.",
    features: ["Premium Denim", "Stretch Fit", "5-pocket design", "Raw hem finish", "Zip & button closure", "Regular rise"],
    colors: ["#4169E1", "#708090", "#F5DEB3"], sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 4, name: "Maxi Boho Dress", category: "dresses", price: 1599, originalPrice: 2199,
    rating: 4.7, reviews: 204, badge: "Trending",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80",
    description: "An elegant boho-style maxi dress with delicate embroidery details. Floor-length and flowy, this dress is perfect for summer festivals, evenings out, or beach walks.",
    features: ["Rayon & Cotton Blend", "Embroidered Details", "Floor-length", "Elastic waistband", "V-neckline", "Sleeveless"],
    colors: ["#FF6B35", "#9B59B6", "#1ABC9C"], sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 5, name: "Sporty Crop Top", category: "tops", price: 499, originalPrice: 799,
    rating: 4.0, reviews: 156, badge: null,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&q=80",
    description: "A versatile and sporty crop top that transitions effortlessly from gym to street. Made with moisture-wicking fabric to keep you cool all summer long.",
    features: ["Moisture-Wicking Fabric", "Stretch Material", "Racerback design", "Quick-dry", "Anti-odor technology", "Built-in shelf bra"],
    colors: ["#FF6B35", "#00B4D8", "#2ECC71"], sizes: ["XS","S","M","L"]
  },
  {
    id: 6, name: "Hawaiian Aloha Shirt", category: "shirts", price: 999, originalPrice: 1399,
    rating: 4.4, reviews: 93, badge: "Hot",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&q=80",
    description: "A vibrant Hawaiian aloha shirt with tropical print pattern. The perfect statement piece for beach parties, BBQs, and summer vacations.",
    features: ["Rayon Fabric", "All-over tropical print", "Camp collar", "Short sleeves", "Button-front", "Straight hem"],
    colors: ["#FF6B35", "#00B4D8", "#FFD700"], sizes: ["S","M","L","XL","XXL"]
  },
  {
    id: 7, name: "Palazzo Wide Pants", category: "casuals", price: 1099, originalPrice: 1599,
    rating: 4.6, reviews: 118, badge: "New",
    image: "https://images.unsplash.com/photo-1551163943-3f7386a14b9a?w=500&q=80",
    description: "Flowy wide-leg palazzo pants in lightweight georgette fabric. Effortlessly chic and comfortable, these pants work perfectly for both casual and semi-formal summer occasions.",
    features: ["Lightweight Georgette", "Wide-leg silhouette", "Elastic waistband", "Ankle-length", "Flowy drape", "Easy care"],
    colors: ["#F8BBD9", "#B2EBF2", "#FFECB3"], sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 8, name: "Beach Wrap Kimono", category: "casuals", price: 799, originalPrice: 1199,
    rating: 4.2, reviews: 74, badge: null,
    image: "https://images.unsplash.com/photo-1583846717393-dc2412c95ed7?w=500&q=80",
    description: "A lightweight beach wrap kimono with gorgeous printed patterns. Layer it over your swimsuit or wear it as a breezy cover-up for summer beach days.",
    features: ["Chiffon Fabric", "Open-front style", "Long length", "Printed pattern", "Versatile styling", "One size fits most"],
    colors: ["#FF6B35", "#9B59B6", "#1ABC9C"], sizes: ["One Size"]
  },
  {
    id: 9, name: "Summer Striped Tee", category: "tops", price: 449, originalPrice: 699,
    rating: 3.9, reviews: 201, badge: null,
    image: "https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=500&q=80",
    description: "A classic summer striped t-shirt in soft cotton jersey. Simple, comfortable, and endlessly versatile for everyday summer wear.",
    features: ["100% Cotton Jersey", "Classic crew neck", "Regular fit", "Stripe pattern", "Machine washable", "Pre-shrunk fabric"],
    colors: ["#FF6B35", "#00B4D8", "#FFD700"], sizes: ["XS","S","M","L","XL","XXL"]
  },
  {
    id: 10, name: "Ruffle Mini Skirt", category: "dresses", price: 899, originalPrice: 1299,
    rating: 4.5, reviews: 87, badge: "Trending",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&q=80",
    description: "A flirty ruffle-tiered mini skirt perfect for summer parties and casual outings. Pair with a simple top for a chic, effortless summer look.",
    features: ["Polyester Chiffon", "Tiered ruffle design", "Elastic waistband", "Mini length", "Flowy fit", "Hand wash recommended"],
    colors: ["#FF69B4", "#FFD700", "#98D8C8"], sizes: ["XS","S","M","L"]
  },
  {
    id: 11, name: "Linen Shorts Set", category: "casuals", price: 1499, originalPrice: 1999,
    rating: 4.8, reviews: 145, badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500&q=80",
    description: "A matching linen co-ord set featuring a cropped shirt and relaxed shorts. This coordinated summer set is perfect for brunch, shopping, or weekend getaways.",
    features: ["Premium Linen", "Co-ord set", "Coordinated design", "Relaxed fit", "Two-piece set", "Breathable fabric"],
    colors: ["#F5DEB3", "#87CEEB", "#98D8C8"], sizes: ["XS","S","M","L","XL"]
  },
  {
    id: 12, name: "Tie-Dye Casual Tee", category: "tops", price: 599, originalPrice: 899,
    rating: 4.1, reviews: 113, badge: "Hot",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&q=80",
    description: "A groovy tie-dye t-shirt bringing retro summer vibes. Handcrafted dyeing makes each piece unique. Perfect for festivals, casual hangouts, and summer adventures.",
    features: ["Soft Cotton", "Unique tie-dye pattern", "Oversized fit", "Each piece is unique", "Pre-washed", "Machine washable"],
    colors: ["#FF6B35", "#9B59B6", "#1ABC9C"], sizes: ["S","M","L","XL","XXL"]
  }
];

const REVIEWS = [
  { id: 1, productId: 1, user: "Priya M.", rating: 5, date: "2026-04-15", comment: "Absolutely love this dress! Perfect for summer beach trips. Quality is excellent.", avatar: "PM" },
  { id: 2, productId: 1, user: "Ananya S.", rating: 4, date: "2026-04-10", comment: "Beautiful floral print. Fits true to size. Would definitely buy again!", avatar: "AS" },
  { id: 3, productId: 2, user: "Rahul K.", rating: 4, date: "2026-04-20", comment: "Great linen shirt. Very breathable in the summer heat. Highly recommended.", avatar: "RK" },
  { id: 4, productId: 4, user: "Meera T.", rating: 5, date: "2026-04-05", comment: "The maxi dress is stunning! Got so many compliments at the festival.", avatar: "MT" },
  { id: 5, productId: 6, user: "Arjun P.", rating: 5, date: "2026-04-18", comment: "Perfect Hawaiian shirt for vacation. Very vibrant colors and great fabric!", avatar: "AP" }
];
