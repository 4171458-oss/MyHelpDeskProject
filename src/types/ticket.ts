// Ticket/TicketCreate/TicketUpdate
export interface Ticket {
  id: number
  subject: string
  description: string
  status_id:number | null
  priority_id:number | null
    status_name: string| null
    priority_name: string| null
    created_by: string
  assigned_to: number| null
    created_at: string
    updated_at: string | null
}
export interface TicketCreateRequest {
    subject: string
    description: string
    status_id: number | null
    priority_id: number | null
    assigned_to: number | null
  
}
export interface TicketUpdateRequest {
    status_id: number | null
    priority_id: number | null
    assigned_to: number | null
}
