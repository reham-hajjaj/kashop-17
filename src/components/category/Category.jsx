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
    <Box className="category-section"sx={{
        bgcolor: "background.default",
        color: "text.primary",
      }}>

      {/* Section Header */}
      <Box className="category-header" >
        <Box>
          <Typography className="category-label">
            COLLECTIONS
          </Typography>

          <Typography className="category-main-title">
           Curated by Category
          </Typography>
        </Box>

        <Typography className="category-main-description">
          Spatial soundbars, studio monitors, wireless earbuds,
and precision noise cancellation.
        </Typography>
      </Box>

      {/* Category Grid - 3 Columns */}
      <Grid container spacing={3} >

        {/* Column 1: Electronics & Audio */}
        <Grid item xs={12} md={4}>
          <Box className="category-card" >

            <Box className="category-icon">
              <HeadphonesIcon />
            </Box>
 <Typography className="category-count">
              42 Products
            </Typography>

            <Typography className="category-card-title">
              Electronics & Audio
            </Typography>

           
            <Typography className="category-description">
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
            >
              Browse Electronics
            </Button>

          </Box>
        </Grid>

        {/* Column 2: Flagship Phones */}
        <Grid item xs={12} md={4}>
          <Box className="category-card">

            <Box className="category-icon">
              <SmartphoneIcon />
            </Box>
 <Typography className="category-count">
              28 Products
            </Typography>
            <Typography className="category-card-title">
              Flagship Phones
            </Typography>

           

            <Typography className="category-description">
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
            >
              Browse Phones
            </Button>

          </Box>
        </Grid>

        {/* Column 3: Modern Clothing */}
        <Grid item xs={12} md={4}>
          <Box className="category-card">

            <Box className="category-icon">
              <CheckroomIcon />
            </Box>
 <Typography className="category-count">
              64 Products
            </Typography>
            <Typography className="category-card-title">
              Modern Clothing
            </Typography>

           

            <Typography className="category-description">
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