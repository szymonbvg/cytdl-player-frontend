import { useTranslate } from "../hooks/useTranslate";
import { useStoreDispatch, useStoreSelector } from "../hooks/store";
import { downloadActions } from "../store/Download";

export default function ErrorMessage() {
  const download = useStoreSelector((state) => state.download);
  const dispatch = useStoreDispatch();
  const translate = useTranslate();

  const confirm = () => {
    if (download.info && download.queued === undefined) {
      dispatch(downloadActions.setError(undefined));
    } else {
      dispatch(downloadActions.cleanup());
    }
  };

  return download.error ? (
    <div className="rounded" style={{ backgroundColor: "red", cursor: "pointer" }} onClick={confirm}>
      <p>{translate(`ERROR_CODE_${download.error.code}`)}</p>
    </div>
  ) : null;
}
