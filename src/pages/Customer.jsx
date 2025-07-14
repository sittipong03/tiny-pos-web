import { useForm } from "react-hook-form"
import { authApi } from "../api/authApi"
import useUserStore from "../stores/userStores"
import useCustomerStore from "../stores/customerStore"
import { toast } from "react-toastify"
import { registerCustomerSchema } from "../utils/validator"
import { yupResolver } from "@hookform/resolvers/yup"



/* 
from back
firstName   String?   @map("first_name")
lastName    String?   @map("last_name")
phoneNumber String    @unique @map("phone_number")
email       String?   @unique
address     String?
dateOfBirth DateTime? @map("date_of_birth")
gender  
*/


function Customer() {


    const token = useUserStore(state => state.token)
    const createCustomer = useCustomerStore(state => state.createCustomer)

    const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(registerCustomerSchema) })



    const hdlRegister = async (data) => {

        if (data.dateOfBirth) {
            data.dateOfBirth = new Date(data.dateOfBirth)
        }
        // console.log(token)
        // console.log(data)
        try {
            await createCustomer(token, data)
            toast.success("Register Success")

        } catch (error) {
            toast.error(error.response?.data.error)
            console.log(error)

        }


    }
    return (
        <div className="flex items-center justify-center h-screen w-full ">
            <div className="bg-pjblue-50 w-[600px] h-[700px] rounded-2xl">
                <div className="flex justify-center flex-col items-center w-full h-full gap-8">
                    <div className="text-[22pt]  text-text-default ">Customer Register</div>
                    <form onSubmit={handleSubmit(hdlRegister)}>
                        <fieldset disabled={isSubmitting}>

                            <div className=" flex gap-2">
                                <div className=" text-text-default">
                                    <label className="">Firstname</label>
                                    <input className="input " placeholder="Firstname"
                                        {...register('firstName')}
                                    />
                                    {
                                        errors.firstName && <p className='text-pjerror-500 mt-1 text-sm'>{errors.firstName.message}</p>
                                    }
                                </div>
                                <div className=" text-text-default">
                                    <label>Lastname</label>
                                    <input className="input" placeholder="Lastname"
                                        {...register('lastName')}
                                    />
                                    {
                                        errors.lastName && <p className='text-pjerror-500 mt-1 text-sm'>{errors.lastName.message}</p>
                                    }
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 mt-2  text-text-default ">
                                <label>Phone number</label>
                                <input className="input w-full" placeholder="Phone number"
                                    {...register('phoneNumber')} />
                                {
                                    errors.phoneNumber && <p className='text-pjerror-500 mt-1 text-sm'>{errors.phoneNumber.message}</p>
                                }
                            </div>
                            <div className="flex flex-col gap-2 mt-2 text-text-default ">
                                <label>Email</label>
                                <input className="input w-full" placeholder="Email"
                                    {...register('email')} />
                                {
                                    errors.email && <p className='text-pjerror-500 mt-1 text-sm'>{errors.email.message}</p>
                                }
                            </div>
                            <div className="flex flex-col gap-2 mt-2 text-text-default ">
                                <label>Address</label>
                                <input className="input w-full" placeholder="Address"
                                    {...register('address')} />
                                {
                                    errors.address && <p className='text-pjerror-500 mt-1 text-sm'>{errors.address.message}</p>
                                }
                            </div>
                            <div className="flex gap-2">
                                <div className="flex flex-col gap-2 mt-2 w-full text-text-default ">
                                    <label>Birth date</label>
                                    <label className="input">
                                        <input type="date" {...register('dateOfBirth')} />
                                    </label>
                                </div>

                                <div className="flex flex-col gap-2 mt-2 w-full text-text-default ">
                                    <label>Gender</label>
                                    <select defaultValue="Pick a gender" className="select"
                                        {...register('gender')}>
                                        <option disabled={true}>Pick a gender</option>
                                        <option value="MALE">Male</option>
                                        <option value="FEMALE">Female</option>
                                    </select>
                                                                    {
                                    errors.gender && <p className='text-pjerror-500 mt-1 text-sm'>{errors.gender.message}</p>
                                }
                                </div>
                            </div>
                            <div className="mt-[28px]">
                                <button className="btn w-full bg-pjgreen-500 text-pjblue-50">Register</button>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Customer