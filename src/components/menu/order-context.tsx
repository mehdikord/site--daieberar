"use client";

import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { dishes, type Dish } from "@/lib/data";

type OrderState = Record<string, number>;
type Action = { type: "set"; slug: string; qty: number } | { type: "add"; slug: string; qty?: number } | { type: "clear" } | { type: "hydrate"; state: OrderState };

const STORAGE_KEY = "daeibarar-order";
const MAX_QTY = 30;
const INITIAL: OrderState = {};

function reducer(state: OrderState, action: Action): OrderState {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "clear":
      return {};
    case "add": {
      const qty = Math.min(MAX_QTY, (state[action.slug] ?? 0) + (action.qty ?? 1));
      return { ...state, [action.slug]: qty };
    }
    case "set": {
      const next = { ...state };
      if (action.qty <= 0) delete next[action.slug];
      else next[action.slug] = Math.min(MAX_QTY, action.qty);
      return next;
    }
  }
}

type OrderContextValue = {
  items: { dish: Dish; qty: number }[];
  count: number;
  total: number;
  qtyOf: (slug: string) => number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INITIAL);

  // Restore a saved order once, then keep storage in sync.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as OrderState;
        const valid = Object.fromEntries(
          Object.entries(parsed).filter(([slug, qty]) => dishes.some((d) => d.slug === slug) && Number.isInteger(qty) && qty > 0),
        );
        dispatch({ type: "hydrate", state: valid });
      }
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  useEffect(() => {
    if (state === INITIAL) return; // nothing changed yet; keep the saved order intact
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage unavailable */
    }
  }, [state]);

  const value = useMemo<OrderContextValue>(() => {
    const items = dishes.filter((d) => state[d.slug]).map((dish) => ({ dish, qty: state[dish.slug] }));
    return {
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.dish.price, 0),
      qtyOf: (slug) => state[slug] ?? 0,
      add: (slug, qty) => dispatch({ type: "add", slug, qty }),
      setQty: (slug, qty) => dispatch({ type: "set", slug, qty }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [state]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used inside OrderProvider");
  return ctx;
}
