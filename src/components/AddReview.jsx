import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  Box,
  Button,
  TextField,
  Typography,
  Rating,
  Alert,
  Card,
  CardContent,
} from "@mui/material";

import useAddToReview from "../hooks/useAddToReview";

function AddReview({ productId }) {
  const { t } = useTranslation();

  const {
    mutate: addTOReview,
    isPending: addTOReviewPending,
    isSuccess,
    isError,
    error,
  } = useAddToReview();

  const [rating, setRating] = useState(4);
  const [comment, setComment] = useState("");

  // Submit Review
  const handleAddToReview = (e) => {
    e.preventDefault();

    addTOReview({
      productId,
      Rating: rating,
      Comment: comment,
    });
  };

  return (
    <Card
      sx={{
        maxWidth: 380,
        width: "100%",
        mx: "auto",
        mt: 3,
        borderRadius: 3,
        boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
        border: "1px solid #eee",
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Typography
          variant="h6"
          fontWeight="bold"
          color="#263957"
          mb={1.5}
        >
          {t("review.addYourReview")}
        </Typography>

        <Box
          component="form"
          onSubmit={handleAddToReview}
        >
          <Typography
            variant="body2"
            fontWeight="600"
            mb={0.5}
          >
            {t("review.yourRating")}
          </Typography>

          <Rating
            size="medium"
            value={rating}
            onChange={(e, newValue) =>
              setRating(newValue || 0)
            }
            sx={{ mb: 0.5 }}
          />

          <TextField
            label={t("review.yourComment")}
            value={comment}
            onChange={(e) =>
              setComment(e.target.value)
            }
            fullWidth
            multiline
            rows={2}
            size="small"
            margin="dense"
            required
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="medium"
            disabled={
              addTOReviewPending ||
              !productId ||
              rating === 0 ||
              !comment.trim()
            }
            sx={{
              mt: 1.5,
              borderRadius: 2,
              backgroundColor: "#D81B8C",
              fontWeight: "bold",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#92266F",
              },
            }}
          >
            {addTOReviewPending
              ? t("review.submitting")
              : t("review.submitReview")}
          </Button>
        </Box>

        {isSuccess && (
          <Alert severity="success" sx={{ mt: 1.5 }}>
            {t("review.reviewAddedSuccessfully")}
          </Alert>
        )}

        {isError && (
          <Alert severity="error" sx={{ mt: 1.5 }}>
            {error?.response?.data?.message ||
              error?.message}
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

export default AddReview;