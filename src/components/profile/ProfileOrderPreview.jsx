import React from "react";
import {
  Box,
  Typography,
  Button,
  Chip,
  Stack,
  Divider,
} from "@mui/material";

import HeadphonesOutlinedIcon from "@mui/icons-material/HeadphonesOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

function ProfileOrderPreview() {
  return (
    <Box
      sx={{
    width: "100%",
    height: "fit-content",
    boxSizing: "border-box",
    p: 2.5,
    borderRadius: 2,
    border: 1,
    borderColor: "divider",
    bgcolor: "background.paper",
  }}
    >
      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2.5}
        flexWrap="wrap"
        gap={1}
      >
        <Box>
          <Typography
            sx={{
              fontSize: "10px",
              fontWeight: 700,
              color: "text.secondary",
              letterSpacing: 1,
              mb: 0.5,
            }}
          >
            ACTIVE DISPATCH
          </Typography>

          <Typography
            sx={{
              fontSize: "17px",
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            Recent Order Preview
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center" spacing={1}>
          <Chip
            label="In Transit"
            size="small"
            sx={{
              bgcolor: "rgba(193,60,152,0.12)",
              color: "primary.main",
              fontSize: "10px",
              fontWeight: 700,
              height: 24,
              borderRadius: 1,
            }}
          />

          <Typography
            sx={{ fontSize: "11px", color: "text.secondary" }}
          >
            Order #SHP-80241
          </Typography>
        </Stack>
      </Stack>

      <Divider sx={{ mb: 2 }} />

      {/* Product Details */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
      >
        {/* Product Image */}
        <Box
          sx={{
            width: 66,
            height: 66,
            minWidth: 66,
            borderRadius: 1.5,
            bgcolor: "action.hover",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "text.secondary",
          }}
        >
          <HeadphonesOutlinedIcon sx={{ fontSize: 34 }} />
        </Box>

        {/* Product Information */}
        <Box flex={1} minWidth={0}>
          <Typography
            sx={{
              fontSize: "10px",
              color: "text.secondary",
              fontWeight: 600,
              mb: 0.5,
              letterSpacing: 0.5,
            }}
          >
            AUDIO & ELECTRONICS
          </Typography>

          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 700,
              color: "text.primary",
              mb: 0.5,
            }}
          >
            Aura Pro Noise-Canceling Headphones
          </Typography>

          <Typography
            sx={{
              fontSize: "11px",
              color: "text.secondary",
            }}
          >
            Color: Matte Platinum &nbsp; • &nbsp; Qty: 1
            &nbsp; • &nbsp; $349.00
          </Typography>
        </Box>

        {/* Actions */}
        <Stack
          direction={{ xs: "row", sm: "column" }}
          spacing={1}
          alignItems={{ xs: "center", sm: "stretch" }}
        >
          <Button
            variant="contained"
            size="small"
            startIcon={<LocalShippingOutlinedIcon />}
            sx={{
              bgcolor: "action.hover",
              color: "text.primary",
              boxShadow: "none",
              fontSize: "11px",
              fontWeight: 700,
              textTransform: "none",
              borderRadius: 1.5,
              px: 1.5,
              whiteSpace: "nowrap",
              "&:hover": {
                bgcolor: "action.selected",
                boxShadow: "none",
              },
            }}
          >
            Track Package
          </Button>

          <Button
            variant="text"
            size="small"
            endIcon={<ArrowForwardIosIcon sx={{ fontSize: 10 }} />}
            sx={{
              color: "text.secondary",
              fontSize: "11px",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Details
          </Button>
        </Stack>
      </Stack>

      <Divider sx={{ my: 2 }} />

      {/* Delivery Information */}
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
      >
        <AccessTimeOutlinedIcon
          sx={{ fontSize: 15, color: "primary.main" }}
        />

        <Typography
          sx={{
            fontSize: "11px",
            color: "text.secondary",
          }}
        >
          Estimated delivery:
        </Typography>

        <Typography
          sx={{
            fontSize: "11px",
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          Tomorrow by 3:00 PM
        </Typography>
      </Stack>
    </Box>
  );
}

export default ProfileOrderPreview;