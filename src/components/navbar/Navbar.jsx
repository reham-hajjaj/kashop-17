import React from "react";
import { Link } from "react-router";

import {
  AppBar,
  Box,
  Button,
  Badge,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
  Avatar,
} from "@mui/material";

import { useAuthStore } from "../../store/useAuthStore";
import { useThemeStore } from "../../store/ThemeStore";
import { useLanguageStore } from "../../store/LanguageStore";

import { useTranslation } from "react-i18next";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PersonIcon from "@mui/icons-material/Person";
function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);

  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore(
    (state) => state.toggleLanguage
  );

  const { t } = useTranslation();

  const Logout = () => {
    logout();
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "background.paper",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar
        sx={{
          height: "64px",
          minHeight: "64px !important",
          maxWidth: "1280px",
          width: "100%",
          mx: "auto",
          px: { xs: 2, md: 3 },

          display: "grid",
          gridTemplateColumns: {
            xs: "1fr auto",
            md: "1fr 308.78px 1fr",
          },

          alignItems: "center",
          direction: "ltr",
          gap: 1,
        }}
      >
        {/* Right Side: Logout, Login, Register and Profile */}

        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 1,
            gridColumn: 3,
            gridRow: 1,
          }}
        >
          {token ? (
            <Button
              onClick={Logout}
              variant="contained"
              sx={{
                width: "84.42px",
                height: "28px",
                minWidth: "84.42px",
                px: "16px",
                pt: "4px",
                pb: "4px",
                backgroundColor: "#D81B8C",
                color: "#FFFFFF",
                borderRadius: "6px",
                fontSize: "12px",
                textTransform: "none",
                fontWeight: 600,
                boxShadow: "none",

                "&:hover": {
                  backgroundColor: "#92266F",
                  boxShadow: "none",
                },
              }}
            >
              {t("nav.logout")}
            </Button>
          ) : (
            <>
              <Button
                component={Link}
                to="/login"
                sx={{
                  color: "text.primary",
                  textTransform: "none",
                  fontWeight: 500,
                  fontSize: "13px",
                  minWidth: "auto",
                  px: 1,
                }}
              >
                {t("nav.login")}
              </Button>

              <Button
                component={Link}
                to="/register"
                variant="contained"
                sx={{
                  width: "84.42px",
                  height: "28px",
                  minWidth: "84.42px",
                  px: "16px",
                  pt: "4px",
                  pb: "4px",
                  backgroundColor: "#D81B8C",
                  color: "#FFFFFF",
                  borderRadius: "6px",
                  fontSize: "12px",
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "none",

                  "&:hover": {
                    backgroundColor: "#92266F",
                    boxShadow: "none",
                  },
                }}
              >
                {t("nav.register")}
              </Button>
            </>
          )}

          {/* Profile Image - Far Right */}

          <Avatar
            src="/images/person.png"
            alt="Profile"
          
            sx={{
              width: "32px",
              height: "32px",
              cursor: "pointer",
              flexShrink: 0,
            }}
          />
        </Box>

        {/* Center: Navigation Links */}

        <Box
          sx={{
            gridColumn: { xs: 1, md: 2 },
            gridRow: 1,

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            width: { xs: "auto", md: "308.78px" },
            height: "20px",

            gap: { xs: 0.5, md: 0.8 },
            flexShrink: 0,
          }}
        >
          <Button
            component={Link}
            to="/"
            sx={{
              minWidth: 0,
              px: 0.5,
              fontSize: "13px",
              color: "#D81B8C",
              textTransform: "none",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            {t("nav.home")}
          </Button>

          <Button
            component={Link}
            to="/about"
            sx={{
              minWidth: 0,
              px: 0.5,
              fontSize: "13px",
              color: "text.primary",
              textTransform: "none",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            {t("nav.about", "About")}
          </Button>

          <Button
            component={Link}
            to="/products"
            sx={{
              minWidth: 0,
              px: 0.5,
              fontSize: "13px",
              color: "text.primary",
              textTransform: "none",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            {t("nav.productsPage")}
          </Button>

          <Button
            component={Link}
            to="/categories"
            sx={{
              minWidth: 0,
              px: 0.5,
              fontSize: "13px",
              color: "text.primary",
              textTransform: "none",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            Categories
          </Button>

          <Tooltip title={t("nav.carts")}>
            <IconButton
              component={Link}
              to="/cart"
              size="small"
              sx={{
                color: "text.primary",
                p: 0.5,
              }}
            >
              <Badge color="primary" variant="dot">
                <ShoppingCartIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>
          <Tooltip title={t("nav.profile")}>
            <IconButton
              component={Link}
              to="/profile"
              size="small"
              sx={{
                color: "text.primary",
                p: 0.5,
              }}
            >
              <PersonIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Left Side: Logo and Settings */}

        <Box
          sx={{
            gridColumn: { xs: 2, md: 1 },
            gridRow: 1,

            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: { xs: 0.5, md: 1 },

            direction: "ltr",
            flexShrink: 0,
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              textDecoration: "none",
              color: "text.primary",
              flexShrink: 0,
            }}
          >
            <ShoppingBagOutlinedIcon
              sx={{
                color: "#D81B8C",
                fontSize: 26,
              }}
            />

            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                color: "text.primary",
              }}
            >
              Kashop
            </Typography>
          </Box>

          <Tooltip
            title={mode === "light" ? "Dark mode" : "Light mode"}
          >
            <IconButton
              onClick={toggleMode}
              size="small"
              sx={{
                color: "text.primary",
              }}
            >
              {mode === "light" ? (
                <DarkModeIcon fontSize="small" />
              ) : (
                <LightModeIcon fontSize="small" />
              )}
            </IconButton>
          </Tooltip>

          <Button
            onClick={toggleLanguage}
            sx={{
              color: "text.primary",
              minWidth: "auto",
              px: 0.5,
              fontSize: "12px",
              textTransform: "none",
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            {language === "en" ? "العربية" : "English"}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;