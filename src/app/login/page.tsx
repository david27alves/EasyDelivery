import LoginForm from "@/components/LoginForm";
import { PRIMARY_MAIN } from "@/theme/theme";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function LoginPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: "background.default",
      }}
    >
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flex: 1,
          background: `linear-gradient(145deg, ${PRIMARY_MAIN} 0%, #C44A00 55%, #9A3800 100%)`,
          color: "primary.contrastText",
          alignItems: "center",
          justifyContent: "center",
          p: 6,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.08)",
            top: -120,
            right: -80,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            width: 280,
            height: 280,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.06)",
            bottom: -60,
            left: -40,
          }}
        />
        <Stack spacing={3} sx={{ maxWidth: 440, position: "relative", zIndex: 1 }}>
          <RestaurantMenuIcon sx={{ fontSize: 56, opacity: 0.95 }} />
          <Typography variant="h3" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
            Comida fácil, gestão simples.
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400 }}>
            Centralize pedidos, cardápio e entregas num só lugar.
          </Typography>
        </Stack>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, sm: 4 },
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "0 8px 32px rgba(0,0,0,0.06)",
            }}
          >
            <LoginForm />
          </Paper>
        </Container>
      </Box>
    </Box>
  );
}
