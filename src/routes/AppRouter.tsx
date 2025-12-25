
import { Navigate, createBrowserRouter } from "react-router-dom"
import LoginPage from "../pages/LoginPage/LoginPage"
import DashboardPage from "../pages/DashboardPage/DashboardPage"
import { PATHS } from "./paths"
import ProtectedRoute from "./ProtectedRoute"
import RegisterPage from "../pages/RegisterPage/RegisterPage"
import TicketDetailsPage from "../pages/TicketDetailsPage/TicketDetailsPage"
import RoleRoute from "./RoleRoute"
import AdminStatusesPage from "../pages/AdminStatusesPage/AdminStatusesPage"
import AdminPrioritiesPage from "../pages/AdminPrioritiesPage/AdminPrioritiesPage"
import NewTicketPage from "../pages/NewTicketPage/NewTicketPage"
import TicketsListPage from "../pages/TicketsListPage/TicketsListPage"
import AdminUsersPage from "../pages/AdminUsersPage/AdminUsersPage"
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage"
import AppShell from "../components/layout/AppShell"
import LandingPage from "../pages/LandingPage/LandingPage"


const router = createBrowserRouter([
    { path: "/", element: <LandingPage /> },
    { path: PATHS.LOGIN, element: <LoginPage /> },
    {
        path: PATHS.DASHBOARD,
        element: (
            <ProtectedRoute>
                <AppShell>
                    <DashboardPage />
                </AppShell>
            </ProtectedRoute>
        ),
    },
    {
        path:PATHS.REGISTER
        , element: <RegisterPage />
    }
    ,
    {path:PATHS.TICKETS,element:
    <ProtectedRoute>
        <AppShell>
            <TicketsListPage/>
        </AppShell>
    </ProtectedRoute>
    },
    {path:PATHS.ADMIN_STATUSES,element:
    <   RoleRoute allowedRoles={"admin"}>
        <AppShell>
            <AdminStatusesPage />
        </AppShell>
    </RoleRoute>
    },
    {path:PATHS.ADMIN_PRIORITIES,element:
    <   RoleRoute allowedRoles={"admin"}>
        <AppShell>
            <AdminPrioritiesPage />
        </AppShell>
    </RoleRoute>
    
    },
    {path:PATHS.NEW_TICKET,element:
    <  RoleRoute allowedRoles={"customer"}>
        <AppShell>
            < NewTicketPage />
        </AppShell>
    </RoleRoute>
    },
    {path:PATHS.TICKET_DETAILS(":id"),
        element: <ProtectedRoute >
            <AppShell>
                <TicketDetailsPage/>
            </AppShell>
        </ProtectedRoute> 

        
    },
    
    {path:PATHS.ADMIN_USERS,
        element: <  RoleRoute allowedRoles={"admin"}>
            <AppShell>
                <AdminUsersPage/>
            </AppShell>
        </RoleRoute>


    },


    { path: "*", element: <NotFoundPage /> },

    
    
])

export default router