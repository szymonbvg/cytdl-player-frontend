import "./index.css";
import { useEffect, useState } from "react";
import { useTranslate } from "../../hooks/useTranslate";
import { useWindowSize } from "../../hooks/useWindowSize";
import Input from "../../components/Input/Input";
import { useCustomParams } from "../../hooks/useCustomParams";
import { Outlet, useNavigate } from "react-router-dom";
// import { useStoreDispatch } from "../../hooks/store";
// import { commonSlice } from "../../store/Common";
// import Checkbox from "../../components/Checkbox";

export default function HomeView() {
  const [tabsVisible, setTabsVisible] = useState(true);

  // const dispatch = useStoreDispatch();
  const { media, lang } = useCustomParams();
  const translate = useTranslate();
  const navigate = useNavigate();
  const windowSize = useWindowSize();

  useEffect(() => {
    setTabsVisible(windowSize.width > 1000);
  }, [windowSize]);

  return (
    <div className="home">
      <div className="navbar">
        <Input buttonLabel={translate("SEARCH")} />
      </div>
      <div className="flex-center filled">
        {tabsVisible && (
          <div className="sidebar">
            <div className="sidebar-section">
              {["video", "audio"].map((btn) => (
                <button
                  key={btn}
                  className="btn rounded"
                  style={{ backgroundColor: media === btn ? "#2c2c2c" : "#0f0f0f" }}
                  onClick={() => {
                    navigate(`/${lang}/${btn}`);
                  }}
                >
                  {translate(btn.toUpperCase())}
                </button>
              ))}
            </div>
            {/* {media && (
              <div className="sidebar-section">
                <p className="section-name">{translate("OPTIONS")}</p>
                <Checkbox
                  onCheck={(val) => dispatch(commonSlice.actions.setPrivateSearch(val))}
                  label={translate("PRIVATE_ONLY")}
                />
              </div>
            )} */}
            <div className="sidebar-section">
              <button className="btn rounded" onClick={() => navigate(`/${lang}/download`)}>
                {translate("DOWNLOAD_SITE")}
              </button>
            </div>
          </div>
        )}
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
