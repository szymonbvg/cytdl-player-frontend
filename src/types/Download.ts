import { WSError } from "./WebSocket";

export type DownloadOptionsType = {
  quality?: string;
  audioOnly?: boolean;
  owner?: string;
};

export type VideoInfo = {
  title: string;
  qualities: string[];
};

type ProgressData = {
  downloaded: number;
  total: number;
};

export type DownloadProgress = ProgressData & {
  type: "audio" | "video";
};

export type DownloadData = {
  progress?: Record<string, ProgressData>;
  info?: VideoInfo;
  error?: WSError;
  resultCode?: number;
  queued?: boolean;
};
