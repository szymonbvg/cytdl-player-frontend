import { useEffect, useState } from "react";
import axios from "axios";
// import { useStoreSelector } from "../../hooks/store";
import "./index.css";
import { useTranslate } from "../../hooks/useTranslate";
import { MediaData, MediaType } from "../../types/Media";
import MediaCard from "../../components/MediaCard/MediaCard";

export default function MediaListView(props: { type: MediaType }) {
  const [mediaList, setMediaList] = useState<{
    data: MediaData[];
    lastDate?: number;
  }>();
  const translate = useTranslate();
  // const privateSearch = useStoreSelector((state) => state.common.privateSearch);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/media?type=${props.type}`).then((res) => {
      setMediaList(res.data);
    });
  }, [props.type]);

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
        <div className="flex-center filled">
          <p>{translate("NO_CONTENT")}</p>
        </div>
      )}
    </>
  );
}
