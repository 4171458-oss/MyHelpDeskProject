// NotFoundPage
import React from "react";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../../routes/paths";
import { Box, Button, Typography, Container, Paper, Fade } from "@mui/material";
import { Home, SentimentVeryDissatisfied } from "@mui/icons-material";

export default function NotFoundPage() {
    const navigate = useNavigate();
    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
                p: 2,
            }}
        >
            <Container maxWidth="sm">
                <Fade in={true} timeout={800}>
                    <Paper
                        elevation={12}
                        sx={{
                            p: 6,
                            textAlign: "center",
                            borderRadius: 4,
                        }}
                    >
                        <SentimentVeryDissatisfied
                            sx={{
                                fontSize: 120,
                                color: "primary.main",
                                mb: 3,
                                opacity: 0.7,
                            }}
                        />
                        <Typography
                            variant="h1"
                            fontWeight={800}
                            color="primary.main"
                            gutterBottom
                            sx={{ fontSize: { xs: "4rem", md: "6rem" } }}
                        >
                            404
                        </Typography>
                        <Typography variant="h5" fontWeight={600} gutterBottom color="text.primary">
                            Page Not Found
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                            The page you are looking for does not exist or has been moved.
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            startIcon={<Home />}
                            onClick={() => navigate(PATHS.DASHBOARD)}
                            sx={{
                                px: 4,
                                py: 1.5,
                                fontSize: "1.1rem",
                                fontWeight: 600,
                                textTransform: "none",
                                borderRadius: 2,
                                boxShadow: 4,
                                "&:hover": {
                                    boxShadow: 8,
                                    transform: "translateY(-2px)",
                                },
                                transition: "all 0.3s",
                            }}
                        >
                            Go to Dashboard
                        </Button>
                    </Paper>
                </Fade>
            </Container>
        </Box>
    );
}
