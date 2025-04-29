import { configureStore } from "@reduxjs/toolkit";
import { commonSlice } from "./Common";

const store = configureStore({
  reducer: {
    common: commonSlice.reducer,
  },
});

export type StoreState = ReturnType<typeof store.getState>;
export type StoreDispatch = typeof store.dispatch;

export default store;
