// Libs
import { useState } from "react";
import { useTranslation } from "react-i18next";
import SwipeableViews from "react-swipeable-views";
import { autoPlay } from "react-swipeable-views-utils";
// MUI
import Box from "@mui/material/Box";
import MobileStepper from "@mui/material/MobileStepper";
import Typography from "@mui/material/Typography";

const AutoPlaySwipeableViews = autoPlay(SwipeableViews);

const images = [
  { label: "Damascus, Umayyad Mosque", imgPath: "/images/damascus.jpeg" },
  { label: "Aleppo, Aleppo Citadel", imgPath: "/images/aleppo.jpg" },
  { label: "Homs, Khalid Mosque", imgPath: "/images/KhalidMosque.webp" },
  { label: "Hama, Norias", imgPath: "/images/hama.jpg" },
  { label: "Daraa, Bosra Amphitheattre", imgPath: "/images/bosra.jpg" },
];

function PrimitiveView() {
  const { t, i18n } = useTranslation();
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = images.length;

  const handleStepChange = (step) => {
    setActiveStep(step);
  };

  return (
    <Box sx={{ maxWidth: 800, flexGrow: 1, margin: "0 auto", mt: 4 }}>
      <Box
        sx={{
          position: "relative",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
        }}
      >
        <AutoPlaySwipeableViews
          axis={(i18n.language === "ar") === "rtl" ? "x-reverse" : "x"}
          index={activeStep}
          onChangeIndex={handleStepChange}
          enableMouseEvents
        >
          {images.map((step, index) => (
            <div key={step.label}>
              {Math.abs(activeStep - index) <= 2 ? (
                <Box sx={{ position: "relative" }}>
                  <Box
                    component="img"
                    sx={{
                      height: 450,
                      display: "block",
                      maxWidth: "100%",
                      width: "100%",
                      objectFit: "cover",
                    }}
                    src={step.imgPath}
                    alt={step.label}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                      padding: "40px 20px 20px",
                      color: "white",
                    }}
                  >
                    <Typography variant="h5" fontWeight="bold">
                      {t(step.label)}
                    </Typography>
                  </Box>
                </Box>
              ) : null}
            </div>
          ))}
        </AutoPlaySwipeableViews>
      </Box>
      <MobileStepper
        sx={{
          justifyContent: "center",
          background: "transparent",
          mt: 2,
          "& .MuiMobileStepper-dotActive": {
            backgroundColor: "#1976d2",
            transform: "scale(1.3)",
          },
          "& .MuiMobileStepper-dot": { transition: "all 0.3s ease" },
        }}
        steps={maxSteps}
        position="static"
        activeStep={activeStep}
      />
    </Box>
  );
}

export default PrimitiveView;
