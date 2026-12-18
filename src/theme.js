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

      divider: isLight ? "#E5E7EB" : "#344256",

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

      heading: {
        fontFamily: "Roboto, Arial, sans-serif",
        fontSize: "24px",
        fontWeight: 700,
        lineHeight: 1.4,
        color: isLight ? "#263957" : "#FFFFFF",
      },

      paragraph: {
        fontFamily: "Roboto, Arial, sans-serif",
        fontSize: "14px",
        fontWeight: 400,
        lineHeight: 1.6,
        color: isLight ? "#584049" : "#B0BAC8",
      },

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
      /* ==============================
         GLOBAL THEME VARIABLES
      ============================== */

      MuiCssBaseline: {
        styleOverrides: (theme) => ({
          ":root": {
            "--mui-card-bg": theme.palette.background.paper,
            "--mui-card-text": theme.palette.text.primary,
            "--mui-card-border": theme.palette.divider,
            "--mui-image-bg": isLight ? "#F5F5F5" : "#263447",
          },

          body: {
            backgroundColor: theme.palette.background.default,
            color: theme.palette.text.primary,
            transition: "background-color 0.25s ease, color 0.25s ease",
          },
        }),
      },

      /* ==============================
         BUTTONS
      ============================== */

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

      /* ==============================
         TYPOGRAPHY
      ============================== */

      MuiTypography: {
        defaultProps: {
          variantMapping: {
            heading: "h2",
            paragraph: "p",
          },
        },
      },

      /* ==============================
         TEXT FIELDS
      ============================== */

      MuiTextField: {
        defaultProps: {
          fullWidth: true,
          margin: "normal",
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: isLight ? "#FFFFFF" : "#1C2533",
            color: isLight ? "#263957" : "#FFFFFF",

            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: isLight ? "#E5E7EB" : "#344256",
            },

            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#D81B8C",
            },

            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#D81B8C",
            },
          },

          input: {
            color: isLight ? "#263957" : "#FFFFFF",

            "&::placeholder": {
              color: isLight ? "#9299A5" : "#B0BAC8",
              opacity: 1,
            },
          },
        },
      },

      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: isLight ? "#9299A5" : "#B0BAC8",

            "&.Mui-focused": {
              color: "#D81B8C",
            },
          },
        },
      },

      /* ==============================
         CARDS
      ============================== */

      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: isLight ? "#FFFFFF" : "#1C2533",
            color: isLight ? "#263957" : "#FFFFFF",
            borderColor: isLight ? "#E5E7EB" : "#344256",
            transition: "background-color 0.25s ease, color 0.25s ease",
          },
        },
      },

      /* ==============================
         SELECT
      ============================== */

      MuiSelect: {
        styleOverrides: {
          select: {
            color: isLight ? "#263957" : "#FFFFFF",
          },

          icon: {
            color: isLight ? "#9299A5" : "#B0BAC8",
          },
        },
      },

      /* ==============================
         PAGINATION
      ============================== */

      MuiPaginationItem: {
        styleOverrides: {
          root: {
            color: isLight ? "#263957" : "#FFFFFF",

            "&.Mui-selected": {
              backgroundColor: "#D81B8C",
              color: "#FFFFFF",

              "&:hover": {
                backgroundColor: "#92266F",
              },
            },
          },
        },
      },
    },
  });
};

export default getTheme;