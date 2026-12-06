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
import { useNavigate } from "react-router";
import "./SignatureEssentials.css";
import UseAddToCart from "../../hooks/UseAddToCart";

export default function SignatureEssentials() {
const navigate = useNavigate();

const { mutate: addToCart, isPending } = UseAddToCart();
  return (
    <Box className="signature-section" sx={{
        bgcolor: "background.default",
        color: "text.primary",
      }} >

      {/* Header */}
      <Box className="signature-header" >
        <Box>
          <Typography className="signature-label">
            FEATURED DROPS
          </Typography>

          <Typography className="signature-title">
            Signature Essentials
          </Typography>
        </Box>

        <Stack
          direction="row"
          className="signature-categories"
        >
          <Button
  className="category-active"
  onClick={() => navigate("/products")}
>
  All Products
</Button>
          <Button>Audio</Button>
          <Button>Mobile 5G</Button>
          <Button>Apparel</Button>
          <Button>Home Tech</Button>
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
                Bestseller
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                AUDIO & ACOUSTICS
              </Typography>

              <Typography className="signature-name">
                Aura Pro Noise-Cancelling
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
  onClick={() => navigate("/cart")}
>
  Add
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
                New Gen
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                SMARTPHONES
              </Typography>

              <Typography className="signature-name">
                Apex Fold Pro 5G Phone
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

              <Button
  className="signature-add"
  onClick={() => navigate("/cart")}
>
  Add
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
                Organic Wool
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                APPAREL
              </Typography>

              <Typography className="signature-name">
                Merino Wool Minimalist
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

               <Button
  className="signature-add"
  onClick={() => navigate("/cart")}
>
  Add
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
                Dolby Atmos
              </Typography>

              <IconButton className="signature-favorite">
                <FavoriteBorderIcon />
              </IconButton>
            </Box>

            <CardContent className="signature-content">
              <Typography className="signature-category">
                HOME THEATER
              </Typography>

              <Typography className="signature-name">
                Studio Soundbar SoundWave 3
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
<Button
  className="signature-add"
  onClick={() => navigate("/cart")}
>
  Add
</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
}