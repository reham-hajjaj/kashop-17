
import React from 'react'
import axiosInstance from '../api/axiosInstance';
import { useQuery } from '@tanstack/react-query';

function useSearch(search) {
 return useQuery({
    queryKey: ["search", search],

    queryFn: async () => {
      const response = await axiosInstance.get("Products", {
        params: {
          search: search,
        },
      });

      console.log("Search API response:", response.data);

      return response.data.response.data;
    },

    enabled: search.trim().length > 0,
  });
}

export default useSearch
