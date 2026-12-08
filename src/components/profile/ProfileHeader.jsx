import {
  Box,
  Typography,
  Paper,
} from "@mui/material";

import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";

import "./profileheader.css";

function ProfileHeader() {
  return (
    <Paper
      elevation={0}
      className="profile-welcome-header"
    >
      {/* Welcome User */}
      <Box className="profile-welcome-user">

        {/* Profile Image */}
        <Box className="profile-avatar-wrapper">
          <Box
            component="img"
            src="/images/weman.png"
            alt="Profile"
            className="profile-welcome-image"
          />
        </Box>

        {/* Welcome Information */}
        <Box className="profile-welcome-info">

          {/* Welcome Title + Membership Badge */}
          <Box className="profile-welcome-title">

            <Typography className="profile-welcome-text">
              Welcome back, Alex Morgan
            </Typography>

            {/* Membership Badge */}
            <Box className="profile-member-badge">

              <WorkspacePremiumOutlinedIcon />

              <Typography>
                Shopora Platinum Member
              </Typography>

            </Box>
          </Box>

          {/* Email and Membership Date */}
          <Typography className="profile-welcome-details">

            <Box component="span">
              alex.morgan@lifestylemail.com
            </Box>

            <Box
              component="span"
              className="profile-details-separator"
            >
              ·
            </Box>

            <Box component="span">
              Member since November 2022
            </Box>

          </Typography>
        </Box>
      </Box>

      {/* Statistics */}
      <Box className="profile-welcome-stats">

        {/* Total Orders */}
        <Box className="profile-stat-card">

          <Typography className="profile-stat-number">
            12
          </Typography>

          <Typography className="profile-stat-label">
            Total Orders
          </Typography>

        </Box>

        {/* Reward Points */}
        <Box className="profile-stat-card">

          <Typography className="profile-stat-number profile-reward-number">
            420
          </Typography>

          <Typography className="profile-stat-label">
            Reward Points
          </Typography>

        </Box>

        {/* Saved Places */}
        <Box className="profile-stat-card">

          <Typography className="profile-stat-number">
            3
          </Typography>

          <Typography className="profile-stat-label">
            Saved Places
          </Typography>

        </Box>
      </Box>
    </Paper>
  );
}

export default ProfileHeader;