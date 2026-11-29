import React, { useState } from "react";
import useUpdateProfile from "../../hooks/useUpdateProfile";
import { Button, TextField, Box } from "@mui/material";
import { useTranslation } from "react-i18next";

function UpdateProfile() {
  const [email, setEmail] = useState("");
 const { t } = useTranslation();
  const {
    mutate: updateProfile,
    isPending,
    isError,
    isSuccess,
    error,
  } = useUpdateProfile();

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ email });
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <TextField
        label={t("updateProfile.newEmail")}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
        required
        margin="normal"
      />

      <Button
        type="submit"
        variant="contained"
        disabled={isPending}
      >
        {isPending ? "Updating..." : "Update Profile"}
      </Button>

      {isSuccess && <p>Profile updated successfully</p>}
      {isError && <p>{error?.message}</p>}
    </Box>
  );
}

export default UpdateProfile;