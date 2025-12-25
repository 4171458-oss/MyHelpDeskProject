// ErrorState
import React from "react"
import { Box, Alert, Button, Typography, Fade } from "@mui/material"
import { ErrorOutline, Refresh } from "@mui/icons-material"

type ErrorStateProps = {
    message: string
    onRetry?: () => void
}
export default function ErrorState({ message, onRetry }: ErrorStateProps) {
    return(
        <Fade in={true}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "400px",
                    gap: 3,
                    p: 3,
                }}
            >
                <ErrorOutline sx={{ fontSize: 80, color: "error.main", opacity: 0.5 }} />
                <Alert severity="error" sx={{ maxWidth: 500 }}>
                    <Typography variant="h6" gutterBottom>
                        Oops! Something went wrong
                    </Typography>
                    <Typography variant="body2">{message}</Typography>
                </Alert>
                {onRetry && (
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        onClick={onRetry}
                        size="large"
                    >
                        Retry
                    </Button>
                )}
            </Box>
        </Fade>
    )
}
