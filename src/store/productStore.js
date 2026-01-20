import { create } from 'zustand';

export const useProductStore = create((set, get) => ({
  products: [],
  filteredProducts: [],
  selectedProduct: null,
  loading: false,
  error: null,
  filters: {
    category: 'all',
    priceRange: [0, 10000],
    searchQuery: '',
    sortBy: 'featured',
  },

  // Mock products data
  mockProducts: [
    {
      id: 1,
      name: 'Gold Leather Handbag',
      category: 'handbags',
      price: 2500,
      image: '/Gold Leather Handbag.png',
      description: 'Luxurious gold leather handbag with elegant stitching',
      rating: 4.8,
      reviews: 245,
      stock: 15,
      gender: 'women',
    },
    {
      id: 2,
      name: 'Navy Leather Wallet',
      category: 'wallets',
      price: 850,
      image: '/wallet.png',
      description: 'Premium navy leather wallet with multiple compartments',
      rating: 4.6,
      reviews: 128,
      stock: 32,
      gender: 'men',
    },
    {
      id: 3,
      name: 'Elegant Silk Dress',
      category: 'clothing',
      price: 1800,
      image: '/silk dress.png',
      description: 'Fine silk evening dress with gold accents',
      rating: 4.9,
      reviews: 312,
      stock: 8,
      gender: 'women',
    },
    {
      id: 4,
      name: 'Designer Loafers',
      category: 'shoes',
      price: 1200,
      image: '/Loafers.png',
      description: 'Handcrafted leather loafers with luxury finishing',
      rating: 4.7,
      reviews: 89,
      stock: 20,
      gender: 'men',
    },
    {
      id: 5,
      name: 'Signature Perfume',
      category: 'perfumes',
      price: 950,
      image: '/Perfume.png',
      description: 'Exquisite fragrance with gold bottle design',
      rating: 4.8,
      reviews: 456,
      stock: 50,
      gender: 'women',
    },
    {
      id: 6,
      name: 'Premium Leather Belt',
      category: 'belts',
      price: 650,
      image: '/belt.png',
      description: 'Hand-stitched leather belt with gold buckle',
      rating: 4.5,
      reviews: 95,
      stock: 25,
      gender: 'men',
    },
    {
      id: 7,
      name: 'High Heels Gold',
      category: 'shoes',
      price: 1500,
      image: '/Heels Gold.png',
      description: 'Elegant gold heels perfect for special occasions',
      rating: 4.9,
      reviews: 203,
      stock: 12,
      gender: 'women',
    },
    {
      id: 8,
      name: 'Designer Jeans',
      category: 'jeans',
      price: 580,
      image: '/Jeans.png',
      description: 'Premium denim with luxury finishes',
      rating: 4.6,
      reviews: 167,
      stock: 40,
      gender: 'men',
    },
    {
      id: 9,
      name: 'Classic Trench Coat',
      category: 'clothing',
      price: 2200,
      image: '/Trench Coat.png',
      description: 'Tailored trench coat made from premium wool blend',
      rating: 4.7,
      reviews: 98,
      stock: 18,
      gender: 'unisex',
    },
    {
      id: 10,
      name: 'Velvet Evening Clutch',
      category: 'handbags',
      price: 720,
      image: '/Evening Clutch.png',
      description: 'Hand-stitched velvet clutch with gold hardware',
      rating: 4.6,
      reviews: 54,
      stock: 30,
      gender: 'women',
    },
    {
      id: 11,
      name: 'Minimalist Gold Watch',
      category: 'accessories',
      price: 4200,
      image: '/watch.png',
      description: 'Luxury timepiece with gold casing and sapphire crystal',
      rating: 4.9,
      reviews: 80,
      stock: 7,
      gender: 'unisex',
    },
    {
      id: 12,
      name: 'Silk Scarf - Gold Print',
      category: 'accessories',
      price: 340,
      image: '/Silk Scarf.png',
      description: '100% silk scarf with signature gold print',
      rating: 4.5,
      reviews: 42,
      stock: 60,
      gender: 'unisex',
    },
    {
      id: 13,
      name: 'Luxury Sunglasses',
      category: 'accessories',
      price: 980,
      image: '/Sunglasses.png',
      description: 'Polarized lenses with handcrafted frames',
      rating: 4.6,
      reviews: 120,
      stock: 24,
      gender: 'unisex',
    },
    {
      id: 14,
      name: 'Cashmere Sweater',
      category: 'clothing',
      price: 1300,
      image: '/Sweater.png',
      description: 'Ultra-soft cashmere sweater in neutral tones',
      rating: 4.8,
      reviews: 210,
      stock: 22,
      gender: 'unisex',
    },
    {
      id: 15,
      name: 'Evening Stiletto',
      category: 'shoes',
      price: 1750,
      image: '/Evening Stiletto.png',
      description: 'Handmade stiletto heel with leather sole',
      rating: 4.7,
      reviews: 67,
      stock: 14,
      gender: 'women',
    },
    {
      id: 16,
      name: 'Leather Travel Bag',
      category: 'handbags',
      price: 3200,
      image: '/Leather Travel Bag.png',
      description: 'Spacious travel bag crafted from full-grain leather',
      rating: 4.8,
      reviews: 140,
      stock: 10,
      gender: 'unisex',
    },
    {
      id: 17,
      name: 'Pochette Hills',
      category: 'handbags',
      price: 1700000,
      image: '/pochette-hills.png',
      description: 'Luxurious monogram canvas handbag with leather trim',
      rating: 4.8,
      reviews: 245,
      stock: 15,
      gender: 'women',
    },
    {
      id: 18,
      name: 'Burgundy Leather Wallet',
      category: 'wallets',
      price: 2800000,
      image: '/burgundy-wallet.png',
      description: 'Premium burgundy leather bifold wallet with interior slots',
      rating: 4.6,
      reviews: 128,
      stock: 32,
      gender: 'men',
    },
    {
      id: 19,
      name: 'Green Leather Wallet',
      category: 'wallets',
      price: 2100000,
      image: '/green-wallet.png',
      description: 'Fine green leather wallet with card slots and RFID protection',
      rating: 4.9,
      reviews: 312,
      stock: 8,
      gender: 'men',
    },
    {
      id: 20,
      name: 'Nano Speedy Bag',
      category: 'handbags',
      price: 2160000,
      image: '/nano-speedy.png',
      description: 'Iconic nano speedy bag in vibrant orange monogram',
      rating: 4.7,
      reviews: 89,
      stock: 20,
      gender: 'women',
    },
    {
      id: 21,
      name: 'LV x TM Wallet On Chain',
      category: 'wallets',
      price: 2240000,
      image: '/wallet-on-chain.png',
      description: 'Colorful multicolor monogram wallet with chain strap',
      rating: 4.8,
      reviews: 456,
      stock: 50,
      gender: 'women',
    },
    {
      id: 22,
      name: 'Vanity Charm Pouch',
      category: 'wallets',
      price: 2860000,
      image: '/vanity-charm.png',
      description: 'Compact charm pouch with monogram design and gold hardware',
      rating: 4.5,
      reviews: 95,
      stock: 25,
      gender: 'women',
    },
    {
      id: 23,
      name: 'Slender Wallet',
      category: 'wallets',
      price: 2500000,
      image: '/slender-wallet.png',
      description: 'Elegant slender wallet in light blue monogram pattern',
      rating: 4.9,
      reviews: 203,
      stock: 12,
      gender: 'unisex',
    },
    {
      id: 24,
      name: 'Passport Cover',
      category: 'accessories',
      price: 4500000,
      image: '/passport-cover.png',
      description: 'Premium passport cover in black monogram with gold embossing',
      rating: 4.6,
      reviews: 167,
      stock: 40,
      gender: 'unisex',
    },
    {
      id: 25,
      name: 'Pocket Organizer',
      category: 'accessories',
      price: 4750000,
      image: '/pocket-organizer.png',
      description: 'Luxurious pocket organizer in lime green monogram',
      rating: 4.7,
      reviews: 98,
      stock: 18,
      gender: 'unisex',
    },
    {
      id: 26,
      name: 'LV Trainer Sneaker',
      category: 'shoes',
      price: 14400000,
      image: '/trainer-sneaker.png',
      description: 'Premium LV trainer sneaker in monogram brown leather',
      rating: 4.6,
      reviews: 54,
      stock: 30,
      gender: 'unisex',
    },
    {
      id: 27,
      name: 'Blue Dial Watch',
      category: 'accessories',
      price: 8500000,
      image: '/blue-watch.png',
      description: 'Luxury minimalist watch with blue dial and navy leather strap',
      rating: 4.9,
      reviews: 80,
      stock: 7,
      gender: 'unisex',
    },
    {
      id: 28,
      name: 'Green Square Watch',
      category: 'accessories',
      price: 7200000,
      image: '/green-watch.png',
      description: 'Contemporary square watch with green face and black leather band',
      rating: 4.5,
      reviews: 42,
      stock: 60,
      gender: 'unisex',
    },
    {
      id: 29,
      name: 'Green Quilted Handbag',
      category: 'handbags',
      price: 3200000,
      image: '/green-quilted-bag.png',
      description: 'Elegant quilted handbag in rich green with gold chain strap',
      rating: 4.6,
      reviews: 120,
      stock: 24,
      gender: 'women',
    },
    {
      id: 30,
      name: 'Black White Shoulder Bag',
      category: 'handbags',
      price: 3500000,
      image: '/black-white-bag.png',
      description: 'Striking black and white quilted shoulder bag with gold hardware',
      rating: 4.8,
      reviews: 210,
      stock: 22,
      gender: 'women',
    },
    {
      id: 31,
      name: 'Classic Black Loafers',
      category: 'shoes',
      price: 3800000,
      image: '/black-loafers.png',
      description: 'Timeless black leather loafers with monogram embossing',
      rating: 4.7,
      reviews: 67,
      stock: 14,
      gender: 'men',
    },
    {
      id: 32,
      name: 'Premium Travel Bag',
      category: 'handbags',
      price: 6200000,
      image: '/travel-bag.png',
      description: 'Spacious travel bag crafted from premium leather with monogram',
      rating: 4.8,
      reviews: 140,
      stock: 10,
      gender: 'unisex',
    },
    {
      id: 43,
      name: 'Emerald Green Handbag',
      category: 'handbags',
      price: 3700000,
      image: '/Leather handbag green.png',
      description: 'Beautiful emerald green leather handbag with premium stitching',
      rating: 4.9,
      reviews: 152,
      stock: 18,
      gender: 'women',
    },
    {
      id: 44,
      name: 'Ivory White Handbag',
      category: 'handbags',
      price: 3500000,
      image: '/Leather handbag white.png',
      description: 'Elegant ivory white leather handbag with gold accents',
      rating: 4.8,
      reviews: 141,
      stock: 22,
      gender: 'women',
    },
    {
      id: 45,
      name: 'Forest Green Wallet',
      category: 'wallets',
      price: 2750000,
      image: '/Wallet green.png',
      description: 'Premium forest green leather wallet with card slots',
      rating: 4.7,
      reviews: 134,
      stock: 27,
      gender: 'men',
    },
    {
      id: 46,
      name: 'Crimson Red Wallet',
      category: 'wallets',
      price: 2900000,
      image: '/Wallet red.png',
      description: 'Luxurious crimson red leather wallet with interior organization',
      rating: 4.8,
      reviews: 159,
      stock: 30,
      gender: 'men',
    },
    {
      id: 47,
      name: 'Chronograph Blue Watch',
      category: 'accessories',
      price: 9400000,
      image: '/Watch 2.png',
      description: 'Premium blue chronograph watch with Swiss movement',
      rating: 4.9,
      reviews: 125,
      stock: 11,
      gender: 'unisex',
    },
    {
      id: 48,
      name: 'Elegant Gold Watch',
      category: 'accessories',
      price: 10200000,
      image: '/Watch 3.png',
      description: 'Exquisite gold luxury watch with diamond markers',
      rating: 4.9,
      reviews: 138,
      stock: 9,
      gender: 'unisex',
    },
  ],

  initializeProducts: async () => {
    set({ loading: true });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      set({ products: get().mockProducts, loading: false });
      get().applyFilters();
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  applyFilters: () => {
    const { products, filters } = get();
    let filtered = [...products];

    // Filter by category
    if (filters.category !== 'all') {
      filtered = filtered.filter((p) => p.category === filters.category);
    }

    // Filter by price range
    filtered = filtered.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.reverse();
        break;
      default:
        // featured (original order)
        break;
    }

    set({ filteredProducts: filtered });
  },

  setFilter: (filterKey, value) => {
    set((state) => ({
      filters: { ...state.filters, [filterKey]: value },
    }));
    get().applyFilters();
  },

  selectProduct: (productId) => {
    const product = get().products.find((p) => p.id === productId);
    set({ selectedProduct: product });
  },

  setFilters: (filters) => {
    set({ filters });
    get().applyFilters();
  },

  resetFilters: () => {
    set({
      filters: {
        category: 'all',
        priceRange: [0, 10000],
        searchQuery: '',
        sortBy: 'featured',
      },
    });
    get().applyFilters();
  },
}));
