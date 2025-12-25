// TicketsTable (Ticket[] display)
import React from "react"
import type { Ticket } from "../../types/ticket"
import { useNavigate } from "react-router-dom"
import { PATHS } from "../../routes/paths"
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Box,
  Paper,
  Avatar,
  Typography
} from "@mui/material"
import { motion } from "framer-motion"
import { ConfirmationNumber, Circle, AccessTime, Label, PriorityHigh } from "@mui/icons-material"

interface TicketsTableProps {
  tickets: Ticket[]
}

import { formatDate } from "../../utils/format"

export default function TicketsTable({ tickets }: TicketsTableProps) {
    const navigate=useNavigate()
  return (
    <Paper elevation={0} sx={{ width: '100%', overflow: 'hidden', border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
      <TableContainer sx={{ maxHeight: 640 }}>
        <Table stickyHeader aria-label="tickets table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <ConfirmationNumber sx={{ fontSize: 16 }} /> ID
                </Box>
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Label sx={{ fontSize: 16 }} /> SUBJECT
                </Box>
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>
                STATUS
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PriorityHigh sx={{ fontSize: 16 }} /> PRIORITY
                </Box>
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: "text.secondary", bgcolor: "background.default", py: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <AccessTime sx={{ fontSize: 16 }} /> CREATED
                </Box>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody
            component={motion.tbody}
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.03,
                },
              },
            }}
          >
            {tickets.map((ticket, index) => (
              <TableRow 
                key={ticket.id}  
                onClick={()=>navigate(PATHS.TICKET_DETAILS(String(ticket.id)))}
                component={motion.tr}
                variants={{
                  hidden: { opacity: 0, y: 5 },
                  show: { opacity: 1, y: 0 },
                }}
                hover
                sx={{ 
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "action.hover",
                  },
                  "&:last-child td, &:last-child th": { border: 0 }
                }}
              >
                <TableCell sx={{ py: 2 }}>
                  <Typography variant="body2" fontWeight={600} color="primary.main">
                    #{ticket.id}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Typography variant="body2" fontWeight={500} color="text.primary">
                    {ticket.subject}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Chip 
                    label={ticket.status_name} 
                    size="small"
                    sx={{ 
                      fontWeight: 600, 
                      bgcolor: ticket.status_name === 'Open' ? '#eff6ff' : ticket.status_name === 'Closed' ? '#f3f4f6' : '#f0fdf4',
                      color: ticket.status_name === 'Open' ? '#1d4ed8' : ticket.status_name === 'Closed' ? '#374151' : '#15803d',
                      borderRadius: 1.5,
                      height: 24,
                      fontSize: '0.75rem'
                    }}
                  />
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Circle sx={{ 
                      fontSize: 8, 
                      color: ticket.priority_name === 'High' ? '#ef4444' : ticket.priority_name === 'Medium' ? '#f59e0b' : '#22c55e' 
                    }} />
                    <Typography variant="body2" fontWeight={500}>
                      {ticket.priority_name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ py: 2, color: "text.secondary" }}>
                  <Typography variant="body2">
                    {formatDate(ticket.created_at)}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}