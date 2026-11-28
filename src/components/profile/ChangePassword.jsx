import React, { useState } from 'react'
import useChangePassword from '../../hooks/useChangePassword'
import { Box, Button, TextField, Typography } from '@mui/material';

function ChangePassword() {
    const[passwordData,setPasswordData]=useState({
        CurrentPassword:"",
        NewPassword:"",
        ConfirmNewPassword:"",

    });
    const{mutate:changePassword,isPending,isError,isSuccess,error}=useChangePassword();
    const handleChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    changePassword(passwordData);
  }
  return (
   <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h5" mb={2}>
        Change Password
      </Typography>

      <TextField
        label="Current Password"
        name="CurrentPassword"
        type="password"
        value={passwordData.CurrentPassword}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
      />

      <TextField
        label="New Password"
        name="NewPassword"
        type="password"
        value={passwordData.NewPassword}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
      />

      <TextField
        label="Confirm New Password"
        name="ConfirmNewPassword"
        type="password"
        value={passwordData.ConfirmNewPassword}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
      />

      <Button
        type="submit"
        variant="contained"
        disabled={isPending}
      >
        {isPending ? "Updating..." : "Change Password"}
      </Button>

      {isSuccess && (
        <Typography color="success.main">
          Password changed successfully!
        </Typography>
      )}

      {isError && (
        <Typography color="error">
          {error?.response?.data?.message || error?.message}
        </Typography>
      )}
    </Box>
  );
}
  

export default ChangePassword;
