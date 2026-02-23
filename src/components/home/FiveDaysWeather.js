// Libs
import { useEffect, useContext, useState } from "react";
import axios from "axios";
import moment from "moment";
import { useTranslation } from "react-i18next";
// MUI
import Grid from "@mui/material/Unstable_Grid2";
import { Box, Card, Typography, CircularProgress } from "@mui/material";
// Context
import { TempContext } from "../../Contexts/Temp";

function FiveDaysWeather() {
  const { t } = useTranslation();
  const { lat, lng } = useContext(TempContext);
  const [dailyData, setDailyData] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = "c45f59c58082429074131bda46df4834";

  useEffect(() => {
    if (lat !== 0 && lng !== 0) {
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric`,
        )
        .then((response) => {
          const dailyForecasts = response.data.list.filter((reading) =>
            reading.dt_txt.includes("12:00:00"),
          );
          setDailyData(dailyForecasts);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching daily data:", error);
          setLoading(false);
        });
    }
  }, [lat, lng]);

  if (loading)
    return (
      <Box textAlign="center" my={5}>
        <CircularProgress color="primary" />
      </Box>
    );

  return (
    <Box sx={{ width: "100%", mt: 4 }}>
      <Typography variant="h5" fontWeight="800" mb={3} ml={2} color="#2c3e50">
        {t("5-Day Forecast")}
      </Typography>
      <Grid container spacing={2} justifyContent="center">
        {dailyData.map((day, index) => (
          <Grid xs={6} sm={4} md={2.4} key={index}>
            <Card
              sx={{
                padding: "20px 10px",
                textAlign: "center",
                borderRadius: "20px",
                background: "rgba(255, 255, 255, 0.8)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
                transition: "all 0.3s ease",
                cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.4)",
                "&:hover": {
                  transform: "translateY(-10px)",
                  boxShadow: "0 15px 30px rgba(33, 147, 176, 0.15)",
                },
              }}
            >
              <Typography variant="subtitle1" fontWeight="bold" color="#34495e">
                {t(moment(day.dt_txt).format("dddd"))}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {moment(day.dt_txt).format("DD MMM")}
              </Typography>
              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                alt="icon"
                style={{ width: 70, height: 70, margin: "10px 0" }}
              />
              <Typography variant="h5" fontWeight="800" color="#2c3e50">
                {Math.round(day.main.temp)}°C
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  textTransform: "capitalize",
                  color: "#7f8c8d",
                  fontWeight: "bold",
                }}
              >
                {t(day.weather[0].description)}
              </Typography>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default FiveDaysWeather;
