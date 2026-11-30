import { Product } from '../types';

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Jaipur Blue Pottery Hand-Painted Floral Vase',
    slug: 'jaipur-blue-pottery-floral-vase',
    description: 'Crafted from traditional quartz stone dough, Fuller’s earth, and natural gum, fired at low heat with vibrant Egyptian cobalt and turquoise glazes. Each floral motif is painted entirely by hand by master potters of Sanganer.',
    price: 840.0,
    category: 'Ceramics & Pottery',
    stock: 22,
    featured: true,
    editorialTag: 'Curator’s Choice',
    images: [
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Craft: 'Jaipur Blue Pottery (GI Tagged)',
      Material: 'Quartz, raw glass, Fuller’s earth, lead-free glaze',
      Dimensions: '24cm H x 12cm Dia',
      Origin: 'Jaipur, Rajasthan, India',
    },
    rating: 4.9,
    reviewsCount: 47,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_2',
    name: 'Kutch Rogan Art Hand-Painted Silk Stole',
    slug: 'kutch-rogan-art-silk-stole',
    description: 'Rare 400-year-old castor oil paint art practiced by the last Khatri master family in Nirona. Boiled castor oil paste combined with natural stone pigments is spun into fine colored threads using a brass stylus onto pure handwoven Tussar wild silk.',
    price: 1650.0,
    category: 'Handloom Textiles',
    stock: 10,
    featured: true,
    editorialTag: 'Master Artisan Craft',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Craft: 'Rogan Art (Castor Oil Stylus Painting)',
      Fabric: '100% Handwoven Tussar Silk',
      Dimensions: '200cm x 70cm',
      Origin: 'Nirona, Kutch, Gujarat, India',
    },
    rating: 5.0,
    reviewsCount: 36,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_3',
    name: 'Bastar Dhokra Lost-Wax Bell Metal Diya Stand',
    slug: 'bastar-dhokra-lost-wax-diya-stand',
    description: 'Ancient 4,000-year-old lost-wax casting technique (cire perdue) dating back to the Indus Valley civilization. Hand-twisted beeswax cords form the openwork lattice before being cast in recycled bell metal bronze by Gond artisans.',
    price: 780.0,
    category: 'Metalcraft & Brass',
    stock: 16,
    featured: false,
    editorialTag: 'Tribal Folk Heritage',
    images: [
      'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Craft: 'Dhokra Lost-Wax Casting',
      Metal: 'Recycled Bell Metal Bronze',
      Dimensions: '18cm H x 14cm W',
      Origin: 'Bastar, Chhattisgarh, India',
    },
    rating: 4.9,
    reviewsCount: 28,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_4',
    name: 'Varanasi Pure Katan Silk Banarasi Dupatta',
    slug: 'varanasi-pure-katan-silk-banarasi-dupatta',
    description: 'Handwoven over 24 days on traditional pit looms in the weaver alleys of Varanasi. Woven from 100% pure Mulberry katan silk with intricate Kadwa gold Zari bootas and floral jaal borders.',
    price: 2200.0,
    category: 'Handloom Textiles',
    stock: 8,
    featured: true,
    editorialTag: 'Heritage Heirloom',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Weave: 'Kadwa Pit Loom Handloom',
      Material: 'Pure Katan Mulberry Silk with Tested Gold Zari',
      Dimensions: '2.5m Length x 0.9m Width',
      Origin: 'Varanasi, Uttar Pradesh, India',
    },
    rating: 5.0,
    reviewsCount: 58,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_5',
    name: 'Bidriware Silver Wire Inlaid Teak Keepsake Box',
    slug: 'bidriware-silver-inlaid-teak-box',
    description: 'Centuries-old royal metal handicraft from the Bahmani Sultanate. Cast from a blackened zinc-copper alloy oxidized with fort soil, meticulously inlaid with pure 99.9% sterling silver wires and lined with aged Burma teak.',
    price: 1350.0,
    category: 'Metalcraft & Brass',
    stock: 14,
    featured: false,
    editorialTag: 'Royal Court Craft',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Craft: 'Tarkashi Silver Wire Inlay',
      Metal: 'Zinc-copper alloy with 99.9% pure silver inlay',
      Interior: 'Natural polished teak wood',
      Origin: 'Bidar, Karnataka, India',
    },
    rating: 4.9,
    reviewsCount: 31,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_6',
    name: 'Moradabad Pure Kansa Ayurvedic Dinner Set (5-Piece)',
    slug: 'moradabad-pure-kansa-ayurvedic-thali-set',
    description: 'Traditional 5-piece dining set (Thali, 2 Katoris, Tumbler, and Spoon) hand-hammered from pure Kansa bronze (78% copper and 22% tin alloy). Celebrated in Ayurveda for balancing bodily doshas and alkalizing food.',
    price: 1850.0,
    category: 'Dining & Tableware',
    stock: 15,
    featured: false,
    editorialTag: 'Ayurvedic Wellness',
    images: [
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Metal: 'Pure Certified Kansa Bronze (Bell Metal)',
      Finish: 'Hand-hammered exterior, mirror-polished interior',
      Care: 'Wash with tamarind or pitambari, dry immediately',
      Origin: 'Moradabad, Uttar Pradesh, India',
    },
    rating: 4.9,
    reviewsCount: 42,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_7',
    name: 'Kashmiri Hand-Carved Walnut Wood Dry Fruit Box',
    slug: 'kashmiri-carved-walnut-wood-box',
    description: 'Hewn from sustainably seasoned slow-growing Kashmir walnut wood (Doon Kul). Carved entirely with hand gouges and chisels featuring the traditional deep undercut Chinar leaf motif and finished with agate stone rubbing.',
    price: 980.0,
    category: 'Woodwork & Carving',
    stock: 19,
    featured: false,
    editorialTag: 'Valley Heritage',
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Wood: '100% Seasoned Kashmir Walnut Wood',
      Style: 'Undercut deep Jali Chinar carving',
      Dimensions: '22cm L x 16cm W x 8cm H',
      Origin: 'Srinagar, Jammu & Kashmir, India',
    },
    rating: 4.8,
    reviewsCount: 25,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_8',
    name: 'Channapatna Vegetable-Dyed Wooden Stacking Bowls',
    slug: 'channapatna-vegetable-dyed-wooden-bowls',
    description: 'Turned on high-speed hand lathes from soft Ivory Wood (Wrightia tinctoria). Polished using natural vegetable shellac dyes derived from turmeric, indigo, and kumkum applied with screw pine leaves for a child-safe mirror sheen.',
    price: 520.0,
    category: 'Woodwork & Carving',
    stock: 32,
    featured: false,
    editorialTag: 'Eco-Conscious',
    images: [
      'https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Wood: 'Wrightia tinctoria (Hale Mara)',
      Pigments: 'Turmeric, kumkum, indigo, natural tree resin',
      Dimensions: 'Set of 3 (16cm, 13cm, 10cm diameter)',
      Origin: 'Channapatna, Karnataka, India',
    },
    rating: 4.8,
    reviewsCount: 34,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_9',
    name: 'Kolhapur Hand-Braided Vegetable-Tanned Leather Mojari',
    slug: 'kolhapur-vegetable-tanned-leather-mojari',
    description: 'Crafted from un-dyed, hard-wearing water buffalo leather tanned in babool bark and myrobalan nuts. Hand-stitched with thick natural sisal thread, adorned with hand-punched braiding that molds to your feet over time.',
    price: 740.0,
    category: 'Leather Goods',
    stock: 20,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Leather: 'Bark-tanned grain leather (vegetable tanned)',
      Stitching: 'Pure vegetable cord with hand-knotted punchwork',
      Sole: 'Hand-hammered layered raw leather sole',
      Origin: 'Athani & Kolhapur, Maharashtra, India',
    },
    rating: 4.7,
    reviewsCount: 39,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_10',
    name: 'Kullu Valley Hand-Spun Himalayan Merino Wool Throw',
    slug: 'kullu-hand-spun-merino-wool-throw',
    description: 'Woven on traditional handlooms in the upper Beas river valley using indigenous Himalayan Merino and Angora wool blends. Adorned with geometric tribal borders reflecting ancient Himachali tapestry motifs.',
    price: 1380.0,
    category: 'Handloom Textiles',
    stock: 11,
    featured: false,
    editorialTag: 'Himalayan Handloom',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Fiber: '100% Indigenous Himalayan Merino Wool',
      Weave: 'Twill weave with extra-weft geometric borders',
      Dimensions: '220cm x 135cm',
      Origin: 'Kullu Valley, Himachal Pradesh, India',
    },
    rating: 4.9,
    reviewsCount: 22,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_11',
    name: 'Single-Estate Makaibari First Flush Darjeeling Tea',
    slug: 'makaibari-first-flush-darjeeling-tea-brass-tin',
    description: 'Plucked by hand under the vernal equinox at the world’s oldest biodynamic tea estate in Kurseong. Tender two leaves and a bud yield a pale golden liquor with muscatel notes, packaged in a handcrafted airtight brass caddy.',
    price: 440.0,
    category: 'Botanicals & Teas',
    stock: 40,
    featured: false,
    editorialTag: 'Single-Estate Reserve',
    images: [
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Grade: 'FTGFOP1 (Fine Tippy Golden Flowery Orange Pekoe 1)',
      Harvest: 'Spring First Flush (March 2026)',
      Caddy: 'Hand-spun food-safe polished brass with inner seal',
      Origin: 'Kurseong, Darjeeling, West Bengal, India',
    },
    rating: 5.0,
    reviewsCount: 64,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_12',
    name: 'Mysore Pure Sandalwood & Wild Khus Brass Candle',
    slug: 'mysore-sandalwood-wild-khus-brass-candle',
    description: 'Infused with authentic GI-certified Mysore sandalwood oil (Santalum album) and wild-harvested North Indian vetiver (Khus). Hand-poured using clean-burning soy and beeswax into a hand-etched brass vessel.',
    price: 480.0,
    category: 'Aromatics & Living',
    stock: 26,
    featured: false,
    editorialTag: 'Pure Botanicals',
    images: [
      'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Fragrance: 'Mysore Sandalwood & Terai Vetiver',
      Wax: '100% Natural Soy & Filtered Beeswax',
      BurnTime: '55 Hours',
      Origin: 'Mysuru, Karnataka, India',
    },
    rating: 4.9,
    reviewsCount: 41,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_13',
    name: 'Azamgarh Nizamabad Black Clay Terracotta Carafe',
    slug: 'azamgarh-nizamabad-black-pottery-carafe',
    description: 'Specialized black clay pottery from Nizamabad fired in airtight subterranean kilns with mustard husks to achieve a dark metallic luster. Etched with silver mercury-zinc amalgam in traditional floral scrollwork.',
    price: 620.0,
    category: 'Ceramics & Pottery',
    stock: 18,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Clay: 'Local pond sediment clay (Nizamabad Black Pottery)',
      Etching: 'Silver amalgam inlay filling carved incisions',
      Capacity: '950 ml',
      Origin: 'Azamgarh, Uttar Pradesh, India',
    },
    rating: 4.8,
    reviewsCount: 17,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_14',
    name: 'Saharanpur Hand-Carved Sheesham Wood Masala Dabba',
    slug: 'saharanpur-sheesham-wood-masala-dabba',
    description: 'Artisan spice box carved from seasoned North Indian Rosewood (Sheesham) with 7 removable inner compartments and a brass latch lid. Hand-rubbed with natural beeswax to highlight the dramatic golden-brown wood grain.',
    price: 580.0,
    category: 'Woodwork & Carving',
    stock: 25,
    featured: false,
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Wood: 'Dalbergia sissoo (Indian Rosewood / Sheesham)',
      Compartments: '7 spice cups + 1 hand-carved wooden spoon',
      Dimensions: '20cm diameter x 7.5cm height',
      Origin: 'Saharanpur, Uttar Pradesh, India',
    },
    rating: 4.9,
    reviewsCount: 33,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'prod_15',
    name: 'Thanjavur Teak Wood 22k Gold Foil Art Panel',
    slug: 'thanjavur-teak-wood-embossed-art-panel',
    description: 'Handmade by hereditary craftsmen of Thanjavur using chalk powder, tamarind seed paste, and semi-precious Jaipur gemstones. Finished with 22-carat gold foil leaf embossing set within an antique teak wood frame.',
    price: 2600.0,
    category: 'Home & Living',
    stock: 6,
    featured: false,
    editorialTag: 'Temple Heritage',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=80',
    ],
    attributes: {
      Medium: '22k Gold leaf foil, gemstones, organic gesso',
      Frame: 'Reclaimed antique Chettinad Teak wood',
      Dimensions: '35cm H x 28cm W',
      Origin: 'Thanjavur, Tamil Nadu, India',
    },
    rating: 5.0,
    reviewsCount: 14,
    createdAt: new Date().toISOString(),
  },
];

export function getFallbackCategories(): { name: string; count: number }[] {
  const counts: Record<string, number> = {};
  for (const p of FALLBACK_PRODUCTS) {
    counts[p.category] = (counts[p.category] || 0) + 1;
  }
  return Object.entries(counts).map(([name, count]) => ({ name, count }));
}

export function filterFallbackProducts(params?: {
  category?: string;
  search?: string;
  sort?: string;
}): Product[] {
  let list = [...FALLBACK_PRODUCTS];

  if (params?.category && params.category !== 'All') {
    list = list.filter((p) => p.category.toLowerCase() === params.category!.toLowerCase());
  }

  if (params?.search) {
    const q = params.search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  if (params?.sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (params?.sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (params?.sort === 'rating') {
    list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return list;
}
