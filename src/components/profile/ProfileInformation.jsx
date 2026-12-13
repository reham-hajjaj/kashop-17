import { useTranslation } from "react-i18next";

import {
  Box,
  Paper,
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

const ProfileInformation = () => {
  const { t } = useTranslation();

  return (
    <Paper className="profile-information">
      {/* Personal Information */}
      <Box className="profile-section">
        <Box className="profile-section-header">
          <Box>
            <Typography className="profile-section-title">
              {t("profile.personalInformation")}
            </Typography>

            <Typography className="profile-section-description">
              {t("profile.personalInformationDescription")}
            </Typography>
          </Box>

          <Chip
            icon={<LockOutlinedIcon />}
            label={t("profile.encryptedData")}
            className="encrypted-chip"
          />
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography className="profile-field-label">
              {t("profile.firstName")}
            </Typography>
            <TextField
              fullWidth
              placeholder={t("profile.firstName")}
              className="profile-text-field"
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography className="profile-field-label">
              {t("profile.lastName")}
            </Typography>
            <TextField
              fullWidth
              placeholder={t("profile.lastName")}
              className="profile-text-field"
            />
          </Grid>

          <Grid item xs={12}>
            <Typography className="profile-field-label">
              {t("profile.emailAddress")}
            </Typography>

            <TextField
              fullWidth
              placeholder={t("profile.emailAddress")}
              className="profile-text-field"
              InputProps={{
                startAdornment: <EmailOutlinedIcon />,
                endAdornment: (
                  <Chip
                    icon={<CheckOutlinedIcon />}
                    label={t("profile.verified")}
                    className="verified-chip"
                  />
                ),
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Typography className="profile-field-label">
              {t("profile.phoneNumber")}
            </Typography>

            <TextField
              fullWidth
              placeholder={t("profile.phoneNumber")}
              className="profile-text-field"
              InputProps={{
                startAdornment: <PhoneIphoneOutlinedIcon />,
              }}
            />

            <Typography className="profile-helper-text">
              {t("profile.smsUpdates")}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <Typography className="profile-field-label">
              {t("profile.dateOfBirth")}
            </Typography>

            <TextField
              fullWidth
              placeholder={t("profile.datePlaceholder")}
              className="profile-text-field"
              InputProps={{
                startAdornment: <CalendarTodayOutlinedIcon />,
              }}
            />

            <Typography className="profile-helper-text">
              {t("profile.birthdayDescription")}
            </Typography>
          </Grid>
        </Grid>
      </Box>

      <Divider />

      {/* Password & Authentication */}
      <Box className="profile-section">
        <Box className="profile-section-header">
          <Box>
            <Typography className="profile-section-title">
              {t("profile.passwordAuthentication")}
            </Typography>

            <Typography className="profile-section-description">
              {t("profile.passwordUpdated")}
            </Typography>
          </Box>

          <SecurityOutlinedIcon className="profile-section-icon" />
        </Box>

        <Button
          variant="outlined"
          startIcon={<KeyOutlinedIcon />}
          className="update-password-button"
        >
          {t("profile.updatePassword")}
        </Button>
      </Box>

      <Divider />

      {/* Communication & Subscriptions */}
      <Box className="profile-section">
        <Box className="profile-section-header">
          <Box>
            <Typography className="profile-section-title">
              {t("profile.communicationSubscriptions")}
            </Typography>

            <Typography className="profile-section-description">
              {t("profile.communicationDescription")}
            </Typography>
          </Box>
        </Box>

        <Stack spacing={2}>
          <Box className="profile-subscription-item">
            <Checkbox defaultChecked />

            <Box>
              <Typography className="profile-subscription-title">
                {t("profile.orderAlerts")}
              </Typography>

              <Typography className="profile-subscription-description">
                {t("profile.orderAlertsDescription")}
              </Typography>
            </Box>
          </Box>

          <Box className="profile-subscription-item">
            <Checkbox defaultChecked />

            <Box>
              <Typography className="profile-subscription-title">
                {t("profile.memberOffers")}
              </Typography>

              <Typography className="profile-subscription-description">
                {t("profile.memberOffersDescription")}
              </Typography>
            </Box>
          </Box>

          <Box className="profile-subscription-item">
            <Checkbox />

            <Box>
              <Typography className="profile-subscription-title">
                {t("profile.weeklyDigest")}
              </Typography>

              <Typography className="profile-subscription-description">
                {t("profile.weeklyDigestDescription")}
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Box>

      <Divider />

      {/* Actions */}
      <Box className="profile-information-actions">
        <Button className="profile-cancel-button">
          {t("profile.cancel")}
        </Button>

        <Button variant="contained" className="profile-save-button">
          {t("profile.saveChanges")}
        </Button>
      </Box>
    </Paper>
  );
};

export default ProfileInformation;