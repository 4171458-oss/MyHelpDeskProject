import React from "react"
import { useForm } from "react-hook-form"
import { useDispatch } from "react-redux"
import { login as useLogin } from "../../store/auth/auth.slice"
import type { SubmitHandler } from "react-hook-form"
import { login, register as registerApi } from "../../api/auth.api"
import { useNavigate } from "react-router-dom"
import { PATHS } from "../../routes/paths"
import Swal from "sweetalert2"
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
  Stack,
  Link,
} from "@mui/material"
import { Email, Lock, Visibility, VisibilityOff, Login as LoginIcon, PersonAdd, Person } from "@mui/icons-material"

type LoginParameters = {
  email: string
  password: string
}

type RegisterParameters = {
  name: string
  email: string
  password: string
}

export default function LoginPage() {
  const [isLoginMode, setIsLoginMode] = React.useState(true);
  const [showPassword, setShowPassword] = React.useState(false);
  
  const navigate = useNavigate();
  const userDispatch = useDispatch();

  // Login Form
  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: errorsLogin, isSubmitting: isSubmittingLogin },
  } = useForm<LoginParameters>();

  // Register Form
  const {
    register: registerSignup,
    handleSubmit: handleSubmitSignup,
    formState: { errors: errorsSignup, isSubmitting: isSubmittingSignup },
  } = useForm<RegisterParameters>();

  const onLoginSubmit: SubmitHandler<LoginParameters> = async(data) => {
    login(data.email, data.password).then((response) => {
      userDispatch(useLogin({ token: response.token, user: response.user })); 
      navigate(PATHS.DASHBOARD);
    }).catch((error) => {
      console.error("Login failed", error);
      
      let errorMessage = 'Invalid email or password';
      let errorTitle = 'Login Failed';

      if (error?.response?.status === 401) {
        errorTitle = 'Authentication Failed';
        errorMessage = 'Incorrect email or password. Please check your credentials and try again.';
      } else if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      Swal.fire({
        icon: 'error',
        title: errorTitle,
        text: errorMessage,
        confirmButtonColor: '#10b981',
        confirmButtonText: 'Try Again'
      });
    })
  }

  const onRegisterSubmit: SubmitHandler<RegisterParameters> = async(data) => {
    try {
      await registerApi(data.name, data.email, data.password);
      Swal.fire({
        icon: 'success',
        title: 'Welcome Aboard!',
        text: 'Your account has been successfully created. Please log in to continue.',
        confirmButtonColor: '#10b981',
        confirmButtonText: 'Great!'
      });
      setIsLoginMode(true);
    } catch (error: any) {
      console.error("Registration failed", error);
      
      let errorMessage = 'Something went wrong. Please try again later.';
      let errorTitle = 'Registration Issue';
      let icon: 'warning' | 'error' = 'error';
      
      if (error?.response?.status === 409) {
        icon = 'warning';
        errorTitle = 'Email Already Registered';
        errorMessage = 'It looks like this email address is already in use. Would you like to log in instead?';
      } else if (error?.response?.data?.message) {
        errorMessage = error.response.data.message;
      }

      Swal.fire({
        icon: icon,
        title: errorTitle,
        text: errorMessage,
        confirmButtonColor: '#10b981',
        confirmButtonText: 'Understood'
      });
    }
  }

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setShowPassword(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #f9fafb 0%, #eff6ff 100%)",
        p: 2,
      }}
    >
      <Container maxWidth="sm">
        <Fade in={true} timeout={800}>
          <Card
            elevation={24}
            sx={{
              p: { xs: 4, sm: 6 },
              borderRadius: 4,
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
              bgcolor: 'white',
              position: 'relative',
              overflow: 'visible'
            }}
          >
            {/* Header Icon */}
            <Box
              sx={{
                position: 'absolute',
                top: -40,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 80,
                height: 80,
                borderRadius: '50%',
                bgcolor: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                border: '4px solid white'
              }}
            >
              {isLoginMode ? (
                <LoginIcon sx={{ fontSize: 40, color: "white" }} />
              ) : (
                <PersonAdd sx={{ fontSize: 40, color: "white" }} />
              )}
            </Box>

            <Box sx={{ mt: 4, textAlign: "center", mb: 4 }}>
              <Typography variant="h4" fontWeight={800} gutterBottom sx={{ color: "#111827" }}>
                {isLoginMode ? "Welcome Back" : "Create Account"}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {isLoginMode ? "Sign in to access your dashboard" : "Join us to manage your tickets"}
              </Typography>
            </Box>

            {isLoginMode ? (
              // LOGIN FORM
              <Box component="form" onSubmit={handleSubmitLogin(onLoginSubmit)} noValidate>
                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    {...registerLogin("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                    error={!!errorsLogin.email}
                    helperText={errorsLogin.email?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email sx={{ color: 'text.secondary' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': { borderColor: '#10b981' },
                      },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#10b981' }
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    {...registerLogin("password", { required: "Password is required" })}
                    error={!!errorsLogin.password}
                    helperText={errorsLogin.password?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: 'text.secondary' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': { borderColor: '#10b981' },
                      },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#10b981' }
                    }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={isSubmittingLogin}
                    sx={{
                      bgcolor: "#10b981",
                      "&:hover": { bgcolor: "#059669" },
                      height: 48,
                      fontSize: "1rem",
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: 2,
                      boxShadow: "0 4px 6px -1px rgba(16, 185, 129, 0.4)",
                    }}
                  >
                    {isSubmittingLogin ? "Signing in..." : "Sign In"}
                  </Button>
                </Stack>
              </Box>
            ) : (
              // REGISTER FORM
              <Box component="form" onSubmit={handleSubmitSignup(onRegisterSubmit)} noValidate>
                <Stack spacing={3}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    {...registerSignup("name", { required: "Name is required" })}
                    error={!!errorsSignup.name}
                    helperText={errorsSignup.name?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person sx={{ color: 'text.secondary' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': { borderColor: '#10b981' },
                      },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#10b981' }
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Email Address"
                    {...registerSignup("email", { 
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                      }
                    })}
                    error={!!errorsSignup.email}
                    helperText={errorsSignup.email?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email sx={{ color: 'text.secondary' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': { borderColor: '#10b981' },
                      },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#10b981' }
                    }}
                  />

                  <TextField
                    fullWidth
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    {...registerSignup("password", { 
                      required: "Password is required",
                      minLength: { value: 6, message: "Password must be at least 6 characters" }
                    })}
                    error={!!errorsSignup.password}
                    helperText={errorsSignup.password?.message}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock sx={{ color: 'text.secondary' }} />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': { borderColor: '#10b981' },
                      },
                      '& .MuiInputLabel-root.Mui-focused': { color: '#10b981' }
                    }}
                  />

                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    disabled={isSubmittingSignup}
                    sx={{
                      bgcolor: "#10b981",
                      "&:hover": { bgcolor: "#059669" },
                      height: 48,
                      fontSize: "1rem",
                      fontWeight: 600,
                      textTransform: "none",
                      borderRadius: 2,
                      boxShadow: "0 4px 6px -1px rgba(16, 185, 129, 0.4)",
                    }}
                  >
                    {isSubmittingSignup ? "Creating Account..." : "Create Account"}
                  </Button>
                </Stack>
              </Box>
            )}

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                {isLoginMode ? "Don't have an account? " : "Already have an account? "}
                <Link
                  component="button"
                  variant="body2"
                  onClick={toggleMode}
                  sx={{
                    color: "#10b981",
                    fontWeight: 600,
                    textDecoration: "none",
                    "&:hover": { textDecoration: "underline" }
                  }}
                >
                  {isLoginMode ? "Sign up" : "Sign in"}
                </Link>
              </Typography>
            </Box>
          </Card>
        </Fade>
      </Container>
    </Box>
  )
}
