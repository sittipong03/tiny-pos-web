import axios from "axios";

export const productApi = axios.create({
    baseURL : "http://localhost:6500/api/product",

})

const addToken = (token) => ({ 
    headers: { Authorization: `Bearer ${token}` }
})

export const getSingleProduct = (token , inputText)=> productApi.get(`/search?search=${inputText}` ,addToken(token))

