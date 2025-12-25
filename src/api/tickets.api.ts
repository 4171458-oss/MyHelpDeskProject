// /tickets CRUD בהתאם להרשאות
import axios from "axios";
import http from "../api/http";
import { type Ticket,type TicketCreateRequest,type TicketUpdateRequest } from "../types/ticket";

export const getTickets = async (): Promise<Ticket[]> => {
  const response = await http.get<Ticket[]>("/tickets");
  return response.data;
}
export const getTicketById = async (id: string): Promise<Ticket> => {
  const response = await http.get<Ticket>(`/tickets/${id}`);
  return response.data;
}
export const createTicket = async (
    ticketData: TicketCreateRequest 
): Promise<Ticket> => {
  const response = await http.post<Ticket>("/tickets", ticketData);
  return response.data;
}
export const updateTicket = async (
  id: string,
  ticketData: TicketUpdateRequest
): Promise<Ticket> => {
  const response = await http.patch<Ticket>(`/tickets/${id}`, ticketData);
  return response.data;
}
export const deleteTicket = async (id: string): Promise<void> => {
  await http.delete<void>(`/tickets/${id}`);
}