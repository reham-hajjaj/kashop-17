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
          <Typography>{t("checkout.cart")}</Typography>
          <Typography>/</Typography>
          <Typography className="breadcrumb-active">
            {t("checkout.title")}
          </Typography>
          <Typography>/</Typography>
          <Typography>{t("checkout.confirmation")}</Typography>
        </Box>

        <Box className="checkout-security">
          <span>🔒</span>
          <Typography>
            {t("checkout.sslEncryption")}
          </Typography>
        </Box>
      </Box>

      {/* Checkout Steps Header */}
      <Box className="checkout-steps">

        <Box className="checkout-steps-divider" />

        <Box className="checkout-step">
          <Box className="checkout-step-number active">1</Box>
          <Typography className="checkout-step-title">
            {t("checkout.shippingAddress")}
          </Typography>
          <Typography className="checkout-step-description">
            {t("checkout.shippingInformation")}
          </Typography>
        </Box>

        <Box className="checkout-step">
          <Box className="checkout-step-number">2</Box>
          <Typography className="checkout-step-title">
            {t("checkout.deliveryMethod")}
          </Typography>
          <Typography className="checkout-step-description">
            {t("checkout.deliveryDescription")}
          </Typography>
        </Box>

        <Box className="checkout-step">
          <Box className="checkout-step-number">3</Box>
          <Typography className="checkout-step-title">
            {t("checkout.paymentReview")}
          </Typography>
          <Typography className="checkout-step-description">
            {t("checkout.paymentDescription")}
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
                  {t("checkout.shippingAddress")}
                </Typography>
              </Box>

              <Typography className="step-label">
                {t("checkout.stepOfThree")}
              </Typography>
            </Box>

            {/* Saved Address */}
            <Box className="saved-address">

              <Box className="saved-address-header">
                <Typography className="saved-address-label">
                  {t("checkout.savedProfileDelivery")}
                </Typography>

                <Button className="manage-address-btn">
                  {t("checkout.manageAddresses")}
                </Button>
              </Box>

              <Box className="saved-address-content">

                <Box className="saved-address-info">
                  <Typography className="saved-name">
                    Alex Morgan
                    <span className="default-badge">
                      {t("checkout.default")}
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
                  {t("checkout.change")}
                </Button>

              </Box>
            </Box>

            {/* Address Form */}
            <Box className="shipping-form">

              <Box className="form-row">
                <Box className="form-field">
                  <Typography>{t("checkout.firstName")} *</Typography>
                  <TextField
                    fullWidth
                    placeholder={t("checkout.firstName")}
                  />
                </Box>

                <Box className="form-field">
                  <Typography>{t("checkout.lastName")} *</Typography>
                  <TextField
                    fullWidth
                    placeholder={t("checkout.lastName")}
                  />
                </Box>
              </Box>

              <Box className="form-field">
                <Typography>{t("checkout.streetAddress")} *</Typography>
                <TextField
                  fullWidth
                  placeholder={t("checkout.enterStreetAddress")}
                />
              </Box>

              <Box className="form-field">
                <Typography>{t("checkout.apartment")}</Typography>
                <TextField
                  fullWidth
                  placeholder={t("checkout.optional")}
                />
              </Box>

              <Box className="form-row city-row">
                <Box className="form-field">
                  <Typography>{t("checkout.city")} *</Typography>
                  <TextField
                    fullWidth
                    placeholder={t("checkout.city")}
                  />
                </Box>

                <Box className="form-field">
                  <Typography>{t("checkout.state")} *</Typography>
                  <TextField
                    fullWidth
                    placeholder={t("checkout.state")}
                  />
                </Box>

                <Box className="form-field">
                  <Typography>{t("checkout.zipCode")} *</Typography>
                  <TextField
                    fullWidth
                    placeholder={t("checkout.zipCode")}
                  />
                </Box>
              </Box>

              <Box className="form-field">
                <Typography>{t("checkout.phoneNumber")} *</Typography>
                <TextField
                  fullWidth
                  placeholder={t("checkout.phoneNumber")}
                />

                <Typography className="phone-helper">
                  {t("checkout.phoneHelper")}
                </Typography>
              </Box>

              <Box className="shipping-checkboxes">
                <FormControlLabel
                  control={<Checkbox />}
                  label={t("checkout.saveAddress")}
                />

                <FormControlLabel
                  control={<Checkbox />}
                  label={t("checkout.sameBillingAddress")}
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
                  {t("checkout.orderSummary")}
                </Typography>

                <Box className="items-badge">
                  {data?.items?.length || 0} {t("checkout.items")}
                </Box>
              </Box>

              <Typography className="order-edit">
                {t("checkout.edit")}
              </Typography>

            </Box>

            <Box className="pink-divider" />

            {/* Products - Design Only */}
            <Box className="summary-products">

              <Box className="summary-product">
                <Box className="summary-product-image">
                  <img src="/images/ibad.png" alt="Product" />
                </Box>

                <Box className="summary-product-details">
                  <Typography className="summary-product-name">
                    {t("checkout.productPhone")}
                  </Typography>

                  <Typography className="summary-product-description">
                    {t("checkout.phoneDescription")}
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
                    {t("checkout.productHeadphones")}
                  </Typography>

                  <Typography className="summary-product-description">
                    {t("checkout.headphonesDescription")}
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
                    {t("checkout.productOvershirt")}
                  </Typography>

                  <Typography className="summary-product-description">
                    {t("checkout.overshirtDescription")}
                  </Typography>

                  <Typography className="summary-product-price">
                    $256.00
                  </Typography>
                </Box>
              </Box>

            </Box>

            <Box className="pink-divider" />

            {/* Discount or Gift Code */}
            <Box className="discount-section">

              <Typography className="discount-title">
                {t("checkout.discountCode")}
              </Typography>

              <Box className="discount-row">

                <TextField
                  placeholder="SPRING25"
                  className="discount-input"
                  size="small"
                />

                <Button className="discount-apply-btn">
                  {t("checkout.apply")}
                </Button>

              </Box>

            </Box>

            <Box className="pink-divider" />

            {/* Price Details */}
            <Box className="order-price-details">

              <Box className="price-detail-row">
                <Typography className="price-detail-label">
                  {t("checkout.subtotal")}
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
                  {t("checkout.shipping")} ⓘ
                </Typography>

                <Typography className="free-value">
                  {t("checkout.free")}
                </Typography>
              </Box>

              <Box className="price-detail-row">
                <Typography className="price-detail-label">
                  {t("checkout.estimatedTax")}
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
                  {t("checkout.total")}
                </Typography>

                <Typography className="total-value">
                  ${total.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </Typography>
              </Box>

              <Typography className="tax-note">
                {t("checkout.taxNote")}
              </Typography>

            </Box>

            <Divider className="checkout-divider" />

            {/* Payment Method */}
            <Typography className="checkout-payment-title">
              {t("checkout.paymentMethod")}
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
                {t("checkout.visa")}
              </ToggleButton>

              <ToggleButton value="cash">
                {t("checkout.cash")}
              </ToggleButton>
            </ToggleButtonGroup>

            {/* Pay Button */}
            <Button
              variant="contained"
              fullWidth
              className="checkout-pay-button"
              onClick={() => checkout({ paymentMethod })}
            >
              {t("checkout.payNow")}
            </Button>

            {/* Payment Logos */}
            <Box className="checkout-payment-logos">
              {t("checkout.customsInsurance")}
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
                {t("checkout.buyerAssurance")}
              </Typography>
            </Box>

            {/* 30-Day Hassle-Free Returns */}
            <Box className="assurance-item">
              <Box className="assurance-icon-box">
                <AutorenewIcon />
              </Box>

              <Box className="assurance-content">
                <Typography className="assurance-item-title">
                  {t("checkout.returnsTitle")}
                </Typography>

                <Typography className="assurance-item-description">
                  {t("checkout.returnsDescription")}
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
                  {t("checkout.warrantyTitle")}
                </Typography>

                <Typography className="assurance-item-description">
                  {t("checkout.warrantyDescription")}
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
                  {t("checkout.conciergeTitle")}
                </Typography>

                <Typography className="assurance-item-description">
                  {t("checkout.conciergeDescription")}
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