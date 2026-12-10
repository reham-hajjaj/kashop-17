import React, { useState } from "react";

import {
  Box,
  Button,
  Divider,
  Typography,
  TextField,
} from "@mui/material";

import Paper from "@mui/material/Paper";
import { useNavigate } from "react-router";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";

import "./cartsummary.css";

export default function CartSummary({ total }) {
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState("");

  const subtotal = Number(total) || 0;
  const tax = subtotal * 0.08;
  const shipping = 0;
  const finalTotal = subtotal + tax + shipping;

  const formatPrice = (price) =>
    price.toFixed(2);

  const handleApplyPromo = () => {
    // Promo code functionality can be connected later
  };

  return (
    <Paper className="cart-summary" elevation={0}>

      {/* Order Summary Heading */}
      <Typography className="summary-title">
        Order Summary
      </Typography>

      {/* Promotion Code */}
      <Box className="promo-box">

        <Typography className="promo-label">
          Promotion or Member Code
        </Typography>

        <Box className="promo-input-row">

          <TextField
            className="promo-input"
            placeholder="Enter promo code"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            size="small"
          />

          <Button
            className="promo-apply-button"
            onClick={handleApplyPromo}
          >
            Apply
          </Button>

        </Box>
      </Box>

      {/* Price Details */}
      <Box className="summary-details">

        <Box className="summary-row">
          <Typography className="summary-label">
            Subtotal
          </Typography>

          <Typography className="summary-value">
            ${formatPrice(subtotal)}
          </Typography>
        </Box>

        <Box className="summary-row">
          <Typography className="summary-label">
            Estimated Shipping
          </Typography>

          <Typography className="summary-free">
            FREE ($0.00)
          </Typography>
        </Box>

        <Box className="summary-row">
          <Typography className="summary-label">
            Estimated Sales Tax (8%)
          </Typography>

          <Typography className="summary-value">
            ${formatPrice(tax)}
          </Typography>
        </Box>

      </Box>

      <Divider className="summary-divider" />

      {/* Total */}
      <Box className="summary-total">

        <Box>
          <Typography className="summary-total-label">
            Total
          </Typography>

          <Typography className="summary-tax-note">
            Including applicable local taxes
          </Typography>
        </Box>

        <Typography className="summary-total-value">
          ${formatPrice(finalTotal)}
        </Typography>

      </Box>

      {/* Proceed to Checkout */}
      <Button
        className="checkout-button"
        onClick={() => navigate("/checkout")}
        variant="contained"
        fullWidth
        startIcon={<LockOutlinedIcon />}
      >
        Proceed to Checkout
      </Button>

      {/* Security Message */}
      <Box className="security-message">

        <LockOutlinedIcon />

        <Typography>
          Our secure checkout is protected
        </Typography>

      </Box>

      {/* Payment Options */}
      <Box className="payment-section">

        <Typography className="payment-title">
          Accepted Payment Options
        </Typography>

        <Box className="payment-methods">
          <Typography>VISA</Typography>
          <Typography>MC</Typography>
          <Typography>APPLE PAY</Typography>
          <Typography>PAYPAL</Typography>
        </Box>

      </Box>

      {/* Customer Support */}
      <Box className="summary-support">

        <HeadsetMicOutlinedIcon />

        <Box className="support-info">

          <Typography className="support-title">
            Need help with your order?
          </Typography>

          <Typography className="support-description">
            Contact our customer support team.
          </Typography>

        </Box>

      </Box>

    </Paper>
  );
}