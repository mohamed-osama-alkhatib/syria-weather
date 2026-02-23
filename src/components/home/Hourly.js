// Libs
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import moment from "moment";
import { useTranslation } from "react-i18next";
// Context
import { TempContext } from "../../Contexts/Temp";
// MUI
import { Box, Card, Typography, CircularProgress } from "@mui/material";

function Hourly() {
  const { t } = useTranslation();
  const { lat, lng } = useContext(TempContext);
  const [hourlyData, setHourlyData] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = "c45f59c58082429074131bda46df4834";

  useEffect(() => {
    if (lat !== 0 && lng !== 0) {
      axios
        .get(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lng}&appid=${API_KEY}&units=metric`,
        )
        .then((response) => {
          const next24Hours = response.data.list.slice(0, 8);
          setHourlyData(next24Hours);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching hourly data:", error);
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
    <Box sx={{ mt: 12 }}>
      <Typography variant="h5" fontWeight="800" mb={6} ml={2} color="#2c3e50">
        {t("Todays Timeline")}
      </Typography>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          overflowX: "auto",
          p: 2,
          "&::-webkit-scrollbar": { display: "none" }, // إخفاء شريط التمرير للمسة عصرية
        }}
      >
        {hourlyData.map((hour, index) => (
          <Card
            key={index}
            sx={{
              minWidth: 100,
              padding: "20px 10px",
              textAlign: "center",
              borderRadius: "40px",
              background:
                index === 0
                  ? "linear-gradient(135deg, #6dd5ed 0%, #2193b0 100%)"
                  : "rgba(255, 255, 255, 0.7)",
              color: index === 0 ? "#fff" : "#333",
              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
              backdropFilter: "blur(10px)",
              transition: "transform 0.3s ease",
              flexShrink: 0,
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: "0 12px 25px rgba(0,0,0,0.1)",
              },
            }}
          >
            <Typography
              variant="subtitle2"
              fontWeight="bold"
              sx={{ opacity: 0.8 }}
            >
              {moment(hour.dt_txt).format("h A")}
            </Typography>
            <img
              src={`https://openweathermap.org/img/wn/${hour.weather[0].icon}@2x.png`}
              alt="icon"
              style={{
                width: 60,
                height: 60,
                margin: "10px 0",
                filter:
                  index === 0
                    ? "drop-shadow(0px 4px 4px rgba(0,0,0,0.2))"
                    : "none",
              }}
            />
            <Typography variant="h6" fontWeight="bold">
              {Math.round(hour.main.temp)}°
            </Typography>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default Hourly;
