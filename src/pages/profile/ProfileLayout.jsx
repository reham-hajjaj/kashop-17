import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
} from "@mui/material";

import { Link, Outlet } from "react-router";

import ProfileHeader from "../../components/profile/ProfileHeader";
import ProfileOrderPreview from "../../components/profile/ProfileOrderPreview";
import ProfileInformation from "../../components/profile/ProfileInformation";

function ProfileLayout() {
  return (
    <Box sx={{ p: 4 }}>

      {/* Top Profile Header */}
      <ProfileHeader />

      {/* Profile Main Section - Two Columns */}
      <Grid
        container
        spacing={3}
        direction="row-reverse"
        sx={{ mt: 1 }}
      >

        {/* Main Column - Orders */}
        <Grid size={{ xs: 12, md: 8 }}>
          <ProfileOrderPreview />
        </Grid>

        {/* Side Column - Personal Information */}
        <Grid size={{ xs: 12, md: 4 }}>
          <ProfileInformation />
        </Grid>

      </Grid>

      {/* Profile Navigation Section */}
      <Grid
        container
        spacing={3}
        direction="row-reverse"
        sx={{ mt: 2 }}
      >

        {/* Account Menu */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>

            <Typography fontWeight="bold" mb={2}>
              Account Menu
            </Typography>

            <Button
              component={Link}
              to="/profile"
              fullWidth
              sx={{ justifyContent: "flex-start", mb: 1 }}
            >
              My Profile
            </Button>

            <Button
              component={Link}
              to="/profile/order"
              fullWidth
              sx={{ justifyContent: "flex-start", mb: 1 }}
            >
              My Orders
            </Button>

            <Button
              component={Link}
              to="/profile/update-profile"
              fullWidth
              sx={{ justifyContent: "flex-start", mb: 1 }}
            >
              Update Profile
            </Button>

            <Button
              component={Link}
              to="/profile/change-password"
              fullWidth
              sx={{ justifyContent: "flex-start" }}
            >
              Change Password
            </Button>

          </Paper>
        </Grid>

        {/* Nested Pages */}
        <Grid size={{ xs: 12, md: 9 }}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              minHeight: 350,
            }}
          >
            <Outlet />
          </Paper>
        </Grid>

      </Grid>

    </Box>
  );
}

export default ProfileLayout;