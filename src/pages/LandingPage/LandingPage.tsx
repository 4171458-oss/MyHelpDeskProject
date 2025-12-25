import { Box, Container, Typography, Button, Grid, Card, Stack } from "@mui/material"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { PATHS } from "../../routes/paths"
import {
  SupportAgent,
  Speed,
  Security,
  CloudDone,
  ArrowForward,
} from "@mui/icons-material"

const MotionBox = motion(Box)
const MotionCard = motion(Card)

export default function LandingPage() {
  const navigate = useNavigate()

  const features = [
    {
      icon: <Speed sx={{ fontSize: 48 }} />,
      title: "Fast Response",
      description: "Get quick responses to your support tickets within minutes",
      color: "#10b981",
    },
    {
      icon: <SupportAgent sx={{ fontSize: 48 }} />,
      title: "Expert Support",
      description: "Our team of experts is ready to help you 24/7",
      color: "#059669",
    },
    {
      icon: <Security sx={{ fontSize: 48 }} />,
      title: "Secure & Private",
      description: "Your data is encrypted and protected at all times",
      color: "#34d399",
    },
    {
      icon: <CloudDone sx={{ fontSize: 48 }} />,
      title: "Cloud Based",
      description: "Access your tickets from anywhere, anytime",
      color: "#6ee7b7",
    },
  ]

  const stats = [
    { number: "10K+", label: "Happy Customers" },
    { number: "50K+", label: "Tickets Resolved" },
    { number: "24/7", label: "Support Available" },
    { number: "99.9%", label: "Uptime" },
  ]

  return (
    <Box sx={{ bgcolor: "#fafbfc", minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #f9fafb 0%, #eff6ff 100%)",
          color: "#111827",
          pt: { xs: 8, md: 12 },
          pb: { xs: 12, md: 20 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <MotionBox
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <Typography
                  variant="h2"
                  fontWeight={800}
                  gutterBottom
                  sx={{ 
                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                    background: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Modern Helpdesk
                  <br />
                  Made Simple
                </Typography>
                <Typography variant="h6" sx={{ mb: 4, opacity: 0.8, fontWeight: 400, color: "text.secondary" }}>
                  Manage customer support tickets efficiently with our powerful and
                  intuitive helpdesk platform
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => navigate(PATHS.LOGIN)}
                    sx={{
                      bgcolor: "#10b981",
                      color: "white",
                      px: 4,
                      py: 1.5,
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      "&:hover": {
                        bgcolor: "#059669",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s",
                    }}
                    endIcon={<ArrowForward />}
                  >
                    Get Started
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate(PATHS.LOGIN)}
                    sx={{
                      borderColor: "#10b981",
                      color: "#10b981",
                      px: 4,
                      py: 1.5,
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      "&:hover": {
                        borderColor: "#059669",
                        bgcolor: "rgba(16, 185, 129, 0.04)",
                      },
                    }}
                  >
                    Sign Up
                  </Button>
                </Stack>
              </MotionBox>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <MotionBox
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: 400,
                    bgcolor: "white",
                    borderRadius: 4,
                    border: "1px solid #e5e7eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <SupportAgent sx={{ fontSize: 200, opacity: 1, color: '#10b981' }} />
                </Box>
              </MotionBox>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Stats Section */}
      <Container maxWidth="lg" sx={{ mt: -6, position: "relative", zIndex: 1 }}>
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 6, md: 3 }} key={index}>
              <MotionCard
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                elevation={0}
                sx={{
                  textAlign: "center",
                  p: 3,
                  border: "1px solid #e5e7eb",
                  borderRadius: 4,
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  },
                  transition: "all 0.3s",
                }}
              >
                <Typography
                  variant="h3"
                  fontWeight={800}
                  sx={{
                    background: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.number}
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>
                  {stat.label}
                </Typography>
              </MotionCard>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 12 }}>
        <Box sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h3"
            fontWeight={800}
            gutterBottom
            sx={{ color: "#111827" }}
          >
            Why Choose Us?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: "auto" }}>
            Everything you need to provide exceptional customer support
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <MotionCard
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                elevation={0}
                sx={{
                  height: "100%",
                  p: 3,
                  border: "1px solid #e5e7eb",
                  textAlign: "center",
                  borderRadius: 4,
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                    borderColor: feature.color,
                  },
                  transition: "all 0.3s",
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    bgcolor: `${feature.color}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 2,
                    color: feature.color,
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography variant="h6" fontWeight={700} gutterBottom sx={{ color: "#111827" }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </MotionCard>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
          color: "white",
          py: 10,
        }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: "center" }}>
            <Typography variant="h3" fontWeight={800} gutterBottom>
              Ready to Get Started?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.95 }}>
              Join thousands of companies using our helpdesk platform
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate(PATHS.LOGIN)}
              sx={{
                bgcolor: "white",
                color: "#10b981",
                px: 6,
                py: 2,
                fontSize: "1.2rem",
                fontWeight: 600,
                "&:hover": {
                  bgcolor: "#f3f4f6",
                  transform: "scale(1.05)",
                },
                transition: "all 0.3s",
              }}
              endIcon={<ArrowForward />}
            >
              Start Free Trial
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box sx={{ bgcolor: "#111827", color: "white", py: 6 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" sx={{ textAlign: "center", opacity: 0.8 }}>
            © 2025 Helpdesk Platform. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}
