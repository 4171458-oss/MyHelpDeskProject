//users (admin)
import http from "./http";
import type {User} from "../types/auth";

export const getUsers = async (): Promise<User[]> => {
    const response = await http.get<User[]>("/users");
    return response.data;
}

export const getUserById = async (id: string): Promise<User> => {
    const response = await http.get<User>(`/users/${id}`);
    return response.data;
}


export const createUser = async (userData:User): Promise<User> => {
    const response = await http.post<User>("/users", userData);
    return response.data;
}


export const getAgents = async (): Promise<User[]> => {
    const response = await http.get<User[]>("/users");
    return response.data.filter((user: User) => user.role === "agent");
}






