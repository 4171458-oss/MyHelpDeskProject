import React from "react"
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Toolbar,
} from "@mui/material"
import {
  Dashboard,
  ConfirmationNumber,
  Add,
  People,
  Label,
  PriorityHigh,
  HelpOutline,
} from "@mui/icons-material"
import { useNavigate, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"
import { selectUserRole } from "../../store/auth/auth.selectors"
import { PATHS } from "../../routes/paths"

interface SideNavProps {
  onItemClick?: () => void
}

interface NavItem {
  label: string
  icon: React.ReactElement
  path: string
  roles?: string[]
}

const SideNav: React.FC<SideNavProps> = ({ onItemClick }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const userRole = useSelector(selectUserRole)

  const mainNavItems: NavItem[] = [
    {
      label: "Dashboard",
      icon: <Dashboard />,
      path: PATHS.DASHBOARD,
    },
    {
      label: "All Tickets",
      icon: <ConfirmationNumber />,
      path: PATHS.TICKETS,
    },
    {
      label: "New Ticket",
      icon: <Add />,
      path: PATHS.NEW_TICKET,
      roles: ["customer"],
    },
  ]

  const adminNavItems: NavItem[] = [
    {
      label: "Users",
      icon: <People />,
      path: PATHS.ADMIN_USERS,
      roles: ["admin"],
    },
    {
      label: "Statuses",
      icon: <Label />,
      path: PATHS.ADMIN_STATUSES,
      roles: ["admin"],
    },
    {
      label: "Priorities",
      icon: <PriorityHigh />,
      path: PATHS.ADMIN_PRIORITIES,
      roles: ["admin"],
    },
  ]

  const handleNavigation = (path: string) => {
    navigate(path)
    if (onItemClick) {
      onItemClick()
    }
  }

  const isActive = (path: string) => location.pathname === path

  const renderNavItems = (items: NavItem[]) => {
    return items
      .filter((item) => !item.roles || item.roles.includes(userRole || ""))
      .map((item) => (
        <ListItem key={`nav-${item.path}`} disablePadding>
          <ListItemButton
            onClick={() => handleNavigation(item.path)}
            selected={isActive(item.path)}
            sx={{
              borderRadius: 1,
              mx: 1,
              my: 0.25,
              "&.Mui-selected": {
                backgroundColor: "primary.main",
                color: "primary.contrastText",
                "&:hover": {
                  backgroundColor: "primary.dark",
                },
                "& .MuiListItemIcon-root": {
                  color: "primary.contrastText",
                },
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: isActive(item.path) ? "inherit" : "text.secondary",
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                fontSize: 14,
                fontWeight: isActive(item.path) ? 600 : 500,
              }}
            />
          </ListItemButton>
        </ListItem>
      ))
  }

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          gap: 1,
        }}
      >
        <HelpOutline color="primary" sx={{ fontSize: 28 }} />
        <Typography variant="h6" color="primary" fontWeight={700}>
          Helpdesk
        </Typography>
      </Toolbar>

      <Divider />

      <Box sx={{ overflow: "auto", flexGrow: 1, py: 2 }}>
        <List>{renderNavItems(mainNavItems)}</List>

        {userRole === "admin" && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography
              variant="caption"
              sx={{
                px: 3,
                py: 1,
                display: "block",
                color: "text.secondary",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              Admin
            </Typography>
            <List>{renderNavItems(adminNavItems)}</List>
          </>
        )}
      </Box>
    </Box>
  )
}

export default SideNav
