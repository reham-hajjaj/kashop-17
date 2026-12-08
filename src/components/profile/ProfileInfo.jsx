import React from "react";
import useProfile from "../../hooks/useProfile";
import { useTranslation } from "react-i18next";

import {
  Box,
  CircularProgress,
  TextField,
  Typography,
  Alert,
  Button,
  Paper,
  Stack,
} from "@mui/material";

import { useNavigate } from "react-router";

function ProfileInfo() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useProfile();

  if (isLoading) {
    return <CircularProgress size={28} />;
  }

  if (isError) {
    return <Alert severity="error">{error?.message}</Alert>;
  }

  return (
    <Box
    sx={{
      width: "100%",
      maxWidth: "460px",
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
      {/* Title */}

      <Typography
        component="h1"
        variant="h6"
        sx={{
          fontWeight: 700,
          textAlign: "left",
          color: "text.primary",
          mb: 2,
        }}
      >
        {t("profile.title")}
      </Typography>

      {/* Profile Fields */}

      <Stack spacing={1.5}>
        <TextField
          label={t("profile.fullName")}
          fullWidth
          size="small"
          InputProps={{ readOnly: true }}
        />

        <TextField
          label={t("profile.email")}
          type="email"
          fullWidth
          size="small"
          InputProps={{ readOnly: true }}
        />

        <TextField
          label={t("profile.phoneNumber")}
          fullWidth
          size="small"
          InputProps={{ readOnly: true }}
        />

        <TextField
          label={t("profile.city")}
          fullWidth
          size="small"
        />
      </Stack>

      {/* Go to Cart Button */}

      <Button
        variant="contained"
        fullWidth
        onClick={() => navigate("/cart")}
        sx={{
          mt: 2,
          height: "38px",
          borderRadius: "6px",
          bgcolor: "primary.main",
          color: "primary.contrastText",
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
        Go to My Cart
      </Button>
    </Paper>
  </Box>
  );
}

export default ProfileInfo;