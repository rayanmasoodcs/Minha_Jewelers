/**
 * Mock data store for admin panel development.
 * Pre-populated with complete catalog of 43 products and 12 categories.
 */

export const mockData = {
  categories: [
  {
    "id": "rings",
    "name": "Rings",
    "slug": "rings",
    "description": "Exquisite handcrafted rings by Minha Jewellers.",
    "imageUrl": "/images/products/gold-tone-pearlescent-centre-ring.jpeg",
    "active": true,
    "productCount": 12
  },
  {
    "id": "necklaces",
    "name": "Necklaces",
    "slug": "necklaces",
    "description": "Exquisite handcrafted necklaces by Minha Jewellers.",
    "imageUrl": "/images/products/gold-floral-circle-pendant-necklace.jpeg",
    "active": true,
    "productCount": 3
  },
  {
    "id": "earrings",
    "name": "Earrings",
    "slug": "earrings",
    "description": "Exquisite handcrafted earrings by Minha Jewellers.",
    "imageUrl": "/images/products/emerald-green-flower-stud-earrings.jpeg",
    "active": true,
    "productCount": 18
  },
  {
    "id": "bracelets",
    "name": "Bracelets & Bangles",
    "slug": "bracelets",
    "description": "Exquisite handcrafted bracelets & bangles by Minha Jewellers.",
    "imageUrl": "/images/products/emerald-green-pearl-border-kangan-pair.jpeg",
    "active": true,
    "productCount": 1
  },
  {
    "id": "sets",
    "name": "Bridal & Gift Sets",
    "slug": "sets",
    "description": "Exquisite handcrafted bridal & gift sets by Minha Jewellers.",
    "imageUrl": "/images/products/silver-floral-pendant-stud-set.jpeg",
    "active": true,
    "productCount": 3
  },
  {
    "id": "bangles",
    "name": "Bangles",
    "slug": "bangles",
    "description": "Exquisite handcrafted bangles by Minha Jewellers.",
    "imageUrl": "/images/products/midnight-blue-pearl-kangan-pair.jpeg",
    "active": true,
    "productCount": 5
  },
  {
    "id": "anklets",
    "name": "Anklets",
    "slug": "anklets",
    "description": "Exquisite handcrafted anklets by Minha Jewellers.",
    "imageUrl": "/images/products/antique-gold-floral-kangan-set.jpeg",
    "active": true,
    "productCount": 0
  },
  {
    "id": "pendants",
    "name": "Pendants",
    "slug": "pendants",
    "description": "Exquisite handcrafted pendants by Minha Jewellers.",
    "imageUrl": "/images/products/gold-floral-circle-pendant-necklace.jpeg",
    "active": true,
    "productCount": 0
  },
  {
    "id": "bridal-sets",
    "name": "Bridal Sets",
    "slug": "bridal-sets",
    "description": "Exquisite handcrafted bridal sets by Minha Jewellers.",
    "imageUrl": "/images/products/antique-gold-floral-kangan-set.jpeg",
    "active": true,
    "productCount": 0
  },
  {
    "id": "maang-tikka",
    "name": "Maang Tikka",
    "slug": "maang-tikka",
    "description": "Exquisite handcrafted maang tikka by Minha Jewellers.",
    "imageUrl": "/images/products/clear-crystal-flower-stud-earrings.jpeg",
    "active": true,
    "productCount": 0
  },
  {
    "id": "chains",
    "name": "Chains",
    "slug": "chains",
    "description": "Exquisite handcrafted chains by Minha Jewellers.",
    "imageUrl": "/images/products/gold-floral-circle-pendant-necklace.jpeg",
    "active": true,
    "productCount": 0
  },
  {
    "id": "watches",
    "name": "Watches",
    "slug": "watches",
    "description": "Exquisite handcrafted watches by Minha Jewellers.",
    "imageUrl": "/images/products/gold-tone-mesh-strap-oval-watch.jpeg",
    "active": true,
    "productCount": 1
  }
],

  products: [
  {
    "id": "mj-019",
    "name": "Gold-Tone Pearl-Chain Jhumka Earrings",
    "slug": "pearl-chain-gold-tone-jhumka-earrings",
    "sku": "MJ-019",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Intricate openwork domes in a gold-tone finish hang from a long chain of pearl-style beads, finished with a fringe of tiny pearl-style drops. The extra length adds graceful movement, making these a lovely choice for weddings, Eid and festive occasions. Pair them with sarees, lehengas and formal suits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pearl-chain-gold-tone-jhumka-earrings.jpeg",
    "images": [
      "/images/products/pearl-chain-gold-tone-jhumka-earrings.jpeg",
      "/images/products/pearl-chain-gold-tone-jhumka-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-020",
    "name": "Silver-Tone Green Clover Pendant & Stud Earrings Set",
    "slug": "green-clover-pendant-and-stud-set",
    "sku": "MJ-020",
    "category": "sets",
    "categoryName": "Bridal & Gift Sets",
    "description": "This matching set pairs a four-petal clover pendant on a fine silver-tone box chain with square-shaped stud earrings. Green pear-shaped stones sit around a sparkling clear centre, framed by a border of tiny clear stones. Wear it together for a coordinated look with formal suits, sarees or evening dresses.",
    "price": 1319,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/green-clover-pendant-and-stud-set.jpeg",
    "images": [
      "/images/products/green-clover-pendant-and-stud-set.jpeg",
      "/images/products/green-clover-pendant-and-stud-set-2.jpeg",
      "/images/products/green-clover-pendant-and-stud-set-studio.jpeg"
    ]
  },
  {
    "id": "mj-021",
    "name": "Gold-Tone Mesh Strap Watch with Oval Black Dial",
    "slug": "gold-tone-mesh-strap-oval-watch",
    "sku": "MJ-021",
    "category": "watches",
    "categoryName": "Watches",
    "description": "A slim gold-tone mesh strap leads to an oval black dial with white Roman numerals, set in a finely textured gold-tone bezel. A sleek, vintage-inspired piece that works with both everyday and festive outfits.",
    "price": 919,
    "compareAtPrice": null,
    "material": "Gold-Tone Mesh Strap, Stainless Steel Case",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-mesh-strap-oval-watch.jpeg",
    "images": [
      "/images/products/gold-tone-mesh-strap-oval-watch.jpeg",
      "/images/products/gold-tone-mesh-strap-oval-watch-2.jpeg",
      "/images/products/gold-tone-mesh-strap-oval-watch-studio.jpeg"
    ]
  },
  {
    "id": "mj-022",
    "name": "Silver-Tone Black Stone Huggie Drop Earrings",
    "slug": "black-stone-baguette-huggie-drop-earrings",
    "sku": "MJ-022",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "A rectangular black stone is framed by baguette-cut clear stones, dropping from a hinged huggie hoop set with tiny clear stones. Bold and elegant, they suit evening wear, formal suits and festive occasions.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/black-stone-baguette-huggie-drop-earrings.jpeg",
    "images": [
      "/images/products/black-stone-baguette-huggie-drop-earrings.jpeg",
      "/images/products/black-stone-baguette-huggie-drop-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-023",
    "name": "Gold-Tone Green Stone Huggie Drop Earrings",
    "slug": "green-stone-gold-tone-huggie-drop-earrings",
    "sku": "MJ-023",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "A rectangular deep green stone is surrounded by baguette-cut clear stones, hanging from a gold-tone huggie hoop lined with tiny clear stones. A rich, classic pair for sarees, festive suits and evening outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Crystal Stones",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/green-stone-gold-tone-huggie-drop-earrings.jpeg",
    "images": [
      "/images/products/green-stone-gold-tone-huggie-drop-earrings.jpeg",
      "/images/products/green-stone-gold-tone-huggie-drop-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-024",
    "name": "Silver-Tone Soft Pink Stone Huggie Drop Earrings",
    "slug": "pink-stone-baguette-huggie-drop-earrings",
    "sku": "MJ-024",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "A rectangular soft pink stone is framed by baguette-cut clear stones, dropping from a silver-tone huggie hoop set with tiny clear stones. A delicate, feminine pair that pairs well with pastel and formal outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pink-stone-baguette-huggie-drop-earrings.jpeg",
    "images": [
      "/images/products/pink-stone-baguette-huggie-drop-earrings.jpeg",
      "/images/products/pink-stone-baguette-huggie-drop-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-025",
    "name": "Silver-Tone Lilac Flower Drop Earrings",
    "slug": "lilac-flower-drop-earrings",
    "sku": "MJ-025",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Petal-shaped lilac stones radiate around a sparkling centre, surrounded by a scalloped halo of tiny clear stones. They hang from a fish-hook style top set with clear stones. A graceful statement pair for weddings and festive occasions.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/lilac-flower-drop-earrings.jpeg",
    "images": [
      "/images/products/lilac-flower-drop-earrings.jpeg",
      "/images/products/lilac-flower-drop-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-026",
    "name": "Soft Pink Flower Drop Earrings",
    "slug": "soft-pink-flower-drop-earrings",
    "sku": "MJ-026",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Petal-shaped soft pink stones surround a sparkling centre, framed by a scalloped halo of tiny clear stones. They hang from a fish-hook style top set with clear stones. A romantic pair that suits sarees, lehengas and formal suits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/soft-pink-flower-drop-earrings.jpeg",
    "images": [
      "/images/products/soft-pink-flower-drop-earrings.jpeg"
    ]
  },
  {
    "id": "mj-027",
    "name": "Silver-Tone Mint-Green Flower Drop Earrings",
    "slug": "mint-green-flower-drop-earrings",
    "sku": "MJ-027",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Petal-shaped mint-green stones fan out around a sparkling centre, framed by a scalloped halo of tiny clear stones. They hang from a fish-hook style top set with clear stones. A fresh, eye-catching pair for festive and formal wear.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/mint-green-flower-drop-earrings.jpeg",
    "images": [
      "/images/products/mint-green-flower-drop-earrings.jpeg",
      "/images/products/mint-green-flower-drop-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-028",
    "name": "Silver-Tone Blue Teardrop & Crystal Flower Earrings",
    "slug": "blue-teardrop-crystal-flower-earrings",
    "sku": "MJ-028",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "A sparkling clear-stone flower stud tops a deep blue teardrop stone, framed by a halo of tiny clear stones. Elegant and eye-catching, they are made for weddings, parties and evening wear.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/blue-teardrop-crystal-flower-earrings.jpeg",
    "images": [
      "/images/products/blue-teardrop-crystal-flower-earrings.jpeg",
      "/images/products/blue-teardrop-crystal-flower-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-029",
    "name": "Silver-Tone Amber Flower Stud Earrings",
    "slug": "amber-flower-stud-earrings",
    "sku": "MJ-029",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Warm amber petal-shaped stones surround a bright clear centre stone, with small clear accents and a delicate beaded border. The rich colour suits sarees, festive suits and Eid outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/amber-flower-stud-earrings.jpeg",
    "images": [
      "/images/products/amber-flower-stud-earrings.jpeg",
      "/images/products/amber-flower-stud-earrings-2.jpeg",
      "/images/products/amber-flower-stud-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-030",
    "name": "Gold-Tone Champagne Flower Stud Earrings",
    "slug": "champagne-gold-flower-stud-earrings",
    "sku": "MJ-030",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Layers of champagne-coloured petal-shaped stones form a full flower in a warm gold-tone setting, with a sparkling centre and fine beaded edge. A soft, glowing stud for everyday and festive wear.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Crystal Stones",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/champagne-gold-flower-stud-earrings.jpeg",
    "images": [
      "/images/products/champagne-gold-flower-stud-earrings.jpeg",
      "/images/products/champagne-gold-flower-stud-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-031",
    "name": "Silver-Tone Green Flower Stud Earrings",
    "slug": "green-flower-stud-earrings",
    "sku": "MJ-031",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Deep green petal-shaped stones are arranged in layers around a sparkling centre, with soft accent stones between the petals and a fine beaded edge. A compact stud that adds a rich pop of colour to formal and festive outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/green-flower-stud-earrings.jpeg",
    "images": [
      "/images/products/green-flower-stud-earrings.jpeg",
      "/images/products/green-flower-stud-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-011",
    "name": "Silver-Tone Emerald-Green Flower Stud Earrings",
    "slug": "emerald-green-flower-stud-earrings",
    "sku": "MJ-011",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Deep green petal-shaped stones are arranged in layers around a sparkling clear centre stone, with small clear accents between the petals and a fine beaded edge. A compact, elegant stud that adds a rich pop of colour to sarees, formal suits and evening outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/emerald-green-flower-stud-earrings.jpeg",
    "images": [
      "/images/products/emerald-green-flower-stud-earrings.jpeg"
    ]
  },
  {
    "id": "mj-012",
    "name": "Silver-Tone PavÃ© Star Stud Earrings with Pink Centre",
    "slug": "pink-centre-pave-star-stud-earrings",
    "sku": "MJ-012",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Softly rounded star-shaped studs are set with rows of tiny clear stones, with a small cluster of fuchsia-pink stones at the centre of each. Playful yet polished, they are easy to wear every day and sparkle just as well with festive outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pink-centre-pave-star-stud-earrings.jpeg",
    "images": [
      "/images/products/pink-centre-pave-star-stud-earrings.jpeg",
      "/images/products/pink-centre-pave-star-stud-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-013",
    "name": "Silver-Tone Amber & Clear Stone Flower Stud Earrings",
    "slug": "amber-clear-stone-flower-stud-earrings",
    "sku": "MJ-013",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Warm amber-brown petal-shaped stones surround a bright clear centre stone, finished with small clear accents and a delicate beaded border. The rich colour pairs beautifully with sarees, festive suits and Eid outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/amber-clear-stone-flower-stud-earrings.jpeg",
    "images": [
      "/images/products/amber-clear-stone-flower-stud-earrings.jpeg"
    ]
  },
  {
    "id": "mj-014",
    "name": "Silver-Tone Clear Crystal Flower Stud Earrings",
    "slug": "clear-crystal-flower-stud-earrings",
    "sku": "MJ-014",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Layers of clear, petal-shaped stones form a full, sparkling flower, with round accent stones and a fine beaded edge around the outside. A classic statement stud for weddings, parties and formal occasions.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/clear-crystal-flower-stud-earrings.jpeg",
    "images": [
      "/images/products/clear-crystal-flower-stud-earrings.jpeg",
      "/images/products/clear-crystal-flower-stud-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-015",
    "name": "Silver-Tone PavÃ© Star Stud Earrings with Black Centre",
    "slug": "black-centre-pave-star-stud-earrings",
    "sku": "MJ-015",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Softly rounded star-shaped studs are covered in tiny clear stones, with a small cluster of black stones at the centre of each for a bold contrast. A versatile pair that works with both everyday looks and evening wear.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Crystal Stones",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/black-centre-pave-star-stud-earrings.jpeg",
    "images": [
      "/images/products/black-centre-pave-star-stud-earrings.jpeg",
      "/images/products/black-centre-pave-star-stud-earrings-studio.jpeg"
    ]
  },
  {
    "id": "mj-016",
    "name": "Gold-Tone Pearl-Style Ring with Textured Border",
    "slug": "gold-tone-textured-border-pearl-style-ring",
    "sku": "MJ-016",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A large, softly irregular pearl-style centre with a creamy ivory sheen is framed by a fine textured gold-tone border, with a small gold bead detail on the side. Wear it on its own as a statement piece with sarees, lehengas or simple formal outfits.",
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-textured-border-pearl-style-ring.jpeg",
    "images": [
      "/images/products/gold-tone-textured-border-pearl-style-ring.jpeg",
      "/images/products/gold-tone-textured-border-pearl-style-ring-studio.jpeg"
    ]
  },
  {
    "id": "mj-017",
    "name": "Gold-Tone Wavy-Frame Pearl-Style Ring",
    "slug": "gold-tone-wavy-frame-pearl-style-ring",
    "sku": "MJ-017",
    "category": "rings",
    "categoryName": "Rings",
    "description": "An elongated, rounded-rectangle pearl-style centre sits in a softly wavy gold-tone frame, with a split band for an airy, sculptural finish. A bold, modern ring that stands out on its own or with simple gold-tone jewellery.",
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-wavy-frame-pearl-style-ring.jpeg",
    "images": [
      "/images/products/gold-tone-wavy-frame-pearl-style-ring.jpeg",
      "/images/products/gold-tone-wavy-frame-pearl-style-ring-studio.jpeg"
    ]
  },
  {
    "id": "mj-018",
    "name": "Gold-Tone Pearl-Style Ring with Accent Stone",
    "slug": "pearl-style-ring-with-accent-stone",
    "sku": "MJ-018",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A softly shaped, cloud-like pearl-style centre is held in a flowing gold-tone setting, with a small sparkling clear stone set just above it. A delicate, modern ring for everyday wear or for adding a subtle touch of shine to festive outfits.",
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pearl-style-ring-with-accent-stone.jpeg",
    "images": [
      "/images/products/pearl-style-ring-with-accent-stone.jpeg",
      "/images/products/pearl-style-ring-with-accent-stone-studio.jpeg"
    ]
  },
  {
    "id": "mj-001",
    "name": "Midnight Blue & Pearl-Accent Gold-Tone Kangan Pair (Set of 2)",
    "slug": "midnight-blue-pearl-kangan-pair",
    "sku": "MJ-001",
    "category": "bangles",
    "categoryName": "Bangles",
    "description": "Deep navy-blue stones take centre stage in this matching pair of gold-tone kangans. Each bangle alternates intricate openwork settings with delicate pearl-like borders, creating a classic look for weddings, Eid and festive occasions. Wear both together for a statement, or style one on each wrist with your favourite saree, lehenga or formal suit.",
    "price": 1919,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/midnight-blue-pearl-kangan-pair.jpeg",
    "images": [
      "/images/products/midnight-blue-pearl-kangan-pair.jpeg",
      "/images/products/midnight-blue-pearl-kangan-pair-studio.jpeg"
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
    "price": 1919,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/emerald-green-pearl-border-kangan-pair.jpeg",
    "images": [
      "/images/products/emerald-green-pearl-border-kangan-pair.jpeg",
      "/images/products/emerald-green-pearl-border-kangan-pair-studio.jpeg"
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
    "price": 1919,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/antique-gold-floral-kangan-set.jpeg",
    "images": [
      "/images/products/antique-gold-floral-kangan-set.jpeg",
      "/images/products/antique-gold-floral-kangan-set-studio.jpeg"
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
    "price": 1719,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Cubic Zirconia",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/silver-floral-pendant-stud-set.jpeg",
    "images": [
      "/images/products/silver-floral-pendant-stud-set.jpeg",
      "/images/products/silver-floral-pendant-stud-set-studio.jpeg"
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
    "price": 1619,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-floral-circle-pendant-necklace.jpeg",
    "images": [
      "/images/products/gold-floral-circle-pendant-necklace.jpeg",
      "/images/products/gold-floral-circle-pendant-necklace-studio.jpeg"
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
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/oval-pearl-style-ring.jpeg",
    "images": [
      "/images/products/oval-pearl-style-ring.jpeg",
      "/images/products/oval-pearl-style-ring-studio.jpeg"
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
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-pearlescent-centre-ring.jpeg",
    "images": [
      "/images/products/gold-tone-pearlescent-centre-ring.jpeg",
      "/images/products/gold-tone-pearlescent-centre-ring-studio.jpeg"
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
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/organic-shape-pearl-style-ring.jpeg",
    "images": [
      "/images/products/organic-shape-pearl-style-ring.jpeg",
      "/images/products/organic-shape-pearl-style-ring-studio.jpeg"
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
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/ripple-frame-pearl-style-ring.jpeg",
    "images": [
      "/images/products/ripple-frame-pearl-style-ring.jpeg",
      "/images/products/ripple-frame-pearl-style-ring-studio.jpeg"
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
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pearl-style-heart-ring.jpeg",
    "images": [
      "/images/products/pearl-style-heart-ring.jpeg",
      "/images/products/pearl-style-heart-ring-studio.jpeg"
    ]
  },
  {
    "id": "mj-032",
    "name": "Gold-Tone Green Teardrop & Crystal Flower Earrings",
    "slug": "green-teardrop-crystal-flower-gold-tone-earrings",
    "sku": "MJ-032",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "A five-petal flower set with clear stones sits at the top, holding a pear-shaped green stone framed by a halo of tiny clear stones. The warm gold-tone finish makes these a rich choice for weddings, Eid and festive outfits.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Cubic Zirconia",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/green-teardrop-crystal-flower-gold-tone-earrings.jpeg",
    "images": [
      "/images/products/green-teardrop-crystal-flower-gold-tone-earrings.jpeg"
    ]
  },
  {
    "id": "mj-033",
    "name": "Silver-Tone PavÃ© Star Stud Earrings with Green Centre",
    "slug": "green-centre-pave-star-stud-earrings",
    "sku": "MJ-033",
    "category": "earrings",
    "categoryName": "Earrings",
    "description": "Softly rounded star studs covered in sparkling clear stones, with a small cluster of green stones at the centre. Easy to wear every day and a sweet gift.",
    "price": 1219,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Cubic Zirconia",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/green-centre-pave-star-stud-earrings.jpeg",
    "images": [
      "/images/products/green-centre-pave-star-stud-earrings.jpeg"
    ]
  },
  {
    "id": "mj-034",
    "name": "Silver-Tone White Clover Pendant & Stud Earrings Set",
    "slug": "white-clover-pendant-and-stud-set",
    "sku": "MJ-034",
    "category": "sets",
    "categoryName": "Bridal & Gift Sets",
    "description": "A four-petal clover pendant on a fine silver-tone box chain, paired with matching clover studs. Soft white pear-shaped stones are framed by a border of tiny clear stones for a clean, elegant sparkle.",
    "price": 1319,
    "compareAtPrice": null,
    "material": "Silver-Tone Plated Alloy, Cubic Zirconia",
    "finish": "Silver-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/white-clover-pendant-and-stud-set.jpeg",
    "images": [
      "/images/products/white-clover-pendant-and-stud-set.jpeg"
    ]
  },
  {
    "id": "mj-035",
    "name": "Gold-Tone Double Pearl-Style Open Ring",
    "slug": "double-pearl-style-open-ring",
    "sku": "MJ-035",
    "category": "rings",
    "categoryName": "Rings",
    "description": "An open gold-tone band holds two pearl-style stones in hand-shaped frames: a larger square-cut piece and a small round one. Modern and easy to adjust for a comfortable fit.",
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/double-pearl-style-open-ring.jpeg",
    "images": [
      "/images/products/double-pearl-style-open-ring.jpeg"
    ]
  },
  {
    "id": "mj-036",
    "name": "Gold-Tone Pearl-Style Open Ring with Crystal & Gold Bead",
    "slug": "pearl-style-open-ring-with-crystal-and-gold-bead",
    "sku": "MJ-036",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A textured, hammered-look open band ends with an organic pearl-style stone on one side and a clear crystal with a small gold bead on the other. A playful statement ring.",
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls, Cubic Zirconia",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pearl-style-open-ring-with-crystal-and-gold-bead.jpeg",
    "images": [
      "/images/products/pearl-style-open-ring-with-crystal-and-gold-bead.jpeg"
    ]
  },
  {
    "id": "mj-037",
    "name": "Gold-Tone Pearl-Style Open Ring with Pear-Cut Crystal",
    "slug": "pearl-style-open-ring-with-pear-crystal",
    "sku": "MJ-037",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A large pearl-style stone with a blush sheen sits in a fine beaded frame, facing a pear-cut clear crystal across an open band. Elegant on its own or stacked.",
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls, Cubic Zirconia",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/pearl-style-open-ring-with-pear-crystal.jpeg",
    "images": [
      "/images/products/pearl-style-open-ring-with-pear-crystal.jpeg"
    ]
  },
  {
    "id": "mj-038",
    "name": "Gold-Tone Elongated Pearl-Style Ring with Oval Crystal",
    "slug": "elongated-pearl-style-ring-with-oval-crystal",
    "sku": "MJ-038",
    "category": "rings",
    "categoryName": "Rings",
    "description": "A long, organic pearl-style stone in a sculpted gold-tone frame is paired with an oval clear crystal on a softly textured open band. A modern bypass design.",
    "price": 1019,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls, Cubic Zirconia",
    "finish": "Gold-Tone Alloy",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/elongated-pearl-style-ring-with-oval-crystal.jpeg",
    "images": [
      "/images/products/elongated-pearl-style-ring-with-oval-crystal.jpeg"
    ]
  },
  {
    "id": "mj-039",
    "name": "Deep Ruby & Pearl-Accent Gold-Tone Kangan Pair (Set of 2)",
    "slug": "deep-ruby-pearl-kangan-pair",
    "sku": "MJ-039",
    "category": "bangles",
    "categoryName": "Bangles",
    "description": "A matching pair of kangans with round deep ruby-toned stones, each framed by alternating rings of pearl-style beads and small champagne stones. A classic choice for weddings, Eid and festive wear.",
    "price": 1919,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Alloy, Faux Pearls, Glass Stones",
    "finish": "Antique Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/deep-ruby-pearl-kangan-pair.jpeg",
    "images": [
      "/images/products/deep-ruby-pearl-kangan-pair.jpeg"
    ]
  },
  {
    "id": "mj-040",
    "name": "Gold-Tone Bow Pendant Necklace",
    "slug": "gold-tone-bow-pendant-necklace",
    "sku": "MJ-040",
    "category": "necklaces",
    "categoryName": "Necklaces",
    "description": "A polished bow pendant on a fine gold-tone snake chain with an adjustable extender. Light, minimal and easy to layer with other chains.",
    "price": 1319,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Stainless Steel",
    "finish": "Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-bow-pendant-necklace.jpeg",
    "images": [
      "/images/products/gold-tone-bow-pendant-necklace.jpeg"
    ]
  },
  {
    "id": "mj-041",
    "name": "Gold-Tone Open Heart Pendant Necklace",
    "slug": "gold-tone-open-heart-pendant-necklace",
    "sku": "MJ-041",
    "category": "necklaces",
    "categoryName": "Necklaces",
    "description": "A simple open heart slides on a fine gold-tone snake chain with an adjustable extender. A delicate everyday piece and a thoughtful gift.",
    "price": 1319,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Stainless Steel",
    "finish": "Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-open-heart-pendant-necklace.jpeg",
    "images": [
      "/images/products/gold-tone-open-heart-pendant-necklace.jpeg"
    ]
  },
  {
    "id": "mj-042",
    "name": "Gold-Tone Woven Rope Bracelet",
    "slug": "gold-tone-woven-rope-bracelet",
    "sku": "MJ-042",
    "category": "bracelets",
    "categoryName": "Bracelets & Bangles",
    "description": "Finely woven gold-tone strands form a textured rope band, finished with polished end caps and a secure clasp. A bold yet versatile bracelet for daily wear.",
    "price": 1619,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Stainless Steel",
    "finish": "Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-woven-rope-bracelet.jpeg",
    "images": [
      "/images/products/gold-tone-woven-rope-bracelet.jpeg"
    ]
  },
  {
    "id": "mj-043",
    "name": "Gold-Tone Bamboo Bangle",
    "slug": "gold-tone-bamboo-bangle",
    "sku": "MJ-043",
    "category": "bangles",
    "categoryName": "Bangles",
    "description": "A slim, polished bangle shaped like segmented bamboo. Wear it alone for a clean look or stack it with other bangles and watches.",
    "price": 1319,
    "compareAtPrice": null,
    "material": "Gold-Tone Plated Stainless Steel",
    "finish": "Gold-Tone",
    "stock": 20,
    "lowStockThreshold": 5,
    "status": "active",
    "featured": true,
    "imageUrl": "/images/products/gold-tone-bamboo-bangle.jpeg",
    "images": [
      "/images/products/gold-tone-bamboo-bangle.jpeg"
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
