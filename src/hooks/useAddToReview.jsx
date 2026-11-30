import { useMutation } from "@tanstack/react-query";
import authAxiosInstance from "../api/authAxiosInstance";

function useAddToReview() {

  const addTOReview = async ({ productId, Rating, Comment}) => {

    const response = await authAxiosInstance.post(
      `/Products/${productId}/reviews`,
      {
        Rating,
       Comment,
      }
    );

    return response.data;
  };

  return useMutation({
    mutationFn: addTOReview,
  });
}

export default useAddToReview;