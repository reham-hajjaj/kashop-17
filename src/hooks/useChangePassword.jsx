import { useMutation } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

function useChangePassword() {
  return useMutation({
    mutationFn: async (passwordData) => {
      const response = await authAxiosInstance.patch(
        "/Profile/change-password",
        passwordData
      );

      return response.data;
    },
  });
}

export default useChangePassword
