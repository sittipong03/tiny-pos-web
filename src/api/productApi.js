import axios from "axios";

export const productApi = axios.create({
    baseURL : "http://localhost:6500/api/product",

})

const addToken = (token) => ({ 
    headers: { Authorization: `Bearer ${token}` }
})

export const getSingleProduct = (token , inputText)=> productApi.get(`/search?search=${inputText}` ,addToken(token))

export const getAllProduct = (token)=> productApi.get(`/` ,addToken(token))

export const deleteProduct = (token ,id)=> productApi.delete(`/${id}` ,addToken(token))

export const updateProduct = (token ,body, id) => productApi.patch(`/${id}`, body ,addToken(token))

export const createProduct = (token ,body) => productApi.post(`/`, body ,addToken(token))

export const getProductbyID = (token , id) => productApi.patch(`/${id}` ,addToken(token))

export const getProductCategory = (token , id) => productApi.get(`/category` ,addToken(token))
