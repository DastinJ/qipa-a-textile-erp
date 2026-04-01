import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Offline queue for pending sync operations
interface PendingOperation {
  id: string;
  table: string;
  type: 'INSERT' | 'UPDATE' | 'DELETE';
  data: Record<string, unknown>;
  timestamp: number;
}

interface AppState {
  isOnline: boolean;
  setOnline: (online: boolean) => void;
  pendingOps: PendingOperation[];
  addPendingOp: (op: Omit<PendingOperation, 'id' | 'timestamp'>) => void;
  removePendingOp: (id: string) => void;
  clearPendingOps: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      isOnline: navigator.onLine,
      setOnline: (online) => set({ isOnline: online }),
      pendingOps: [],
      addPendingOp: (op) =>
        set((state) => ({
          pendingOps: [
            ...state.pendingOps,
            { ...op, id: crypto.randomUUID(), timestamp: Date.now() },
          ],
        })),
      removePendingOp: (id) =>
        set((state) => ({
          pendingOps: state.pendingOps.filter((o) => o.id !== id),
        })),
      clearPendingOps: () => set({ pendingOps: [] }),
    }),
    { name: 'qipana-offline-queue' }
  )
);
