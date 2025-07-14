import axios from "axios";

const customerApi = axios.create({
    baseURL: "http://localhost:6500/api/customer"
})

const addToken = (token) => ({
    headers: { Authorization: `Bearer ${token}` }
})

export const createCustomer = (token, body) => customerApi.post('/register', body, addToken(token))

export const getCustomerByPhone = (token, phoneNumber) => customerApi.get(`?phoneNumber=${phoneNumber}`, addToken(token))

