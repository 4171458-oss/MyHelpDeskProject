// auth selectors
import { createSelector } from '@reduxjs/toolkit'
import type { RootState as R } from '../index'
import type { User } from '../../types/auth'



type AuthState = {
  isAuthenticated?: boolean
  user?: User | null
}

const selectAuthState = (state: R): AuthState => state.auth || {}

export const selectIsAuthenticated = createSelector(selectAuthState, (auth) => !!auth?.isAuthenticated)

export const selectCurrentUser = createSelector(selectAuthState, (auth) => auth?.user ?? null)

export const selectUserRole = createSelector(selectCurrentUser, (user) => user?.role ?? null)

// export const selectToken = createSelector(selectAuthState, (auth) => auth?.token ?? null)
