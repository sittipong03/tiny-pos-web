import { useEffect, useState } from "react"
import { getAllUser } from "../api/authApi"
import useUserStore from "../stores/userStores"
import dayjs from "dayjs"
import { SearchIcon } from "../icons/Icons"
import AdminRegisterUser from "../components/AdminRegisterUser"


function UserMangementAdmin() {

    const token = useUserStore(state => state.token)

    const [getStaff, setGetStaff] = useState([])
    const [selectUser, setSelectUser] = useState({})
    const [searchTerm, setSearchTerm] = useState('');
     const [refreshTable, setRefreshTable] = useState(false)

    const fetchUser = async (token) => {
        const userdata = await getAllUser(token)
        setGetStaff(userdata.data.result)


    }

    useEffect(() => {
        fetchUser(token)
    }, [refreshTable])

   
    const hdlCloseEdit = () => {
        // console.log('dialog close...')
        setSelectUser({})
        document.getElementById('editUser-form').close()

    }

    const hdlCloseRegister = () => {
        // console.log('dialog close...')
        setSelectUser({})
        document.getElementById('editUser-form').close()

    }


    const hdlRowclick = (item) => {
        if (item) {
            setSelectUser(item)
            document.getElementById('editUser-form').showModal()
        }
    }
    const filteredStaff = getStaff.filter(item =>
        item.firstName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex flex-col w-full h-screen pr-4 pt-4 pb-4 gap-3">
            <div className="flex pl-4 pr-4 h-[70px] bg-pjblue-50 rounded-xl justify-between items-center">
                <label className="input rounded-2xl">
                    <SearchIcon className="w-5" />

                    <input type="search" className="grow " placeholder="Search user name"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} />
                </label>
                <button className="btn w-[200px] rounded-xl bg-pjgreen-500 text-pjblue-50"
                    onClick={() => document.getElementById('registerUser-form').showModal()}
                >Create new user</button>
            </div>
            <div className=" w-full h-full bg-pjblue-50 rounded-2xl">
                <div className="h-[50px] bg-pjgreen-200 rounded-t-2xl  ">
                    <table className=" table table-zebra table-auto w-full items-center  text-center    text-text-default  ">
                        <thead className="">
                            <tr className="h-[50px]">
                                <th>No.</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>User Name</th>
                                <th>Phone Number</th>
                                <th>Start Date</th>
                                <th>Address</th>
                                <th>Status</th>
                                <th>Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                filteredStaff.map((item, index) => {
                                    return (
                                        <tr className=" h-[50px] hover:bg-pjgreen-50  hover:cursor-pointer" key={item.id}
                                            onClick={() => (hdlRowclick(item))}>
                                            <td>{index + 1}</td>
                                            <td><button>
                                                {item.firstName}
                                            </button>
                                            </td>
                                            <td>{item.lastName}</td>
                                            <td>{item.userName}</td>
                                            <td>{item.phoneNumber.replace(/^(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}</td>
                                            <td>{dayjs(item.startDate).format("YYYY-MM-DD")}</td>
                                            <td className="overflow-visiblew-[50px]">{item.address}</td>
                                            <td className={`${item.isActive == true ? 'text-pjgreen-500' : 'text-pjerror-500'}`}>{item.isActive == true ? 'Active' : 'Inactive'}</td>
                                            <td>{item.roleId == 1 ? 'Admin' : item.roleId == 2 ? 'Staff' : 'Part-Time'}</td>
                                        </tr>
                                    )
                                })
                            }

                        </tbody>
                    </table>
                </div>
            </div>
            <dialog id="registerUser-form" className="modal" onClose={hdlCloseRegister}>
                <div className="modal-box flex justify-center w-11/12 max-w-5xl rounded-2xl">
                    {<AdminRegisterUser user={''} registerForm={true} setRefreshTable={setRefreshTable}/>}
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                </div>
            </dialog>

            <dialog id="editUser-form" className="modal" onClose={hdlCloseEdit}>
                <div className="modal-box flex justify-center w-11/12 max-w-5xl rounded-2xl">
                    {<AdminRegisterUser user={selectUser} registerForm={false} setRefreshTable = {setRefreshTable} />}
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                </div>
            </dialog>
        </div>
    )
}
export default UserMangementAdmin