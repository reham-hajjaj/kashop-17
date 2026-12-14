import React from "react";
import {
  Box,
  Typography,
  Button,
} from "@mui/material";

import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import "./featuredBundle.css";
import { useTranslation } from "react-i18next";

const FeaturedBundle = () => {
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  return (
    <Box
      className="featured-bundle-section"
      dir="ltr"
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderColor: "divider",
      }}
    >
      <Box className="featured-bundle">

        {/* Left Content */}

        <Box
          className="featured-bundle-content"
          dir={isArabic ? "rtl" : "ltr"}
        >

          <Box className="featured-bundle-badge">
            <LocalOfferOutlinedIcon />
            <Typography>
              {t("featuredBundle.badge")}
            </Typography>
          </Box>

          <Typography className="featured-bundle-title">
            {t("featuredBundle.title")}
          </Typography>

          <Typography className="featured-bundle-description">
            {t("featuredBundle.description")}
          </Typography>

          {/* Features */}

          <Box className="featured-bundle-features">

            <Box className="featured-bundle-feature">
              <HeadphonesOutlinedIcon />
              <Typography>
                {t("featuredBundle.battery")}
              </Typography>
            </Box>

            <Box className="featured-bundle-feature">
              <WaterDropOutlinedIcon />
              <Typography>
                {t("featuredBundle.waterRepellent")}
              </Typography>
            </Box>

            <Box className="featured-bundle-feature">
              <Inventory2OutlinedIcon />
              <Typography>
                {t("featuredBundle.pouch")}
              </Typography>
            </Box>

          </Box>

          {/* Price and Button */}

          <Box className="featured-bundle-bottom">

            <Box className="featured-bundle-price">

              <Typography className="featured-bundle-old-price">
                $427.00
              </Typography>

              <Box className="featured-bundle-price-row">
                <Typography className="featured-bundle-new-price">
                  $347.00
                </Typography>

                <Typography className="featured-bundle-save">
                  {t("featuredBundle.save")}
                </Typography>
              </Box>

            </Box>

            <Button
              className="featured-bundle-button"
              endIcon={<ShoppingBagOutlinedIcon />}
            >
              {t("featuredBundle.claimBundle")}
            </Button>

          </Box>

        </Box>

        {/* Right Image */}

        <Box
          className="featured-bundle-visual"
          dir="ltr"
        >

          <img
            src="/images/double.png"
            alt="Daily Commuter Bundle"
            className="featured-bundle-single-image"
          />

          <Box className="featured-bundle-allocation">

            <Box className="allocation-content">

              <Typography className="allocation-title">
                {t("featuredBundle.limitedAllocation")}
              </Typography>

              <Typography className="allocation-description">
                {t("featuredBundle.available")}
              </Typography>

            </Box>

            <Box className="allocation-progress">
              <Box className="allocation-progress-bar" />
            </Box>

          </Box>

        </Box>

      </Box>
    </Box>
  );
};

export default FeaturedBundle;