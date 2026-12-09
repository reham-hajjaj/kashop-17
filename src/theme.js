import { createTheme } from "@mui/material";

const getTheme = (mode) => {
  const isLight = mode === "light";

  return createTheme({
    palette: {
      mode,

      primary: {
        main: "#D81B8C",
        light: "#D66BB5",
        dark: "#92266F",
        contrastText: "#FFFFFF",
      },

      secondary: {
        main: "#263957",
        light: "#526783",
        dark: "#17263D",
        contrastText: "#FFFFFF",
      },

      background: {
        default: isLight ? "#F8F8FA" : "#10151F",
        paper: isLight ? "#FFFFFF" : "#1C2533",
      },

      text: {
        primary: isLight ? "#263957" : "#FFFFFF",
        secondary: isLight ? "#9299A5" : "#B0BAC8",
      },

      error: {
        main: "#E53935",
      },

      success: {
        main: "#2E9D68",
      },

      warning: {
        main: "#F2B544",
      },
    },

    typography: {
      fontFamily: "Roboto, Arial, sans-serif",

      // Main headings
      heading: {
        fontFamily: "Roboto, Arial, sans-serif",
        fontSize: "24px",
        fontWeight: 700,
        lineHeight: 1.4,
        color: isLight ? "#263957" : "#FFFFFF",
      },

      // Paragraphs
      paragraph: {
        fontFamily: "Roboto, Arial, sans-serif",
        fontSize: "14px",
        fontWeight: 400,
        lineHeight: 1.6,
        color: "#584049",
      },

      // Buttons
      button: {
        fontFamily: "Roboto, Arial, sans-serif",
        fontSize: "15px",
        fontWeight: 600,
        lineHeight: 1.5,
        textTransform: "none",
      },

      h1: {
        fontWeight: 800,
      },

      h2: {
        fontWeight: 700,
      },

      h3: {
        fontWeight: 700,
      },
    },

    shape: {
      borderRadius: 10,
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: "10px 20px",
            textTransform: "none",
            fontWeight: 600,
          },

          containedPrimary: {
            backgroundColor: "#D81B8C",
            color: "#FFFFFF",

            "&:hover": {
              backgroundColor: "#92266F",
            },
          },
        },
      },

      MuiTypography: {
        defaultProps: {
          variantMapping: {
            heading: "h2",
            paragraph: "p",
          },
        },
      },

      MuiTextField: {
        defaultProps: {
          fullWidth: true,
          margin: "normal",
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  });
};

export default getTheme;