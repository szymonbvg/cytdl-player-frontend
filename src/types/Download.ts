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

export type ProgressData = {
  type: "download" | "transcoding";
  percent?: number;
};

export type DownloadData = {
  id?: string;
  progress?: ProgressData;
  info?: VideoInfo;
  error?: WSError;
  resultCode?: number;
  queued?: boolean;
};
