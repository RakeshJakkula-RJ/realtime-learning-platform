import { create } from "zustand";

const useStore = create((set) => ({
  user: null,

  leaderboard: [],

  notifications: [],

  xp: 0,

  streak: 0,

  level: 1,

  setUser: (user) =>
    set({
      user,
    }),

  setLeaderboard: (leaderboard) =>
    set({
      leaderboard,
    }),

  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
    })),

  setStats: (xp, streak, level) =>
    set({
      xp,
      streak,
      level,
    }),
}));

export default useStore;
