import { createTheme } from "@mui/material/styles";

/** Cor primária da marca Easy Delivery */
export const PRIMARY_MAIN = "#E85D04";

const theme = createTheme({
  palette: {
    primary: {
      main: PRIMARY_MAIN,
      light: "#FF8A3D",
      dark: "#C44A00",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#2D6A4F",
      light: "#40916C",
      dark: "#1B4332",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#FAFAFA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#5C5C5C",
    },
  },
  typography: {
    fontFamily: '"Geist", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 24px",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        fullWidth: true,
      },
    },
  },
});

export default theme;
