import React from 'react';

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Typography,
} from '@mui/material';

import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import ReplayOutlinedIcon from '@mui/icons-material/ReplayOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';

import { useAuthStore } from '../../store/useAuthStore';
import useCart from '../../hooks/useCart';
import useClearCart from '../../hooks/useClearCart';

import CartItem from '../../components/Cart/CartItem';
import CartSummary from '../../components/Cart/CartSummary';

import './cart.css';

function Cart() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith('ar');

  const token = useAuthStore((state) => state.token);

  const { mutate: clearCart, isPending: isClearing } = useClearCart();
  const { data, isPending, isError } = useCart();

  if (!token) {
    return (
      <Box className="cart-message">
        <Typography variant="h4" sx={{ mb: 2 }}>
          {t('cart.loginMessage')}
        </Typography>

        <Button component={Link} to="/login" variant="contained">
          {t('cart.login')}
        </Button>
      </Box>
    );
  }

  if (isPending) {
    return (
      <Box className="cart-loading">
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return <Alert severity="error">{t('cart.error')}</Alert>;
  }

  return (
    <Box className="cart-page" dir={isArabic ? 'rtl' : 'ltr'}>

      {/* Shipping Banner */}
      <Box className="shipping-banner">

        <Box className="shipping-info">
          <LocalShippingOutlinedIcon className="shipping-icon" />

          <Box>
            <Typography className="shipping-title">
              {t('cart.freeShippingTitle')}
            </Typography>

            <Typography className="shipping-description">
              {t('cart.freeShippingDescription')}
            </Typography>
          </Box>
        </Box>

        <Box className="shipping-timer">
          <AccessTimeOutlinedIcon className="timer-icon" />

          <Typography className="timer-label">
            {t('cart.reservedFor')}
          </Typography>

          <Typography className="timer-value">
            15:34
          </Typography>
        </Box>

      </Box>

      {/* Shopping Cart Heading */}
      <Box className="cart-heading">

        <Typography className="cart-title">
          {t('cart.title')}
        </Typography>

      </Box>

      {/* Main Cart Grid */}
      <Box className="cart-grid">

        {/* Left Column */}
        <Box className="cart-products-column">

          {/* Cart Items */}
          <Box className="cart-items">
            {data?.items?.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </Box>

          {/* Continue Shopping & Clear Cart */}
          <Box className="cart-bottom-actions">

            <Button
              className="continue-shopping-button"
              onClick={() => navigate('/')}
              startIcon={<ArrowBackIcon />}
            >
              {t('cart.continueShopping')}
            </Button>

            <Box className="clear-cart-wrapper">
              <Button
                className="clear-cart-button"
                onClick={() => clearCart()}
                disabled={isClearing || !data?.items?.length}
                startIcon={<DeleteSweepIcon />}
              >
                {t('cart.clearCart')}
              </Button>
            </Box>

          </Box>

          {/* Benefits Card */}
          <Box className="cart-benefits">

            <Box className="benefit-item">
              <ReplayOutlinedIcon className="benefit-icon" />
              <Typography className="benefit-title">
                {t('cart.returns')}
              </Typography>
            </Box>

            <Box className="benefit-item">
              <VerifiedUserOutlinedIcon className="benefit-icon" />
              <Typography className="benefit-title">
                {t('cart.warranty')}
              </Typography>
            </Box>

            <Box className="benefit-item">
              <SecurityOutlinedIcon className="benefit-icon" />
              <Typography className="benefit-title">
                {t('cart.encryption')}
              </Typography>
            </Box>

          </Box>

        </Box>

        {/* Right Column */}
        <Box className="cart-summary-column">
          <CartSummary total={data?.cartTotal} />
        </Box>

      </Box>

    </Box>
  );
}

export default Cart;