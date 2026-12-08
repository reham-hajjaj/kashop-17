import React from "react";

import {
  Box,
  Typography,
  TextField,
  Button,
  Stack,
  Grid,
  Checkbox,
  Divider,
  Chip,
} from "@mui/material";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import KeyOutlinedIcon from "@mui/icons-material/KeyOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";

function ProfileInformation() {
  const fieldSx = {
    width: "100%",
    maxWidth: "286.73px",

    "& .MuiOutlinedInput-root": {
      height: "42.68px",
      borderRadius: "5px",
      fontSize: "13px",
      color: "text.primary",
      backgroundColor: "action.hover",

      "& fieldset": {
        borderColor: "divider",
      },

      "&:hover fieldset": {
        borderColor: "primary.main",
      },

      "&.Mui-focused fieldset": {
        borderColor: "primary.main",
      },
    },

    "& .MuiInputBase-input": {
      padding: "10px 12px",
    },
  };

  const labelSx = {
    fontSize: "12px",
    fontWeight: 600,
    color: "text.primary",
    mb: 1,
  };

  const subscriptionSx = {
    display: "flex",
    alignItems: "flex-start",
    gap: 1.5,
    width: "100%",
    mb: 2,
  };

  const checkboxSx = {
    p: 0,
    mt: "1px",
    color: "divider",
    "&.Mui-checked": {
      color: "primary.main",
    },
    "& .MuiSvgIcon-root": {
      fontSize: 20,
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "906px",
        minWidth: 0,
        boxSizing: "border-box",
        p: { xs: 2, md: 3 },
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "8px",
      }}
    >
      {/* ================= HEADER ================= */}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "flex-start" }}
        gap={2}
        sx={{
          width: "100%",
          minHeight: "67px",
          mb: 2.5,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "858px",
          }}
        >
          <Typography
            sx={{
              fontSize: "17px",
              fontWeight: 700,
              color: "text.primary",
              mb: 0.5,
            }}
          >
            Personal Information
          </Typography>

          <Typography
            sx={{
              fontSize: "12px",
              color: "text.secondary",
              lineHeight: 1.6,
            }}
          >
            Manage your identity details, primary correspondence,
            and account credentials.
          </Typography>
        </Box>

        <Chip
          icon={
            <LockOutlinedIcon
              sx={{ fontSize: "13px !important" }}
            />
          }
          label="Encrypted Data"
          size="small"
          sx={{
            width: "90px",
            height: "24px",
            borderRadius: "5px",
            bgcolor: "action.hover",
            color: "success.main",
            fontSize: "9px",
            fontWeight: 600,

            "& .MuiChip-icon": {
              color: "success.main",
              ml: 0.5,
            },

            "& .MuiChip-label": {
              px: 0.5,
            },
          }}
        />
      </Stack>

      <Divider sx={{ borderColor: "divider", mb: 3 }} />

      {/* ================= PERSONAL DETAILS ================= */}

      <Grid container columnSpacing={2} rowSpacing={2.5}>

        {/* First Name */}

        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ maxWidth: "286.73px" }}>
            <Typography sx={labelSx}>
              First Name
              <Box
                component="span"
                sx={{
                  ml: 1,
                  fontSize: "10px",
                  color: "text.secondary",
                  fontWeight: 400,
                }}
              >
                Required
              </Box>
            </Typography>

            <TextField
              fullWidth
              placeholder="First Name"
              sx={fieldSx}
            />
          </Box>
        </Grid>

        {/* Last Name */}

        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ maxWidth: "286.73px" }}>
            <Typography sx={labelSx}>
              Last Name
              <Box
                component="span"
                sx={{
                  ml: 1,
                  fontSize: "10px",
                  color: "text.secondary",
                  fontWeight: 400,
                }}
              >
                Required
              </Box>
            </Typography>

            <TextField
              fullWidth
              placeholder="Last Name"
              sx={fieldSx}
            />
          </Box>
        </Grid>

        {/* Email Address */}

        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ maxWidth: "286.73px" }}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              mb={1}
            >
              <Typography sx={{ ...labelSx, mb: 0 }}>
                Email Address
              </Typography>

              <Typography
                sx={{
                  fontSize: "10px",
                  color: "primary.main",
                  fontWeight: 600,
                }}
              >
                Verified
              </Typography>
            </Stack>

            <TextField
              fullWidth
              placeholder="Email Address"
              sx={fieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <EmailOutlinedIcon
                      sx={{
                        fontSize: 16,
                        color: "text.secondary",
                        mr: 1,
                      }}
                    />
                  ),
                },
              }}
            />
          </Box>
        </Grid>

        {/* Phone Number */}

        <Grid size={{ xs: 12, sm: 6 }}>
          <Box sx={{ maxWidth: "286.73px" }}>
            <Typography sx={labelSx}>
              Phone Number
              <Box
                component="span"
                sx={{
                  ml: 1,
                  fontSize: "10px",
                  fontWeight: 400,
                  color: "text.secondary",
                }}
              >
                For SMS updates
              </Box>
            </Typography>

            <TextField
              fullWidth
              placeholder="+1 (555) 382-9014"
              sx={fieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <PhoneIphoneOutlinedIcon
                      sx={{
                        fontSize: 16,
                        color: "text.secondary",
                        mr: 1,
                      }}
                    />
                  ),
                },
              }}
            />
          </Box>
        </Grid>

        {/* Date of Birth */}

        <Grid size={{ xs: 12 }}>
          <Box sx={{ maxWidth: "286.73px" }}>
            <Typography sx={labelSx}>
              Date of Birth
              <Box
                component="span"
                sx={{
                  ml: 1,
                  fontSize: "10px",
                  fontWeight: 400,
                  color: "text.secondary",
                }}
              >
                Used for annual birthday privilege gift drops
              </Box>
            </Typography>

            <TextField
              fullWidth
              placeholder="MM/DD/YYYY"
              sx={fieldSx}
              slotProps={{
                input: {
                  startAdornment: (
                    <CalendarTodayOutlinedIcon
                      sx={{
                        fontSize: 15,
                        color: "text.secondary",
                        mr: 1,
                      }}
                    />
                  ),
                },
              }}
            />
          </Box>
        </Grid>
      </Grid>

      {/* ================= PASSWORD AUTHENTICATION ================= */}

      <Box
        sx={{
          mt: 4,
          mb: 4,
          py: 2.5,
          borderTop: "1px solid",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={2}
        >
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{
              width: "100%",
              maxWidth: "548.48px",
              minHeight: "80px",
              p: 1.5,
              borderRadius: "8px",
              bgcolor: "action.hover",
            }}
          >
            <SecurityOutlinedIcon
              sx={{
                fontSize: 22,
                color: "text.secondary",
              }}
            />

            <Box>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "text.primary",
                  mb: 0.5,
                }}
              >
                Password & Authentication
              </Typography>

              <Typography
                sx={{
                  fontSize: "11px",
                  color: "text.secondary",
                  lineHeight: 1.6,
                }}
              >
                Last updated 45 days ago. Two-Factor authentication
                is enabled on this account.
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="text"
            startIcon={<KeyOutlinedIcon />}
            sx={{
              width: "171.13px",
              minWidth: "171.13px",
              height: "36px",
              color: "text.primary",
              fontSize: "11px",
              fontWeight: 600,
              textTransform: "none",
              borderRadius: "5px",
              whiteSpace: "nowrap",
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            Update Password
          </Button>
        </Stack>
      </Box>

      {/* ================= COMMUNICATION & SUBSCRIPTIONS ================= */}

      <Box
        sx={{
          width: "100%",
          maxWidth: "286.70px",
          minHeight: "210px",
        }}
      >
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 700,
            color: "text.primary",
            mb: 0.5,
          }}
        >
          Communication & Subscriptions
        </Typography>

        <Typography
          sx={{
            fontSize: "11px",
            color: "text.secondary",
            lineHeight: 1.6,
            mb: 2.5,
          }}
        >
          Control notification delivery channels and
          personalized editorial dispatches.
        </Typography>

        {/* Real-Time Order */}

        <Box sx={subscriptionSx}>
          <Checkbox
            defaultChecked
            disableRipple
            sx={checkboxSx}
          />

          <Box>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                color: "text.primary",
                mb: 0.4,
              }}
            >
              Real-Time Order & Logistics Alerts
            </Typography>

            <Typography
              sx={{
                fontSize: "10px",
                color: "text.secondary",
                lineHeight: 1.6,
              }}
            >
              Receive SMS and in-app push notifications for tracking
              milestones, courier, and delivery confirmations.
            </Typography>
          </Box>
        </Box>

        {/* Exclusive Member Offers */}

        <Box sx={subscriptionSx}>
          <Checkbox
            defaultChecked
            disableRipple
            sx={checkboxSx}
          />

          <Box>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                color: "text.primary",
                mb: 0.4,
              }}
            >
              Exclusive Member Offers & Private Drops
            </Typography>

            <Typography
              sx={{
                fontSize: "10px",
                color: "text.secondary",
                lineHeight: 1.6,
                maxWidth: "494.1px",
              }}
            >
              Be first in line for personalized capsule releases,
              member privileges, and curated loyalty offers.
            </Typography>
          </Box>
        </Box>

        {/* Weekly Digest */}

        <Box sx={subscriptionSx}>
          <Checkbox
            disableRipple
            sx={checkboxSx}
          />

          <Box>
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 600,
                color: "text.primary",
                mb: 0.4,
              }}
            >
              Shoppers Tech & Electronics Weekly Digest
            </Typography>

            <Typography
              sx={{
                fontSize: "10px",
                color: "text.secondary",
                lineHeight: 1.6,
              }}
            >
              Curated gear reviews, tech insights, and product
              recommendations.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* ================= ACTION BUTTONS ================= */}

      <Stack
        direction="row"
        justifyContent="flex-end"
        alignItems="center"
        spacing={1.5}
        sx={{
          width: "100%",
          maxWidth: "286.705px",
          minHeight: "75px",
          mt: 2,
          ml: "auto",
        }}
      >
        <Button
          variant="text"
          sx={{
            flex: 1,
            height: "40px",
            color: "text.secondary",
            fontSize: "12px",
            fontWeight: 500,
            textTransform: "none",
            borderRadius: "5px",
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          startIcon={<CheckOutlinedIcon />}
          sx={{
            width: "180.3px",
            minWidth: "180.3px",
            height: "40px",
            bgcolor: "primary.main",
            color: "#fff",
            fontSize: "12px",
            fontWeight: 600,
            textTransform: "none",
            borderRadius: "5px",
            boxShadow: "none",

            "&:hover": {
              bgcolor: "primary.dark",
              boxShadow: "none",
            },
          }}
        >
          Save Changes
        </Button>
      </Stack>
    </Box>
  );
}

export default ProfileInformation;