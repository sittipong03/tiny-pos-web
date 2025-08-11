import { useEffect, useState } from "react"
import { getAllLocation, getAllProductInInventory } from "../api/inventoryApi"
import useUserStore from "../stores/userStores"
import { toast } from "react-toastify"


function Inventory() {

  const token = useUserStore(state => state.token)

  const [listLocation, setListLocation] = useState([])
  const [selectLocation, setSelectLocation] = useState('')
  const [productInInventory, setproductInInventory] = useState([])

  async function fetchLocation() {
    const locations = await getAllLocation(token)
    if (locations) {
      setListLocation(locations.data || [])
    }
  }
  async function fetchLocationInventory() {
    try {
      const items = await getAllProductInInventory(token, selectLocation)
      console.log(items)
      if (items) {
        setproductInInventory(items.data || [])
      }

    } catch (error) {
      console.log(error)
      toast.error("This location has no inventory")

    }

  }

  useEffect(() => {
    fetchLocation()
  }, [])

  useEffect(() => {
    fetchLocationInventory()
  }, [selectLocation])



  return (
    <div className="flex flex-col w-full h-screen pr-4 pt-4 pb-4 gap-3">
      <div className="flex pl-4 pr-4 h-[70px] bg-pjblue-50 rounded-xl justify-between items-center">
        <div className="flex gap-3  w-[40%]">
          <label className="input rounded-2xl">
            {/* <SearchIcon className="w-5" /> */}
            <input type="search" className="grow " placeholder="Search product name"
            // value={searchTerm}
            // onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
          <select defaultValue="Pick a Location" className="select rounded-2xl "
            onChange={(e) => (setSelectLocation(e.target.value))}
          >
            <option disabled={true}>Pick a Location</option>
            {/* <option value="1">Admin</option>
            <option value="2">Staff</option>
            <option value="3">Part-time</option> */}
            {
              listLocation.map((item) => (<option key={item.id} value={Number(item.id)}>{item.name}</option>))
            }
          </select>
        </div>
        <button className="btn w-[200px] rounded-xl bg-pjgreen-500 text-pjblue-50"
          onClick={() => document.getElementById('addProduct-form').showModal()}
        >Add inventory</button>
      </div>
    </div>
  )
}
export default Inventory