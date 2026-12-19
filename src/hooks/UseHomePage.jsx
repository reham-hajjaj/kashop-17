import React from 'react'
import axiosInstance from '../api/axiosInstance'
import { useQuery } from '@tanstack/react-query';
import i18next from 'i18next';

export default  function UseHomePage() {
    return useQuery({
        queryKey:["HomePage"],
        queryFn:async()=>{
            const response =await axiosInstance.get(`/api/Home`,
            { 
                params:{
                limit:10,
                sectionLimit :8,
            },
        });
        return response.data;
        },
    });
  
    }
  



