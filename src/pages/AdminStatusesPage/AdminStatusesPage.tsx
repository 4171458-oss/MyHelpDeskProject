import React, { useEffect, useState } from "react"
import type { TicketStatusAndPariority } from "../../types/meta"
import { getStatuses } from "../../api/statuses.api"
import { selectStatuses } from "../../store/meta/meta.selectors"
import { useSelector, useDispatch } from "react-redux"
import CreateStatusForm from "../../components/admin/CreateStatusForm"
import { useNavigate } from "react-router-dom"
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
import { Add, Label } from "@mui/icons-material"
import { motion } from "framer-motion"

const MotionBox = motion(Box)

export default function AdminStatusesPage() {
  const navigate = useNavigate();
  const [newStatus, setNewStatus] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")

  const dispatch = useDispatch()
  const statusesFromStore = useSelector(selectStatuses)

  const loadStatuses = () => {
    setLoading(true)
    setError("")
    getStatuses()
      .then((data) => {
        dispatch({ type: "meta/setStatuses", payload: data })
      })
      .catch((error) => {
        console.error("Failed to fetch statuses", error)
        setError("Failed to load statuses")
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadStatuses()
  }, [dispatch])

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
                Manage Statuses
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Create and manage ticket statuses
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setNewStatus(true)}
            >
              Add Status
            </Button>
          </MotionBox>

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}>
        <Loader isLoading={loading}>
          {error ? (
            <ErrorState message={error} onRetry={loadStatuses} />
          ) : statusesFromStore.length === 0 ? (
            <EmptyState message="No statuses found" />
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>NAME</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {statusesFromStore.map((status) => (
                    <TableRow key={status.id} hover sx={{ transition: "all 0.2s ease" }}>
                      <TableCell sx={{ py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="primary.main">
                          #{status.id}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Chip 
                          label={status.name} 
                          size="small"
                          sx={{ 
                            fontWeight: 600, 
                            bgcolor: status.name === 'Open' ? '#eff6ff' : status.name === 'Closed' ? '#f3f4f6' : '#f0fdf4',
                            color: status.name === 'Open' ? '#1d4ed8' : status.name === 'Closed' ? '#374151' : '#15803d',
                            borderRadius: 1.5,
                            height: 24,
                            fontSize: '0.75rem'
                          }}
                        />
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
        open={newStatus} 
        onClose={() => setNewStatus(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Create New Status</DialogTitle>
        <DialogContent>
          <CreateStatusForm 
            onClose={() => setNewStatus(false)} 
            onSuccess={loadStatuses}
          />
        </DialogContent>
      </Dialog>
    </Container>
    </Fade>
  )
}
