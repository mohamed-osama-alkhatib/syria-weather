// Libs
import { useState, useContext, useEffect } from "react";
import axios from "axios";
import moment from "moment";
import { useTranslation } from "react-i18next";
// Context
import { TempContext } from "../../Contexts/Temp";
// MUI
import { Box, Card, CardContent, Typography } from "@mui/material";

function TodayWeather() {
  const { t, i18n } = useTranslation();
  const [date, setDate] = useState({ todayDate: "", today: "" });
  const { lat, lng, citySelected } = useContext(TempContext);
  const [tempToday, setTempToday] = useState({
    city: "Loading...",
    temp: "--",
    weather: "--",
    icon: "",
  });

  const API_KEY = "c45f59c58082429074131bda46df4834";

  useEffect(() => {
    if (lat !== 0 && lng !== 0) {
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric`,
        )
        .then((response) => {
          const currentWeatherData = response.data;
          setTempToday({
            city: citySelected,
            temp: Math.round(currentWeatherData.main.temp),
            weather: currentWeatherData.weather[0].description,
            icon: `https://openweathermap.org/img/wn/${currentWeatherData.weather[0].icon}@4x.png`,
          });
        })
        .catch((error) => console.log("=====< Error >=====", error));
    }
  }, [lat, lng, citySelected]);

  useEffect(() => {
    setDate({
      todayDate: moment().format("MMM Do YYYY"),
      today: moment().format("dddd"),
    });
  }, []);

  return (
    <Box display="flex" justifyContent="center" alignItems="center" my={4}>
      <Card
        sx={{
          minWidth: { xs: "100%", sm: 400 },
          background:
            "linear-gradient(135deg, rgba(109, 213, 237, 0.9) 0%, rgba(33, 147, 176, 0.9) 100%)",
          backdropFilter: "blur(10px)",
          color: "white",
          borderRadius: "25px",
          boxShadow: "0 20px 40px rgba(33, 147, 176, 0.3)",
          p: 3,
          position: "relative",
          overflow: "visible",
        }}
      >
        <CardContent sx={{ position: "relative", zIndex: 1 }}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="flex-start"
          >
            <Box>
              <Typography variant="h4" fontWeight="800" letterSpacing={1}>
                {t(tempToday.city)}
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mt: 1 }}>
                {t(date.today)}
              </Typography>
              <Typography variant="subtitle2" sx={{ opacity: 0.7 }}>
                {date.todayDate}
              </Typography>
            </Box>
            {tempToday.icon && (
              <img
                src={tempToday.icon}
                alt="Weather Icon"
                style={{
                  width: 150,
                  height: 150,
                  position: "absolute",
                  ...(i18n.language === "ar"
                    ? { left: -10, right: "auto" }
                    : { right: -10, left: "auto" }),
                  filter: "drop-shadow(0px 10px 10px rgba(0,0,0,0.2))",
                }}
              />
            )}
          </Box>
          <Box
            mt={6}
            display="flex"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography
              variant="h1"
              fontWeight="bold"
              sx={{ textShadow: "2px 4px 10px rgba(0,0,0,0.2)" }}
            >
              {tempToday.temp}°
            </Typography>
            <Typography
              variant="h5"
              sx={{ textTransform: "capitalize", fontWeight: "500", mt: 3 }}
            >
              {t(tempToday.weather)}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default TodayWeather;
