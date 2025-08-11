import { createBrowserRouter, RouterProvider, Navigate } from "react-router"
import { Children, lazy, Suspense } from "react"
import { create } from "zustand"
import Login from "../pages/Login"
import useUserStore from "../stores/userStores"
import AdminLayout from "../layouts/AdminLayout"
import Sale from "../pages/Sale"
import Customer from "../pages/Customer"
import Category from "../pages/Category"
import Inventory from "../pages/Inventory"
import AddProduct from "../pages/AddProduct"
import UserManagement from "../pages/UserManagement"
import Dashboard from "../pages/Dashboard"
import UserLayout from "../layouts/UserLayout"
import UserMangementAdmin from "../pages/UserMangementAdmin"

const initRouter = createBrowserRouter([
    { path: '/', element: <Login /> },
    { path: '*', element: <Navigate to="/" /> }
])

const userRouter = createBrowserRouter([
    { 
        path: '/', element: <UserLayout />,

        children: [
            {index : true , element: <Sale />},
            {path: '/customer', element: <Customer/> },
            // {path: '/category', element: <Category/> },
            {path: '/inventory', element: <Inventory/> },
            {path: '/user', element: <UserManagement/> },
            {path: '*', element: <Navigate to="/" /> }
        ]


    },
])

const adminRouter = createBrowserRouter([
    {
        path: '/', element: <AdminLayout />,

        children: [
            {index : true , element: <Sale />},
            {path: '/customer', element: <Customer/> },
            // {path: '/category', element: <Category/> },
            {path: '/inventory', element: <Inventory/> },
            {path: '/addproduct', element: <AddProduct/> },
            {path: '/user', element: <UserMangementAdmin/> },
            {path: '/dashboard', element: <Dashboard/> },
            {path: '*', element: <Navigate to="/" /> }
        ]


    },
])

function AppRouter() {
    const roleId = useUserStore(state => state.roleId)
    const user = roleId
    console.log(roleId)
    const finalRouter = user == 0 ? initRouter : user == 1 ? adminRouter : userRouter

    return (
        <Suspense fallback={<p>Loading</p>}>
            <RouterProvider router={finalRouter} />
        </Suspense>
    )
}
export default AppRouter