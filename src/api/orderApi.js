import axios from "axios";

export const orderApi = axios.create({
    baseURL : "http://localhost:6500/api/inventory",
})

const addToken = (token) => ({ 
    headers: { Authorization: `Bearer ${token}` }
})

export const getProductInInventory = (token , body) => orderApi.post(`/` , body ,addToken(token))