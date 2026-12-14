import React from "react";
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Divider,
  TextField,
  Button,
  Link,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import "./footer.css";

function Footer() {
  const { t } = useTranslation();

  return (
    <Box
      component="footer"
      className="footer"
      sx={{
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <Container maxWidth="xl" className="footer-container">
        <Grid container spacing={4} className="footer-top">

          {/* Column 1: Brand */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Stack spacing={2}>
              <Typography className="footer-brand">
                <span className="footer-brand-icon">▣</span>
                Shopora
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                className="footer-description"
              >
                {t("footer.brandDescription")}
              </Typography>
            </Stack>
          </Grid>

          {/* Column 2: Categories */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={1}>
              <Typography className="footer-title">
                {t("footer.categories")}
              </Typography>

              <Link href="/products" className="footer-link">
                {t("footer.smartphones")}
              </Link>

              <Link href="/products" className="footer-link">
                {t("footer.electronics")}
              </Link>

              <Link href="/products" className="footer-link">
                {t("footer.apparel")}
              </Link>

              <Link href="/products" className="footer-link">
                {t("footer.newArrivals")}
              </Link>
            </Stack>
          </Grid>

          {/* Column 3: Customer Care */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={1}>
              <Typography className="footer-title">
                {t("footer.customerCare")}
              </Typography>

              <Link href="/about" className="footer-link">
                {t("footer.about")}
              </Link>

              <Link href="/profile/order" className="footer-link">
                {t("footer.trackOrders")}
              </Link>

              <Link href="/profile" className="footer-link">
                {t("footer.accountReturns")}
              </Link>

              <Link href="/contact" className="footer-link">
                {t("footer.support")}
              </Link>
            </Stack>
          </Grid>

          {/* Column 4: Stay Connected */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Stack spacing={2}>
              <Typography className="footer-title">
                {t("footer.stayConnected")}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                className="footer-description"
              >
                {t("footer.newsletterDescription")}
              </Typography>

              <Box
                component="form"
                className="footer-subscribe"
                onSubmit={(e) => e.preventDefault()}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "stretch",
                  gap: 1,
                  width: "100%",
                }}
              >
                <TextField
                  size="small"
                  placeholder={t("footer.emailPlaceholder")}
                  type="email"
                  className="footer-email"
                  sx={{
                    flex: 1,
                    minWidth: 0,
                    "& .MuiInputBase-root": {
                      width: "100%",
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  className="footer-subscribe-button"
                  sx={{
                    flexShrink: 0,
                    whiteSpace: "nowrap",
                    minWidth: "auto",
                  }}
                >
                  {t("footer.subscribe")}
                </Button>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        {/* Bottom Footer */}
        <Divider className="footer-divider" />

        <Box className="footer-bottom">
          <Typography
            variant="caption"
            color="text.secondary"
          >
            {t("footer.copyright")}
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            className="footer-bottom-links"
          >
            <Link href="#" className="footer-link">
              {t("footer.privacy")}
            </Link>

            <Link href="#" className="footer-link">
              {t("footer.terms")}
            </Link>

            <Link href="#" className="footer-link">
              {t("footer.cookies")}
            </Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;