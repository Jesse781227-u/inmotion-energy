"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { EnquiryLine, EquipmentProduct } from "@/lib/types";

const STORAGE_KEY = "inmotion-enquiry-v1";

type EnquiryContextValue = {
  items: EnquiryLine[];
  count: number;
  hydrated: boolean;
  trayOpen: boolean;
  addItem: (product: Pick<EquipmentProduct, "slug" | "name">, quantity?: string) => void;
  removeItem: (slug: string) => void;
  updateItem: (slug: string, patch: Partial<Omit<EnquiryLine, "slug" | "name">>) => void;
  clear: () => void;
  setTrayOpen: (open: boolean) => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within EnquiryProvider");
  }
  return context;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnquiryLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [trayOpen, setTrayOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (item): item is EnquiryLine =>
                typeof item?.slug === "string" && typeof item?.name === "string",
            ),
          );
        }
      }
    } catch {
      // A disabled or full localStorage should not break the catalogue.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage failures — session state still works.
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (product: Pick<EquipmentProduct, "slug" | "name">, quantity = "1") => {
      setItems((current) => {
        const existing = current.find((item) => item.slug === product.slug);
        if (existing) {
          return current.map((item) =>
            item.slug === product.slug
              ? { ...item, quantity: quantity || item.quantity }
              : item,
          );
        }
        return [
          ...current,
          { slug: product.slug, name: product.name, quantity: quantity || "1", note: "" },
        ];
      });
      setTrayOpen(true);
    },
    [],
  );

  const removeItem = useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const updateItem = useCallback(
    (slug: string, patch: Partial<Omit<EnquiryLine, "slug" | "name">>) => {
      setItems((current) =>
        current.map((item) => (item.slug === slug ? { ...item, ...patch } : item)),
      );
    },
    [],
  );

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<EnquiryContextValue>(
    () => ({
      items,
      count: items.length,
      hydrated,
      trayOpen,
      addItem,
      removeItem,
      updateItem,
      clear,
      setTrayOpen,
    }),
    [items, hydrated, trayOpen, addItem, removeItem, updateItem, clear],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}
