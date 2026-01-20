import { create } from 'zustand';

export const useUIStore = create((set) => ({
  theme: 'light',
  sidebarOpen: false,
  cartOpen: false,
  modalOpen: false,
  modalContent: null,
  toast: null,
  language: 'en',

  setTheme: (theme) => set({ theme }),

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  setCartOpen: (open) => set({ cartOpen: open }),

  toggleCart: () =>
    set((state) => ({
      cartOpen: !state.cartOpen,
    })),

  openModal: (content) => set({ modalOpen: true, modalContent: content }),

  closeModal: () => set({ modalOpen: false, modalContent: null }),

  showToast: (message, type = 'info', duration = 3000) => {
    const toastId = Date.now();
    set({
      toast: { id: toastId, message, type },
    });

    setTimeout(() => {
      set((state) => (state.toast?.id === toastId ? { toast: null } : state));
    }, duration);

    return toastId;
  },

  clearToast: () => set({ toast: null }),

  setLanguage: (language) => set({ language }),
}));
