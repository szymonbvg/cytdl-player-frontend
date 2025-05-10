import { useTranslate } from "../../hooks/useTranslate";

export default function DownloadStatusSection(props: { status: "queued" | "started" }) {
  const translate = useTranslate();

  return <div className="flex-center filled">{translate(props.status.toUpperCase())}</div>;
}
