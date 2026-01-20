import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  total: 0,
  itemCount: 0,

  addItem: (product, quantity = 1, options = {}) => {
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.id === product.id && JSON.stringify(item.options) === JSON.stringify(options)
      );

      let newItems;
      if (existingItem) {
        newItems = state.items.map((item) =>
          item.id === product.id && JSON.stringify(item.options) === JSON.stringify(options)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        newItems = [
          ...state.items,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity,
            options,
          },
        ];
      }

      return {
        items: newItems,
        total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
        itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
      };
    });
  },

  removeItem: (productId, options = {}) => {
    set((state) => {
      const newItems = state.items.filter(
        (item) => !(item.id === productId && JSON.stringify(item.options) === JSON.stringify(options))
      );
      return {
        items: newItems,
        total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
        itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
      };
    });
  },

  updateQuantity: (productId, quantity, options = {}) => {
    set((state) => {
      if (quantity <= 0) {
        return get().removeItem(productId, options);
      }

      const newItems = state.items.map((item) =>
        item.id === productId && JSON.stringify(item.options) === JSON.stringify(options)
          ? { ...item, quantity }
          : item
      );

      return {
        items: newItems,
        total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
        itemCount: newItems.reduce((acc, item) => acc + item.quantity, 0),
      };
    });
  },

  clearCart: () => {
    set({ items: [], total: 0, itemCount: 0 });
  },

  getSubtotal: () => get().total,

  getTaxAmount: (taxRate = 0.1) => get().total * taxRate,

  getTotal: (taxRate = 0.1, shippingCost = 50) => {
    return get().total + get().getTaxAmount(taxRate) + shippingCost;
  },
}));
