import React from "react";

import {
  Box,
  Typography,
  Button,
  Grid,
} from "@mui/material";

import HeadphonesIcon from "@mui/icons-material/Headphones";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import CheckroomIcon from "@mui/icons-material/Checkroom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useTranslation } from "react-i18next";

import "./category.css";

function Category() {
  const { t } = useTranslation();

  return (
    <Box
      className="category-section"
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      {/* Section Header */}
      <Box className="category-header">
        <Box>
          <Typography className="category-label">
            {t("category.label")}
          </Typography>

          <Typography className="category-main-title">
            {t("category.title")}
          </Typography>
        </Box>

        <Typography
          className="category-main-description"
          sx={{ color: "text.secondary" }}
        >
          {t("category.description")}
        </Typography>
      </Box>

      {/* Category Grid */}
      <Grid container spacing={3} className="category-grid">

        {/* Category 1 */}
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          className="category-grid-item"
        >
          <Box
            className="category-card"
            sx={{
              bgcolor: "background.paper",
              borderColor: "divider",
            }}
          >
            <Box className="category-card-top">
              <Box
                className="category-icon"
                sx={{
                  bgcolor: "action.hover",
                  color: "primary.main",
                }}
              >
                <HeadphonesIcon />
              </Box>

              <Typography
                className="category-count"
                sx={{
                  bgcolor: "action.hover",
                  color: "text.secondary",
                }}
              >
                {t("category.electronics.count")}
              </Typography>
            </Box>

            <Typography className="category-card-title">
              {t("category.electronics.title")}
            </Typography>

            <Typography
              className="category-description"
              sx={{ color: "text.secondary" }}
            >
              {t("category.electronics.description")}
            </Typography>

            <Box
              component="img"
              src="/images/computer.png"
              alt="Electronics and Audio"
              className="category-image"
            />

            <Button
              className="category-link"
              endIcon={<ArrowForwardIcon />}
              sx={{ color: "primary.main" }}
            >
              {t("category.electronics.button")}
            </Button>
          </Box>
        </Grid>

        {/* Category 2 */}
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          className="category-grid-item"
        >
          <Box
            className="category-card"
            sx={{
              bgcolor: "background.paper",
              borderColor: "divider",
            }}
          >
            <Box className="category-card-top">
              <Box
                className="category-icon"
                sx={{
                  bgcolor: "action.hover",
                  color: "primary.main",
                }}
              >
                <SmartphoneIcon />
              </Box>

              <Typography
                className="category-count"
                sx={{
                  bgcolor: "action.hover",
                  color: "text.secondary",
                }}
              >
                {t("category.phones.count")}
              </Typography>
            </Box>

            <Typography className="category-card-title">
              {t("category.phones.title")}
            </Typography>

            <Typography
              className="category-description"
              sx={{ color: "text.secondary" }}
            >
              {t("category.phones.description")}
            </Typography>

            <Box
              component="img"
              src="/images/back.png"
              alt="Flagship Phones"
              className="category-image"
            />

            <Button
              className="category-link"
              endIcon={<ArrowForwardIcon />}
              sx={{ color: "primary.main" }}
            >
              {t("category.phones.button")}
            </Button>
          </Box>
        </Grid>

        {/* Category 3 */}
        <Grid
          item
          xs={12}
          sm={6}
          md={4}
          className="category-grid-item"
        >
          <Box
            className="category-card"
            sx={{
              bgcolor: "background.paper",
              borderColor: "divider",
            }}
          >
            <Box className="category-card-top">
              <Box
                className="category-icon"
                sx={{
                  bgcolor: "action.hover",
                  color: "primary.main",
                }}
              >
                <CheckroomIcon />
              </Box>

              <Typography
                className="category-count"
                sx={{
                  bgcolor: "action.hover",
                  color: "text.secondary",
                }}
              >
                {t("category.clothing.count")}
              </Typography>
            </Box>

            <Typography className="category-card-title">
              {t("category.clothing.title")}
            </Typography>

            <Typography
              className="category-description"
              sx={{ color: "text.secondary" }}
            >
              {t("category.clothing.description")}
            </Typography>

            <Box
              component="img"
              src="/images/clothes3.png"
              alt="Modern Clothing"
              className="category-image"
            />

            <Button
              className="category-link"
              endIcon={<ArrowForwardIcon />}
              sx={{ color: "primary.main" }}
            >
              {t("category.clothing.button")}
            </Button>
          </Box>
        </Grid>

      </Grid>
    </Box>
  );
}

export default Category;