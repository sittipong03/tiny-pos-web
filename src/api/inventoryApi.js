import axios from "axios";

export const inventortApi = axios.create({
    baseURL : "http://localhost:6500/api/inventory",
})

const addToken = (token) => ({ 
    headers: { Authorization: `Bearer ${token}` }
})

export const getProductInInventory = (token , locationName , productId) => inventortApi.get(`/product?branchName=${locationName}&productId=${productId}` ,addToken(token))

export const getlocation = (token , locationName) => inventortApi.get(`/location?branchName=${locationName}` ,addToken(token))