function AddProduct() {
  return (
     <div className="flex flex-col w-full h-screen pr-4 pt-4 pb-4 gap-3">
                <div className="flex pl-4 pr-4 h-[70px] bg-pjblue-50 rounded-xl justify-between items-center">
                    <label className="input rounded-2xl">
                        {/* <SearchIcon className="w-5" /> */}
    
                        <input type="search" className="grow " placeholder="Search user name"
                            // value={searchTerm}
                            // onChange={(e) => setSearchTerm(e.target.value)} 
                            />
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
                                                  <th>Product Name</th>
                                                  <th>Barcode Number</th>
                                                  <th>Price</th>
                                                  <th>Unit</th>
                                                  <th>Description</th>
                                                  <th>isActive</th>
                                                  <th>Action</th>
                                              </tr>
                                          </thead>
                                          <tbody>
                                              
        
                                          </tbody>
                                      </table>
                                  </div>



                </div>

                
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