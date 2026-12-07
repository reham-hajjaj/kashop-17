import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";

import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import "./productcard.css";
function ProductCard({ product }) {
  const { t } = useTranslation();

  return (
    <Card className="product-card" elevation={0}>
      <CardActionArea
        component={Link}
        to={`/product/${product.id}`}
        className="product-card-action"
      >
        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          className="product-card-image"
        />

        <CardContent className="product-card-content">
          <Typography
            variant="h6"
            component="h3"
            className="product-card-name"
          >
            {product.name}
          </Typography>

          <Rating value={product.Rating} readOnly />

          <Typography
            variant="h6"
            color="primary"
            className="product-card-price"
          >
            ${product.price}
          </Typography>

          <Typography
            variant="body2"
            color="success.main"
          >
            {t("products.inStock")}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default ProductCard;