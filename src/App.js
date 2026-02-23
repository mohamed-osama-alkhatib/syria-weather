// Libs
import { useState, useMemo } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import { UserInfoContext, LoginContext } from "./Contexts/UserInfo";
import { createTheme, ThemeProvider } from "@mui/material/styles";

// Context
import { ToastProvider } from "./Contexts/ToastContext";
// components
import "./App.css";
import "./AppColors.css";
import Auth from "./components/auth/Auth";
import Home from "./components/home/Home";
import SyriaWeather from "./components/SyriaWeather";
import { users } from "./Data";

function App() {
  const muiTheme = useMemo(
    () =>
      createTheme({
        typography: {
          fontFamily: ["R"],
        },
      }),
    [],
  );

  const [userInfo, setUserInfo] = useState(users);
  const [login, setLogin] = useState({
    username: "",
    email: "",
    password: "",
    image: "",
  });

  return (
    <ThemeProvider theme={muiTheme}>
      <ToastProvider>
        <UserInfoContext.Provider value={{ userInfo, setUserInfo }}>
          <LoginContext.Provider value={{ login, setLogin }}>
            <Router>
              <Routes>
                <Route path="/" element={<SyriaWeather />} />
                <Route path="/home" element={<Home />} />
                <Route path="/auth" element={<Auth />} />
              </Routes>
            </Router>
          </LoginContext.Provider>
        </UserInfoContext.Provider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
