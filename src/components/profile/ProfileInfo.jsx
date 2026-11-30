import React, { useState } from "react";
import useProfile from "../../hooks/useProfile";
import { useTranslation } from "react-i18next";

import {
  Box,
  CircularProgress,
  Container,
  TextField,
  Typography,
  Alert,
  Button,
  Link,
} from "@mui/material";
import useUpdateProfile from "../../hooks/useUpdateProfile";
import { useNavigate } from "react-router";

function ProfileInfo() {
  const { t } = useTranslation();
const navigate = useNavigate();
  const { data, isLoading, isError, error } = useProfile();
  const {
    mutate: updateProfile,
    isPending,
    isSuccess,
    isError: updateError,
  } = useUpdateProfile();

  if (isLoading) return <CircularProgress />;

  if (isError) {
    return <Alert severity="error">{error?.message}</Alert>;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 5, mb: 5 }}>
      <Box
        sx={{
          bgcolor: "background.paper",
          boxShadow: 4,
          p: 4,
          borderRadius: 2,
        }}
      >
        <Typography
          component="h1"
          variant="h4"
          sx={{ textAlign: "center", mb: 3 }}
        >
          {t("profile.title")}
        </Typography>

        <Box>
          <TextField
            label={t("profile.fullName")}
            fullWidth
            margin="normal"
            InputProps={{ readOnly: true }}
          />

          <TextField
            label={t("profile.email")}
            type="email"
            fullWidth
            margin="normal"
            InputProps={{ readOnly: true }}
          />

          <TextField
            label={t("profile.phoneNumber")}
            fullWidth
            margin="normal"
            InputProps={{ readOnly: true }}
          />

          <TextField
            label={t("profile.city")}
            fullWidth
            margin="normal"
          />
         
        </Box>
        <Button
      variant="contained"
      onClick={() => navigate("/cart")}
    >
      Go to My Cart
    </Button>
      </Box>
    </Container>
  );
}

export default ProfileInfo;