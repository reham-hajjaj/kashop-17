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

import "./category.css";

function Category() {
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
            COLLECTIONS
          </Typography>

          <Typography className="category-main-title">
            Curated by Category
          </Typography>
        </Box>

        <Typography
          className="category-main-description"
          sx={{ color: "text.secondary" }}
        >
          Spatial soundbars, studio monitors, wireless earbuds,
          and precision noise cancellation.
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
                42 Products
              </Typography>
            </Box>

            <Typography className="category-card-title">
              Electronics & Audio
            </Typography>

            <Typography
              className="category-description"
              sx={{ color: "text.secondary" }}
            >
              Smart soundbars, studio monitors, wireless earbuds,
              and precision noise cancellation.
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
              Browse Electronics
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
                28 Products
              </Typography>
            </Box>

            <Typography className="category-card-title">
              Flagship Phones
            </Typography>

            <Typography
              className="category-description"
              sx={{ color: "text.secondary" }}
            >
              Next-gen folding phones, pro camera arrays, edge
              processors, and titanium chassis.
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
              Browse Phones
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
                64 Products
              </Typography>
            </Box>

            <Typography className="category-card-title">
              Modern Clothing
            </Typography>

            <Typography
              className="category-description"
              sx={{ color: "text.secondary" }}
            >
              Technical tailoring, merino knit layers, weather-
              resistant shells, and everyday luxury essentials.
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
              Browse Apparel
            </Button>
          </Box>
        </Grid>

      </Grid>
    </Box>
  );
}

export default Category;