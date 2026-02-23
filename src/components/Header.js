//MUI
import Tooltip from "@mui/material/Tooltip";
import Avatar from "@mui/material/Avatar";

function Header({ children }) {
  return (
    <>
      <div className="header">
        <Tooltip
          title="Syria weather"
          placement="bottom"
          style={{ width: "10%" }}
        >
          <Avatar src="/images/logo.jpg" style={{ marginRight: "20px" }} />
        </Tooltip>
        {children}
      </div>
    </>
  );
}
export default Header;
