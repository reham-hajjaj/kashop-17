import React, { useState } from "react";
import useUpdateProfile from "../../hooks/useUpdateProfile";
import { Button, TextField, Box } from "@mui/material";

function UpdateProfile() {
  const [email, setEmail] = useState("");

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
        label="New Email"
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