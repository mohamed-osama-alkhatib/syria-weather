// Libs
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
// Components
import Dropzone from "./Dropzone";
// Context
import { UserInfoContext, LoginContext } from "../../Contexts/UserInfo";
import { useToast } from "../../Contexts/ToastContext";
// MUI
import {
  Box,
  TextField,
  Button,
  Avatar,
  Typography,
  Paper,
} from "@mui/material";
import Grid from "@mui/material/Unstable_Grid2";

const ProfilePage = () => {
  const { t } = useTranslation();
  const { showHideToast } = useToast();
  const { userInfo, setUserInfo } = useContext(UserInfoContext);
  const { login } = useContext(LoginContext);

  const user = userInfo.find((u) => login.username === u.username);

  const [displayInfo, setDisplayInfo] = useState({
    username: user?.username || "",
    email: user?.email || "",
    password: user?.password || "",
    image: user?.image || "",
  });

  const handleDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();
    reader.onload = () => {
      setDisplayInfo((prevState) => ({ ...prevState, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveChanges = () => {
    const updatedUserInfo = userInfo.map((u) =>
      u.username === login.username ? { ...u, ...displayInfo } : u,
    );
    setUserInfo(updatedUserInfo);
    showHideToast("Profile Updated Successfully");
  };

  return (
    <Box mt={4} display="flex" justifyContent="center">
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 600,
          p: 4,
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Typography variant="h4" fontWeight="800" color="#2c3e50">
            {t("Account Settings")}
          </Typography>
          <Avatar
            src={displayInfo.image}
            sx={{
              width: 60,
              height: 60,
              border: "3px solid #1976d2",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          />
        </Box>

        <Grid container spacing={4}>
          <Grid xs={12} sm={7}>
            <TextField
              label={t("username")}
              variant="outlined"
              value={displayInfo.username}
              onChange={(e) =>
                setDisplayInfo({ ...displayInfo, username: e.target.value })
              }
              fullWidth
              margin="normal"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
            <TextField
              label={t("email")}
              variant="outlined"
              value={displayInfo.email}
              onChange={(e) =>
                setDisplayInfo({ ...displayInfo, email: e.target.value })
              }
              fullWidth
              margin="normal"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
            <TextField
              label={t("password")}
              type="password"
              variant="outlined"
              value={displayInfo.password}
              onChange={(e) =>
                setDisplayInfo({ ...displayInfo, password: e.target.value })
              }
              fullWidth
              margin="normal"
              sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}
            />
          </Grid>

          <Grid
            xs={12}
            sm={5}
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
          >
            <Typography variant="subtitle2" color="textSecondary" mb={2}>
              {t("Update Picture")}
            </Typography>
            <Dropzone onDrop={handleDrop} />
          </Grid>
        </Grid>

        <Box mt={4} textAlign="center">
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{
              borderRadius: "12px",
              textTransform: "none",
              fontWeight: "bold",
              px: 4,
            }}
            onClick={handleSaveChanges}
          >
            {t("save changes")}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default ProfilePage;
