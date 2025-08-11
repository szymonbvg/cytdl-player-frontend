export enum MessageType {
  ERROR = "error",
  START_DOWNLOAD = "start.download",
  DOWNLOAD_STARTED = "download.started",
  DOWNLOAD_FINISHED = "download.finished",
  DOWNLOAD_PROGRESS = "download.progress",
  DOWNLOAD_PROGRESS_TRANSCODING = "download.progress.transcoding",
  DOWNLOAD_QUEUED = "download.queued",
  VIDEO_GET_INFO = "video.get.info",
  VIDEO_INFO = "video.info",
}

export type WSMessage = {
  type: MessageType;
  data?: unknown;
};

export type WSError = {
  code: number;
  additionalData?: string;
};
