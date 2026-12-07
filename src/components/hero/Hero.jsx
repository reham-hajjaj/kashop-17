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

import "./hero.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <Box className="hero-section">
      <Box className="hero-layout">

        {/* Column 1: Text Content */}

        <Box className="hero-content">
          <Chip
            label="NEW IN STORE"
            size="small"
            className="hero-chip"
          />

          <Typography
            variant="h3"
            fontWeight={700}
            className="hero-title"
          >
            Engineered for Life,

            <Box
              component="span"
              className="hero-title-highlight"
            >
              Styled for You
            </Box>
          </Typography>

          <Typography
            color="text.secondary"
            className="hero-description"
          >
            Discover curated high-grade electronics,
            flagship phones, and contemporary apparel
            crafted for everyday living and quiet modern
            distinction.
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
              Explore Collection
            </Button>

            <Button variant="outlined">
              View Categories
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
                Customer Rating
              </Typography>
            </Box>

            <Box>
              <Typography fontWeight={700}>
                2-Year
              </Typography>

              <Typography
                variant="caption"
                color="text.secondary"
              >
                Warranty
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
                Sustainable
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Right Side: Product Gallery */}

        <Box className="hero-gallery">

          {/* Column 2: Main Product */}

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
                Ultra low-latency audio
              </Typography>

              <Typography className="hero-main-price">
                $299
              </Typography>
            </CardContent>
          </Card>

          {/* Column 3: Two Product Cards */}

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