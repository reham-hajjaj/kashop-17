import { useState } from "react";
import useCart from "../../hooks/useCart";
import useCheckout from "../../hooks/useCheckout";
import { useTranslation } from "react-i18next";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import VerifiedIcon from "@mui/icons-material/Verified";

import {
  Box,
  Paper,
  Typography,
  CircularProgress,
  Divider,
  ToggleButton,
  ToggleButtonGroup,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import "./checkout.css";

function Checkout() {
  const { data, isLoading, isError, error } = useCart();
  const { mutate: checkout } = useCheckout();
  const { t } = useTranslation();

  const [paymentMethod, setPaymentMethod] = useState("cash");

  // Order Summary Calculations
  const subtotal = Number(data?.cartTotal || 0);
  const estimatedTax = subtotal * 0.08;
  const total = subtotal + estimatedTax;

  if (isLoading) return <CircularProgress />;

  if (isError) {
    return <Box>{error?.message}</Box>;
  }

  return (
    <Box className="checkout-page">

      {/* Checkout Header */}
      <Box className="checkout-header">
        <Typography className="checkout-title">
          {t("checkout.title")}
        </Typography>
      </Box>

      {/* Breadcrumb */}
      <Box className="checkout-breadcrumb">
        <Box className="breadcrumb-links">
          <Typography>Cart</Typography>
          <Typography>/</Typography>
          <Typography className="breadcrumb-active">
            Checkout
          </Typography>
          <Typography>/</Typography>
          <Typography>Confirmation</Typography>
        </Box>

        <Box className="checkout-security">
          <span>🔒</span>
          <Typography>256-bit SSL Encryption</Typography>
        </Box>
      </Box>

      {/* Checkout Steps Header */}
      <Box className="checkout-steps">

        <Box className="checkout-steps-divider" />

        <Box className="checkout-step">
          <Box className="checkout-step-number active">1</Box>
          <Typography className="checkout-step-title">
            Shipping Address
          </Typography>
          <Typography className="checkout-step-description">
            Your shipping information
          </Typography>
        </Box>

        <Box className="checkout-step">
          <Box className="checkout-step-number">2</Box>
          <Typography className="checkout-step-title">
            Delivery Method
          </Typography>
          <Typography className="checkout-step-description">
            Courier speeds & insurance
          </Typography>
        </Box>

        <Box className="checkout-step">
          <Box className="checkout-step-number">3</Box>
          <Typography className="checkout-step-title">
            Payment & Review
          </Typography>
          <Typography className="checkout-step-description">
            Card, Digital Wallet, or Cash
          </Typography>
        </Box>

      </Box>

      {/* Main Checkout Columns */}
      <Box className="checkout-content">

        {/* Left Column */}
        <Box className="checkout-left-column">

          {/* Shipping Address */}
          <Paper className="shipping-address">

            <Box className="shipping-address-header">
              <Box className="shipping-title">
                <Box className="step-number">1</Box>
                <Typography className="shipping-heading">
                  Shipping Address
                </Typography>
              </Box>

              <Typography className="step-label">
                Step 1 of 3
              </Typography>
            </Box>

            {/* Saved Address */}
            <Box className="saved-address">

              <Box className="saved-address-header">
                <Typography className="saved-address-label">
                  SAVED PROFILE DELIVERY
                </Typography>

                <Button className="manage-address-btn">
                  Manage Addresses
                </Button>
              </Box>

              <Box className="saved-address-content">

                <Box className="saved-address-info">
                  <Typography className="saved-name">
                    Alex Morgan
                    <span className="default-badge">
                      Default
                    </span>
                  </Typography>

                  <Typography className="saved-details">
                    742 Evergreen Terrace, Suite 400,
                    Springfield, OR 97477
                  </Typography>

                  <Typography className="saved-phone">
                    +1 (555) 482-2041
                  </Typography>
                </Box>

                <Button className="change-address-btn">
                  Change
                </Button>

              </Box>
            </Box>

            {/* Address Form */}
            <Box className="shipping-form">

              <Box className="form-row">
                <Box className="form-field">
                  <Typography>First Name *</Typography>
                  <TextField fullWidth placeholder="First Name" />
                </Box>

                <Box className="form-field">
                  <Typography>Last Name *</Typography>
                  <TextField fullWidth placeholder="Last Name" />
                </Box>
              </Box>

              <Box className="form-field">
                <Typography>Street Address *</Typography>
                <TextField
                  fullWidth
                  placeholder="Enter street address"
                />
              </Box>

              <Box className="form-field">
                <Typography>Apartment, Suite, Unit</Typography>
                <TextField fullWidth placeholder="Optional" />
              </Box>

              <Box className="form-row city-row">
                <Box className="form-field">
                  <Typography>City *</Typography>
                  <TextField fullWidth placeholder="City" />
                </Box>

                <Box className="form-field">
                  <Typography>State / Province *</Typography>
                  <TextField fullWidth placeholder="State" />
                </Box>

                <Box className="form-field">
                  <Typography>ZIP / Postal Code *</Typography>
                  <TextField fullWidth placeholder="ZIP Code" />
                </Box>
              </Box>

              <Box className="form-field">
                <Typography>Phone Number *</Typography>
                <TextField fullWidth placeholder="Phone Number" />

                <Typography className="phone-helper">
                  Required for delivery notifications and order updates.
                </Typography>
              </Box>

              <Box className="shipping-checkboxes">
                <FormControlLabel
                  control={<Checkbox />}
                  label="Save this address to my Shopora address book"
                />

                <FormControlLabel
                  control={<Checkbox />}
                  label="Billing address is identical to shipping address"
                />
              </Box>

            </Box>
          </Paper>

          {/* Order Items */}
          <Paper className="checkout-items-card">

            <Typography className="checkout-section-title">
              {t("checkout.orderItems")}
            </Typography>

            <TableContainer>
              <Table className="checkout-table" sx={{ minWidth: 500 }}>

                <TableHead>
                  <TableRow className="checkout-table-header">
                    <TableCell>
                      {t("checkout.product")}
                    </TableCell>

                    <TableCell align="center">
                      {t("checkout.price")}
                    </TableCell>

                    <TableCell align="center">
                      {t("checkout.quantity")}
                    </TableCell>

                    <TableCell align="right">
                      {t("checkout.total")}
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {data?.items?.map((item) => (
                    <TableRow key={item.productId}>
                      <TableCell>
                        <Typography className="checkout-product-name">
                          {item.productName}
                        </Typography>
                      </TableCell>

                      <TableCell align="center">
                        ${item.price}
                      </TableCell>

                      <TableCell align="center">
                        {item.count}
                      </TableCell>

                      <TableCell align="right">
                        <Typography className="checkout-product-total">
                          ${item.totalPrice}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>

              </Table>
            </TableContainer>
          </Paper>

        </Box>

        {/* Right Column - Order Summary */}
        <Box className="checkout-right-column">

          <Paper className="checkout-summary" elevation={0}>

            {/* Order Summary Header */}
            <Box className="order-summary-header">

              <Box className="order-summary-heading">
                <Typography className="checkout-summary-title">
                  Order Summary
                </Typography>

                <Box className="items-badge">
                  {data?.items?.length || 0} Items
                </Box>
              </Box>

              <Typography className="order-edit">
                Edit
              </Typography>

            </Box>

            <Box className="pink-divider" />

            {/* Products */}
            <Box className="summary-products">

              {data?.items?.map((item, index) => (
                <Box
                  className="summary-product"
                  key={item.productId}
                >

                 {/* Products - Design Only */}
<Box className="summary-products">

  <Box className="summary-product">
    <Box className="summary-product-image">
      <img src="/images/ibad.png" alt="Product" />
    </Box>
    <Box className="summary-product-details">
      <Typography className="summary-product-name">
     Apex Fold Pro 5G Phone
      </Typography>
      <Typography className="summary-product-description">
      Midnight Black • 256GB
      </Typography>
      <Typography className="summary-product-price">
     $1,199.00
      </Typography>
    </Box>
  </Box>

  <Box className="summary-product">
    <Box className="summary-product-image">
      <img src="/images/uma.png" alt="Product" />
    </Box>
    <Box className="summary-product-details">
      <Typography className="summary-product-name">
       
      </Typography>
      <Typography className="summary-product-description">
        Matte Gray • ANC Enabled
      </Typography>
      <Typography className="summary-product-price">
       $299.00
      </Typography>
    </Box>
  </Box>

  <Box className="summary-product">
    <Box className="summary-product-image">
      <img src="/images/jen.png" alt="Product" />
    </Box>
    <Box className="summary-product-details">
      <Typography className="summary-product-name">
     Merino Wool Minimalist Overshirt
      </Typography>
      <Typography className="summary-product-description">
      Deep Navy • Size M (Qty 2)
      </Typography>
      <Typography className="summary-product-price">
     $256.00
      </Typography>
    </Box>
  </Box>

</Box>

               
                 

                </Box>
              ))}

            </Box>

            <Box className="pink-divider" />

            {/* Discount or Gift Code */}
            <Box className="discount-section">

              <Typography className="discount-title">
                Discount or Gift Code
              </Typography>

              <Box className="discount-row">

                <TextField
                  placeholder="SPRING25"
                  className="discount-input"
                  size="small"
                />

                <Button className="discount-apply-btn">
                  Apply
                </Button>

              </Box>

            </Box>

            <Box className="pink-divider" />

            {/* Price Details */}
            <Box className="order-price-details">

              <Box className="price-detail-row">
                <Typography className="price-detail-label">
                  Subtotal
                </Typography>

                <Typography className="price-detail-value">
                  ${subtotal.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Typography>
              </Box>

              <Box className="price-detail-row">
                <Typography className="price-detail-label">
                  Shipping ⓘ
                </Typography>

                <Typography className="free-value">
                  FREE
                </Typography>
              </Box>

              <Box className="price-detail-row">
                <Typography className="price-detail-label">
                  Estimated Sales Tax (8%)
                </Typography>

                <Typography className="price-detail-value">
                  ${estimatedTax.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Typography>
              </Box>

              <Box className="price-detail-row total-row">
                <Typography className="total-label">
                  Total
                </Typography>

                <Typography className="total-value">
                 $1,894.32
                </Typography>
              </Box>

              <Typography className="tax-note">
                Includes estimated taxes and shipping insurance
              </Typography>

            </Box>

            <Divider className="checkout-divider" />

            {/* Payment Method */}
            <Typography className="checkout-payment-title">
              Payment Method
            </Typography>

            <ToggleButtonGroup
              value={paymentMethod}
              exclusive
              fullWidth
              onChange={(event, newValue) => {
                if (newValue !== null) {
                  setPaymentMethod(newValue);
                }
              }}
              className="checkout-payment-options"
            >
              <ToggleButton value="visa">
                Visa
              </ToggleButton>

              <ToggleButton value="cash">
                Cash
              </ToggleButton>
            </ToggleButtonGroup>

            {/* Pay Button */}
            <Button
              variant="contained"
              fullWidth
              className="checkout-pay-button"
              onClick={() => checkout({ paymentMethod })}
            >
              Pay Now
            </Button>

            {/* Payment Logos */}
            <Box className="checkout-payment-logos">
              Includes all regional customs & insurance
            </Box>

          </Paper>

          {/* Buyer Assurance */}
          <Paper
            className="buyer-assurance-card"
            elevation={0}
          >

            <Box className="buyer-assurance-title">
              <VerifiedIcon className="buyer-assurance-check-icon" />

              <Typography>
                Shopora Buyer Assurance
              </Typography>
            </Box>

            {/* 30-Day Hassle-Free Returns */}
            <Box className="assurance-item">
              <Box className="assurance-icon-box">
                <AutorenewIcon />
              </Box>

              <Box className="assurance-content">
                <Typography className="assurance-item-title">
                  30-Day Hassle-Free Returns:
                </Typography>

                <Typography className="assurance-item-description">
                  Prepaid labels provided for effortless direct return exchange.
                </Typography>
              </Box>
            </Box>

            {/* Official Manufacturer Warranty */}
            <Box className="assurance-item">
              <Box className="assurance-icon-box">
                <VerifiedUserOutlinedIcon />
              </Box>

              <Box className="assurance-content">
                <Typography className="assurance-item-title">
                  Official Manufacturer Warranty:
                </Typography>

                <Typography className="assurance-item-description">
                  100% genuine factory warranty coverage active at delivery.
                </Typography>
              </Box>
            </Box>

            {/* 24/7 Priority Concierge */}
            <Box className="assurance-item">
              <Box className="assurance-icon-box">
                <SupportAgentIcon />
              </Box>

              <Box className="assurance-content">
                <Typography className="assurance-item-title">
                  24/7 Priority Concierge:
                </Typography>

                <Typography className="assurance-item-description">
                  Live support agents via chat or private phone link.
                </Typography>
              </Box>
            </Box>

          </Paper>

        </Box>

      </Box>

    </Box>
  );
}

export default Checkout;