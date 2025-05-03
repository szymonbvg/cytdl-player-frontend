import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CommonSliceState = {
  privateSearch: boolean;
};

export const commonSlice = createSlice({
  name: "common",
  initialState: {
    privateSearch: false,
  } as CommonSliceState,
  reducers: {
    setPrivateSearch: (state, action: PayloadAction<boolean>) => {
      state.privateSearch = action.payload;
    },
  },
});

export const commonActions = commonSlice.actions;