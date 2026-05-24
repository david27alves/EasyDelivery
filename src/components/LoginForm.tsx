"use client";

import { login, type LoginState } from "@/app/actions/auth";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useActionState, useState } from "react";

const initialState: LoginState = {};

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  return (
    <Box
      component="form"
      action={formAction}
      sx={{ width: "100%", maxWidth: 400 }}
    >
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
          <RestaurantMenuIcon color="primary" sx={{ fontSize: 36 }} />
          <Typography variant="h4" color="primary">
            EasyDelivery
          </Typography>
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Bem-vindo de volta
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Entre com seu usuário para acessar o painel administrativo.
        </Typography>
      </Stack>

      {state.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {state.error}
        </Alert>
      )}

      <Stack spacing={2.5}>
        <TextField
          label="Usuário"
          name="username"
          autoComplete="username"
          required
        />

        <TextField
          label="Senha"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
          required
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    type="button"
                    aria-label={
                      showPassword ? "Ocultar senha" : "Mostrar senha"
                    }
                    onClick={() => setShowPassword((v) => !v)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                color="primary"
              />
            }
            label={
              <Typography variant="body2">Lembrar de mim</Typography>
            }
          />
          <Link href="#" variant="body2" color="primary" underline="hover">
            Esqueceu a senha?
          </Link>
        </Box>

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={pending}
          sx={{ py: 1.5, mt: 1 }}
        >
          {pending ? "Entrando…" : "Entrar"}
        </Button>
      </Stack>
    </Box>
  );
}
