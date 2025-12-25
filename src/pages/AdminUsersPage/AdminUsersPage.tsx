import React from "react"
import { getUsers } from "../../api/users.api"
import { useEffect } from "react"
import { useState } from "react"
import type { User } from "../../types/auth"
import CreateUserForm from "../../components/admin/CreateUserForm"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { PATHS } from "../../routes/paths"
import { logout } from "../../store/auth/auth.slice"
import Loader from "../../components/common/Loader"
import EmptyState from "../../components/common/EmptyState"
import ErrorState from "../../components/common/ErrorState"
import {
  Container,
  Card,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  Fade,
} from "@mui/material"
import { Add } from "@mui/icons-material"
import { motion } from "framer-motion"

const MotionBox = motion(Box)

export default function AdminUsersPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [users, setUsers] = useState<User[]>([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")

  const fetchUsers = () => {
    setLoading(true)
    setError("")
    getUsers()
      .then(setUsers)
      .catch((err) => {
        console.error("Failed to fetch users", err)
        setError("Failed to load users")
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleUserCreated = () => {
    setShowCreateForm(false)
    fetchUsers()
  }

  return (
    <Fade in={true} timeout={600}>
      <Container maxWidth="xl">
        <MotionBox 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
            <Box>
              <Typography variant="h4" gutterBottom fontWeight={700} sx={{ color: "#111827" }}>
                Manage Users
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Create and manage user accounts
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowCreateForm(true)}
            >
              Create New User
            </Button>
          </MotionBox>

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}>
        <Loader isLoading={loading}>
          {error ? (
            <ErrorState message={error} onRetry={fetchUsers} />
          ) : users.length === 0 ? (
            <EmptyState message="No users found" />
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>NAME</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>EMAIL</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>ROLE</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>CREATED AT</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id} hover sx={{ transition: "all 0.2s ease" }}>
                      <TableCell sx={{ py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="primary.main">
                          #{user.id}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Typography variant="body2" fontWeight={500} color="text.primary">
                          {user.name}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          {user.email}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Chip 
                          label={user.role.toUpperCase()} 
                          size="small"
                          sx={{ 
                            fontWeight: 600, 
                            bgcolor: user.role === 'admin' ? '#f3e8ff' : user.role === 'agent' ? '#eff6ff' : '#f0fdf4',
                            color: user.role === 'admin' ? '#7e22ce' : user.role === 'agent' ? '#1d4ed8' : '#15803d',
                            borderRadius: 1.5,
                            height: 24,
                            fontSize: '0.75rem'
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ py: 2, color: "text.secondary" }}>
                        <Typography variant="body2">
                          {new Date(user.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Loader>
      </Card>

      <Dialog 
        open={showCreateForm} 
        onClose={() => setShowCreateForm(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Create New User</DialogTitle>
        <DialogContent>
          <CreateUserForm onClose={() => setShowCreateForm(false)} onUserCreated={handleUserCreated} />
        </DialogContent>
      </Dialog>
    </Container>
    </Fade>
  )
}










