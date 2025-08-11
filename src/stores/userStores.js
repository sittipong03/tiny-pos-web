import { create } from "zustand"
import { authApi, getUser } from "../api/authApi"
import { persist, createJSONStorage } from "zustand/middleware"


const useUserStore = create(persist((set, get) => ({
    user: null,
    token: '',
    location: '',
    roleId:'',
    userName: '',
    userInfo : null,
    login: async (input) => {
        const result = await authApi.post('/login', input)
        set({
            user : result.data.user,
            userName : input.userName,
            token: result.data.token,
            roleId: result.data.roleId,
            location: result.data.location
        })
        return result
    },
    logout: () => set({ token: '', roleId: '', location: '' }),
    // getUser: async (input)=>{
    //     const result = await getUser(input)
    //     set({userInfo : result})
    //     return result
    // }

}), {
    name: 'userState',
    // storage: createJSONStorage(() => sessionStorage)
})

)

export default useUserStore