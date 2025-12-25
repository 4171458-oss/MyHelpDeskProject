import React from "react"
import type { ReactNode } from "react"
import { Box, CircularProgress, Typography, Fade } from "@mui/material"

type LoaderProps = {
	children: ReactNode
	isLoading: boolean
}
export default function Loader({ children, isLoading }: LoaderProps) {
	if (isLoading) {
		return (
			<Fade in={true}>
				<Box
					sx={{
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: "center",
						minHeight: "400px",
						gap: 2,
					}}
				>
					<CircularProgress size={60} thickness={4} />
					<Typography variant="body1" color="text.secondary">
						Loading...
					</Typography>
				</Box>
			</Fade>
		)
	}
	return <>{children}</>
}
