import { useForm } from "react-hook-form"
import { authApi } from "../api/authApi"
import useUserStore from "../stores/userStores"
import CameraScaner from "../components/CameraScaner"

function Login() {

    const login = useUserStore(state => state.login)
    const location = useUserStore(state => state.location)

    const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm({})

    

    const hdlLogin = async (data) => {


        const response = await login(data)

    }
    return (
        <div className="flex items-center justify-center bg-pjblue-100 h-screen">
            <div className="bg-pjblue-50 w-[550px] h-[550px] rounded-2xl">
                <div className="flex justify-center flex-col items-center w-full h-full gap-8">
                    <div className="text-[48pt]  text-text-default ">Welcome</div>
                    <form onSubmit={handleSubmit(hdlLogin)}>
                        <fieldset disabled={isSubmitting}>
                            <div className="flex flex-col gap-2 w-[300px] text-text-default">
                                <label className="">User name</label>
                                <input className="input " placeholder="User Name"
                                    {...register('userName')}
                                />
                            </div>
                            <div className="flex flex-col gap-2 mt-2 text-text-default">
                                <label>Password</label>
                                <input className="input" type="password" placeholder="Password"
                                    {...register('password')}
                                />
                            </div>
                            <div className="flex flex-col gap-2 mt-2 text-text-default ">
                                <label>Location Id</label>
                                <input className="input" placeholder="Location Id"
                                    {...register('locationName')} />
                            </div>
                            <div className="mt-[28px]">
                                <button className="btn w-full bg-pjgreen-500 text-pjblue-50">Login</button>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>

    )
}
export default Login