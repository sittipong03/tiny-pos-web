import { useForm } from "react-hook-form"
import { getUser, updateUser } from "../api/authApi"
import useUserStore from "../stores/userStores"
import useCustomerStore from "../stores/customerStore"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"


//   firstName   String   @map("first_name")
//   lastName    String   @map("last_name")
//   userName    String   @unique @map("user_name")
//   password    String
//   phoneNumber String   @unique @map("phone_number")
//   address     String



function Customer() {
    const token = useUserStore(state => state.token)
    const user = useUserStore(state => state.user)
    const userName = useUserStore(state => state.userName)

    const [userInfo, setUserInfo] = useState(null)
    const [cfpassword, setCfPassword] = useState(false)

    const fetchUser = async (input) => {
        try {
            const result = await getUser(input)
            setUserInfo(result)
        } catch (error) {
            console.error("Error fetching user info:", error)
        }

    }
    const { handleSubmit, register, formState: { errors, isSubmitting }, reset } = useForm({
        defaultValues: {
            firstName: '',
            lastName: '',
            phoneNumber: '',
            address: '',
            userName: '',

        }
    })

    useEffect(() => {
        fetchUser(token)

    }, [])

    useEffect(() => {
        if (userInfo && userInfo.data) {
            reset({
                firstName: userInfo.data.data.firstName || "",
                lastName: userInfo.data.data.lastName || "",
                phoneNumber: userInfo.data.data.phoneNumber || "",
                address: userInfo.data.data.address || "",
                userName: userName
            })
        }
    }, [userInfo])

    const hdlUserUpdate = async (data) => {
        const dataNew = {}

        if (data.password != data.confirmPassword) {
            setCfPassword(true)
            console.log("password not match")
        }
        if (data.password){
            dataNew.password = data.password
        }
        if (userInfo.data.data.firstName != data.firstName) {
            dataNew.firstName = data.firstName
        }
        if (userInfo.data.data.lastName != data.lastName) {
            dataNew.lastName = data.lastName
        }
        if (userInfo.data.data.address != data.address) {
            dataNew.address = data.address
        }
        if (userInfo.data.data.phoneNumber != data.phoneNumber) {
            dataNew.phoneNumber = data.phoneNumber
        }
        console.log(dataNew)

        try {
            const result = await updateUser(token , dataNew)
            toast.warning("Update Data Success")
        } catch (error) {
            console.log(error)
            
        }


    }
    return (
        <div className="flex items-center justify-center h-screen w-full ">
            <div className="bg-pjblue-50 w-[700px] h-[550px] rounded-2xl">
                <div className="flex justify-center flex-col items-center w-full h-full gap-8">
                    <div className="text-[22pt]  text-text-default ">Update user infomation</div>
                    <form onSubmit={handleSubmit(hdlUserUpdate)}>
                        <fieldset disabled={isSubmitting}>
                            <div className="flex gap-4 pl-12 pr-12">
                                <div className=" w-[50%] ">
                                    <div className=" flex gap-2 " >
                                        <div className=" text-text-default">
                                            <label className="">Firstname</label>
                                            <input className="input " placeholder="Firstname"
                                                {...register('firstName')}
                                            />
                                        </div>
                                        <div className=" text-text-default">
                                            <label>Lastname</label>
                                            <input className="input" placeholder="Lastname"
                                                {...register('lastName')}
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2 mt-2  text-text-default ">
                                        <label>Phone number</label>
                                        <input className="input w-full" placeholder="Phone number"
                                            {...register('phoneNumber')} />
                                    </div>

                                    <div className="flex flex-col gap-2 mt-2 text-text-default ">
                                        <label>Adress</label>
                                        <input className="input w-full" placeholder="Adress"
                                            {...register('address')} />
                                    </div>
                                </div>

                                <div className=" w-[50%] ">

                                    <div className=" text-text-default">
                                        <label className="">User name</label>
                                        <input className="input w-full " placeholder="User name" disabled
                                            {...register('userName')}
                                        />
                                    </div>
                                    <div className="flex flex-col gap-2 mt-2  text-text-default ">
                                        <label>Password</label>
                                        <input className="input w-full" type="password" placeholder="Password"
                                            {...register('password')} />
                                    </div>

                                    <div className="flex flex-col gap-2 mt-2 text-text-default ">
                                        <label>Confirm Password</label>
                                        <input className="input w-full" type="password" placeholder="Confirm Password"
                                            {...register('confirmPassword')} />
                                        {
                                            cfpassword && <p className="text-red-600">Password not match</p>
                                        }
                                    </div>
                                </div>
                            </div>
                            <div className="mt-[28px] pl-12 pr-12">
                                <button className="btn w-full bg-pjgreen-500 text-pjblue-50">Update</button>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Customer