import { Box, Typography, Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import Services from "../../components/services/Services";

function About() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1280px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        py: 4,
      }}
    >
      <Grid container>
        <Grid size={12}>
          <Box
            sx={{
              width: "100%",
              height: { xs: "320px", sm: "420px", md: "550px" },
              position: "relative",
              overflow: "hidden",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Background Image */}
            <Box
              component="img"
              src="/images/shop.png"
              alt="About Shopora"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
                position: "absolute",
                inset: 0,
              }}
            />

            {/* Dark Overlay */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6))",
              }}
            />

            {/* Text Content */}
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                textAlign: "center",
                px: 3,
                maxWidth: "800px",
              }}
            >
              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontSize: {
                    xs: "30px",
                    sm: "38px",
                    md: "48px",
                  },
                  fontWeight: 800,
                  mb: 2,
                }}
              >
                {t("about.title")}
              </Typography>

              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontSize: {
                    xs: "15px",
                    sm: "18px",
                    md: "21px",
                  },
                  fontWeight: 700,
                  lineHeight: 1.7,
                }}
              >
                {t("about.description")}
              </Typography>
            </Box>
          </Box>

          <Services />
        </Grid>
      </Grid>
    </Box>
  );
}

export default About;