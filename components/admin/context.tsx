"use client";

import { createContext, useContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Vehicle } from "@/lib/content/types";
import type {
  AdminArticle,
  AdminPanelId,
  AdminReview,
  AdminSettings,
  AdminStore,
} from "@/components/admin/types";

export type ToastTone = "success" | "error" | "info";

export type AdminContextValue = {
  store: AdminStore;
  seed: AdminStore;
  setStore: Dispatch<SetStateAction<AdminStore>>;
  tab: AdminPanelId;
  setTab: (tab: AdminPanelId) => void;
  updateArticle: (article: AdminArticle) => void;
  addArticle: (article: AdminArticle) => void;
  removeArticle: (id: string) => void;
  updateReview: (review: AdminReview) => void;
  addReview: (review: AdminReview) => void;
  removeReview: (id: string) => void;
  updateVehicle: (vehicle: Vehicle) => void;
  resetVehicle: (id: string) => void;
  updateSettings: <K extends keyof AdminSettings>(key: K, value: AdminSettings[K]) => void;
  notify: (message: string, tone?: ToastTone) => void;
  savedAt: Date | null;
  storageError: string | null;
  focusedArticleId: string | null;
  openArticle: (id: string) => void;
  clearFocusedArticle: () => void;
  exportStore: () => void;
  requestImport: () => void;
  copyText: (text: string, label?: string) => Promise<boolean>;
};

export const AdminContext = createContext<AdminContextValue | null>(null);

export function useAdmin(): AdminContextValue {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used inside the admin content desk.");
  }
  return context;
}
