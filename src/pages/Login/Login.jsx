import {
  Button,
  TextField,
  Typography,
  Box,
  Alert,
  Paper,
  InputAdornment,
} from "@mui/material";

import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";

import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import { loginSchema } from "../../validations/authSchemas";
import axios from "axios";
import { useAuthStore } from "../../store/useAuthStore";
import Services from "../../components/services/Services";

// Google Logo
function GoogleIcon() {
  return (
    <Box
      component="svg"
      viewBox="0 0 48 48"
      sx={{ width: 22, height: 22, flexShrink: 0 }}
    >
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.6c3.9-3.6 6.1-8.8 6.1-14.9z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.2A20 20 0 0 0 24 44z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8z"
      />
      <path
        fill="#EA4335"
        d="M24 12.2c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.2c1.6-4.9 6.1-8.1 11.4-8.1z"
      />
    </Box>
  );
}

// Apple Logo
function AppleIcon() {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      sx={{ width: 19, height: 19, flexShrink: 0 }}
    >
      <path
        fill="#000000"
        d="M17.05 12.54c.02 2.3 2.02 3.07 2.04 3.08-.02.06-.32 1.1-1.06 2.17-.64.93-1.31 1.85-2.36 1.87-1.03.02-1.37-.6-2.56-.6-1.2 0-1.58.58-2.55.62-1.02.04-1.8-.99-2.45-1.91-1.34-1.91-2.36-5.4-.98-7.76.68-1.17 1.89-1.91 3.2-1.93 1-.02 1.94.67 2.55.67.61 0 1.76-.83 2.97-.71.5.02 1.91.2 2.81 1.52-.07.04-1.68.98-1.66 2.98zM15.1 6.94c.54-.65.9-1.56.8-2.46-.77.03-1.7.52-2.26 1.17-.5.57-.94 1.5-.82 2.38.86.07 1.74-.44 2.28-1.09z"
      />
    </Box>
  );
}

function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const { t } = useTranslation();

  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      setServerError("");

      const response = await axios.post(
        "https://knowledgeshop.runasp.net/api/auth/Account/Login",
        data
      );

      console.log("Login successful:", response.data);

      login(response.data.accessToken);
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);

      const message = error.response?.data;

      setServerError(
        typeof message === "string"
          ? message
          : message?.message ||
              message?.title ||
              "Login failed. Please try again."
      );
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        minHeight: "849.84px",
        mx: "auto",
        px: { xs: 2, lg: "32px" },
        py: { xs: 2, lg: "40px" },
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1216px",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "253.53px 354.67px 608px",
          },
          alignItems: "center",
          gap: 0,
        }}
      >
        {/* LEFT IMAGE SECTION */}

        <Box
          sx={{
            width: "100%",
            height: { xs: 400, lg: "769.84px" },
            borderRadius: { xs: "12px", lg: "12px 0 0 12px" },
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src="/images/photo.png"
            alt="Shopora Member Portal"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />

          {/* MEMBER PORTAL BADGE */}

          <Box
            sx={{
              position: "absolute",
              top: "16px",
              left: "16px",
              height: "24px",
              px: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              bgcolor: "rgba(255,255,255,0.85)",
              borderRadius: "20px",
            }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                bgcolor: "#D81B8C",
              }}
            />

            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 800,
                color: "#141B2B",
                letterSpacing: 0.5,
                whiteSpace: "nowrap",
              }}
            >
          {t("login.memberPortal")}
            </Typography>
          </Box>

          {/* TEXT AND BENEFITS OVERLAY */}

          <Box
            sx={{
              position: "absolute",
              left: "16px",
              bottom: "16px",
              width: "173.33px",
              height: "373px",
              boxSizing: "border-box",
              p: "16px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              bgcolor: "rgba(255,255,255,0.16)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "10px",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: "rgba(255,255,255,0.8)",
                  mb: 1.5,
                }}
              >
               {t("login.designTech")}
              </Typography>

              <Typography
                sx={{
                  fontSize: "24px",
                  fontWeight: 800,
                  lineHeight: 1.3,
                  color: "#FFFFFF",
                }}
              >
                Designed for modern taste. Tailored for you.
              </Typography>
            </Box>

            {/* BENEFITS */}

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  alignItems: "flex-start",
                }}
              >
                <Typography sx={{ color: "#D81B8C", fontSize: 17 }}>
                  ✦
                </Typography>

                <Box>
                  <Typography
                    sx={{
                      color: "#FFFFFF",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                     {t("login.exclusiveSelection")}
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.8)",
                      fontSize: 9,
                      lineHeight: 1.5,
                    }}
                  >
                    Discover products made for your lifestyle.
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  alignItems: "flex-start",
                }}
              >
                <Typography sx={{ color: "#FFFFFF", fontSize: 17 }}>
                  ◉
                </Typography>

                <Box>
                  <Typography
                    sx={{
                      color: "#FFFFFF",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                  {t("login.premiumExperience")}
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.8)",
                      fontSize: 9,
                      lineHeight: 1.5,
                    }}
                  >
                    Enjoy a seamless shopping experience.
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  alignItems: "flex-start",
                }}
              >
                <Typography sx={{ color: "#FFFFFF", fontSize: 17 }}>
                  ♡
                </Typography>

                <Box>
                  <Typography
                    sx={{
                      color: "#FFFFFF",
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                   {t("login.personalStyle")}
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.8)",
                      fontSize: 9,
                      lineHeight: 1.5,
                    }}
                  >
                    Find what matches your taste.
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* PROTECTED BADGE */}

            <Box
              sx={{
                width: "100%",
                p: 1,
                boxSizing: "border-box",
                bgcolor: "rgba(20,27,43,0.65)",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
            >
              <Typography sx={{ color: "#FFFFFF", fontSize: 15 }}>
                ◉
              </Typography>

              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontSize: 10,
                  fontWeight: 700,
                }}
              >
                {t("login.protected")}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* LOGIN CARD */}

        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: "354.67px",
            minHeight: { xs: "auto", lg: "757.85px" },
            p: { xs: 3, lg: "40px" },
            boxSizing: "border-box",
            borderRadius: 0,
            bgcolor: "background.paper",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              color: "#A43C83",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 1.2,
              mb: 2,
            }}
          >
            ACCOUNT AUTHORIZATION
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontSize: "36px",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "text.primary",
              mb: 1,
            }}
          >
              {t("login.welcome")}
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              lineHeight: 1.7,
              color: "text.secondary",
              mb: 3,
            }}
          >
            Sign in to access your orders, wishlist,
            and exclusive member perks.
          </Typography>

          {/* SOCIAL LOGIN */}

          <Box
            sx={{
              display: "flex",
              gap: 1,
              mb: 3,
            }}
          >
            <Box
              sx={{
                flex: 1,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                fontSize: 13,
                fontWeight: 700,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                cursor: "pointer",
              }}
            >
              <GoogleIcon />
           {t("login.google")}
            </Box>

            <Box
              sx={{
                flex: 1,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                fontSize: 13,
                fontWeight: 700,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                cursor: "pointer",
              }}
            >
              <AppleIcon />
               {t("login.apple")}
            </Box>
          </Box>

          {/* DIVIDER */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 2,
            }}
          >
            <Box sx={{ flex: 1, height: "1px", bgcolor: "divider" }} />

            <Typography
              sx={{
                fontSize: 10,
                color: "text.secondary",
                whiteSpace: "nowrap",
              }}
            >
              OR CONTINUE WITH EMAIL
            </Typography>

            <Box sx={{ flex: 1, height: "1px", bgcolor: "divider" }} />
          </Box>

          {serverError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          )}

          {/* LOGIN FORM */}

          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 600,
                mb: 1,
                color: "#615E57",
              }}
            >
            {t("login.email")}
            </Typography>

            <TextField
              type="email"
              fullWidth
              placeholder="name@example.com"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography fontSize={17}>✉</Typography>
                  </InputAdornment>
                ),
              }}
              sx={{
                mb: 2,
                "& .MuiOutlinedInput-root": {
                  height: "42.41px",
                  fontSize: 12,
                  bgcolor: "background.default",
                  borderRadius: "7px",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "transparent",
                },
              }}
            />

            <Typography
              sx={{
                fontSize: 14,
                fontWeight: 600,
                mb: 1,
                color: "#615E57",
              }}
            >
               {t("login.password")}
            </Typography>

            <TextField
              type="password"
              fullWidth
              placeholder="Enter your security password"
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography fontSize={17}>♙</Typography>
                  </InputAdornment>
                ),
              }}
              sx={{
                mb: 0.5,
                "& .MuiOutlinedInput-root": {
                  height: "42.41px",
                  fontSize: 12,
                  bgcolor: "background.default",
                  borderRadius: "7px",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "transparent",
                },
              }}
            />

            <Typography
              sx={{
                fontSize: 11,
                color: "text.secondary",
                mb: 2,
              }}
            >
              ⓘ Must be at least 8 characters
            </Typography>

            {/* REMEMBER AND FORGOT PASSWORD */}

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  color: "text.secondary",
                }}
              >
                Remember this device
              </Typography>

              <Link
                to="/resetpassword"
                style={{
                  textDecoration: "none",
                  color: "#A43C83",
                  fontSize: 12,
                }}
              >
                {t("login.forgotPassword")}
              </Link>
            </Box>

            {/* SIGN IN BUTTON */}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isSubmitting}
              sx={{
                height: "48px",
                borderRadius: "8px",
                bgcolor: "#D81B8C",
                fontWeight: 700,
                fontSize: 14,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#B91575",
                  boxShadow: "none",
                },
              }}
            >
              {isSubmitting ? "Loading..." : "Sign In →"}
            </Button>

            <Typography
              sx={{
                textAlign: "center",
                fontSize: 11,
                color: "text.secondary",
                mt: 3,
              }}
            >
              🔒 256-bit SSL encrypted connection
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                fontSize: 12,
                color: "text.secondary",
                mt: 3,
              }}
            >
              Don't have an account?{" "}
              <Link
                to="/register"
                style={{
                  color: "#D81B8C",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                 {t("login.signUp")}
              </Link>
            </Typography>
          </Box>
        </Paper>

        {/* SERVICES SECTION */}

        <Box
          sx={{
            width: "608px",
            maxWidth: "100%",
            height: "150px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            boxSizing: "border-box",
            flexWrap: { xs: "wrap", lg: "nowrap" },
            mx: 0,
          }}
        >
          <Services.Item
            icon={<LocalShippingOutlinedIcon />}
            title={t("services.deliveryTitle")}
            description={t("services.deliveryDescription")}
            secondDescription={t("services.deliverySecondDescription")}
          />

          <Services.Item
            icon={<VerifiedUserOutlinedIcon />}
            title={t("services.warrantyTitle")}
           description={t("services.warrantyDescription")}
            secondDescription={t("services.warrantySecondDescription")}
          />

          <Services.Item
            icon={<AutorenewOutlinedIcon />}
            title={t("services.returnsTitle")}
            description={t("services.returnsDescription")}
            secondDescription={t("services.returnsSecondDescription")}
          />
        </Box>
      </Box>
    </Box>
  );
}

export default Login;