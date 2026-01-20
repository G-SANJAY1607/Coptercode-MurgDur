import { create } from 'zustand';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  // Mock user data
  mockUsers: [
    {
      id: 1,
      email: 'customer@murgdur.com',
      password: 'password123',
      firstName: 'Alexandra',
      lastName: 'Sterling',
      phone: '+1 (555) 123-4567',
      address: '123 Luxury Lane, New York, NY 10001',
      preferences: {
        newsletter: true,
        sms: false,
        theme: 'light',
      },
    },
  ],

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      const user = get().mockUsers.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        throw new Error('Invalid email or password');
      }

      const { password: _, ...userWithoutPassword } = user;
      set({
        user: userWithoutPassword,
        isAuthenticated: true,
        loading: false,
      });

      return userWithoutPassword;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  register: async (userData) => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const existingUser = get().mockUsers.find((u) => u.email === userData.email);
      if (existingUser) {
        throw new Error('Email already registered');
      }

      const newUser = {
        id: get().mockUsers.length + 1,
        ...userData,
        preferences: {
          newsletter: true,
          sms: false,
          theme: 'light',
        },
      };

      set((state) => ({
        mockUsers: [...state.mockUsers, newUser],
      }));

      const { password, ...userWithoutPassword } = newUser;
      set({
        user: userWithoutPassword,
        isAuthenticated: true,
        loading: false,
      });

      return userWithoutPassword;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  logout: () => {
    set({ user: null, isAuthenticated: false, error: null });
  },

  updateProfile: async (updates) => {
    set({ loading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      set((state) => ({
        user: { ...state.user, ...updates },
        loading: false,
      }));
      return get().user;
    } catch (err) {
      set({ error: err.message, loading: false });
      throw err;
    }
  },

  clearError: () => {
    set({ error: null });
  },
}));
