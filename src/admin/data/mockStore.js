/**
 * Mock data store for admin panel development.
 * Pre-populated with complete catalog of 312 products and 11 categories.
 */

export const mockData = {
  categories: [
  {
    "id": "rings",
    "name": "Rings",
    "slug": "rings",
    "description": "Exquisite handcrafted rings by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 5
  },
  {
    "id": "necklaces",
    "name": "Necklaces",
    "slug": "necklaces",
    "description": "Exquisite handcrafted necklaces by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 1
  },
  {
    "id": "earrings",
    "name": "Earrings",
    "slug": "earrings",
    "description": "Exquisite handcrafted earrings by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 0
  },
  {
    "id": "bracelets",
    "name": "Bracelets & Bangles",
    "slug": "bracelets",
    "description": "Exquisite handcrafted bracelets & bangles by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1611591475824-340801a23864?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 0
  },
  {
    "id": "sets",
    "name": "Bridal & Gift Sets",
    "slug": "sets",
    "description": "Exquisite handcrafted bridal & gift sets by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 1
  },
  {
    "id": "bangles",
    "name": "Bangles",
    "slug": "bangles",
    "description": "Exquisite handcrafted bangles by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 3
  },
  {
    "id": "anklets",
    "name": "Anklets",
    "slug": "anklets",
    "description": "Exquisite handcrafted anklets by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1611591475824-340801a23864?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 0
  },
  {
    "id": "pendants",
    "name": "Pendants",
    "slug": "pendants",
    "description": "Exquisite handcrafted pendants by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 0
  },
  {
    "id": "bridal-sets",
    "name": "Bridal Sets",
    "slug": "bridal-sets",
    "description": "Exquisite handcrafted bridal sets by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 0
  },
  {
    "id": "maang-tikka",
    "name": "Maang Tikka",
    "slug": "maang-tikka",
    "description": "Exquisite handcrafted maang tikka by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 0
  },
  {
    "id": "chains",
    "name": "Chains",
    "slug": "chains",
    "description": "Exquisite handcrafted chains by Minha Jewellers.",
    "imageUrl": "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?q=80&w=900&auto=format&fit=crop",
    "active": true,
    "productCount": 0
  }
],

  products: [
  {
    "id": "mj-001",
    "name": "Midnight Blue & Pearl-Accent Gold-Tone Kangan Pair (Set of 2)",
    "slug": "midnight-blue-pearl-kangan-pair",
    "sku": "MJ-001",
    "category": "bangles",
    "categoryName": "Bangles",
    "description": "Deep navy-blue stones take centre stage in this matching pair of gold-tone kangans. Each bangle alternates intricate openwork settings with delicate pearl-like borders, creating a classic look for weddings, Eid and festive occasions. Wear both together for a statement, or style one on each wrist with your favourite saree, lehenga or formal suit.",
    "price": 1499,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/midnight-blue-pearl-kangan-pair.jpeg",
    "images": [
      "/images/products/midnight-blue-pearl-kangan-pair.jpeg"
    ]
  },
  {
    "id": "mj-002",
    "name": "Emerald-Green Stone & Pearl-Border Antique Gold-Tone Kangan Pair (Set of 2)",
    "slug": "emerald-green-pearl-border-kangan-pair",
    "sku": "MJ-002",
    "category": "bangles",
    "categoryName": "Bangles",
    "description": "Round deep-green stones sit at the centre of this matching pair of kangans, each framed by a halo of pearl-style beads. Alternating settings with champagne-toned stones add depth to the antique gold-tone finish, giving a rich, traditional look for weddings, Eid and festive gatherings. Wear both together as a stack, or style one on each wrist with sarees, lehengas and formal suits.",
    "price": 1499,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/emerald-green-pearl-border-kangan-pair.jpeg",
    "images": [
      "/images/products/emerald-green-pearl-border-kangan-pair.jpeg"
    ]
  },
  {
    "id": "mj-003",
    "name": "Antique Gold-Tone Floral Kangan Set with Pearl-Style Beads (2 Pieces)",
    "slug": "antique-gold-floral-kangan-set",
    "sku": "MJ-003",
    "category": "bangles",
    "categoryName": "Bangles",
    "description": "This matching pair of kangans features an antique gold-tone finish, delicate floral accents and square-cut champagne-coloured stones framed by pearl-style beads. Wear both together as a stack or style one on each wrist. The floral detailing pairs beautifully with sarees, lehengas and festive suits.",
    "price": 1499,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/antique-gold-floral-kangan-set.jpeg",
    "images": [
      "/images/products/antique-gold-floral-kangan-set.jpeg"
    ]
  },
  {
    "id": "mj-004",
    "name": "Silver-Tone Floral Pendant & Stud Earrings Set",
    "slug": "silver-floral-pendant-stud-set",
    "sku": "MJ-004",
    "category": "sets",
    "categoryName": "Bridal & Gift Sets",
    "description": "This matching jewellery set pairs a flower-shaped pendant with floral stud earrings. Clear, petal-shaped stones surround a deep burgundy centre on each piece, adding a touch of sparkle to the silver-tone design. Wear them together with a saree, formal suit, or evening dress for a coordinated look.",
    "price": 1299,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Cubic Zirconia",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/silver-floral-pendant-stud-set.jpeg",
    "images": [
      "/images/products/silver-floral-pendant-stud-set.jpeg"
    ]
  },
  {
    "id": "mj-005",
    "name": "Gold-Tone Floral Circle Pendant Necklace",
    "slug": "gold-floral-circle-pendant-necklace",
    "sku": "MJ-005",
    "category": "necklaces",
    "categoryName": "Necklaces",
    "description": "A fine gold-tone chain carries a sparkling open circle of clear stones, finished with a small tulip-style flower accent. Light and graceful, it is easy to wear every day and elegant enough for festive and formal outfits. Wear it on its own or layer it with other delicate chains.",
    "price": 1199,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-floral-circle-pendant-necklace.jpeg",
    "images": [
      "/images/products/gold-floral-circle-pendant-necklace.jpeg"
    ]
  },
  {
    "id": "mj-006",
    "name": "Oval Pearl-Style Ring",
    "slug": "oval-pearl-style-ring",
    "sku": "MJ-006",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A softly rounded oval centre with an ivory sheen gives this ring a classic look. Wear it on its own for a subtle touch of shine or pair it with slim bands.",
    "price": 599,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/oval-pearl-style-ring.jpeg",
    "images": [
      "/images/products/oval-pearl-style-ring.jpeg"
    ]
  },
  {
    "id": "mj-007",
    "name": "Gold-Tone Ring with a Pearlescent Centre",
    "slug": "gold-tone-pearlescent-centre-ring",
    "sku": "MJ-007",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A luminous ivory centre with softly scalloped edges sits in a polished gold-tone frame. The split band adds an airy detail to the sculptural design. Wear it on its own as a statement piece or pair it with simple gold-tone bands.",
    "price": 599,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-pearlescent-centre-ring.jpeg",
    "images": [
      "/images/products/gold-tone-pearlescent-centre-ring.jpeg"
    ]
  },
  {
    "id": "mj-008",
    "name": "Organic-Shape Pearl-Style Ring",
    "slug": "organic-shape-pearl-style-ring",
    "sku": "MJ-008",
    "category": "rings",
    "categoryName": "Rings",
    "description": "An irregular outline and softly luminous surface give this ring its distinctive look. Pair it with simple jewellery to let the flowing shape stand out.",
    "price": 599,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/organic-shape-pearl-style-ring.jpeg",
    "images": [
      "/images/products/organic-shape-pearl-style-ring.jpeg"
    ]
  },
  {
    "id": "mj-009",
    "name": "Ripple-Frame Pearl-Style Ring",
    "slug": "ripple-frame-pearl-style-ring",
    "sku": "MJ-009",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A softly uneven, luminous pearl-style centre sits within rippling layers of polished gold-tone lines, giving this ring a sculpted, hand-formed look. Wear it on its own as a statement piece with simple outfits.",
    "price": 599,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/ripple-frame-pearl-style-ring.jpeg",
    "images": [
      "/images/products/ripple-frame-pearl-style-ring.jpeg"
    ]
  },
  {
    "id": "mj-010",
    "name": "Pearl-Style Heart Ring",
    "slug": "pearl-style-heart-ring",
    "sku": "MJ-010",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A softly shaped heart with an ivory-pink sheen is outlined by fine, layered gold-tone lines. A sweet yet polished design to wear on its own or stack with slim bands.",
    "price": 599,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pearl-style-heart-ring.jpeg",
    "images": [
      "/images/products/pearl-style-heart-ring.jpeg"
    ]
  }
],

  orders: [],

  customers: [],

  reviews: [],

  coupons: [],

  messages: [],

  subscribers: [],

  team: [
    {
      id: 'team-01',
      name: 'Admin User',
      email: 'minhajewellers@gmail.com',
      role: 'Super Admin',
      status: 'active',
      joinedDate: '2026-01-01',
    },
  ],
};
