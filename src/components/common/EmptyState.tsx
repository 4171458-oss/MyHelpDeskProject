// EmptyState
import React from "react"
import { Box, Paper, Typography, Fade } from "@mui/material"
import { InboxOutlined } from "@mui/icons-material"

type EmptyStateProps = {
    message: string
}

export default function EmptyState({ message }: EmptyStateProps) {
    return (
        <Fade in={true}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "400px",
                    p: 3,
                }}
            >
                <Paper
                    elevation={0}
                    sx={{
                        p: 6,
                        textAlign: "center",
                        bgcolor: "grey.50",
                        borderRadius: 3,
                        maxWidth: 400,
                    }}
                >
                    <InboxOutlined
                        sx={{
                            fontSize: 100,
                            color: "text.disabled",
                            mb: 2,
                        }}
                    />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                        No Data Found
                    </Typography>
                    <Typography variant="body2" color="text.disabled">
                        {message}
                    </Typography>
                </Paper>
            </Box>
        </Fade>
    )
}
