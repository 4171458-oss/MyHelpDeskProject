// /priorities
import type { TicketStatusAndPariority } from "../types/meta";
import http from "./http";
export const getPriorities = async (): Promise<TicketStatusAndPariority[]> => {
  const response = await http.get<TicketStatusAndPariority[]>("/priorities");
  return response.data;
}
export const addPriority = async (priority: TicketStatusAndPariority): Promise<void> => {
    await http.post<void>("/priorities", priority);}





