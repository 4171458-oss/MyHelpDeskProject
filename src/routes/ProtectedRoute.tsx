import React from 'react'
import { useSelector} from 'react-redux'
import { Navigate } from 'react-router-dom'
import {selectIsAuthenticated} from "../store/auth/auth.selectors"
import { PATHS } from "./paths"
export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const isAuth = useSelector(selectIsAuthenticated);
    if (!isAuth) {
        return <Navigate to={PATHS.LOGIN} replace />
    }
    return <>{children}</>
}
