import {
  Button,
  Container,
  TextField,
  Typography,
  Box,
  Alert,
} from "@mui/material";

import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../../validations/authSchemas";
import axios from "axios";
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PercentIcon from "@mui/icons-material/Percent";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";
import GoogleIcon from "@mui/icons-material/Google";
import AppleIcon from '@mui/icons-material/Apple';
import "./register.css";

function Register() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      setServerError("");

      const response = await axios.post(
        "https://knowledgeshop.runasp.net/api/auth/Account/Register",
        data
      );

      console.log("Registration successful:", response.data);
      navigate("/login");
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
    <Container maxWidth={false} className="register-container">

      <Box className="register-navbar">
        <Box className="register-navbar-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/register">Create Account</Link>
        </Box>
      </Box>

      <Box className="register-content">

        {/* Left Column */}
        <Box className="register-left">

          <Box className="register-image">
            <Typography
              component="img"
              src="/images/E Member Drops preview.png"
              alt="Register"
              className="register-image-title"
            />
          </Box>

          <Box className="register-features">

            <Box className="register-benefits">

              <Typography className="register-benefits-title">
                Membership Benefits
              </Typography>

              <Box className="benefit-item">
                <LocalShippingIcon className="benefit-icon" />

                <Box>
                  <Typography className="benefit-heading">
                    Complimentary Standard Delivery
                  </Typography>
                  <Typography className="benefit-description">
                    Free zero-carbon courier delivery on all orders
                    over $75 within North America & EU.
                  </Typography>
                </Box>
              </Box>

              <Box className="benefit-item">
                <PercentIcon className="benefit-icon" />

                <Box>
                  <Typography className="benefit-heading">
                    15% First Order Benefit
                  </Typography>
                  <Typography className="benefit-description">
                    Applied automatically at checkout across modern
                    apparel and premium basics.
                  </Typography>
                </Box>
              </Box>

              <Box className="benefit-item">
                <AssignmentReturnOutlinedIcon className="benefit-icon" />

                <Box>
                  <Typography className="benefit-heading">
                    30-Day Effortless Returns
                  </Typography>
                  <Typography className="benefit-description">
                    Pre-printed return labels included in every box
                    with clear pickup.
                  </Typography>
                </Box>
              </Box>

              <Box className="benefit-item">
                <CardGiftcardOutlinedIcon className="benefit-icon" />

                <Box>
                  <Typography className="benefit-heading">
                    Member-Only Drops
                  </Typography>
                  <Typography className="benefit-description">
                    Early access to limited seasonal collections
                    and exclusive releases.
                  </Typography>
                </Box>
              </Box>

              <Box className="benefits-footer">
                <Typography>
                  Membership is always free.
                </Typography>
              </Box>

            </Box>
          </Box>

        </Box>

        {/* Right Column */}
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="register-form"
        >

          {/* Register Heading */}
          <Box className="register-heading">

            <Typography className="register-subtitle">
              SHOPORA PASSPORT
            </Typography>

            <Typography className="register-title">
              Create your Shopora Account
            </Typography>

            <Typography className="register-description">
              Join our curated marketplace for flagship tech and modern apparel.
            </Typography>

          </Box>

          {/* Social Signup Buttons */}
          <Box className="register-social-buttons">

            <Button
              type="button"
              variant="outlined"
              className="register-social-button"
              startIcon={<GoogleIcon />}
            >
              Sign up with Google
            </Button>

            <Button
              type="button"
              variant="outlined"
              className="register-social-button"
              startIcon={<AppleIcon />}
            >
              Sign up with Apple
            </Button>

          </Box>

          {/* Divider */}
          <Box className="register-divider">
            <Typography>
              OR REGISTER WITH EMAIL
            </Typography>
          </Box>

          {/* Full Name & User Name */}
          <Box className="register-name-fields">

            <TextField
              fullWidth
              label="First Name"
              {...register("fullName")}
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
              className="register-input"
            />

            <TextField
              fullWidth
              label="Last Name"
              {...register("userName")}
              error={!!errors.userName}
              helperText={errors.userName?.message}
              className="register-input"
            />

          </Box>

          {/* Email */}
          <TextField
            fullWidth
            label="Email Address"
            type="email"
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
            className="register-input"
          />

          {/* Phone Number */}
          <TextField
            fullWidth
            label="Phone Number"
            type="tel"
            {...register("phoneNumber")}
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber?.message}
            className="register-input"
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Create Password"
            type="password"
            {...register("password")}
            error={!!errors.password}
            helperText={errors.password?.message}
            className="register-input"
          />

          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            className="register-submit"
          >
            {isSubmitting ? "Loading..." : "Create Account"}
          </Button>

          <Typography className="register-login">
            Already have an account? <Link to="/login">Login</Link>
          </Typography>

        </Box> {/* register-form */}

      </Box> {/* register-content */}

    </Container>
    
  );
}

export default Register;