import "./MediaCard.css";
import { Link } from "react-router-dom";
import { MediaInfo } from "../../types/Media";
import { useStoreDispatch, useStoreSelector } from "../../hooks/store";
import { commonActions } from "../../store/Common";
import { getFormattedDate } from "../../util/Common";
import { useParamsWithLang } from "../../hooks/useParamsWithLang";

export default function MediaCard(props: { data: MediaInfo }) {
  const { lang } = useParamsWithLang();
  const { privateSearch } = useStoreSelector((state) => state.common);
  const dispatch = useStoreDispatch();

  const updateSelectedMedia = () => {
    dispatch(commonActions.setSelectedMediaData({ ...props.data, isPublic: !privateSearch }));
  };

  return (
    <Link className="media-card" onClick={updateSelectedMedia} to={`/${lang}/media/${props.data.mediaId}`}>
      <div className="thumbnail">
        <img src={`${import.meta.env.VITE_BACKEND_URL}/api/thumb/${props.data.mediaId}`} />
      </div>
      <div className="card-info">
        <p className="card-title">{props.data.title}</p>
        <p className="card-date">{getFormattedDate(props.data.createdAt)}</p>
      </div>
    </Link>
  );
}
