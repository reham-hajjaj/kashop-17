import React, { useState } from 'react'
import useChangePassword from '../../hooks/useChangePassword'
import { Box, Button, TextField, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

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
  const { t } = useTranslation();
  const handleSubmit = (e) => {
    e.preventDefault();
    changePassword(passwordData);
  }
  return (
   <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h5" mb={2}>
   {t("changePassword.changePassword")}
      </Typography>

      <TextField
        label={t("changePassword.changePassword")}
        name="CurrentPassword"
        type="password"
        value={passwordData.CurrentPassword}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
      />

      <TextField
        label={t("changePassword.changePassword")}
        name="NewPassword"
        type="password"
        value={passwordData.NewPassword}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
      />

      <TextField
        label={t("changePassword.currentPassword")}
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
