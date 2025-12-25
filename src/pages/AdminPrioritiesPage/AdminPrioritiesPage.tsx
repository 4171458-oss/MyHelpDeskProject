// AdminPrioritiesPage
import React, { use } from "react"
import type { TicketStatusAndPariority } from "../../types/meta"
import { useState } from "react"
import { getPriorities,addPriority } from "../../api/priorities.api"
import {selectPriorities,} from "../../store/meta/meta.selectors"
import { useSelector } from "react-redux"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import CreatePriorityForm from "../../components/admin/CreatePriorityForm"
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
import { Add, PriorityHigh } from "@mui/icons-material"
import { motion } from "framer-motion"

const MotionBox = motion(Box)

export default function AdminPrioritiesPage() {
    const navigate = useNavigate();
    const [newPriority, setNewPriority] = useState<boolean>(false);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string>("")

    const dispatch = useDispatch();
    const prioritiesFromStore = useSelector(selectPriorities);
const loadPriorities = () => {
    setLoading(true)
    setError("")
    getPriorities()
      .then((data) => {
        dispatch({type:"meta/setPriorities",payload:data});
      })
      .catch((error) => {
        console.error("Failed to fetch priorities", error);
        setError("Failed to load priorities")
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadPriorities()
  }, [dispatch]);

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
                Manage Priorities
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Create and manage ticket priorities
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setNewPriority(true)}
            >
              Add Priority
            </Button>
          </MotionBox>

      <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}>
        <Loader isLoading={loading}>
          {error ? (
            <ErrorState message={error} onRetry={loadPriorities} />
          ) : prioritiesFromStore.length === 0 ? (
            <EmptyState message="No priorities found" />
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
                  {prioritiesFromStore.map((priority) => (
                    <TableRow key={priority.id} hover sx={{ transition: "all 0.2s ease" }}>
                      <TableCell sx={{ py: 2 }}>
                        <Typography variant="body2" fontWeight={600} color="primary.main">
                          #{priority.id}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Chip 
                          label={priority.name} 
                          size="small"
                          sx={{ 
                            fontWeight: 600, 
                            bgcolor: priority.name === 'High' ? '#fef2f2' : priority.name === 'Medium' ? '#fffbeb' : '#f0fdf4',
                            color: priority.name === 'High' ? '#b91c1c' : priority.name === 'Medium' ? '#b45309' : '#15803d',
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
        open={newPriority} 
        onClose={() => setNewPriority(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Create New Priority</DialogTitle>
        <DialogContent>
          <CreatePriorityForm 
            onClose={() => setNewPriority(false)}
            onSuccess={loadPriorities}
          />
        </DialogContent>
      </Dialog>
    </Container>
    </Fade>
  );
}




