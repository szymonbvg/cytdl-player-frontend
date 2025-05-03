import { configureStore } from "@reduxjs/toolkit";
import { commonSlice } from "./Common";
import { wsMiddleware } from "./websocket/middleware";
import { downloadSlice } from "./Download";

const store = configureStore({
  reducer: {
    common: commonSlice.reducer,
    download: downloadSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(wsMiddleware),
});

export type StoreState = ReturnType<typeof store.getState>;
export type StoreDispatch = typeof store.dispatch;

export default store;
