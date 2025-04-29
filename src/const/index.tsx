import { RouteObject } from "react-router-dom";
import TranslationProvider from "../providers/TranslationProvider";
import HomeView from "../views/home/HomeView";
import DownloadView from "../views/download/DownloadView";
import DownloadProvider from "../providers/DownloadProvider";
import MediaListView from "../views/media_list/MediaListView";

export const availableTranslations = ["en", "pl"];

export const routes: RouteObject[] = [
  {
    path: "/:lang?",
    element: <TranslationProvider />,
    children: [
      {
        path: "",
        element: <HomeView />,
        children: [{ path: ":media", element: <MediaListView /> }],
      },
      {
        path: "download",
        element: (
          <DownloadProvider>
            <DownloadView />
          </DownloadProvider>
        ),
      },
    ],
  },
];
