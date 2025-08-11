import "./index.css";
import { useEffect } from "react";
import { useTranslate } from "../../hooks/useTranslate";
import { useWindowSize } from "../../hooks/useWindowSize";
import Input from "../../components/Input/Input";
import { Outlet, useNavigate } from "react-router-dom";
import { useParamsWithLang } from "../../hooks/useParamsWithLang";
import { useStoreDispatch, useStoreSelector } from "../../hooks/store";
import { commonActions } from "../../store/Common";
import HamburgerMenu from "../../components/HamburgerMenu/HamburgerMenu";
// import Checkbox from "../../components/Checkbox";

export default function HomeView() {
  const { sidebarVisible } = useStoreSelector((state) => state.common);
  const { media, lang } = useParamsWithLang();
  const windowSize = useWindowSize();
  const dispatch = useStoreDispatch();
  const translate = useTranslate();
  const navigate = useNavigate();

  const handleTabChange = (tab: string) => {
    if (windowSize.width <= 1000) {
      dispatch(commonActions.setSidebarVisible(false));
    }

    navigate(`/${lang}/${tab}`);
  };

  useEffect(() => {
    if (windowSize.width <= 1000 && sidebarVisible === undefined) {
      dispatch(commonActions.setSidebarVisible(false));
    }

    if (windowSize.width > 1000 && sidebarVisible === true) {
      dispatch(commonActions.setSidebarVisible(undefined));
    }
  }, [windowSize]);

  return (
    <div className="home">
      <div className="navbar">
        <HamburgerMenu />
        <Input buttonLabel={translate("SEARCH")} />
      </div>
      <div className="flex-center filled">
        {sidebarVisible !== false && (
          <div className="sidebar">
            <div className="sidebar-section">
              {["video", "audio"].map((btn) => (
                <button
                  key={btn}
                  className="btn rounded"
                  style={{ backgroundColor: media === btn ? "#2c2c2c" : "#0f0f0f" }}
                  onClick={() => handleTabChange(btn)}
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
        <div
          className="content"
          style={{ display: !(windowSize.width <= 1000 && sidebarVisible) ? "block" : "none" }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
}
