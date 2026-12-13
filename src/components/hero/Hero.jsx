import React from "react";
import {
  Box,
  Typography,
  Button,
  Stack,
  Chip,
  Card,
  CardContent,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import "./hero.css";

function Hero() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Box className="hero-section">
      <Box className="hero-layout">
        {/* Column 1: Text Content */}
        <Box className="hero-content">
          <Chip
            label={t("hero.newInStore")}
            size="small"
            className="hero-chip"
          />

          <Typography
            variant="h3"
            fontWeight={700}
            className="hero-title"
          >
            {t("hero.title")}

            <Box
              component="span"
              className="hero-title-highlight"
            >
              {t("hero.titleHighlight")}
            </Box>
          </Typography>

          <Typography
            color="text.secondary"
            className="hero-description"
          >
            {t("hero.description")}
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            flexWrap="wrap"
            className="hero-buttons"
          >
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate("/products")}
            >
              {t("hero.exploreCollection")}
            </Button>

            <Button variant="outlined">
              {t("hero.viewCategories")}
            </Button>
          </Stack>

          <Stack
            direction="row"
            spacing={3}
            className="hero-features"
          >
            <Box>
              <Typography fontWeight={700}>
                4.9 / 5.0
              </Typography>

              <Typography
                variant="caption"
                className="hero-feature-label"
              >
                {t("hero.customerRating")}
              </Typography>
            </Box>

            <Box>
              <Typography fontWeight={700}>
                {t("hero.twoYear")}
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {t("hero.warranty")}
              </Typography>
            </Box>

            <Box>
              <Typography fontWeight={700}>
                Carbon 0
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                {t("hero.sustainable")}
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Right Side: Product Gallery */}
        <Box className="hero-gallery">
          <Card
            className="hero-main-card"
            sx={{
              backgroundColor: "background.paper",
              color: "text.primary",
            }}
          >
            <Box className="hero-main-image">
              <Box
                component="img"
                src="/images/Earbuds.png"
                alt="Aura Pro Wireless"
                className="hero-product-image"
              />
            </Box>

            <CardContent className="hero-card-content">
              <Typography fontWeight={600}>
                Aura Pro Wireless
              </Typography>

              <Typography
                variant="body2"
                className="hero-product-description"
                color="text.secondary"
              >
                {t("hero.ultraLowLatency")}
              </Typography>

              <Typography className="hero-main-price">
                $299
              </Typography>
            </CardContent>
          </Card>

          <Stack className="hero-small-cards">
            {/* Phone Card */}
            <Card
              className="hero-small-card"
              sx={{
                backgroundColor: "background.paper",
                color: "text.primary",
              }}
            >
              <Box className="hero-small-image">
                <Box
                  component="img"
                  src="/images/phon.png"
                  alt="Apex Fold Pro"
                  className="hero-product-image"
                />
              </Box>

              <CardContent className="hero-card-content">
                <Typography fontWeight={600}>
                  Apex Fold Pro
                </Typography>

                <Typography className="hero-small-price">
                  $1,199
                </Typography>
              </CardContent>
            </Card>

            {/* Clothes Card */}
            <Card
              className="hero-small-card"
              sx={{
                backgroundColor: "background.paper",
                color: "text.primary",
              }}
            >
              <Box className="hero-small-image">
                <Box
                  component="img"
                  src="/images/clothes.png"
                  alt="Merino Overshirt"
                  className="hero-product-image"
                />
              </Box>

              <CardContent className="hero-card-content">
                <Typography fontWeight={600}>
                  Merino Overshirt
                </Typography>

                <Typography className="hero-small-price">
                  $128
                </Typography>
              </CardContent>
            </Card>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}

export default Hero;