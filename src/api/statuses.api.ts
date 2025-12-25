// /statuses
import type {TicketStatusAndPariority} from "../types/meta";
import http from "./http";
export const getStatuses = async (): Promise<TicketStatusAndPariority[]> => {
  const response = await http.get<TicketStatusAndPariority[]>("/statuses");
  return response.data;
}
export const addStatus = async (status: TicketStatusAndPariority): Promise<void> => {
    await http.post<void>("/statuses", status);
}
