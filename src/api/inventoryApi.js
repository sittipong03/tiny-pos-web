import axios from "axios";

export const inventortApi = axios.create({
    baseURL : "http://localhost:6500/api/inventory",
})

const addToken = (token) => ({ 
    headers: { Authorization: `Bearer ${token}` }
})

export const getProductInInventory = (token , locationName , productId) => inventortApi.get(`/product?branchName=${locationName}&productId=${productId}` ,addToken(token))

export const getLocationByName = (token , locationName) => inventortApi.get(`/location?branchName=${locationName}` ,addToken(token))

export const updateInventory =(token ,id , body)=> inventortApi.patch(`/${id}` , body ,addToken(token))

export const getAllLocation = (token) => inventortApi.get(`/allLocation` ,addToken(token))

    // 8850188420600
    // 209100438005
    // 3100099014913

    // 3100099024288

export const getAllProductInInventory = (token , locationId ) => inventortApi.get(`?branchId=${locationId}` ,addToken(token))
