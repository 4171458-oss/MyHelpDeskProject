// /tickets/:ticketId/comments
import {PATHS} from "../routes/paths";
import http from "../api/http";
import { type Comment } from "../types/comment";
export const getCommentsByTicketId = async (ticketId: string): Promise<Comment[]> => {
  const response = await http.get<Comment[]>(`tickets/${ticketId}/comments`);
  return response.data;
}
export const addCommentToTicket = async (ticketId: string, commentData:Comment): Promise<Comment> => {
  const response = await http.post<Comment>(`tickets/${ticketId}/comments`, commentData);
  return response.data;
}
