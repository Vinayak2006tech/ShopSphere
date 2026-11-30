export interface CatalogRecord {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  origin: string;
  material: string;
  leadTime: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  editorialTag?: string;
}

export interface EventTopicRecord {
  topic: string;
  producer: string;
  consumers: string[];
  exchange: string;
  exchangeType: string;
  routingKey: string;
  samplePayload: Record<string, any>;
  sla: string;
  purpose: string;
}

export interface DatastoreRecord {
  service: string;
  engine: string;
  storageTarget: string;
  port: string;
  paradigm: string;
  primaryTablesOrCollections: string[];
  consistency: string;
}

export const CATALOG_RECORDS: CatalogRecord[] = [
  {
    id: 'prod_1',
    sku: 'SPH-CRM-001',
    name: 'Jaipur Blue Pottery Hand-Painted Floral Vase',
    category: 'Ceramics & Pottery',
    price: 840.0,
    stock: 22,
    rating: 4.9,
    origin: 'Jaipur, Rajasthan, India',
    material: 'Quartz, raw glass, Fuller’s earth, lead-free glaze',
    leadTime: '2-3 business days',
    status: 'In Stock',
    editorialTag: 'Curator’s Choice',
  },
  {
    id: 'prod_2',
    sku: 'SPH-TXT-002',
    name: 'Kutch Rogan Art Hand-Painted Silk Stole',
    category: 'Handloom Textiles',
    price: 1650.0,
    stock: 10,
    rating: 5.0,
    origin: 'Nirona, Kutch, Gujarat, India',
    material: 'Wild castor oil paste & handwoven Tussar silk',
    leadTime: '3-4 business days',
    status: 'In Stock',
    editorialTag: 'Master Artisan Craft',
  },
  {
    id: 'prod_3',
    sku: 'SPH-MET-003',
    name: 'Bastar Dhokra Lost-Wax Bell Metal Diya Stand',
    category: 'Metalcraft & Brass',
    price: 780.0,
    stock: 16,
    rating: 4.9,
    origin: 'Bastar, Chhattisgarh, India',
    material: 'Recycled Bell Metal Bronze',
    leadTime: '2 business days',
    status: 'In Stock',
    editorialTag: 'Tribal Folk Heritage',
  },
  {
    id: 'prod_4',
    sku: 'SPH-TXT-004',
    name: 'Varanasi Pure Katan Silk Banarasi Dupatta',
    category: 'Handloom Textiles',
    price: 2200.0,
    stock: 8,
    rating: 5.0,
    origin: 'Varanasi, Uttar Pradesh, India',
    material: 'Pure Katan Mulberry Silk with Tested Gold Zari',
    leadTime: '3-5 business days',
    status: 'Low Stock',
    editorialTag: 'Heritage Heirloom',
  },
  {
    id: 'prod_5',
    sku: 'SPH-MET-005',
    name: 'Bidriware Silver Wire Inlaid Teak Keepsake Box',
    category: 'Metalcraft & Brass',
    price: 1350.0,
    stock: 14,
    rating: 4.9,
    origin: 'Bidar, Karnataka, India',
    material: 'Zinc-copper alloy with 99.9% pure silver inlay & teak',
    leadTime: '2-3 business days',
    status: 'In Stock',
    editorialTag: 'Royal Court Craft',
  },
  {
    id: 'prod_6',
    sku: 'SPH-DIN-006',
    name: 'Moradabad Pure Kansa Ayurvedic Dinner Set (5-Piece)',
    category: 'Dining & Tableware',
    price: 1850.0,
    stock: 15,
    rating: 4.9,
    origin: 'Moradabad, Uttar Pradesh, India',
    material: 'Pure Certified Kansa Bronze (Bell Metal)',
    leadTime: '2-4 business days',
    status: 'In Stock',
    editorialTag: 'Ayurvedic Wellness',
  },
  {
    id: 'prod_7',
    sku: 'SPH-WOD-007',
    name: 'Kashmiri Hand-Carved Walnut Wood Dry Fruit Box',
    category: 'Woodwork & Carving',
    price: 980.0,
    stock: 19,
    rating: 4.8,
    origin: 'Srinagar, Jammu & Kashmir, India',
    material: '100% Seasoned Kashmir Walnut Wood',
    leadTime: '2-3 business days',
    status: 'In Stock',
    editorialTag: 'Valley Heritage',
  },
  {
    id: 'prod_8',
    sku: 'SPH-WOD-008',
    name: 'Channapatna Vegetable-Dyed Wooden Stacking Bowls',
    category: 'Woodwork & Carving',
    price: 520.0,
    stock: 32,
    rating: 4.8,
    origin: 'Channapatna, Karnataka, India',
    material: 'Wrightia tinctoria (Hale Mara) & organic shellac',
    leadTime: '1-2 business days',
    status: 'In Stock',
    editorialTag: 'Eco-Conscious',
  },
  {
    id: 'prod_9',
    sku: 'SPH-LTH-009',
    name: 'Kolhapur Hand-Braided Vegetable-Tanned Leather Mojari',
    category: 'Leather Goods',
    price: 740.0,
    stock: 20,
    rating: 4.7,
    origin: 'Athani & Kolhapur, Maharashtra, India',
    material: 'Bark-tanned harness leather with sisal stitchwork',
    leadTime: '2 business days',
    status: 'In Stock',
  },
  {
    id: 'prod_10',
    sku: 'SPH-TXT-010',
    name: 'Kullu Valley Hand-Spun Himalayan Merino Wool Throw',
    category: 'Handloom Textiles',
    price: 1380.0,
    stock: 11,
    rating: 4.9,
    origin: 'Kullu Valley, Himachal Pradesh, India',
    material: '100% Indigenous Himalayan Merino Wool',
    leadTime: '2-3 business days',
    status: 'In Stock',
    editorialTag: 'Himalayan Handloom',
  },
  {
    id: 'prod_11',
    sku: 'SPH-BOT-011',
    name: 'Single-Estate Makaibari First Flush Darjeeling Tea',
    category: 'Botanicals & Teas',
    price: 440.0,
    stock: 40,
    rating: 5.0,
    origin: 'Kurseong, Darjeeling, West Bengal, India',
    material: 'Biodynamic FTGFOP1 whole leaf in spun brass caddy',
    leadTime: '1-2 business days',
    status: 'In Stock',
    editorialTag: 'Single-Estate Reserve',
  },
  {
    id: 'prod_12',
    sku: 'SPH-ARM-012',
    name: 'Mysore Pure Sandalwood & Wild Khus Brass Candle',
    category: 'Aromatics & Living',
    price: 480.0,
    stock: 26,
    rating: 4.9,
    origin: 'Mysuru, Karnataka, India',
    material: 'Pure Mysore Sandalwood oil, wild vetiver, soy wax',
    leadTime: '1 business day',
    status: 'In Stock',
    editorialTag: 'Pure Botanicals',
  },
  {
    id: 'prod_13',
    sku: 'SPH-CRM-013',
    name: 'Azamgarh Nizamabad Black Clay Terracotta Carafe',
    category: 'Ceramics & Pottery',
    price: 620.0,
    stock: 18,
    rating: 4.8,
    origin: 'Azamgarh, Uttar Pradesh, India',
    material: 'Subterranean kiln smoked clay with silver amalgam',
    leadTime: '2 business days',
    status: 'In Stock',
  },
  {
    id: 'prod_14',
    sku: 'SPH-WOD-014',
    name: 'Saharanpur Hand-Carved Sheesham Wood Masala Dabba',
    category: 'Woodwork & Carving',
    price: 580.0,
    stock: 25,
    rating: 4.9,
    origin: 'Saharanpur, Uttar Pradesh, India',
    material: 'Dalbergia sissoo (Indian Rosewood / Sheesham)',
    leadTime: '1-2 business days',
    status: 'In Stock',
  },
  {
    id: 'prod_15',
    sku: 'SPH-HOM-015',
    name: 'Thanjavur Teak Wood 22k Gold Foil Art Panel',
    category: 'Home & Living',
    price: 2600.0,
    stock: 6,
    rating: 5.0,
    origin: 'Thanjavur, Tamil Nadu, India',
    material: '22k Gold foil leaf, gemstones, Chettinad Teak wood',
    leadTime: '4-6 business days',
    status: 'Low Stock',
    editorialTag: 'Temple Heritage',
  },
];

export const EVENT_TOPIC_RECORDS: EventTopicRecord[] = [
  {
    topic: 'order.created',
    producer: 'Order Service (:5003)',
    consumers: ['Product Service (:5002)', 'Search Service (:5006)', 'Recommendation Service (:5007)'],
    exchange: 'ecommerce_events',
    exchangeType: 'topic',
    routingKey: 'order.created',
    sla: '< 15 ms',
    purpose: 'Notifies downstream consumers when an order is created with status PENDING',
    samplePayload: {
      orderId: 'ord_91823',
      userId: 'usr_7421',
      totalAmount: 245.0,
      items: [
        { productId: 'prod_2', quantity: 1, price: 245.0 }
      ],
      createdAt: '2026-10-05T18:00:00Z',
    },
  },
  {
    topic: 'inventory.reserved',
    producer: 'Product Service (:5002)',
    consumers: ['Payment Service (:5004)'],
    exchange: 'ecommerce_events',
    exchangeType: 'topic',
    routingKey: 'inventory.reserved',
    sla: '< 20 ms',
    purpose: 'Signals that MongoDB stock has been atomically decremented and payment can proceed',
    samplePayload: {
      orderId: 'ord_91823',
      status: 'RESERVED',
      reservedItems: [
        { productId: 'prod_2', count: 1, remainingStock: 11 }
      ],
    },
  },
  {
    topic: 'inventory.failed',
    producer: 'Product Service (:5002)',
    consumers: ['Order Service (:5003)'],
    exchange: 'ecommerce_events',
    exchangeType: 'topic',
    routingKey: 'inventory.failed',
    sla: '< 10 ms',
    purpose: 'Triggered when items exceed available stock; initiates order cancellation',
    samplePayload: {
      orderId: 'ord_91823',
      reason: 'INSUFFICIENT_STOCK',
      outOfStockItem: 'prod_14',
    },
  },
  {
    topic: 'payment.completed',
    producer: 'Payment Service (:5004)',
    consumers: ['Order Service (:5003)', 'Notification Service (:5005)'],
    exchange: 'ecommerce_events',
    exchangeType: 'topic',
    routingKey: 'payment.completed',
    sla: '< 25 ms',
    purpose: 'Confirms charge settlement; triggers Order PAID update & transactional customer email',
    samplePayload: {
      orderId: 'ord_91823',
      transactionId: 'txn_mock_stripe_8239',
      status: 'SUCCESS',
      amount: 245.0,
    },
  },
  {
    topic: 'payment.failed',
    producer: 'Payment Service (:5004)',
    consumers: ['Order Service (:5003)', 'Product Service (:5002)'],
    exchange: 'ecommerce_events',
    exchangeType: 'topic',
    routingKey: 'payment.failed',
    sla: '< 15 ms',
    purpose: 'Triggers Saga compensation: Product Service restores reserved stock back to MongoDB',
    samplePayload: {
      orderId: 'ord_91823',
      declineCode: 'CARD_DECLINED_INSUFFICIENT_FUNDS',
      itemsToRestore: [
        { productId: 'prod_2', quantity: 1 }
      ],
    },
  },
  {
    topic: 'notification.dispatched',
    producer: 'Notification Service (:5005)',
    consumers: ['Audit & Observability'],
    exchange: 'ecommerce_events',
    exchangeType: 'topic',
    routingKey: 'notification.dispatched',
    sla: '< 50 ms',
    purpose: 'Emitted once transactional HTML receipt is dispatched via SMTP mailer',
    samplePayload: {
      notificationId: 'notif_49182',
      orderId: 'ord_91823',
      recipient: 'customer@shopsphere.io',
      previewUrl: 'https://ethereal.email/message/XxZ9...',
    },
  },
  {
    topic: 'review.created',
    producer: 'Review Service (:5008)',
    consumers: ['Product Service (:5002)'],
    exchange: 'ecommerce_events',
    exchangeType: 'topic',
    routingKey: 'review.created',
    sla: '< 30 ms',
    purpose: 'Recalculates product aggregate star rating and purges Redis cache keys',
    samplePayload: {
      reviewId: 'rev_1048',
      productId: 'prod_2',
      rating: 5,
      newAverageRating: 5.0,
    },
  },
];

export const DATASTORE_RECORDS: DatastoreRecord[] = [
  {
    service: 'Auth Service (:5001)',
    engine: 'PostgreSQL 16',
    storageTarget: 'shopsphere_auth',
    port: '5432',
    paradigm: 'Relational ACID',
    primaryTablesOrCollections: ['users', 'refresh_tokens', 'audit_logs'],
    consistency: 'Strong Consistency (Serialized Transactions)',
  },
  {
    service: 'Order Service (:5003)',
    engine: 'PostgreSQL 16',
    storageTarget: 'shopsphere_order',
    port: '5432',
    paradigm: 'Relational ACID Ledger',
    primaryTablesOrCollections: ['orders', 'order_items', 'shipping_addresses'],
    consistency: 'Strict ACID Financial Ledger',
  },
  {
    service: 'Payment Service (:5004)',
    engine: 'PostgreSQL 16',
    storageTarget: 'shopsphere_payment',
    port: '5432',
    paradigm: 'Relational Ledger',
    primaryTablesOrCollections: ['transactions', 'payment_methods', 'idempotency_keys'],
    consistency: 'Strict ACID with Idempotency Guarantees',
  },
  {
    service: 'Product Service (:5002)',
    engine: 'MongoDB Atlas + Redis 7',
    storageTarget: 'shopsphere_product',
    port: '27017 / 6379',
    paradigm: 'Document Store + Cache-Aside',
    primaryTablesOrCollections: ['products', 'categories', 'inventory_logs', 'redis:products:*'],
    consistency: 'Tunable Majority Write Concern + Cache Invalidation',
  },
  {
    service: 'Review Service (:5008)',
    engine: 'MongoDB Atlas',
    storageTarget: 'shopsphere_review',
    port: '27017',
    paradigm: 'Document Store',
    primaryTablesOrCollections: ['reviews', 'helpful_votes', 'product_aggregates'],
    consistency: 'Document-Level Atomicity',
  },
  {
    service: 'Notification Service (:5005)',
    engine: 'MongoDB Atlas',
    storageTarget: 'shopsphere_notification',
    port: '27017',
    paradigm: 'Append-Only Event Store',
    primaryTablesOrCollections: ['notification_logs', 'email_templates'],
    consistency: 'Eventual Consistency',
  },
  {
    service: 'Search Service (:5006)',
    engine: 'In-Memory Trie / Inverted Index',
    storageTarget: 'RAM Index',
    port: '5006',
    paradigm: 'Faceted Token Index',
    primaryTablesOrCollections: ['token_postings', 'levenshtein_automata', 'category_facets'],
    consistency: 'Event-driven synchronicity from RabbitMQ',
  },
  {
    service: 'Recommendation Engine (:5007)',
    engine: 'Python Co-Occurrence Matrix (NumPy)',
    storageTarget: 'FastAPI Memory Graph',
    port: '5007',
    paradigm: 'Graph Co-Purchase Matrix',
    primaryTablesOrCollections: ['item_correlation_matrix', 'user_session_embeddings'],
    consistency: 'Continuous Batch Retraining',
  },
];

export const DATASET_STATS = {
  totalCatalogProducts: CATALOG_RECORDS.length,
  totalCategories: Array.from(new Set(CATALOG_RECORDS.map((c) => c.category))).length,
  totalStockUnits: CATALOG_RECORDS.reduce((sum, c) => sum + c.stock, 0),
  averagePrice: (CATALOG_RECORDS.reduce((sum, c) => sum + c.price, 0) / CATALOG_RECORDS.length).toFixed(2),
  averageRating: (CATALOG_RECORDS.reduce((sum, c) => sum + c.rating, 0) / CATALOG_RECORDS.length).toFixed(2),
  eventTopicCount: EVENT_TOPIC_RECORDS.length,
  datastoreCount: DATASTORE_RECORDS.length,
};
