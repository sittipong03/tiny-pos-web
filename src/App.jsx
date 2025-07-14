import AppRouter from "./routes/AppRouter"
import { ToastContainer } from "react-toastify"
function App() {
  return (
    <>
    <AppRouter/>
    <ToastContainer
    position="top-right"
    style={{zIndex:1000}}/>
    </>
  )
}
export default App