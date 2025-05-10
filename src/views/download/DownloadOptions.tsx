import QualitySelector from "../../components/QualitySelector/QualitySelector";
import { useTranslate } from "../../hooks/useTranslate";
import Checkbox from "../../components/Checkbox/Checkbox";
import { useStoreDispatch, useStoreSelector } from "../../hooks/store";
import { downloadActions } from "../../store/Download";

export default function DownloadOptions(props: { onDownloadStart: () => void }) {
  const download = useStoreSelector((state) => state.download);
  const dispatch = useStoreDispatch();
  const translate = useTranslate();

  const selectQuality = (q: string) => {
    dispatch(
      downloadActions.setUserOptions({
        ...download.userOptions,
        quality: download.userOptions?.quality === q ? undefined : q,
      })
    );
  };

  return (
    <>
      <div className="flex-center filled">
        <div className="option flex-center filled">
          <Checkbox
            id="audio-only"
            label={translate("AUDIO_ONLY")}
            onCheck={(value) => {
              dispatch(downloadActions.setUserOptions({ audioOnly: value }));
            }}
          />
        </div>
        {!download.userOptions?.audioOnly && (
          <div className="option flex-center filled">
            <div className="qualities flex-center filled">
              <QualitySelector onSelect={selectQuality} />
            </div>
          </div>
        )}
      </div>
      <button
        className="btn rounded"
        disabled={
          (!download.userOptions?.audioOnly && !download.userOptions?.quality) || download.error !== undefined
        }
        onClick={props.onDownloadStart}
      >
        {translate("DOWNLOAD")}
      </button>
    </>
  );
}
