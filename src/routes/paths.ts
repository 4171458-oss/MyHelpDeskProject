

export const PATHS = {
  ROOT: "/",
  REGISTER: "/register",
  LOGIN: "/login",
  DASHBOARD: "/dashboard",
  TICKETS: "/tickets",
  NEW_TICKET: "/tickets/new",
  TICKET_DETAILS: (id = ":id") => `/tickets/${id}`,
  ADMIN_USERS: "/users",
  ADMIN_STATUSES: "/statuses",
  ADMIN_PRIORITIES: "/priorities",
  NOT_FOUND: "*",
  

}

export type PathKeys = keyof typeof PATHS
