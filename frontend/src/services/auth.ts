import api from "./api";
import { User } from "../types/User";

export const loginUser = async (
    email: string,
    password: string
): Promise<User> => {

    const response = await api.get<User[]>(
        `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    );

    if (response.data.length === 0) {
        throw new Error("Invalid email or password.");
    }

    return response.data[0];
};