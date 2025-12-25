# Helpdesk Management System

A professional ticket management system built with React, Redux Toolkit, and Material UI. This application allows organizations to manage support requests efficiently with role-based access control.

##  Features

- **Authentication**: Secure Login/Register with JWT.
- **Dashboard**: Real-time overview of ticket statistics with visual charts.
- **Ticket Management**: Create, view, update, and delete tickets.
- **Comments System**: Chat-like interface for ticket discussions.
- **Role-Based Access**: Distinct interfaces and permissions for Admins, Agents, and Customers.

##  User Roles

### 1. Customer
- Can create new support tickets.
- Can view and track only their own tickets.
- Can add comments to their tickets.

### 2. Agent
- Can view tickets assigned to them.
- Can update ticket status (Open, In Progress, Closed).
- Can respond to tickets via comments.

### 3. Admin
- Has full system visibility (sees all tickets).
- Can manage Users (View/Edit Agents and Customers).
- Can manage System Metadata (Create Statuses, Create Priorities).
- Can assign tickets to specific Agents.

##  Tech Stack

- **Frontend**: React (Vite), TypeScript
- **State Management**: Redux Toolkit (Auth & Tickets slices)
- **UI Framework**: Material UI (MUI) + Framer Motion
- **Routing**: React Router DOM (with Protected & Role-based routes)
- **HTTP Client**: Axios (with Interceptors for Token & 401 handling)

##  Installation & Run

1.  **Clone the repository**
    `ash
    git clone <repository-url>
    cd helpdesk-frontend
    ``r

2.  **Install dependencies**
    `ash
    npm install
    ``r

3.  **Start the development server**
    `ash
    npm run dev
    ``r
    The application will run on http://localhost:5173 (or similar).

4.  **Build for production**
    `ash
    npm run build
    ``r

##  Project Structure

- /src/api - API integration services
- /src/components - Reusable UI components
- /src/pages - Application views/pages
- /src/store - Redux state management
- /src/routes - Routing configuration and guards

---
*Developed as a Year 2 Programming Project.*
