import { Outlet } from "react-router"
import SidebarUser from "../components/SideBarUser"

function AdminLayout() {
  return (
    <div className="flex gap-4 bg-pjblue-100">
    <SidebarUser/>
    <Outlet />
    </div>
  )
}
export default AdminLayout