import {
  Button,
  Container,
  TextField,
  Typography,
  Box,
  Alert,
  InputAdornment,
} from "@mui/material";

import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { resetPasswordSchema } from "../../validations/authSchemas";
import axios from "axios";

import LockResetOutlinedIcon from "@mui/icons-material/LockResetOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";

import "./resetpassword.css";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      setServerError("");

      const response = await axios.patch(
        "https://knowledgeshop.runasp.net/api/auth/Account/ResetPassword",
        data
      );

      console.log("Registration successful:", response.data);

      navigate("/home");
    } catch (error) {
      console.error("Registration error:", error);

      const message = error.response?.data;

      setServerError(
        typeof message === "string"
          ? message
          : message?.message ||
            message?.title ||
            "Registration failed. Please try again."
      );
    }
  };

  return (
    <Container
      maxWidth={false}
      className="reset-page"
      style={{
        "--reset-bg": "var(--mui-palette-background-default, #F8F8FA)",
        "--reset-paper": "var(--mui-palette-background-paper, #FFFFFF)",
        "--reset-text": "var(--mui-palette-text-primary, #263957)",
        "--reset-secondary": "var(--mui-palette-text-secondary, #9299A5)",
      }}
    >
      <Box className="reset-container">
        <Box className="reset-card">
          {/* Main Icon */}
          <Box className="reset-icon">
            <LockResetOutlinedIcon />
          </Box>

          <Typography component="h1" className="reset-title">
            Reset Password
          </Typography>

          <Typography className="reset-subtitle">
            Create a strong and secure password for your Shopora account
          </Typography>

          {serverError && (
            <Alert severity="error" className="reset-alert">
              {serverError}
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="reset-form"
          >
            {/* Code */}
            <Box className="reset-field">
              <TextField
                label="Code"
                type="text"
                fullWidth
                margin="normal"
                {...register("code")}
                error={!!errors.code}
                helperText={errors.code?.message}
              />
            </Box>

            {/* New Password */}
            <Box className="reset-field">
              <TextField
                label="New Password"
                type="password"
                fullWidth
                margin="normal"
                {...register("newPassword")}
                error={!!errors.newPassword}
                helperText={errors.newPassword?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <VisibilityOutlinedIcon className="reset-eye-icon" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Email */}
            <Box className="reset-field">
              <TextField
                label="Email"
                type="email"
                fullWidth
                margin="normal"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            </Box>

            {/* Decorative Checkbox */}
            <Box className="reset-session-option">
              <Box className="reset-checkbox" />

              <Box>
                <Typography className="reset-session-title">
                  Log out of all other active sessions and devices
                </Typography>

                <Typography className="reset-session-description">
                  Recommended if you suspect unauthorized access to your account.
                </Typography>
              </Box>
            </Box>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isSubmitting}
              className="reset-submit"
              endIcon={<ArrowForwardOutlinedIcon />}
            >
              {isSubmitting ? "Loading..." : "Reset Password & Sign In"}
            </Button>

            {/* Back to Login */}
            <Typography className="reset-login">
              <Link to="/login">
                <ArrowForwardOutlinedIcon className="reset-back-arrow" />
                Remember your password? Back to Login
              </Link>
            </Typography>
          </Box>

          {/* Security Notice */}
          <Box className="reset-security">
            <ShieldOutlinedIcon className="reset-security-icon" />

            <Typography className="reset-security-text">
              <strong>Shopora Concierge Protection:</strong> We will never ask
              for your password, PIN, or verification credentials via phone,
              SMS, or email.
            </Typography>
          </Box>
        </Box>

        {/* Security Features */}
        <Box className="reset-security-features">
          <Box className="reset-feature">
            <LockOutlinedIcon />
            <Typography>256-Bit SSL Secured</Typography>
          </Box>

          <Box className="reset-feature">
            <DevicesOutlinedIcon />
            <Typography>Session Timeout Protection</Typography>
          </Box>

          <Box className="reset-feature">
            <SupportAgentOutlinedIcon />
            <Typography>24/7 Concierge Support</Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}