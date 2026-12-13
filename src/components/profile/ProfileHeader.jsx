import {
  Box,
  Typography,
  Paper,
} from "@mui/material";

import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import { useTranslation } from "react-i18next";

import "./profileheader.css";

function ProfileHeader() {
  const { t } = useTranslation();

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
              {t("profile.welcomeBack")}
            </Typography>

            {/* Membership Badge */}
            <Box className="profile-member-badge">

              <WorkspacePremiumOutlinedIcon />

              <Typography>
                {t("profile.membership")}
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
              {t("profile.memberSince")}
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
            {t("profile.totalOrders")}
          </Typography>

        </Box>

        {/* Reward Points */}
        <Box className="profile-stat-card">

          <Typography className="profile-stat-number profile-reward-number">
            420
          </Typography>

          <Typography className="profile-stat-label">
            {t("profile.rewardPoints")}
          </Typography>

        </Box>

        {/* Saved Places */}
        <Box className="profile-stat-card">

          <Typography className="profile-stat-number">
            3
          </Typography>

          <Typography className="profile-stat-label">
            {t("profile.savedPlaces")}
          </Typography>

        </Box>

      </Box>
    </Paper>
  );
}

export default ProfileHeader;