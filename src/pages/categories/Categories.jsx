import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

import axiosInstance from "../../api/axiosInstance";
import "./categories.css";

function Categories() {
  const [categories, setCategories] = useState([]);
  const theme = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    const getCategories = async () => {
      try {
        const response = await axiosInstance.get("Categories");
        setCategories(response.data.response.data);
      } catch (error) {
        console.log(error);
      }
    };

    getCategories();
  }, []);

  return (
    <Box className="categories-page">
      <Box className="categories-heading">
        <Typography className="categories-title">
          {t("categories.title")}
        </Typography>

        <Typography className="categories-subtitle">
          {t("categories.subtitle")}
        </Typography>
      </Box>

      <Box className="categories-grid">
        {categories.map((category) => (
          <Box
            className="category-card"
            key={category.id}
            sx={{
              backgroundColor: theme.palette.background.paper,
              borderColor: theme.palette.divider,
            }}
          >
            <Box
              className="category-image"
              sx={{
                backgroundColor: theme.palette.background.default,
              }}
            >
              <img
                src={category.image}
                alt={category.name}
              />
            </Box>

            <Typography
              className="category-name"
              sx={{
                color: theme.palette.text.primary,
              }}
            >
              {category.name}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Categories;