import { useDispatch } from "react-redux";
import { useStoreSelector } from "../../hooks/store";
import "./HamburgerMenu.css";
import { commonActions } from "../../store/Common";

export default function HamburgerMenu() {
  const common = useStoreSelector((state) => state.common);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(
      commonActions.setSidebarVisible(common.sidebarVisible === undefined ? false : !common.sidebarVisible)
    );
  };

  return (
    <div onClick={handleToggle} className="hamburger-menu">
      <div className="line">
        <span />
      </div>
      <div className="line">
        <span />
      </div>
      <div className="line">
        <span />
      </div>
    </div>
  );
}
