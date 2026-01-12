import { createTheme } from "@mui/material/styles";
import { colors } from "./colors";

const theme = createTheme({
  palette: {
    primary: { main: colors.primary },
    error: { main: colors.error },
    background: {
      default: colors.background,
    },
  },
  shape: {
    borderRadius: 12,
  },
});

export default theme;
