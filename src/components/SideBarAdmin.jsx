import { AddIcon, CartIcon, CategoryIcon, CustomerIcon, DashBoardIcon, ExitIcon, InventoryIcon, StaffIcon } from "../icons/Icons"
import { Link } from "react-router"
import useUserStore from "../stores/userStores"

function SideBarAdmin() {
    const logout = useUserStore(state => state.logout)
    const user = useUserStore(state => state.user)
    const roleId = useUserStore(state => state.roleId)
    const rolename = roleId == '1' ? 'Admin' : 'Staff'
    

    return (
        <div>
            <div className="flex flex-col justify-between h-screen w-[75px] bg-pjblue-500">
                <div className="mt-2 flex flex-col gap-2">
                    <Link to='/' className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60">
                        <CartIcon className="w-3/5" />
                        <div className="text-sm">Sale</div>
                    </Link>
                    <Link to='/customer' className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60">
                        <CustomerIcon className="w-3/5" />
                        <div className="text-sm">Customer</div>
                    </Link>
                    {/* <Link to='/category' className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60">
                        <CategoryIcon className="w-3/5" />
                        <div className="text-sm">Category</div>
                    </Link> */}
                    <Link to='/inventory' className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60">
                        <InventoryIcon className="w-3/5" />
                        <div className="text-sm">Inventory</div>
                    </Link>
                    <Link to='/addproduct' className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60">
                        <AddIcon className="w-3/5" />
                        <div className="text-sm">Add</div>
                    </Link>
                    <Link to='/user' className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60">
                        <StaffIcon className="w-3/5" />
                        <div className="text-xs">User</div>
                        <div className="text-xs">Management</div>

                    </Link>
                    <Link to='/dashboard' className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60">
                        <DashBoardIcon className="w-3/5" />
                        <div className="text-sm" >Dashboard</div>
                    </Link>
                </div>
                <div className=" mb-2">
                    <div className=" text-pjblue-50 flex flex-col items-center gap-2">
                        <div className="text-md font-bold" >{rolename}</div>
                        <div className="text-xs" >{user}</div>
                    </div>
                    <a onClick={logout} className="flex flex-col items-center text-pjblue-50 hover:cursor-pointer hover:opacity-60 ">
                        <ExitIcon className="w-3/5" />
                        <div className="textarea-sm">Exit</div>
                    </a>
                </div>
            </div>
        </div>
    )
}
export default SideBarAdmin