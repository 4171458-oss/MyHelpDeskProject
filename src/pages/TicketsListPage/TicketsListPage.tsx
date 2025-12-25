// TicketsListPage
import React, { useEffect } from "react"
import { getTickets } from "../../api/tickets.api"
import { useDispatch, useSelector } from "react-redux"
import {
  selectAllTickets,
  selectTicketsLoading,
  selectTicketsError
} from "../../store/tickets/tickets.selectors"
import { selectUserRole } from "../../store/auth/auth.selectors"
import TicketsTable from "../../components/tickets/TicketsTable"
import TicketCard from "../../components/tickets/TicketCard"
import { useNavigate } from "react-router-dom"
import { PATHS } from "../../routes/paths"
import { logout } from "../../store/auth/auth.slice"
import {
  setTickets,
  ticketsFailure,
  ticketsStart
} from "../../store/tickets/tickets.slice"
import Loader from"../../components/common/Loader"
import EmptyState from"../../components/common/EmptyState"
import  ErrorState from"../../components/common/ErrorState"
import { Container, Typography, Box, Card, Fade, Button, ToggleButton, ToggleButtonGroup, Grid } from "@mui/material"
import { motion } from "framer-motion"
import { Add, GridView, ViewList } from "@mui/icons-material"

const MotionBox = motion(Box)

export default function TicketsListPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const tickets = useSelector(selectAllTickets)
  const loading = useSelector(selectTicketsLoading)
  const error = useSelector(selectTicketsError)
  const userRole = useSelector(selectUserRole)
  const [viewMode, setViewMode] = React.useState<'table' | 'grid'>('table')

  const handleViewChange = (
    event: React.MouseEvent<HTMLElement>,
    newView: 'table' | 'grid',
  ) => {
    if (newView !== null) {
      setViewMode(newView);
    }
  };
  
  const loadData = () => {
      dispatch(ticketsStart())

    getTickets()
      .then((data) => {
        dispatch(setTickets(data))
      })
      .catch((error) => {
        dispatch(ticketsFailure(error.message))
      })
  }

  useEffect(() => {
    loadData()
  }, [dispatch])
  

  return (
    <Fade in={true} timeout={600}>
      <Container maxWidth="xl">
        <MotionBox 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          sx={{ mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <Box>
            <Typography variant="h4" gutterBottom fontWeight={600}>
              All Tickets
            </Typography>
            <Typography variant="body2" color="text.secondary">
              View and manage all support tickets
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={handleViewChange}
              aria-label="view mode"
              size="small"
              sx={{ 
                bgcolor: 'transparent',
                '& .MuiToggleButton-root': {
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  px: 2,
                  bgcolor: 'background.paper',
                  '&.Mui-selected': {
                    bgcolor: 'primary.soft',
                    color: 'primary.main',
                    borderColor: 'primary.main',
                  }
                }
              }}
            >
              <ToggleButton value="table" aria-label="table view">
                <ViewList />
              </ToggleButton>
              <ToggleButton value="grid" aria-label="grid view">
                <GridView />
              </ToggleButton>
            </ToggleButtonGroup>

            {userRole === 'customer' && (
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => navigate(PATHS.NEW_TICKET)}
                sx={{ 
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "0 4px 6px -1px rgba(16, 185, 129, 0.2), 0 2px 4px -1px rgba(16, 185, 129, 0.1)"
                }}
              >
                New Ticket
              </Button>
            )}
          </Box>
        </MotionBox>
    
      {viewMode === 'table' ? (
        <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, overflow: 'hidden' }}>
          <Loader isLoading={loading}>
            {error ? (
              <ErrorState message={`Error: ${error}`} onRetry={loadData} />
            ) : tickets.length === 0 ? (
              <EmptyState message="No tickets available." />
            ) : (
              <TicketsTable tickets={tickets} />
            )}
          </Loader>
        </Card>
      ) : (
        <Loader isLoading={loading}>
          {error ? (
            <ErrorState message={`Error: ${error}`} onRetry={loadData} />
          ) : tickets.length === 0 ? (
            <EmptyState message="No tickets available." />
          ) : (
            <Grid container spacing={3}>
              {tickets.map((ticket) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={ticket.id}>
                  <TicketCard ticket={ticket} />
                </Grid>
              ))}
            </Grid>
          )}
        </Loader>
      )}
    </Container>
    </Fade>
  )
}
