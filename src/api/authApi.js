import axios from "axios";

export const authApi = axios.create({
    baseURL : "http://localhost:6500/api/auth",
})

const addToken = (token) => ({ 
    headers: { Authorization: `Bearer ${token}` }
})

export const updateUser = (token , body) => authApi.patch("/user" , body , addToken(token))

export const getUser =  (token) =>  authApi.get("/user" , addToken(token))

export const getAllUser = (token) => authApi.get("/" , addToken(token))

export const updateUserByAdmin = (token , body , id) => authApi.patch(`/${id}` , body , addToken(token))

export const registerUser = (token , body) => authApi.post(`/register` , body ,addToken(token))