import {
  Alert,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";

import { UseProducts } from "../../hooks/UseProducts";
import ProductCard from "./ProductCard";
import { useTranslation } from "react-i18next";
import "./products.css";

function Products() {
  const { t } = useTranslation();

  const { data, isPending, isError } = UseProducts();

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("home.loadProductsError")}
      </Alert>
    );
  }

  return (
    <Box className="products-section">
      <Typography
        variant="h5"
        component="h2"
        className="products-title"
      >
        {t("home.products")}
      </Typography>

      <Box className="products-grid">
        {data?.slice(0, 3).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </Box>
    </Box>
  );
}

export default Products;