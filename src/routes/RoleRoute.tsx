import React from "react"
import { Navigate } from "react-router-dom"
import { isAuthenticated, getItem } from "../utils/storage"
import { PATHS } from "./paths"
import { useSelector } from "react-redux"
import { selectCurrentUser,selectIsAuthenticated } from "../store/auth/auth.selectors"

type RoleRouteProps = {
	children: React.ReactNode
	allowedRoles: string | string[]
	fallbackPath?: string

}

export default function RoleRoute({ children, allowedRoles, fallbackPath }: RoleRouteProps) {
	const isAuth = useSelector(selectIsAuthenticated);
	const currentUser = useSelector(selectCurrentUser);
	if (isAuth==false) {
		return <Navigate to={PATHS.LOGIN} />
	}

	const storedUser = currentUser;
	const userRole = storedUser?.role
	if (!userRole) {
		return <Navigate to={PATHS.LOGIN} />
	}

	if (typeof allowedRoles === "string") {
		allowedRoles = [allowedRoles]
	}
	if (!allowedRoles.includes(userRole)) {
		return <Navigate to={fallbackPath ?? PATHS.DASHBOARD} />
	}

	return <>{children}</>
}
