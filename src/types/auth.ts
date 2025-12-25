// AuthRequest/AuthResponse/User/Role
export type Role = "admin" | "customer" | "agent"

export interface User {
  id: string
  name: string
  email: string
  role: Role
  created_at: string
}
export interface FormData{
  name: string
  email: string
  password: string
  role: Role
}
