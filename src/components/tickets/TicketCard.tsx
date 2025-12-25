import React from "react"
import type { Ticket } from "../../types/ticket"
import { Card, CardContent, Typography, Box, Chip, Avatar } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { PATHS } from "../../routes/paths"
import { formatDate } from "../../utils/format"
import { PriorityHigh, Label, AccessTime, Person } from "@mui/icons-material"

interface TicketCardProps {
  ticket: Ticket
}

export default function TicketCard({ ticket }: TicketCardProps) {
  const navigate = useNavigate()

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'open': return 'primary'
      case 'in progress': return 'warning'
      case 'resolved': return 'success'
      case 'closed': return 'default'
      default: return 'default'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'error'
      case 'urgent': return 'error'
      case 'medium': return 'warning'
      case 'low': return 'success'
      default: return 'default'
    }
  }

  return (
    <Card 
      elevation={0}
      sx={{ 
        height: '100%',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 3,
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px -4px rgba(0, 0, 0, 0.08)',
          borderColor: 'primary.main'
        }
      }}
      onClick={() => navigate(PATHS.TICKET_DETAILS(String(ticket.id)))}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Chip 
            label={`#${ticket.id}`} 
            size="small" 
            sx={{ fontWeight: 600, borderRadius: 1.5, bgcolor: 'background.default' }} 
          />
          <Chip 
            label={ticket.status_name} 
            color={getStatusColor(ticket.status_name) as any}
            size="small"
            sx={{ fontWeight: 600, borderRadius: 1.5 }}
          />
        </Box>

        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ 
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          minHeight: '3.6em',
          lineHeight: 1.2
        }}>
          {ticket.subject}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ 
          mb: 3,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          minHeight: '4.5em'
        }}>
          {ticket.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
          <Chip 
            icon={<PriorityHigh sx={{ fontSize: 16 }} />}
            label={ticket.priority_name}
            size="small"
            variant="outlined"
            color={getPriorityColor(ticket.priority_name) as any}
            sx={{ borderRadius: 1.5, fontWeight: 600 }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
            <AccessTime sx={{ fontSize: 16 }} />
            <Typography variant="caption" fontWeight={500}>
              {formatDate(ticket.created_at)}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Avatar sx={{ width: 24, height: 24, fontSize: 12 }}>
            {ticket.created_by_email?.[0]?.toUpperCase() || <Person sx={{ fontSize: 16 }} />}
          </Avatar>
          <Typography variant="caption" fontWeight={600} color="text.primary">
            {ticket.created_by_email}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}
