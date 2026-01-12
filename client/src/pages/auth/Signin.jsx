import {
  Alert,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  TextField,
  Typography,
} from "@mui/material";
import { colors } from "../../theme/colors";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../../store/AuthSlice";
import axios from "axios";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const savedEmail = localStorage.getItem("savedEmail");
    const savedRememberMe = localStorage.getItem("rememberMe");

    if (savedEmail && savedRememberMe === "true") {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Email and password are required");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/auth/login", {
        email,
        password,
      });

      const data = response.data;

      console.log("Login successful:", data);

      dispatch(
        authActions.login({
          email: data.email,
          token: data.token,
          premiumUser: false,
        })
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          id: data.id,
          email: data.email,
          name: data.name,
        })
      );

      localStorage.setItem("token", data.token);

      if (rememberMe) {
        localStorage.setItem("savedEmail", email);
        localStorage.setItem("rememberMe", "true");
      } else {
        localStorage.removeItem("savedEmail");
        localStorage.removeItem("rememberMe");
      }

      setEmail("");
      setPassword("");
      setRememberMe(false);

      navigate("/movies");
    } catch (error) {
      console.error("Error during login:", error);
      setError(
        error.response?.data?.message ||
        "An error occurred. Please check your credentials and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container
      sx={{
        width: { xs: "380px", sm: "300px" },
        height: "360px",
        mt: "220px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontFamily: "Montserrat",
          fontWeight: 600,
          fontSize: "64px",
          fontStyle: "semibold",
          lineHeight: "80px",
          letterSpacing: "0%",
          color: "#FFFFFF",
          textAlign: "center",
          horizontalallign: "center",
        }}
      >
        Sign in
      </Typography>

      {/* Error Alert Display */}
      {error && (
        <Alert
          severity="error"
          onClose={() => setError("")}
          sx={{
            mb: 2,
            width: "100%",
            backgroundColor: "#ff5252",
            color: "#FFFFFF",
            "& .MuiAlert-icon": {
              color: "#FFFFFF",
            },
          }}
        >
          {error}
        </Alert>
      )}

      <Box
        component="form"
        onSubmit={handleFormSubmit}
        sx={{ mt: 4, width: "380px" }}
      >
        <TextField
          fullWidth
          label="Email"
          variant="outlined"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{
            mt: 2,
            backgroundColor: colors.input,
            borderRadius: "10px",
            height: "45px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              height: "45px",
            },
            "& .MuiInputLabel-root": {
              fontFamily: "Montserrat",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "24px",
              letterSpacing: "0px",
              color: "#FFFFFF",
              top: "50%",
              left: "12px",
              transform: "translateY(-50%)",
            },
            "& .MuiInputLabel-shrink": {
              top: 0,
            },
          }}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{
            mt: 2,
            backgroundColor: colors.input,
            borderRadius: "10px",
            height: "45px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "10px",
              height: "45px",
            },
            "& .MuiInputLabel-root": {
              fontFamily: "Montserrat",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "24px",
              letterSpacing: "0px",
              color: "#FFFFFF",
              top: "50%",
              left: "12px",
              transform: "translateY(-50%)",
            },
            "& .MuiInputLabel-shrink": {
              top: 0,
            },
          }}
        />
        <FormControlLabel
          sx={{ m: 2 }}
          control={
            <Checkbox
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              sx={{
                "& .MuiSvgIcon-root": {
                  backgroundColor: colors.input,
                  borderRadius: "5px",
                  fontSize: 20,
                },
                color: colors.input,
                "&.Mui-checked": {
                  color: colors.primary,
                },
              }}
            />
          }
          label={
            <Typography
              sx={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: "24px",
                color: "#FFFFFF",
              }}
            >
              Remember me
            </Typography>
          }
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{
            mt: 2,
            height: "54px",
            fontFamily: "Montserrat",
            fontSize: "16px",
            fontWeight: 700,
            lineHeight: "24px",
            letterSpacing: "0px",
            color: "#FFFFFF",
            textTransform: "none", 
          }}
        >
          Login
        </Button>
      </Box>
    </Container>
  );
};

export default Signin;
