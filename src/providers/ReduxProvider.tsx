"use client";

import { ReactNode, useEffect, useRef } from "react";
import { Provider } from "react-redux";
import { AppStore, RootState, makeStore } from "@/redux/store";

const BOOKING_STORAGE_KEY = "booking-state";

const loadPersistedState = (): Partial<RootState> | undefined => {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const raw = window.localStorage.getItem(BOOKING_STORAGE_KEY);
    if (!raw) {
      return undefined;
    }

    const parsed = JSON.parse(raw) as Partial<RootState>;
    const savedBookings = parsed?.bookSlice?.bookItems;

    if (Array.isArray(savedBookings)) {
      return {
        bookSlice: {
          bookItems: savedBookings,
        },
      };
    }
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Failed to load persisted booking state", error);
    }
  }

  return undefined;
};

const persistState = (state: RootState) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const payload = JSON.stringify({
      bookSlice: {
        bookItems: state.bookSlice.bookItems,
      },
    });

    window.localStorage.setItem(BOOKING_STORAGE_KEY, payload);
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Failed to persist booking state", error);
    }
  }
};

export default function ReduxProvider({ children }: { children: ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    const preloadedState = loadPersistedState();
    storeRef.current = makeStore(preloadedState);
  }

  useEffect(() => {
    const store = storeRef.current;
    if (!store) {
      return;
    }

    const persist = () => persistState(store.getState());

    // Persist immediately so the initial state survives refreshes
    persist();

    const unsubscribe = store.subscribe(persist);

    return () => unsubscribe();
  }, []);

  return <Provider store={storeRef.current!}>{children}</Provider>;
}
