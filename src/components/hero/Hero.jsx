import React from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Stack,
  Chip,
} from "@mui/material";
import { Card, CardContent } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router";
function Hero() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        py: 6,
        px: { xs: 2, md: 5 },
        backgroundColor: "background.default",
      }}
    >
      <Grid
        container
        spacing={2}
        alignItems="stretch"
      >
        {/* Column 1: Text */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <Chip
              label="NEW IN STORE"
              size="small"
              sx={{
                width: "fit-content",
                color: "primary.main",
                backgroundColor: "primary.light",
              }}
            />

            <Typography
              variant="h3"
              fontWeight={700}
              sx={{ lineHeight: 1.2 }}
            >
              Engineered for Life,

              <Box
                component="span"
                sx={{
                  color: "primary.main",
                  display: "block",
                }}
              >
                Styled for You
              </Box>
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ maxWidth: 450 }}
            >
              Discover curated high-grade electronics,
              flagship phones, and contemporary apparel
              crafted for everyday living and quiet modern
              distinction.
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              flexWrap="wrap"
            >
           <Button
  variant="contained"
  endIcon={<ArrowForwardIcon />}
  onClick={() => navigate("/products")}
>
  Explore Collection
</Button>

            <Button variant="outlined">
  View Categories
</Button>
            </Stack>

            <Stack
              direction="row"
              spacing={3}
              sx={{ pt: 2 }}
            >
              <Box>
                <Typography fontWeight={700}>
                  4.9 / 5.0
                </Typography>

                <Typography
                  variant="caption"
                  color="#000"
                >
                  Customer Rating
                </Typography>
              </Box>

              <Box>
                <Typography fontWeight={700}>
                  2-Year
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  Warranty
                </Typography>
              </Box>

              <Box>
                <Typography fontWeight={700}>
                  Carbon 0
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  Sustainable
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Grid>

       {/* Column 2 */}
<Grid size={{ xs: 12, md: 4 }}>
  <Card
    elevation={2}
    sx={{
      width: "100%",
      maxWidth: 280,
      mx: "auto",
      borderRadius: 3,
      overflow: "hidden",
      backgroundColor: "#fff",
    }}
  >
    <Box
      sx={{
        height: { xs: 280, md: 320 },
        p: 2,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        component="img"
        src="/images/Earbuds.png"
        alt="Aura Pro Wireless"
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
       
    </Box>

    <CardContent  sx={{
          flexGrow: 1,
          pt: 1,
          color: "#000",
        }}>
      <Typography fontWeight={600}>
        Aura Pro Wireless
      </Typography>

      <Typography
        variant="body2"
        color="#000"
      >
        Ultra low-latency audio
      </Typography>

      <Typography
        sx={{
            color: "#92266F",
            fontWeight: 600,
            mt: 2,
            textAlign:"right",
          }}
      >
        $299
      </Typography>
    </CardContent>
  </Card>
</Grid>
        {/* Column 3: Two Images */}
        <Grid size={{ xs: 12, md: 3 }}>
          <Stack spacing={2}>
            {/* Column 3: Two Product Cards */}
<Grid size={{ xs: 12, md: 3 }}>
  <Stack spacing={2}>
    {/* Phone Card */}
   <Card
      sx={{
        width: "100%",
        flex: 1,
        minWidth: 220,
        
        borderRadius: 3,
        overflow: "hidden",
        backgroundColor: "#fff",
        color: "#000",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          height: 180,
          width: "100%",
          p: 2,
          flexShrink: 0,
        }}
      >
        <Box
          component="img"
          src="/images/phon.png"
          alt="Apex Fold Pro"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          pt: 1,
          color: "#000",
        }}
      >
        <Typography
          fontWeight={600}
          sx={{ color: "#000" }}
        >
          Apex Fold Pro
        </Typography>

        <Typography
          sx={{
            color: "#000",
            fontWeight: 600,
            mt: 1,
          }}
        >
          $1,199
        </Typography>
      </CardContent>
    </Card>

    {/* Clothes Card */}
    <Card
      sx={{
        width: "100%",
        flex: 1,
        minWidth: 220,
        borderRadius: 3,
        overflow: "hidden",
        backgroundColor: "#fff",
        color: "#000",
        display: "flex",
        flexDirection: "column",
        
      
      }}
    >
      <Box
        sx={{
          height: 180,
          width: "100%",
          p: 2,
          flexShrink: 0,
        }}
      >
        <Box
          component="img"
          src="/images/clothes.png"
          alt="Merino Overshirt"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
          }}
        />
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          pt: 1,
          color: "#000",
        }}
      >
        <Typography
          fontWeight={600}
          sx={{ color: "#000" }}
        >
          Merino Overshirt
        </Typography>

        <Typography
          sx={{
            color: "#000",
            fontWeight: 600,
            mt: 1,
          }}
        >
          $128
        </Typography>
      </CardContent>
    </Card>
  </Stack>
</Grid>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Hero;