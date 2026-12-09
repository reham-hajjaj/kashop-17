import {
  Box,
  Button,
  Typography,
  Paper,
  Stack,
} from "@mui/material";

import { Link, Outlet } from "react-router";

import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileOrderPreview from "../../components/profile/ProfileOrderPreview";
import ProfilePersonalInformation from "../../components/profile/ProfilePersonalInformation";

import ProfileTierProgress from "../../components/profile/ProfileTierProgress"
function ProfileLayout() {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        mx: "auto",
        px: { xs: 2, md: 3 },
        py: { xs: 2, md: 3 },
        boxSizing: "border-box",
      }}
    >
      {/* Profile Header */}

      <Box sx={{ mb: 2 }}>
        <ProfileHeader />
      </Box>

      {/* Main Layout */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "274.33px minmax(0, 1fr)",
          },
          gap: "3px",
          alignItems: "start",
          direction: "ltr",
          width: "100%",
        }}
      >
        {/* Left Column - Account Menu */}

        <Box
          sx={{
            width: "100%",
            minWidth: 0,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              width: "100%",
              p: 2,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "8px",
              bgcolor: "background.paper",
              boxSizing: "border-box",
            }}
          >
            <Typography fontWeight="bold" mb={2}>
              Account Menu
            </Typography>

            {/* Account Menu Buttons */}

            <Stack spacing={1}>
              <Button
                component={Link}
                to="/profile"
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                }}
              >
                My Profile
              </Button>

              <Button
                component={Link}
                to="/profile/order"
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                }}
              >
                My Orders
              </Button>

              <Button
                component={Link}
                to="/profile/update-profile"
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                }}
              >
                Update Profile
              </Button>

              <Button
                component={Link}
                to="/profile/change-password"
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                }}
              >
                Change Password
              </Button>
              <ProfileTierProgress/>
            </Stack>
          </Paper>
        </Box>

        {/* Right Column - Existing Content */}

        <Box
          sx={{
            width: "100%",
            minWidth: 0,
          }}
        >
          <Stack spacing={2}>
            <ProfileOrderPreview />

            <ProfilePersonalInformation />

            {/* Current Profile Page */}

            <Box
              sx={{
                width: "100%",
                minWidth: 0,
              }}
            >
              <Outlet />
            </Box>
          </Stack>
        </Box>

      </Box>
    </Box>
  );
}

export default ProfileLayout;