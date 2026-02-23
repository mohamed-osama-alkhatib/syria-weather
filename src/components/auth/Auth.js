// Libs
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
// Components
import "./Auth.css";
import Header from "../Header";
// Context
import { useToast } from "../../Contexts/ToastContext";
import { UserInfoContext, LoginContext } from "../../Contexts/UserInfo";
// MUI
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

function Auth() {
  const [isActive, setIsActive] = useState(false);

  const [signUpInput, setSignUpInput] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [signInInput, setSignInInput] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();
  const { showHideToast } = useToast();

  const { userInfo, setUserInfo } = useContext(UserInfoContext);
  const { setLogin } = useContext(LoginContext);

  function validateInputs() {
    const users = userInfo || [];

    const isUsernameValid = /^[A-Za-z0-9_]+$/.test(signUpInput.username);
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signUpInput.email);
    const isPasswordValid = signUpInput.password.length >= 8;
    const isUsernameUnique = !users.some(
      (user) => user.username === signUpInput.username,
    );

    if (!isUsernameValid) {
      showHideToast(
        "Username can only contain letters, numbers, and underscores.",
      );
      return false;
    }
    if (!isEmailValid) {
      showHideToast("Please enter a valid email address.");
      return false;
    }
    if (!isPasswordValid) {
      showHideToast("Password must be at least 8 characters.");
      return false;
    }
    if (!isUsernameUnique) {
      showHideToast("Username already exists. Please choose another.");
      return false;
    }
    return true;
  }

  function signUpSuccessfully() {
    if (validateInputs()) {
      const users = userInfo || [];
      setUserInfo([
        ...users,
        {
          username: signUpInput.username,
          email: signUpInput.email,
          password: signUpInput.password,
        },
      ]);
      showHideToast("Account Created Successfully! Please Sign In.");
      setIsActive(false);
      setSignUpInput({ username: "", email: "", password: "" });
    }
  }

  function loginSuccessfully() {
    const users = userInfo || [];
    const user = users.find(
      (u) =>
        u.username === signInInput.username &&
        u.password === signInInput.password,
    );

    if (user) {
      setLogin(user);
      showHideToast("Logged in Successfully!");
      navigate("/home");
    } else {
      showHideToast("Invalid username or password.");
    }
  }

  return (
    <>
      <Header>
        <div className="marquee-container">
          <Typography className="marquee-text">
            Welcome to our website, Our site provides all weather services
            within the Syrian region.
          </Typography>
        </div>
      </Header>

      <div className="auth-page-container">
        <Container maxWidth="md" className="auth-wrapper">
          <div
            className={`auth-container ${isActive ? "right-panel-active" : ""}`}
          >
            <div className="form-container sign-up-container">
              <form onSubmit={(e) => e.preventDefault()}>
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  Create Account
                </Typography>
                <TextField
                  label="Username"
                  variant="outlined"
                  fullWidth
                  value={signUpInput.username}
                  onChange={(e) =>
                    setSignUpInput({ ...signUpInput, username: e.target.value })
                  }
                  margin="normal"
                />
                <TextField
                  label="Email"
                  type="email"
                  variant="outlined"
                  fullWidth
                  value={signUpInput.email}
                  onChange={(e) =>
                    setSignUpInput({ ...signUpInput, email: e.target.value })
                  }
                  margin="normal"
                />
                <TextField
                  label="Password"
                  type="password"
                  variant="outlined"
                  fullWidth
                  value={signUpInput.password}
                  onChange={(e) =>
                    setSignUpInput({ ...signUpInput, password: e.target.value })
                  }
                  margin="normal"
                />
                <Button
                  variant="contained"
                  size="large"
                  className="action-btn mt-3"
                  onClick={signUpSuccessfully}
                >
                  Sign Up
                </Button>

                <p className="mobile-toggle-text">
                  Already have an account?{" "}
                  <span onClick={() => setIsActive(false)}>Sign In</span>
                </p>
              </form>
            </div>

            <div className="form-container sign-in-container">
              <form onSubmit={(e) => e.preventDefault()}>
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  Sign In
                </Typography>
                <TextField
                  label="Username"
                  variant="outlined"
                  fullWidth
                  value={signInInput.username}
                  onChange={(e) =>
                    setSignInInput({ ...signInInput, username: e.target.value })
                  }
                  margin="normal"
                />
                <TextField
                  label="Password"
                  type="password"
                  variant="outlined"
                  fullWidth
                  value={signInInput.password}
                  onChange={(e) =>
                    setSignInInput({ ...signInInput, password: e.target.value })
                  }
                  margin="normal"
                />
                <Button
                  variant="contained"
                  size="large"
                  className="action-btn mt-3"
                  onClick={loginSuccessfully}
                >
                  Sign In
                </Button>

                <p className="mobile-toggle-text">
                  Don't have an account?{" "}
                  <span onClick={() => setIsActive(true)}>Sign Up</span>
                </p>
              </form>
            </div>

            <div className="overlay-container">
              <div className="overlay">
                <div className="overlay-panel overlay-left">
                  <Typography
                    variant="h4"
                    gutterBottom
                    fontWeight="bold"
                    color="white"
                  >
                    Welcome Back!
                  </Typography>
                  <Typography
                    variant="body1"
                    gutterBottom
                    color="white"
                    sx={{ mb: 3 }}
                  >
                    To keep connected with us please login with your personal
                    info
                  </Typography>
                  <Button
                    variant="outlined"
                    className="ghost-btn"
                    onClick={() => setIsActive(false)}
                  >
                    Sign In
                  </Button>
                </div>
                <div className="overlay-panel overlay-right">
                  <Typography
                    variant="h4"
                    gutterBottom
                    fontWeight="bold"
                    color="white"
                  >
                    Hello, Friend!
                  </Typography>
                  <Typography
                    variant="body1"
                    gutterBottom
                    color="white"
                    sx={{ mb: 3 }}
                  >
                    Enter your personal details and start your journey with us
                  </Typography>
                  <Button
                    variant="outlined"
                    className="ghost-btn"
                    onClick={() => setIsActive(true)}
                  >
                    Sign Up
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

export default Auth;
