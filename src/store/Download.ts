import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DownloadData, DownloadOptionsType, DownloadProgress, VideoInfo } from "../types/Download";
import { MessageType, WSError } from "../types/WebSocket";

export type DownloadSliceState = DownloadData & {
  isReady: boolean;
  userOptions?: DownloadOptionsType;
};

export const downloadSlice = createSlice({
  name: "download",
  initialState: {
    isReady: false,
  } as DownloadSliceState,
  reducers: {
    updateQueueStatus: (state, action: PayloadAction<MessageType>) => {
      state.queued = state.queued === false ? false : action.payload === MessageType.DOWNLOAD_QUEUED;
    },

    updateDownloadProgress: (state, action: PayloadAction<DownloadProgress>) => {
      const { type, total, downloaded } = action.payload;
      const progress = state.progress ?? {};
      progress[type] = { total, downloaded };
      state.progress = progress;
    },

    setInfo: (state, action: PayloadAction<VideoInfo>) => {
      state.info = action.payload;
    },

    setResultCode: (state, action: PayloadAction<number>) => {
      state.resultCode = action.payload;
    },

    setError: (state, action: PayloadAction<WSError | undefined>) => {
      state.error = action.payload;
    },

    setIsReady: (state, action: PayloadAction<boolean>) => {
      state.isReady = action.payload;
    },

    setUserOptions: (state, action: PayloadAction<DownloadOptionsType>) => {
      state.userOptions = action.payload;
    },

    cleanup: (state) => {
      Object.entries(state).forEach(([key, _value]) => {
        if (key === "isReady") return;
        (state[key as keyof DownloadSliceState] as typeof _value | undefined) = undefined;
      });
    },
  },
});

export const downloadActions = downloadSlice.actions;
