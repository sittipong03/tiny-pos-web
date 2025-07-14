import { Outlet } from "react-router"
import SideBarAdmin from "../components/SideBarAdmin"

function AdminLayout() {
  return (
    <div className="flex gap-4 bg-pjblue-100 w-full h-screen">
    <SideBarAdmin/>
    <Outlet />
    </div>
  )
}
export default AdminLayout