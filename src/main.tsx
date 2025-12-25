import React from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./index.css"
import "./styles/globals.css"
import "./styles/toast.css"
import { Provider } from "react-redux"
import store from "./store"
import { ThemeProvider } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import theme from "./styles/theme"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const container = document.getElementById("root")
if (!container) throw new Error("Root element not found: #root")

const root = createRoot(container)

root.render(
	<Provider store={store}>
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<React.StrictMode>
				<App />
				<ToastContainer
					position="top-right"
					autoClose={3000}
					hideProgressBar={false}
					newestOnTop={true}
					closeOnClick
					rtl={false}
					pauseOnFocusLoss
					draggable
					pauseOnHover
					theme="light"
				/>
			</React.StrictMode>
		</ThemeProvider>
	</Provider>
)

