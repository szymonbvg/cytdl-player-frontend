import { RouteObject } from "react-router-dom";
import TranslationProvider from "../providers/TranslationProvider";
import HomeView from "../views/home/HomeView";
import DownloadView from "../views/download/DownloadView";
import MediaListView from "../views/media_list/MediaListView";
import MediaView from "../views/media/MediaView";

export const availableTranslations = ["en", "pl"];

export const routes: RouteObject[] = [
  {
    path: "/:lang?",
    element: <TranslationProvider />,
    children: [
      {
        path: "",
        element: <HomeView />,
        children: [
          { path: "video", element: <MediaListView type="video" /> },
          { path: "audio", element: <MediaListView type="audio" /> },
          {
            path: "media/:id",
            element: <MediaView />,
          },
        ],
      },
      {
        path: "download",
        element: <DownloadView />,
      },
    ],
  },
];
