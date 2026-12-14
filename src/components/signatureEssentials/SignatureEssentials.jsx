import React from "react";
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  IconButton,
  Stack,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import StarIcon from "@mui/icons-material/Star";

import { useTranslation } from "react-i18next";

import "./SignatureEssentials.css";
import UseAddToCart from "../../hooks/UseAddToCart";

export default function SignatureEssentials() {

  const { t } = useTranslation();

  const { mutate: addToCart, isPending } = UseAddToCart();

  return (
    <Box
      className="signature-section"
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >

      {/* Header */}
      <Box className="signature-header">
        <Box>
          <Typography className="signature-label">
            {t("signature.featuredDrops")}
          </Typography>

          <Typography className="signature-title">
            {t("signature.title")}
          </Typography>
        </Box>

        <Stack
          direction="row"
          className="signature-categories"
        >
          <Button className="category-active">
            {t("signature.allProducts")}
          </Button>

          <Button>{t("signature.audio")}</Button>
          <Button>{t("signature.mobile5G")}</Button>
          <Button>{t("signature.apparel")}</Button>
          <Button>{t("signature.homeTech")}</Button>
        </Stack>
      </Box>

      {/* Products Grid */}
      <Grid container spacing={3}>

        {/* Product 1 */}
        <Grid item xs={12} sm={6} md={3}>
          <Card className="signature-card">
            <Box className="signature-image-box">
              <CardMedia
                component="img"
                image="/images/headphones.png"
                alt="Aura Pro Headphones"
                className="signature-image"
              />

              <Typography className="signature-badge">
                {t("signature.bestseller")}
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                {t("signature.audioCategory")}
              </Typography>

              <Typography className="signature-name">
                {t("signature.product1")}
              </Typography>

              <Box className="signature-rating">
                <Box className="signature-stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

                <Typography>4.8 (256)</Typography>
              </Box>

              <Box className="signature-bottom">
                <Typography className="signature-price">
                  $299.00
                </Typography>

                <Button
                  className="signature-add"
                  onClick={() => addToCart(1)}
                  disabled={isPending}
                >
                  {t("signature.add")}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Product 2 */}
        <Grid item xs={12} sm={6} md={3}>
          <Card className="signature-card">
            <Box className="signature-image-box">
              <CardMedia
                component="img"
                image="/images/clothes.png"
                alt="Apex Fold Pro"
                className="signature-image"
              />

              <Typography className="signature-badge">
                {t("signature.newGen")}
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                {t("signature.smartphones")}
              </Typography>

              <Typography className="signature-name">
                {t("signature.product2")}
              </Typography>

              <Box className="signature-rating">
                <Box className="signature-stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

                <Typography>4.8 (102)</Typography>
              </Box>

              <Box className="signature-bottom">
                <Typography className="signature-price">
                  $1,199.00
                </Typography>

                <Button className="signature-add">
                  {t("signature.add")}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Product 3 */}
        <Grid item xs={12} sm={6} md={3}>
          <Card className="signature-card">
            <Box className="signature-image-box">
              <CardMedia
                component="img"
                image="/images/coat.png"
                alt="Merino Wool Coat"
                className="signature-image"
              />

              <Typography className="signature-badge">
                {t("signature.organicWool")}
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                {t("signature.apparelCategory")}
              </Typography>

              <Typography className="signature-name">
                {t("signature.product3")}
              </Typography>

              <Box className="signature-rating">
                <Box className="signature-stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

                <Typography>4.8 (320)</Typography>
              </Box>

              <Box className="signature-bottom">
                <Typography className="signature-price">
                  $128.00
                </Typography>

                <Button className="signature-add">
                  {t("signature.add")}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Product 4 */}
        <Grid item xs={12} sm={6} md={3}>
          <Card className="signature-card">
            <Box className="signature-image-box">
              <CardMedia
                component="img"
                image="/images/tv.png"
                alt="Studio Soundbar"
                className="signature-image"
              />

              <Typography className="signature-badge">
                {t("signature.dolbyAtmos")}
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                {t("signature.homeTheater")}
              </Typography>

              <Typography className="signature-name">
                {t("signature.product4")}
              </Typography>

              <Box className="signature-rating">
                <Box className="signature-stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </Box>

                <Typography>4.8 (180)</Typography>
              </Box>

              <Box className="signature-bottom">
                <Typography className="signature-price">
                  $249.00
                </Typography>

                <Button className="signature-add">
                  {t("signature.add")}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
}