import React, { useState } from 'react'
import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import "./newsletter.css";
function Newsletter() {
   const [subscribed, setSubscribed] = useState(false); 
  return (
    <Box
      sx={{
        py: { xs: 4, md: 5 },
        backgroundColor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          {/* Newsletter Text */}
          <Stack spacing={1} sx={{ flex: 1 }}>
            <Typography
              variant="overline"
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: 1,
              }}
            >
              JOIN THE CLUB
            </Typography>

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                fontSize: { xs: "18px", md: "20px" },
              }}
            >
              Unlock 15% off your premier order
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                lineHeight: 1.8,
              }}
            >
              Direct invites to private warehouse drops and
              hardware firmware release notes.
            </Typography>
          </Stack>

          {/* Email Form */}
          <Box
            component="form"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              width: { xs: "100%", md: "auto" },
              flex: { md: 1 },
              maxWidth: { md: 450 },
            }}
          >
            <TextField
              fullWidth
              type="email"
              placeholder="Enter your business or personal email"
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: "background.default",
                  fontSize: "13px",
                },
              }}
            />

          <Button
  variant="contained"
  onClick={() => setSubscribed(true)}
  sx={{
    textTransform: "none",
    borderRadius: 2,
    px: 2,
    py: 1,
    fontWeight: 600,
    whiteSpace: "nowrap",
    boxShadow: "none",
  }}
>
  {subscribed
    ? "Thank you for joining the club!"
    : "Get 15% Off"}
</Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Newsletter
