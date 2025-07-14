import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import * as customerApi from "../api/customerApi"

const useCustomerStore = create((set,get)=>({
    customerName : null,

    createCustomer : async (token ,body )=>{
        return await customerApi.createCustomer(token, body)
        // return customerApi.createCustomer
    }

}))


export default useCustomerStore