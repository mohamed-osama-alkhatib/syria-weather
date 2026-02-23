// Libs
import { useState, useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import moment from "moment";
//Components
import "./Home.css";
import Header from "../Header";
import { citiesData } from "../../Data";
import PrimitiveView from "./PrimitiveView";
import TodayWeather from "./TodayWeather";
import FiveDaysWeather from "./FiveDaysWeather";
import Hourly from "./Hourly";
import ProfilePage from "./Profile";
// Context
import { UserInfoContext, LoginContext } from "../../Contexts/UserInfo";
import { TempContext } from "../../Contexts/Temp";
// MUI
import {
  Box,
  Container,
  TextField,
  Autocomplete,
  Tooltip,
  Avatar,
  BottomNavigation,
  BottomNavigationAction,
  Menu,
  MenuItem,
  Button,
  ButtonGroup,
} from "@mui/material";
import PopupState, { bindTrigger, bindMenu } from "material-ui-popup-state";
import {
  DateRange as DateRangeIcon,
  Today as TodayIcon,
  AccessTime as AccessTimeIcon,
  Settings as SettingsIcon,
  WbSunny as WbSunnyIcon,
} from "@mui/icons-material";

function Home() {
  const { t, i18n } = useTranslation();
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    moment.locale(lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  };

  const EnglishHandler = () => changeLanguage("en");
  const ArabicHandler = () => changeLanguage("ar");

  const [citySelected, setCitySelected] = useState("Damascus");
  const [lat, setLat] = useState(33.5102);
  const [lng, setLng] = useState(36.29128);
  const [activeTab, setActiveTab] = useState("home");

  const { userInfo } = useContext(UserInfoContext);
  const { login } = useContext(LoginContext);

  const user = userInfo?.find((u) => login.username === u.username) || login;

  useEffect(() => {
    const selected = citiesData.find((c) => c.city === citySelected);
    if (selected) {
      setLat(selected.lat);
      setLng(selected.lng);
    }
  }, [citySelected]);

  const renderContent = () => {
    switch (activeTab) {
      case "today":
        return <TodayWeather />;
      case "hourly":
        return <Hourly />;
      case "tenDay":
        return <FiveDaysWeather />;
      case "profile":
        return <ProfilePage />;
      default:
        return <PrimitiveView />;
    }
  };

  return (
    <TempContext.Provider value={{ lat, lng, citySelected }}>
      <Box
        sx={{
          minHeight: "100vh",
          pb: 10,
          direction: i18n.language === "ar" ? "rtl" : "ltr",
        }}
        className="home-container"
      >
        <Header>
          <Autocomplete
            sx={{
              width: 250,
              background: "rgba(255,255,255,0.8)",
              borderRadius: "20px",
              padding: "0 15px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
              "& .MuiInput-underline:before": { borderBottom: "none" },
              "& .MuiInput-underline:after": { borderBottom: "none" },
              "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
                borderBottom: "none",
              },
            }}
            options={citiesData}
            getOptionLabel={(option) => t(option.city)}
            value={citiesData.find((c) => c.city === citySelected) || null}
            onChange={(event, newValue) => {
              if (newValue) setCitySelected(newValue.city);
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={t("Search City...")}
                variant="standard"
                sx={{ pt: 1, pb: 1 }}
              />
            )}
          />

          <Tooltip title={user?.email || "User"} placement="bottom">
            <Avatar
              src={user?.image}
              sx={{
                cursor: "pointer",
                ml: 3,
                border: "2px solid #fff",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                width: 45,
                height: 45,
              }}
              onClick={() => setActiveTab("profile")}
            />
          </Tooltip>
        </Header>

        <Container maxWidth="md" sx={{ mt: 5, mb: 12 }}>
          {renderContent()}
        </Container>

        <PopupState variant="popover" popupId="settings-menu">
          {(popupState) => (
            <>
              <BottomNavigation
                showLabels
                className="footer"
                value={activeTab}
                onChange={(event, newValue) => setActiveTab(newValue)}
                sx={{
                  "& .Mui-selected": { color: "#1976d2", fontWeight: "bold" },
                }}
              >
                <BottomNavigationAction
                  label={t("Home")}
                  value="home"
                  icon={<TodayIcon />}
                />
                <BottomNavigationAction
                  label={t("Today")}
                  value="today"
                  icon={<WbSunnyIcon />}
                />
                <BottomNavigationAction
                  label={t("Hourly")}
                  value="hourly"
                  icon={<AccessTimeIcon />}
                />
                <BottomNavigationAction
                  label={t("5 Days")}
                  value="tenDay"
                  icon={<DateRangeIcon />}
                />
                <BottomNavigationAction
                  {...bindTrigger(popupState)}
                  label={t("Settings")}
                  icon={<SettingsIcon />}
                />
              </BottomNavigation>

              <Menu
                {...bindMenu(popupState)}
                PaperProps={{
                  sx: { borderRadius: "15px", padding: 1, minWidth: 200 },
                }}
              >
                <MenuItem
                  onClick={() => {
                    setActiveTab("profile");
                    popupState.close();
                  }}
                >
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ borderRadius: "10px", textTransform: "none" }}
                  >
                    {t("Profile")}
                  </Button>
                </MenuItem>
                <MenuItem onClick={popupState.close}>
                  <ButtonGroup
                    variant="outlined"
                    size="small"
                    fullWidth
                    sx={{ borderRadius: "10px" }}
                  >
                    <Button onClick={EnglishHandler}>EN</Button>
                    <Button onClick={ArabicHandler}>AR</Button>
                  </ButtonGroup>
                </MenuItem>
              </Menu>
            </>
          )}
        </PopupState>
      </Box>
    </TempContext.Provider>
  );
}

export default Home;
