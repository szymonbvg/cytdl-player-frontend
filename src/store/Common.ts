import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MediaData } from "../types/Media";

export type CommonSliceState = {
  privateSearch: boolean;
  sidebarVisible?: boolean;
  selectedMediaData?: MediaData;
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

    setSidebarVisible: (state, action: PayloadAction<boolean | undefined>) => {
      state.sidebarVisible = action.payload;
    },

    setSelectedMediaData: (state, action: PayloadAction<MediaData>) => {
      state.selectedMediaData = action.payload;
    },
  },
});

export const commonActions = commonSlice.actions;
