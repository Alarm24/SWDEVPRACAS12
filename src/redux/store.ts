import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { bookSlice } from "./features/bookSlice";

const rootReducer = combineReducers({
  bookSlice: bookSlice.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export const makeStore = (preloadedState?: Partial<RootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
  });

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];

export const store = makeStore();
