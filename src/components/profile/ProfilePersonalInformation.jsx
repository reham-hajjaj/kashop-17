import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  Stack,
  Divider,
  TextField,
  InputAdornment,
  Checkbox,
  FormControlLabel,
  Chip,
} from "@mui/material";

import { useTranslation } from "react-i18next";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";

function ProfilePersonalInformation() {
  const { t } = useTranslation();

  const fieldStyle = {
    "& .MuiOutlinedInput-root": {
      height: "43px",
      borderRadius: "6px",
      bgcolor: "background.paper",
      fontSize: "12px",
    },
    "& .MuiInputLabel-root": {
      fontSize: "12px",
    },
  };

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        p: { xs: 2, md: 3 },
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "8px",
        bgcolor: "background.paper",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        mb={3}
        flexWrap="wrap"
        gap={1}
      >
        <Typography
          sx={{
            fontSize: "18px",
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          {t("profile.personalInformation")}
        </Typography>

        <Chip
          icon={<LockOutlinedIcon />}
          label={t("profile.encryptedData")}
          size="small"
          sx={{
            height: "24px",
            fontSize: "10px",
            color: "success.main",
            bgcolor: "action.hover",
            "& .MuiChip-icon": {
              fontSize: "13px",
              color: "success.main",
            },
          }}
        />
      </Stack>

      {/* Personal Information Fields */}

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography fontSize="11px" color="text.secondary" mb={0.7}>
            {t("profile.firstName")}
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder={t("profile.firstName")}
            sx={fieldStyle}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Typography fontSize="11px" color="text.secondary" mb={0.7}>
            {t("profile.lastName")}
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder={t("profile.lastName")}
            sx={fieldStyle}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Typography fontSize="11px" color="text.secondary" mb={0.7}>
            {t("profile.emailAddress")}
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder={t("profile.emailAddress")}
            sx={fieldStyle}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon sx={{ fontSize: 16 }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Typography fontSize="11px" color="text.secondary" mb={0.7}>
            {t("profile.phoneNumber")}
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder={t("profile.phoneNumber")}
            sx={fieldStyle}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PhoneOutlinedIcon sx={{ fontSize: 16 }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Typography fontSize="11px" color="text.secondary" mb={0.7}>
            {t("profile.dateOfBirth")}
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder={t("profile.dateOfBirth")}
            sx={fieldStyle}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* Password & Authentication */}

      <Box mb={3}>
        <Typography
          fontSize="15px"
          fontWeight={700}
          color="text.primary"
          mb={1.5}
        >
          {t("profile.passwordAuthentication")}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
            p: 2,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: "8px",
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <SecurityOutlinedIcon
              sx={{ color: "primary.main", fontSize: 22 }}
            />

            <Box>
              <Typography
                fontSize="12px"
                fontWeight={600}
                color="text.primary"
              >
                {t("profile.password")}
              </Typography>
              <Typography fontSize="11px" color="text.secondary">
                {t("profile.passwordDescription")}
              </Typography>
            </Box>
          </Stack>

          <Button
            variant="outlined"
            sx={{
              height: "36px",
              borderRadius: "6px",
              fontSize: "11px",
              textTransform: "none",
              borderColor: "primary.main",
              color: "primary.main",
            }}
          >
            {t("profile.updatePassword")}
          </Button>
        </Box>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Communication & Subscriptions */}

      <Box>
        <Typography
          fontSize="15px"
          fontWeight={700}
          color="text.primary"
          mb={1}
        >
          {t("profile.communicationSubscriptions")}
        </Typography>

        <Typography
          fontSize="11px"
          color="text.secondary"
          mb={2}
        >
          {t("profile.communicationDescription")}
        </Typography>

        <Stack spacing={1}>
          <FormControlLabel
            control={<Checkbox size="small" defaultChecked />}
            label={
              <Typography fontSize="12px" color="text.primary">
                {t("profile.orderLogisticsAlerts")}
              </Typography>
            }
          />

          <FormControlLabel
            control={<Checkbox size="small" defaultChecked />}
            label={
              <Typography fontSize="12px" color="text.primary">
                {t("profile.memberOffers")}
              </Typography>
            }
          />

          <FormControlLabel
            control={<Checkbox size="small" />}
            label={
              <Typography fontSize="12px" color="text.primary">
                {t("profile.weeklyDigest")}
              </Typography>
            }
          />
        </Stack>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Action Buttons */}

      <Stack
        direction="row"
        justifyContent="flex-end"
        spacing={1.5}
        flexWrap="wrap"
      >
        <Button
          variant="outlined"
          sx={{
            minWidth: "120px",
            height: "40px",
            borderRadius: "6px",
            borderColor: "divider",
            color: "text.secondary",
            fontSize: "12px",
            textTransform: "none",
          }}
        >
          {t("profile.cancel")}
        </Button>

        <Button
          variant="contained"
          sx={{
            minWidth: "180px",
            height: "40px",
            borderRadius: "6px",
            bgcolor: "primary.main",
            fontSize: "12px",
            fontWeight: 600,
            textTransform: "none",
            boxShadow: "none",
            "&:hover": {
              bgcolor: "primary.dark",
              boxShadow: "none",
            },
          }}
        >
          {t("profile.saveChanges")}
        </Button>
      </Stack>
    </Paper>
  );
}

export default ProfilePersonalInformation;