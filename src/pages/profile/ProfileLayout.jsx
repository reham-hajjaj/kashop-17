import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  Stack,
} from "@mui/material";

import { Link, Outlet } from "react-router";

import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileOrderPreview from "../../components/profile/ProfileOrderPreview";
import ProfilePersonalInformation from "../../components/profile/ProfilePersonalInformation";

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

      <Grid
        container
        spacing={3}
        alignItems="flex-start"
        sx={{
          width: "100%",
          direction: "ltr",
        }}
      >
        {/* Main Column - Left */}

        <Grid
          size={{ xs: 12, md: 9 }}
          sx={{
            minWidth: 0,
          }}
        >
          <Stack spacing={2}>
            <ProfileOrderPreview />
<ProfilePersonalInformation/>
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
        </Grid>

        {/* Account Menu - Right */}

        <Grid
          size={{ xs: 12, md: 3 }}
          sx={{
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
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default ProfileLayout;