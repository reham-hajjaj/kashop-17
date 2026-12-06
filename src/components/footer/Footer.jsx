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

import "./footer.css";

function Footer() {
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
                Elevated retail experience curating modern
                lifestyle apparel, flagship smartphones,
                and premium electronics.
              </Typography>
            </Stack>
          </Grid>

          {/* Column 2: Categories */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={1}>
              <Typography className="footer-title">
                Categories
              </Typography>

              <Link href="/products" className="footer-link">
                Smartphones & Tech
              </Link>

              <Link href="/products" className="footer-link">
                Consumer Electronics
              </Link>

              <Link href="/products" className="footer-link">
                Modern Apparel
              </Link>

              <Link href="/products" className="footer-link">
                New Arrivals
              </Link>
            </Stack>
          </Grid>

          {/* Column 3: Customer Care */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Stack spacing={1}>
              <Typography className="footer-title">
                Customer Care
              </Typography>

              <Link href="/about" className="footer-link">
                About Our Craft
              </Link>

              <Link href="/profile/order" className="footer-link">
                Track Orders
              </Link>

              <Link href="/profile" className="footer-link">
                Account & Returns
              </Link>

              <Link href="/contact" className="footer-link">
                Support Desk
              </Link>
            </Stack>
          </Grid>

          {/* Column 4: Stay Connected */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Stack spacing={2}>
              <Typography className="footer-title">
                Stay Connected
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                className="footer-description"
              >
                Receive release drops and seasonal
                member offers directly to your inbox.
              </Typography>

             <Box
  component="form"
  className="footer-subscribe"
  onSubmit={(e) => e.preventDefault()}
>
  <TextField
    size="small"
    placeholder="Enter your email"
    type="email"
    className="footer-email"
  />

  <Button
    type="submit"
    variant="contained"
    className="footer-subscribe-button"
  >
    Subscribe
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
            © 2025 Shopora Inc. All rights reserved.
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            className="footer-bottom-links"
          >
            <Link href="#" className="footer-link">
              Privacy Notice
            </Link>

            <Link href="#" className="footer-link">
              Terms of Service
            </Link>

            <Link href="#" className="footer-link">
              Cookie Settings
            </Link>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;