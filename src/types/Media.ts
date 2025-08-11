export type MediaInfo = {
  mediaId: string;
  title: string;
  createdAt: number;
};

export type MediaData = MediaInfo & {
  isPublic: boolean;
};

export type MediaType = "video" | "audio";
