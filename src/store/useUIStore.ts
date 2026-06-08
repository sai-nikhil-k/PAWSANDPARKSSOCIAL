import { create } from 'zustand'

interface UIState {
  /** Controls the post composer modal/drawer. */
  isComposerOpen: boolean
  openComposer: () => void
  closeComposer: () => void

  /** Global toast notification (simple one at a time). */
  toast: { message: string; type: 'success' | 'error' | 'info' } | null
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void
  clearToast: () => void

  /** Park filter sheet. */
  isFilterSheetOpen: boolean
  openFilterSheet: () => void
  closeFilterSheet: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isComposerOpen: false,
  openComposer: () => set({ isComposerOpen: true }),
  closeComposer: () => set({ isComposerOpen: false }),

  toast: null,
  showToast: (message, type = 'info') => set({ toast: { message, type } }),
  clearToast: () => set({ toast: null }),

  isFilterSheetOpen: false,
  openFilterSheet: () => set({ isFilterSheetOpen: true }),
  closeFilterSheet: () => set({ isFilterSheetOpen: false }),
}))
