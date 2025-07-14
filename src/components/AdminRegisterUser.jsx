import { useForm } from "react-hook-form"
import { useEffect, useState } from "react"
import { registerUser, updateUserByAdmin } from "../api/authApi"
import { registerUserSchema, updateUserSchema } from "../utils/validator"
import { yupResolver } from "@hookform/resolvers/yup"
import { toast } from "react-toastify"
import useUserStore from "../stores/userStores"



function AdminRegisterUser({ user, registerForm, setRefreshTable }) {

    const token = useUserStore(state => state.token)


    // console.log("from modal")
    const { handleSubmit, register, formState: { errors, isSubmitting }, reset, watch } = useForm({
        resolver: yupResolver(registerForm ? registerUserSchema : updateUserSchema),
    })

    useEffect(() => {
        if (user) {
            reset({
                firstName: user.firstName,
                lastName: user.lastName,
                userName: user.userName,
                phoneNumber: user.phoneNumber,
                address: user.address,
                startDate: user.startDate?.split("T")[0], // format date
                roleId: user.roleId,
                isActive: user.isActive,

                password: '',
                confirmPassword: ''
            })
        }
    }, [user, reset])

    useEffect(() => {
        const modal = document.getElementById(registerForm ? 'registerUser-form' : 'editUser-form');
        const handleClose = () => reset();
        modal.addEventListener('close', handleClose);
    }, [reset, registerForm]);

    const hdlUserSubmit = async (data) => {
        if (registerForm) {
            try {

                await registerUser(token, data)
                document.getElementById('registerUser-form').close()
                reset()
                setRefreshTable(prv => !prv)
                toast.success("Register user success")

            } catch (error) {
                toast.error(error.response?.data.error)
                console.log(error)
            }
        } else {
            const dataNew = {}
            try {
                if (data.password) {
                    dataNew.password = data.password
                }
                if (user.firstName != data.firstName) {
                    dataNew.firstName = data.firstName
                }
                if (user.lastName != data.lastName) {
                    dataNew.lastName = data.lastName
                }
                if (user.address != data.address) {
                    dataNew.address = data.address
                }
                if (user.phoneNumber != data.phoneNumber) {
                    dataNew.phoneNumber = data.phoneNumber
                }

                const utcTime = new Date(user.startDate)
                const localTime = new Date(data.startDate)
                if (utcTime.getTime != localTime.getTime) {
                    dataNew.startDate = new Date(data.startDate)
                }
                if (user.roleId != data.roleId) {
                    dataNew.roleId = data.roleId
                }

                if (user.isActive != data.isActive) {
                    dataNew.isActive = data.isActive
                }
                await updateUserByAdmin(token, dataNew, user.id)
                document.getElementById('editUser-form').close()
                reset()
                setRefreshTable(prv => !prv)
                toast.success("Register user success")

            } catch (error) {

            }

        }

    }


    return (
        <div className="flex items-center justify-center  h-[800px] ">
            <div className="bg-pjblue-50 h-[720px] rounded-2xl">
                <div className="flex justify-center flex-col items-center w-full h-full gap-8">
                    <div className="text-[22pt]  text-text-default ">{registerForm ? 'Register new user' : 'Update user information'}</div>
                    <form onSubmit={handleSubmit(hdlUserSubmit)}>
                        <fieldset disabled={isSubmitting}>
                            <div className="flex gap-4 pl-12 pr-12">
                                <div className=" w-[50%] ">
                                    <div className=" flex gap-2 " >
                                        <div className=" text-text-default">
                                            <label className="">Firstname</label>
                                            <input className="input " placeholder="Firstname"
                                                {...register('firstName')}
                                            />
                                            <p className="text-pjerror-500 min-h-[1rem]">
                                                {errors.firstName?.message || ""}
                                            </p>
                                            {/* {errors.firstName && <p className="text-pjerror-500">{errors.firstName.message}</p>} */}
                                        </div>
                                        <div className=" text-text-default">
                                            <label>Lastname</label>
                                            <input className="input" placeholder="Lastname"
                                                {...register('lastName')}
                                            />
                                            <p className="text-pjerror-500 min-h-[1rem]">
                                                {errors.lastName?.message || ""}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2 mt-2  text-text-default ">
                                        <label>Phone number</label>
                                        <input className="input w-full" placeholder="Phone number"
                                            {...register('phoneNumber')} />
                                        <p className="text-pjerror-500 min-h-[1rem]">
                                            {errors.phoneNumber?.message || ""}
                                        </p>
                                        {/* {errors.phoneNumber && <p className="text-pjerror-500">{errors.phoneNumber.message}</p>} */}

                                    </div>

                                    <div className="flex flex-col gap-2 mt-2 text-text-default ">
                                        <label>Address</label>
                                        <input className="input w-full" placeholder="Address"
                                            {...register('address')} />
                                        {/* {errors.address && <p className="text-pjerror-500">{errors.address.message}</p>} */}
                                        <p className="text-pjerror-500 min-h-[1rem]">
                                            {errors.address?.message || ""}
                                        </p>
                                    </div>
                                    <div className="flex flex-col gap-2 mt-2 w-full text-text-default ">
                                        <label>Start Date</label>
                                        <label className="input w-full">
                                            <input type="date" {...register('startDate')} />
                                        </label>
                                        <p className="text-pjerror-500 min-h-[1rem]">
                                            {errors.startDate?.message || ""}
                                        </p>
                                        {/* {errors.startDate && <p className="text-pjerror-500">{errors.startDate.message}</p>} */}
                                    </div>
                                    <div className="flex items-center gap-3 mt-2 w-full text-text-default">
                                        <div className="flex flex-col gap-2 w-full ">
                                            <label>Role</label>
                                            <select defaultValue="Pick a role" className="select w-full" {...register('roleId')}>
                                                <option disabled={true}>Pick a gender</option>
                                                <option value="1">Admin</option>
                                                <option value="2">Staff</option>
                                                <option value="3">Part-time</option>
                                            </select>
                                            <p className="text-pjerror-500 min-h-[1rem]">
                                                {errors.roleId?.message || ""}
                                            </p>
                                            {/* {errors.roleId && <p className="text-pjerror-500">{errors.roleId.message}</p>} */}
                                        </div>
                                        <div className="flex items-center gap-2 w-full mt-3 text-text-default">
                                            <input
                                                type="checkbox" 
                                                {...register("isActive")}
                                                className={`toggle ${watch("isActive")
                                                    ? "checked:border-pjgreen-300 bg-pjgreen-50 checked:text-pjgreen-400"
                                                    : "border-pjblue-300 bg-pjblue-50 text-pjblue-400"}`}
                                            />
                                            <span>Active User</span>
                                        </div>
                                    </div>


                                </div>

                                <div className=" w-[50%] ">

                                    <div className=" text-text-default">
                                        <label className="">Username</label>
                                        <input className="input w-full " placeholder="Username" disabled={!registerForm}

                                            {...register('userName')}
                                        />
                                        <p className="text-pjerror-500 min-h-[1rem]">
                                            {errors.roleId?.message || ""}
                                        </p>
                                        {/* {errors.userName && <p className="text-pjerror-500">{errors.userName.message}</p>} */}
                                    </div>
                                    <div className="flex flex-col gap-2 mt-2  text-text-default ">
                                        <label>Password</label>
                                        <input className="input w-full" type="password" placeholder="Password"
                                            {...register('password')} />
                                        <p className="text-pjerror-500 min-h-[1rem]">
                                            {errors.password?.message || ""}
                                        </p>
                                        {/* {errors.password && <p className="text-pjerror-500">{errors.password.message}</p>} */}
                                    </div>

                                    <div className="flex flex-col gap-2 mt-2 text-text-default ">
                                        <label>Confirm Password</label>
                                        <input className="input w-full" type="password" placeholder="Confirm Password"
                                            {...register('confirmPassword')} />
                                        <p className="text-pjerror-500 min-h-[1rem]">
                                            {errors.confirmPassword?.message || ""}
                                        </p>

                                    </div>
                                </div>
                            </div>
                            <div className="mt-[28px] pl-12 pr-12">
                                <button className="btn w-full bg-pjgreen-500 text-pjblue-50">{registerForm ? 'Register' : 'Update'}</button>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default AdminRegisterUser

