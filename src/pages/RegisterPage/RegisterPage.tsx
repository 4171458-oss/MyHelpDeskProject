import { useForm } from "react-hook-form"
import React, { useState } from "react"
import type { SubmitHandler } from "react-hook-form"
import { register as registerUser } from "../../api/auth.api"
import { setItem } from "../../utils/storage"
import { useNavigate, Link } from "react-router-dom"
import { PATHS } from "../../routes/paths"
import {
  Box,
  Card,
  TextField,
  Button,
  Typography,
  Container,
  InputAdornment,
  IconButton,
  Fade,
  Alert,
  CircularProgress
} from "@mui/material"
import { 
  Person, 
  Email, 
  Lock, 
  Visibility, 
  VisibilityOff, 
  HowToReg 
} from "@mui/icons-material"

type RegisterParameters = {
  name: string
  email: string
  password: string
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string>("");
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterParameters>()

  const onSubmit: SubmitHandler<RegisterParameters> = async(data) => {
    setServerError("");
    try {
      const response = await registerUser(data.name, data.email, data.password);
      setItem("token", response.token);
      setItem("user", response.user);
      navigate(PATHS.LOGIN);
    } catch (error: any) {
      console.error("Registration failed", error);
      setServerError(error.response?.data?.message || "Registration failed. Please try again.");
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "#f9fafb",
        p: 2,
        background: "linear-gradient(135deg, #f9fafb 0%, #eff6ff 100%)",
      }}
    >
      <Container maxWidth="sm">
        <Fade in={true} timeout={800}>
          <Card
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 4,
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
            }}
          >
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: 3,
                  bgcolor: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 3,
                  boxShadow: "0 10px 15px -3px rgba(59, 130, 246, 0.3)",
                }}
              >
                <HowToReg sx={{ fontSize: 32, color: "white" }} />
              </Box>
              <Typography variant="h4" fontWeight={800} gutterBottom sx={{ color: "#111827" }}>
                Create Account
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Join us to manage your support tickets efficiently
              </Typography>
            </Box>

            {serverError && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {serverError}
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <TextField
                  fullWidth
                  label="Full Name"
                  placeholder="John Doe"
                  disabled={isSubmitting}
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                  }}
                  {...register("name", {
                    required: "Name is required",
                    minLength: { value: 2, message: "Name must be at least 2 characters" },
                    maxLength: { value: 128, message: "Name is too long" },
                  })}
                />

                <TextField
                  fullWidth
                  label="Email Address"
                  placeholder="you@example.com"
                  type="email"
                  disabled={isSubmitting}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                  }}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/, 
                      message: "Please enter a valid email address",
                    },
                  })}
                />

                <TextField
                  fullWidth
                  label="Password"
                  placeholder="••••••••"
                  type={showPassword ? "text" : "password"}
                  disabled={isSubmitting}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 8, message: "Password must be at least 8 characters" },
                    pattern: { value: /^[a-zA-Z0-9]+$/, message: "Only letters and numbers allowed" },
                  })}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={isSubmitting}
                  sx={{
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 600,
                    borderRadius: 2,
                    textTransform: "none",
                    boxShadow: "0 4px 6px -1px rgba(59, 130, 246, 0.5)",
                  }}
                >
                  {isSubmitting ? <CircularProgress size={24} color="inherit" /> : "Create Account"}
                </Button>

                <Box sx={{ textAlign: "center", mt: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    Already have an account?{" "}
                    <Link 
                      to={PATHS.LOGIN} 
                      style={{ 
                        color: "#3b82f6", 
                        textDecoration: "none", 
                        fontWeight: 600 
                      }}
                    >
                      Sign in
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </form>
          </Card>
        </Fade>
      </Container>
    </Box>
  )
}
