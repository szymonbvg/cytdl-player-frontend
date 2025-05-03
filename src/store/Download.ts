import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DownloadData, DownloadProgress, VideoInfo } from "../types/Download";
import { MessageType, WSError } from "../types/WebSocket";

export type WebSocketSliceState = DownloadData & {
  isReady: boolean;
};

export const downloadSlice = createSlice({
  name: "download",
  initialState: {
    isReady: false,
  } as WebSocketSliceState,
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

    setError: (state, action: PayloadAction<WSError>) => {
      state.error = action.payload;
    },

    setIsReady: (state, action: PayloadAction<boolean>) => {
      state.isReady = action.payload;
    },

    cleanup: (state) => {
      state = { isReady: state.isReady };
    },
  },
});

export const downloadActions = downloadSlice.actions;
