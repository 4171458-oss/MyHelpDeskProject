// auth slice / reducer
import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { User } from '../../types/auth'
import { setItem, getItem } from '../../utils/storage'

type AuthState = {
  isAuthenticated: boolean
  token: string | null
  user: User | null
}


const storedToken = getItem('token') as string | null
const storedUser = getItem('user') as User | null

const initialState: AuthState = {
  isAuthenticated: !!storedToken,
  token: storedToken ?? null,
  user: storedUser ?? null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ token: string; user: User }>) {
      state.isAuthenticated = true
      state.token = action.payload.token
      state.user = action.payload.user
      setItem('token', action.payload.token)
      setItem('user', action.payload.user)
    },
    logout(state) {
      state.isAuthenticated = false
      state.token = null
      state.user = null
      
      try {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      } catch (e) {
        // ignore
      }
    },
  },
})

export const { login, logout } = authSlice.actions

export default authSlice.reducer