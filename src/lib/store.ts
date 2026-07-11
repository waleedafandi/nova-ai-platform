import { create } from 'zustand';
import type { PageKey, ChatConversation, Message, UserProfile, Notification, UserPreferences } from '@/types';

interface AppState {
  // Navigation
  currentPage: PageKey;
  previousPage: PageKey | null;
  navigate: (page: PageKey) => void;
  goBack: () => void;

  // Sidebar
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapse: () => void;

  // Chat
  conversations: ChatConversation[];
  activeConversationId: string | null;
  chatStatus: 'idle' | 'streaming' | 'error' | 'paused';
  setActiveConversation: (id: string | null) => void;
  addConversation: (conv: ChatConversation) => void;
  updateConversation: (id: string, updates: Partial<ChatConversation>) => void;
  deleteConversation: (id: string) => void;
  addMessage: (conversationId: string, message: Message) => void;
  updateMessage: (conversationId: string, messageId: string, updates: Partial<Message>) => void;
  setChatStatus: (status: 'idle' | 'streaming' | 'error' | 'paused') => void;

  // User
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (user: UserProfile) => void;
  logout: () => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;

  // Right drawer
  rightDrawerOpen: boolean;
  toggleRightDrawer: () => void;
  setRightDrawerOpen: (open: boolean) => void;

  // Notifications
  notifications: Notification[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Command palette
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  // Mobile nav
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Navigation
  currentPage: 'landing',
  previousPage: null,
  navigate: (page) =>
    set((state) => ({
      previousPage: state.currentPage,
      currentPage: page,
      rightDrawerOpen: false,
    })),
  goBack: () => {
    const { previousPage } = get();
    if (previousPage) {
      set((state) => ({
        currentPage: previousPage,
        previousPage: state.currentPage,
      }));
    }
  },

  // Sidebar
  sidebarOpen: true,
  sidebarCollapsed: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebarCollapse: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  // Chat
  conversations: [],
  activeConversationId: null,
  chatStatus: 'idle',
  setActiveConversation: (id) => set({ activeConversationId: id }),
  addConversation: (conv) =>
    set((state) => ({ conversations: [conv, ...state.conversations] })),
  updateConversation: (id, updates) =>
    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === id ? { ...c, ...updates } : c
      ),
    })),
  deleteConversation: (id) =>
    set((state) => ({
      conversations: state.conversations.filter((c) => c.id !== id),
      activeConversationId:
        state.activeConversationId === id ? null : state.activeConversationId,
    })),
  addMessage: (conversationId, message) =>
    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === conversationId
          ? { ...c, messages: [...c.messages, message], updatedAt: new Date() }
          : c
      ),
    })),
  updateMessage: (conversationId, messageId, updates) =>
    set((state) => ({
      conversations: state.conversations.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId ? { ...m, ...updates } : m
              ),
            }
          : c
      ),
    })),
  setChatStatus: (status) => set({ chatStatus: status }),

  // User
  user: null,
  isAuthenticated: false,
  login: (user) =>
    set({ user, isAuthenticated: true }),
  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      conversations: [],
      activeConversationId: null,
      currentPage: 'landing',
    }),
  updatePreferences: (prefs) =>
    set((state) => ({
      user: state.user
        ? {
            ...state.user,
            preferences: { ...state.user.preferences, ...prefs },
          }
        : null,
    })),

  // Right drawer
  rightDrawerOpen: false,
  toggleRightDrawer: () =>
    set((state) => ({ rightDrawerOpen: !state.rightDrawerOpen })),
  setRightDrawerOpen: (open) => set({ rightDrawerOpen: open }),

  // Notifications
  notifications: [],
  unreadCount: 0,
  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    })),
  markAllNotificationsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    })),

  // Command palette
  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),

  // Mobile nav
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
}));