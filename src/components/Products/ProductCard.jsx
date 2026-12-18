import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Rating,
  Typography,
  Button,
} from "@mui/material";

import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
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

          <Rating
            value={product.Rating}
            readOnly
            className="product-card-rating"
          />

          <Typography
            variant="body2"
            color="success.main"
            className="product-card-stock"
          >
            {t("products.inStock")}
          </Typography>

          <div className="product-card-bottom">
            <Button
              className="product-card-add-button"
              startIcon={<ShoppingCartOutlinedIcon />}
              disableRipple
            >
              Add to Cart
            </Button>

            <Typography
              variant="h6"
              className="product-card-price"
            >
              ${product.price}
            </Typography>
          </div>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default ProductCard;