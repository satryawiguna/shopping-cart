"use client";

import { create } from "zustand";

export interface Toast {
  id: string;
  message: string;
  exiting?: boolean;
}

interface ToastState {
  toasts: Toast[];
  showToast: (message: string) => void;
  dismissToast: (id: string) => void;
}

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],

  showToast: (message) => {
    const id = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);
    set((state) => ({
      toasts: [...state.toasts, { id, message }],
    }));

    // Auto-dismiss after 2 seconds
    setTimeout(() => {
      // Mark as exiting for animation
      set((state) => ({
        toasts: state.toasts.map((t) =>
          t.id === id ? { ...t, exiting: true } : t
        ),
      }));

      // Remove after exit animation (300ms)
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, 300);
    }, 2000);
  },

  dismissToast: (id) => {
    set((state) => ({
      toasts: state.toasts.map((t) =>
        t.id === id ? { ...t, exiting: true } : t
      ),
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 300);
  },
}));
