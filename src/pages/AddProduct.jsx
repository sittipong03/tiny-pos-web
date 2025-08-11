import { useEffect, useState } from "react"
import { getAllProduct, deleteProduct } from "../api/productApi"
import useUserStore from "../stores/userStores"
import { TrashIcon } from "../icons/Icons"
import AdminAddProduct from "../components/AdminAddProduct"

function AddProduct() {

  const token = useUserStore(state => state.token)

  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('');
  const [selectProduct, setSelectProduct] = useState({})
  const [refreshTable, setRefreshTable] = useState(false)



  const fetchProducts = async (token) => {
    const getProduts = await getAllProduct(token)
    // console.log('getProduts', getProduts)
    setProducts(getProduts.data || [])

  }

  const hdlRowClick = (item) => {
    if (item) {
      setSelectProduct(item)
      document.getElementById('editProduct-form').showModal()
    }
  }

  const hdlDeleteClick = async (item) => {
    console.log(item.id)
    deleteProduct(token, item.id)
    console.log("icon clicked")

  }


  const hdlCloseAddProduct = () => {
    // console.log('dialog close...')
    setSelectProduct({})
    document.getElementById('addProduct-form').close()

  }

  const hdlCloseEdit = () => {
    // console.log('dialog close...')
    setSelectProduct({})
    document.getElementById('editProduct-form').close()

  }



  useEffect(() => {
    fetchProducts(token)

  }, [refreshTable])

  const filteredStaff = products.filter(item =>
    item.productName.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <div className="flex flex-col w-full h-screen pr-4 pt-4 pb-4 gap-3">
      <div className="flex pl-4 pr-4 h-[70px] bg-pjblue-50 rounded-xl justify-between items-center">
        <label className="input rounded-2xl">
          {/* <SearchIcon className="w-5" /> */}

          <input type="search" className="grow " placeholder="Search product name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </label>
        <button className="btn w-[200px] rounded-xl bg-pjgreen-500 text-pjblue-50"
          onClick={() => document.getElementById('addProduct-form').showModal()}
        >Add new product </button>
      </div>
      <div className=" w-full h-full bg-pjblue-50 rounded-2xl">
        <div className="h-[50px] bg-pjgreen-200 rounded-t-2xl  ">
          <table className=" table table-zebra table-auto w-full items-center text-center  overflow-auto   text-text-default  ">
            <thead className="">
              <tr className="h-[50px]">
                <th>No.</th>
                <th>Product Name</th>
                <th>Barcode Number</th>
                <th>Price</th>
                <th>Unit</th>
                <th>Description</th>
                <th>isActive</th>
                {/* <th></th> */}
              </tr>
            </thead>
            <tbody>
              {
                filteredStaff.map((item, index) => {
                  return (
                    <tr className=" h-[50px] hover:bg-pjgreen-50  hover:cursor-pointer" key={item.id}
                      onClick={() => (hdlRowClick(item))}>
                      <td>{index + 1}</td>
                      <td>
                        {item.productName}
                      </td>
                      <td>{item.barcode}</td>
                      <td>{item.price}</td>
                      <td>{item.unit}</td>
                      <td>{item.description}</td>
                      {/* <td className="overflow-visiblew-[50px]">{item.address}</td> */}
                      <td className={`${item.isActive == true ? 'text-pjgreen-500' : 'text-pjerror-500'}`}>{item.isActive == true ? 'Active' : 'Inactive'}</td>
                      {/* <td className="w-1/29 hover:opacity-50" 
                      onClick={(e) => {
                        e.stopPropagation()
                        hdlDeleteClick(item)}}
                      ><TrashIcon /></td> */}
                    </tr>
                  )
                })
              }
            </tbody>
          </table>
        </div>



      </div>
      <dialog id="addProduct-form" className="modal" onClose={hdlCloseAddProduct}>
        <div className="modal-box flex justify-center w-11/12 max-w-5xl rounded-2xl">
          {<AdminAddProduct product={''} registerForm={true} setRefreshTable={setRefreshTable} />}
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
        </div>
      </dialog>

      <dialog id="editProduct-form" className="modal" onClose={hdlCloseEdit}>
        <div className="modal-box flex justify-center w-11/12 max-w-5xl rounded-2xl">
          {<AdminAddProduct product={selectProduct} registerForm={false} setRefreshTable={setRefreshTable} />}
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
        </div>
      </dialog>Í


    </div>
  )
}
export default AddProduct


// model Product {
//   id          Int      @id @default(autoincrement()) @map("product_id")
//   productName String   @unique @map("product_name")
//   description String?
//   unit        String?
//   price       Decimal  @db.Decimal(10, 2)
//   barcode     String   @unique
//   isActive    Boolean  @default(true) @map("is_active")
//   createdAt   DateTime @default(now()) @map("created_at")
//   updatedAt   DateTime @updatedAt @map("updated_at") @db.Timestamp(0)

//   productCategory   ProductCategory @relation(fields: [productCategoryId], references: [id])
//   productCategoryId Int

//   productImage ProductImage[]
//   orderItem    OrderItem[]
//   inventory    Inventory[]

//   @@map("products")
// }