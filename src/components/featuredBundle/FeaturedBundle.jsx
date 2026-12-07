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
import { useNavigate } from "react-router";

const FeaturedBundle = () => {
    const navigate = useNavigate();
  return (
    <Box  className="featured-bundle-section"  sx={{
    bgcolor: "background.paper",
    color: "text.primary",
    borderColor: "divider",
  }} >
 
      <Box className="featured-bundle">

        {/* Left Content */}
        <Box className="featured-bundle-content">

          <Box className="featured-bundle-badge">
            <LocalOfferOutlinedIcon />

            <Typography>
              CURATED SPOTLIGHT
            </Typography>
          </Box>

          <Typography className="featured-bundle-title">
            The Daily Commuter Capsule
          </Typography>

          <Typography className="featured-bundle-description">
            Pair the precision of Aura Pro ANC headphones
            with our Weatherproof Merino Shell jacket.
            Save $80 when bundled this week.
          </Typography>

          {/* Features */}
          <Box className="featured-bundle-features">

            <Box className="featured-bundle-feature">
              <HeadphonesOutlinedIcon />

              <Typography>
                40-Hour Battery
              </Typography>
            </Box>

            <Box className="featured-bundle-feature">
              <WaterDropOutlinedIcon />

              <Typography>
                Water-Repellent Wool
              </Typography>
            </Box>

            <Box className="featured-bundle-feature">
              <Inventory2OutlinedIcon />

              <Typography>
                Complimentary Leather Pouch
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
                  Save $80
                </Typography>
              </Box>

            </Box>

           <Button
  className="featured-bundle-button"
  endIcon={<ShoppingBagOutlinedIcon />}
  onClick={() => navigate("/products")}
>
  Claim Bundle Package
</Button>

          </Box>

        </Box>

        <Box className="featured-bundle-visual">

  <img
    src="/images/double.png"
    alt="Daily Commuter Bundle"
    className="featured-bundle-single-image"
  />

  <Box className="featured-bundle-allocation">
    <Box className="allocation-content">
      <Typography className="allocation-title">
        Limited Allocation
      </Typography>

      <Typography className="allocation-description">
        Only 40 curated bundles available this week.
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