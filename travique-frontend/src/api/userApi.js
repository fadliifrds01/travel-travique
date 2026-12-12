import api from "./axios";

export const getUsers = async () => {
    const response = await api.get("/users");
    console.log("Response users:", response.data)
    return response.data.data;
}