import "./App.css";
import DownloadWrapper from "./providers/DownloadProvider";
import DownloadView from "./views/Download/DownloadView";
import { Route, Routes } from "react-router-dom";
import TranslationProvider from "./providers/TranslationProvider";

export default function App() {
  return (
    <DownloadWrapper>
      <Routes>
        <Route path="/:lang?/*" element={<TranslationProvider />}>
          <Route path="download" element={<DownloadView />} />
        </Route>
      </Routes>
    </DownloadWrapper>
  );
}