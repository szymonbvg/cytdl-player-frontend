import { useEffect, useState } from "react";
import { useCustomParams } from "../../hooks/useCustomParams";
import axios from "axios";
// import { useStoreSelector } from "../../hooks/store";
import "./index.css";
import { useTranslate } from "../../hooks/useTranslate";
import { MediaData } from "../../types/Media";
import MediaCard from "../../components/MediaCard/MediaCard";

export default function MediaListView() {
  const [mediaList, setMediaList] = useState<{
    data: MediaData[];
    lastDate?: number;
  }>();
  const { media } = useCustomParams();
  const translate = useTranslate();
  // const privateSearch = useStoreSelector((state) => state.common.privateSearch);

  useEffect(() => {
    if (!media) {
      return;
    }

    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/media?type=${media}`).then((res) => {
      setMediaList(res.data);
    });
  }, [media]);

  return (
    <>
      {mediaList?.data.length ? (
        <>
          <div className="media-grid">
            {mediaList?.data.map((m) => (
              <MediaCard key={m.mediaId} data={m} />
            ))}
          </div>
          <p>load more</p>
        </>
      ) : (
        <div className="no-content">
          <p>{translate("NO_CONTENT")}</p>
        </div>
      )}
    </>
  );
}
