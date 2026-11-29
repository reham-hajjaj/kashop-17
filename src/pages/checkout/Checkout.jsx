import { useState } from "react";
import useCart from "../../hooks/useCart";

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
} from "@mui/material";
import useCheckout from "../../hooks/useCheckout";
import { useTranslation } from 'react-i18next';
function Checkout() {
  const { data, isLoading, isError, error } = useCart();
const {
  mutate: checkout} = useCheckout();
const {t} =useTranslation();
  const [paymentMethod, setPaymentMethod] = useState("cash");

  if (isLoading) return <CircularProgress />;

  if (isError) {
    return <Box>{error?.message}</Box>;
  }

  return (
    <Box
      sx={{
        maxWidth: "1200px",
        mx: "auto",
        p: 3,
      }}
    >
      <Typography variant="h4" fontWeight="bold" mb={4}>
       { t('checkout.title')}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "2fr 1fr",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        {/* Products Table */}

        <Box>
          <Paper
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: 2,
            }}
          >
            <Typography variant="h5" fontWeight="bold" mb={3}>
             {t('checkout.orderItems')} Order Items
            </Typography>

            <TableContainer>
              <Table sx={{ minWidth: 500 }}>
                <TableHead>
                  <TableRow sx={{ bgcolor: "action.hover" }}>
                    <TableCell>
                     {t('checkout.product')} Product
                    </TableCell>

                    <TableCell align="center">
                     {t('checkout.price')}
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
                        <Typography fontWeight="bold">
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
                        <Typography fontWeight="bold">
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

        {/* Order Summary */}

        <Paper
          sx={{
            p: 3,
            borderRadius: 3,
            boxShadow: 2,
          }}
        >
          <Typography variant="h5" fontWeight="bold" mb={3}>
            Order Summary
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Typography color="text.secondary">
              {t("checkout.subtotal")}
            </Typography>

            <Typography fontWeight="bold">
              ${data?.cartTotal}
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 3,
            }}
          >
            <Typography fontWeight="bold">
             {t("checkout.totalPrice")}
            </Typography>

            <Typography
              fontWeight="bold"
              color="primary"
              variant="h6"
            >
              ${data?.cartTotal}
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

         <Typography variant="h6" fontWeight="bold" mb={2}>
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
>
  <ToggleButton value= {t("checkout.visa")}>
    Visa
  </ToggleButton>

  <ToggleButton value={t("checkout.cash")}>
    Cash
  </ToggleButton>
</ToggleButtonGroup>
          <Button
  variant="contained"
  fullWidth
  sx={{
    mt: 3,
    py: 1.5,
    borderRadius: 2,
  }}
  onClick={() => checkout({ paymentMethod })}
>
   {t("checkout.payNow")}
</Button>
        </Paper>
      </Box>
    </Box>
  );
}

export default Checkout;