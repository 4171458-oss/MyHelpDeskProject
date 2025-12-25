import { PATHS } from "../../routes/paths"
import { useNavigate } from "react-router-dom"
import type { User } from "../../types/auth"
import React from "react"
import { selectIsAuthenticated, selectCurrentUser } from "../../store/auth/auth.selectors"
import { useSelector } from "react-redux"
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Fade,
  Grid,
  Paper,
} from "@mui/material"
import {
  ConfirmationNumber,
  People,
  Label,
  PriorityHigh,
  CheckCircle,
  Pending,
  HourglassEmpty,
} from "@mui/icons-material"
import { motion } from "framer-motion"
import {
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

const MotionCard = motion.create(Card)
const MotionBox = motion.create(Box)

import { getTickets } from "../../api/tickets.api"
import { getUsers } from "../../api/users.api"
import { getStatuses } from "../../api/statuses.api"
import { getPriorities } from "../../api/priorities.api"
import type { Ticket } from "../../types/ticket"
import { useEffect, useState } from "react"

// ...existing code...

export default function DashboardPage() {
  const navigate = useNavigate()
  const Isselector = useSelector(selectIsAuthenticated)
  const Userselector = useSelector(selectCurrentUser)
  const currentUser = Userselector as User | null;

  const [tickets, setTickets] = useState<Ticket[]>([])
  const [usersCount, setUsersCount] = useState(0)
  const [statusesCount, setStatusesCount] = useState(0)
  const [prioritiesCount, setPrioritiesCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ticketsData = await getTickets();
        setTickets(ticketsData);

        if (currentUser?.role === 'admin') {
             try {
                const [users, statuses, priorities] = await Promise.all([
                    getUsers(),
                    getStatuses(),
                    getPriorities()
                ]);
                setUsersCount(users.length);
                setStatusesCount(statuses.length);
                setPrioritiesCount(priorities.length);
             } catch (e) {
                 console.error("Failed to fetch admin stats", e);
             }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    
    if (currentUser) {
        fetchData();
    }
  }, [currentUser])

  const storedUser = Isselector

  if (!storedUser || !Userselector) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              Dashboard
            </Typography>
            <Typography>No user connected — Please log in to access the dashboard.</Typography>
          </CardContent>
        </Card>
      </Container>
    )
  }

  // Calculate stats from real data
  const totalTickets = tickets.length

  // Calculate tickets over time (last 6 months)
  const getLast6Months = () => {
    const months = []
    for (let i = 5; i >= 0; i--) {
      const d = new Date()
      d.setMonth(d.getMonth() - i)
      months.push(d.toLocaleString('default', { month: 'short' }))
    }
    return months
  }

  const ticketsOverTime = getLast6Months().map(month => {
    const count = tickets.filter(t => {
      const d = new Date(t.created_at)
      return d.toLocaleString('default', { month: 'short' }) === month
    }).length
    return { month, tickets: count }
  })

  // Dynamic Status Calculation
  const statusCounts = tickets.reduce((acc, ticket) => {
      const status = ticket.status_name || 'Unknown';
      acc[status] = (acc[status] || 0) + 1;
      return acc;
  }, {} as Record<string, number>);

  const STATUS_COLORS = ["#3b82f6", "#f59e0b", "#22c55e", "#6b7280", "#8b5cf6", "#ec4899", "#ef4444"];
  
  const ticketsByStatus = Object.entries(statusCounts).map(([name, value], index) => ({
      name,
      value,
      color: STATUS_COLORS[index % STATUS_COLORS.length]
  }));

  // Dynamic Priority Calculation
  const priorityCounts = tickets.reduce((acc, ticket) => {
      const priority = ticket.priority_name || 'Unknown';
      acc[priority] = (acc[priority] || 0) + 1;
      return acc;
  }, {} as Record<string, number>);

  const ticketsByPriority = Object.entries(priorityCounts).map(([priority, count]) => ({
      priority,
      count
  }));

  const adminCards = [
    {
      title: "All Tickets",
      icon: <ConfirmationNumber sx={{ fontSize: 40 }} />,
      count: totalTickets,
      color: "#3b82f6",
      bgColor: "#eff6ff",
      path: PATHS.TICKETS,
      change: "+12%",
    },
    {
      title: "Users",
      icon: <People sx={{ fontSize: 40 }} />,
      count: usersCount,
      color: "#8b5cf6",
      bgColor: "#f5f3ff",
      path: PATHS.ADMIN_USERS,
      change: "+5%",
    },
    {
      title: "Statuses",
      icon: <Label sx={{ fontSize: 40 }} />,
      count: statusesCount,
      color: "#06b6d4",
      bgColor: "#ecfeff",
      path: PATHS.ADMIN_STATUSES,
      change: "0%",
    },
    {
      title: "Priorities",
      icon: <PriorityHigh sx={{ fontSize: 40 }} />,
      count: prioritiesCount,
      color: "#f59e0b",
      bgColor: "#fffbeb",
      path: PATHS.ADMIN_PRIORITIES,
      change: "0%",
    },
  ]

  const agentCards = [
    {
      title: "My Assigned Tickets",
      icon: <ConfirmationNumber sx={{ fontSize: 40 }} />,
      count: tickets.filter(t => t.assigned_to === currentUser?.id).length,
      color: "#3b82f6",
      bgColor: "#eff6ff",
      path: PATHS.TICKETS,
      change: "+3",
    },
  ]

  const customerCards = [
    {
      title: "My Tickets",
      icon: <ConfirmationNumber sx={{ fontSize: 40 }} />,
      count: tickets.filter(t => t.created_by === currentUser?.id).length,
      color: "#3b82f6",
      bgColor: "#eff6ff",
      path: PATHS.TICKETS,
      change: "+2",
    },
    {
      title: "Open Tickets",
      icon: <CheckCircle sx={{ fontSize: 40 }} />,
      count: tickets.filter(t => t.created_by === currentUser?.id && t.status_name?.toLowerCase() === 'open').length,
      color: "#22c55e",
      bgColor: "#f0fdf4",
      path: PATHS.TICKETS,
      change: "-1",
    },
  ]

  const cards =
    currentUser?.role === "admin"
      ? adminCards
      : currentUser?.role === "agent"
      ? agentCards
      : customerCards

  return (
    <Fade in={true} timeout={600}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <MotionBox 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          sx={{ mb: 5, display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <Box>
            <Typography variant="h4" gutterBottom fontWeight={800} sx={{ color: "#111827" }}>
              Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Welcome back, {currentUser?.name || 'User'}! Here's what's happening today.
            </Typography>
          </Box>
          <Chip
            label={currentUser?.role?.toUpperCase() || "GUEST"}
            color={
              currentUser?.role === "admin"
                ? "error"
                : currentUser?.role === "agent"
                ? "primary"
                : "success"
            }
            sx={{ fontWeight: 700, borderRadius: 2, px: 1 }}
          />
        </MotionBox>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {cards.map((card, index) => (
            <Grid size={{ xs: 12, sm: 6, md: currentUser?.role === "admin" ? 3 : 6 }} key={index}>
              <MotionCard
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                elevation={0}
                sx={{
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 3,
                  height: "100%",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px -4px rgba(0, 0, 0, 0.08)",
                    borderColor: card.color,
                  },
                }}
                onClick={() => navigate(card.path)}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3,
                        bgcolor: card.bgColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: card.color,
                        transition: "all 0.3s ease",
                        ".MuiCard-root:hover &": {
                          transform: "scale(1.1)",
                        }
                      }}
                    >
                      {card.icon}
                    </Box>
                    <Chip
                      label={card.change}
                      size="small"
                      sx={{
                        bgcolor: card.change.startsWith("+") ? "#f0fdf4" : card.change === "0%" ? "#f3f4f6" : "#fef2f2",
                        color: card.change.startsWith("+") ? "#16a34a" : card.change === "0%" ? "#6b7280" : "#dc2626",
                        fontWeight: 700,
                        borderRadius: 1.5,
                      }}
                    />
                  </Box>
                  <Typography variant="h3" fontWeight={800} sx={{ mb: 0.5, color: "#111827" }}>
                    {card.count}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={600} sx={{ fontSize: "0.95rem" }}>
                    {card.title}
                  </Typography>
                </CardContent>
              </MotionCard>
            </Grid>
          ))}
        </Grid>

        {/* Charts Section - Only for Admin */}
        {currentUser.role === "admin" && (
          <Grid container spacing={3}>
            {/* Tickets Over Time */}
            <Grid size={{ xs: 12, lg: 8 }}>
              <MotionCard
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                elevation={0}
                sx={{ 
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 3,
                  height: "100%",
                  overflow: "visible"
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={800} sx={{ mb: 4, color: "#111827" }}>
                    Tickets Overview
                  </Typography>
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={ticketsOverTime} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorTickets" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis 
                        dataKey="month" 
                        stroke="#9ca3af" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fontWeight: 500 }}
                        dy={10}
                      />
                      <YAxis 
                        stroke="#9ca3af" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fontWeight: 500 }}
                        dx={-10}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          border: "none",
                          borderRadius: 12,
                          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                          padding: "12px 16px",
                        }}
                        itemStyle={{ color: "#111827", fontWeight: 600 }}
                        cursor={{ stroke: "#3b82f6", strokeWidth: 2, strokeDasharray: "5 5" }}
                      />
                      <Area
                        type="monotone"
                        dataKey="tickets"
                        stroke="#3b82f6"
                        strokeWidth={4}
                        fillOpacity={1}
                        fill="url(#colorTickets)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </MotionCard>
            </Grid>

            {/* Tickets by Status */}
            <Grid size={{ xs: 12, lg: 4 }}>
              <MotionCard
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                elevation={0}
                sx={{ 
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 3,
                  height: "100%" 
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={800} sx={{ mb: 2, color: "#111827" }}>
                    Status Distribution
                  </Typography>
                  <Box sx={{ height: 350, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={ticketsByStatus}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={110}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {ticketsByStatus.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: "#ffffff",
                            border: "none",
                            borderRadius: 12,
                            boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                          }}
                          itemStyle={{ fontWeight: 600 }}
                        />
                        <Legend 
                          verticalAlign="bottom" 
                          height={36}
                          iconType="circle"
                          formatter={(value) => <span style={{ color: '#4b5563', fontWeight: 500, fontSize: 14 }}>{value}</span>}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                </CardContent>
              </MotionCard>
            </Grid>

            {/* Tickets by Priority */}
            <Grid size={{ xs: 12 }}>
              <MotionCard
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                elevation={0}
                sx={{ 
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 3 
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={800} sx={{ mb: 3, color: "#111827" }}>
                    Priority Breakdown
                  </Typography>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={ticketsByPriority} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis 
                        dataKey="priority" 
                        stroke="#9ca3af" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fontWeight: 500 }}
                        dy={10}
                      />
                      <YAxis 
                        stroke="#9ca3af" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fontWeight: 500 }}
                        dx={-10}
                      />
                      <Tooltip
                        cursor={{ fill: '#f9fafb' }}
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          border: "none",
                          borderRadius: 12,
                          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Bar 
                        dataKey="count" 
                        fill="#8b5cf6" 
                        radius={[8, 8, 0, 0]} 
                        barSize={60}
                      >
                        {ticketsByPriority.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={
                            entry.priority === 'High' || entry.priority === 'Urgent' ? '#ef4444' : 
                            entry.priority === 'Medium' ? '#f59e0b' : '#22c55e'
                          } />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </MotionCard>
            </Grid>
          </Grid>
        )}
      </Container>
    </Fade>
  )
}
