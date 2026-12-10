import React from 'react';

import {
  Box,
  Paper,
  Typography,
  IconButton,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteIcon from '@mui/icons-material/Delete';

import useUpdateCartItem from '../../hooks/useUpdateCartItem';
import useRemoveItem from '../../hooks/useRemoveItem';

import './cartitem.css';

function CartItem({ item }) {
  const { mutate: updateCartItem, isPending } = useUpdateCartItem();
  const { mutate: removeItem, isPending: isRemoving } = useRemoveItem();

  const handleRemove = () => {
    removeItem(item.productId);
  };

  const handleIncrease = () => {
    updateCartItem({
      ProductId: item.productId,
      count: item.count + 1,
    });
  };

  const handleDecrease = () => {
    if (item.count > 1) {
      updateCartItem({
        ProductId: item.productId,
        count: item.count - 1,
      });
    }
  };

  return (
    <Paper className="cart-item" elevation={0}>

      {/* Product Image */}
      <Box className="cart-item-image">
        <img
          src="/images/phon13.png"
          alt={item.productName}
        />
      </Box>

      {/* Product Information */}
      <Box className="cart-item-info">

        <Typography className="cart-item-name">
          {item.productName}
        </Typography>

        <Typography className="cart-item-price">
          ${item.price}
        </Typography>

        {/* Quantity Control */}
        <Box className="cart-item-quantity">

          <IconButton
            className="quantity-button"
            onClick={handleDecrease}
            disabled={isPending || item.count <= 1}
          >
            <RemoveIcon />
          </IconButton>

          <Typography className="quantity-count">
            {item.count}
          </Typography>

          <IconButton
            className="quantity-button"
            onClick={handleIncrease}
            disabled={isPending}
          >
            <AddIcon />
          </IconButton>

        </Box>

      </Box>

      {/* Total and Delete */}
      <Box className="cart-item-actions">

        <Typography className="cart-item-total">
          ${item.totalPrice}
        </Typography>

        <IconButton
          className="cart-item-delete"
          onClick={handleRemove}
          disabled={isRemoving}
        >
          <DeleteIcon />
        </IconButton>

      </Box>

    </Paper>
  );
}

export default CartItem;