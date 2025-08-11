import { useForm } from "react-hook-form"
import { useEffect, useState } from "react"
import { registerUser, updateUserByAdmin } from "../api/authApi"
import { registerUserSchema, updateUserSchema } from "../utils/validator"
import { yupResolver } from "@hookform/resolvers/yup"
import { toast } from "react-toastify"
import useUserStore from "../stores/userStores"
import CameraScaner from "./CameraScaner"
import { createProduct, getProductCategory, updateProduct } from "../api/productApi"



function AdminRegisterUser({ product, registerForm, setRefreshTable }) {

  const token = useUserStore(state => state.token)
  const [allCategory, setAllCategory] = useState([])
  const [readBarcode, SetReadBarcode] = useState('')
  const { handleSubmit, register, formState: { errors, isSubmitting }, reset, watch } = useForm({})

  const fetchCategory = async () => {
    const result = await getProductCategory(token)
    // console.log(result)
    setAllCategory(result.data.data || [])

  }

  useEffect(() => {
    fetchCategory()
    if (product) {
      reset({
        id: product.id,
        productName: product.productName,
        barcode: product.barcode,
        description: product.description,
        phoneNumber: product.phoneNumber,
        price: product.price,
        unit: product.unit,
        productCategoryId: product.productCategoryId,
        isActive: product.isActive,
      })
    }
  }, [product, reset])

  useEffect(() => {
    const modal = document.getElementById(registerForm ? 'addProduct-form' : 'editProduct-form');
    const handleClose = () => reset();
    modal.addEventListener('close', handleClose);
  }, [reset]);

  const hdlUserSubmit = async (data) => {
    if (registerForm) {
      try {
        data.productCategoryId = Number(data.productCategoryId)
        data.price = Number(data.price)
        await createProduct(token, data)
        reset()
        setRefreshTable(prv => !prv)
        toast.success("Register user success")
      } catch (error) {

      }
    } else {
      const dataNew = {}
      try {
        if (product.productName != data.productName) {
          dataNew.productName = data.productName
        }
        
        if (product.barcode != data.barcode) {
          dataNew.barcode = data.barcode
        }
        
        if (product.description != data.description) {
          dataNew.description = data.description
        }
        if (product.price != data.price) {
          dataNew.price = data.price
        }
        if (product.unit != data.unit) {
          dataNew.unit = data.unit
        }

        if (product.productCategoryId != data.productCategoryId) {
          dataNew.productCategoryId = data.productCategoryId
        }

        if (product.isActive != data.isActive) {
          dataNew.isActive = data.isActive
        }

        console.log(dataNew)
        await updateProduct(token, dataNew, product.id)
        document.getElementById('editProduct-form').close()
        reset()
        setRefreshTable(prv => !prv)
        toast.success("Register user success")

      } catch (error) {

      }

    }

  }


  return (
    <div className="flex items-center justify-center  w-[85%] h-[800px] ">
      <div className="bg-pjblue-50 h-[720px] w-full rounded-2xl">
        <div className="flex justify-center flex-col items-center w-full h-full gap-8">
          <div className="text-[22pt]  text-text-default ">{registerForm ? 'Add new product' : 'Update product'}</div>
          <form className="w-[85%]" onSubmit={handleSubmit(hdlUserSubmit)}>
            <fieldset disabled={isSubmitting}>
              <div className="flex gap-4 w-full">
                <div className=" w-[50%] ">
                  <div className=" text-text-default">
                    <label className="">Product name</label>
                    <input className="input w-full" placeholder="Product Name"
                      {...register('productName')}
                    />
                    <p className="text-pjerror-500 min-h-[1rem]">
                      {errors.productName?.message || ""}
                    </p>
                    {/* {errors.firstName && <p className="text-pjerror-500">{errors.firstName.message}</p>} */}
                  </div>


                  <div className="flex flex-col gap-2 mt-2  text-text-default ">
                    <label>Barcode Number</label>
                    <input className="input w-full" placeholder="Barcode Number"
                      {...register('barcode')} />
                    <p className="text-pjerror-500 min-h-[1rem]">
                      {errors.barcode?.message || ""}
                    </p>
                    {/* {errors.phoneNumber && <p className="text-pjerror-500">{errors.phoneNumber.message}</p>} */}

                  </div>

                  <div className="flex flex-col gap-2 mt-2 text-text-default ">
                    <label>Description</label>
                    <textarea placeholder="Description" className="textarea w-full"
                      {...register('description')} />

                    {/* {errors.address && <p className="text-pjerror-500">{errors.address.message}</p>} */}
                    <p className="text-pjerror-500 min-h-[1rem]">
                      {errors.address?.message || ""}
                    </p>
                  </div>
                  <div className=" flex gap-2 " >
                    <div className=" text-text-default">
                      <label className="">Price</label>
                      <input className="input " placeholder="Price"
                        {...register('price')}
                      />
                      <p className="text-pjerror-500 min-h-[1rem]">
                        {errors.firstName?.message || ""}
                      </p>
                      {/* {errors.firstName && <p className="text-pjerror-500">{errors.firstName.message}</p>} */}
                    </div>
                    <div className=" text-text-default">
                      <label>Unit</label>
                      <input className="input" placeholder="Unit"
                        {...register('unit')}
                      />
                      <p className="text-pjerror-500 min-h-[1rem]">
                        {errors.lastName?.message || ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mt-2 w-full text-text-default">
                    <div className="flex flex-col gap-2 w-full ">
                      <label>Category</label>
                      <select defaultValue="Pick a Category" className="select w-full" {...register('productCategoryId')}>
                        <option disabled={true}>Pick a Category</option>
                        {/* <option value="1">Admin</option>
                        <option value="2">Staff</option>
                        <option value="3">Part-time</option> */}
                        {
                          allCategory.map((item) => (<option key={item.id} value={Number(item.id)}> {item.name}</option>))
                        }
                      </select>
                      <p className="text-pjerror-500 min-h-[1rem]">
                        {errors.roleId?.message || ""}
                      </p>
                      {/* {errors.roleId && <p className="text-pjerror-500">{errors.roleId.message}</p>} */}
                    </div>
                    <div className="flex items-center gap-2 w-full mt-3 text-text-default">
                      <input
                        type="checkbox"
                        {...register("isActive")}
                        className={`toggle ${watch("isActive")
                          ? "checked:border-pjgreen-300 bg-pjgreen-50 checked:text-pjgreen-400"
                          : "border-pjblue-300 bg-pjblue-50 text-pjblue-400"}`}
                      />
                      <span>Active Product</span>
                    </div>
                  </div>


                </div>

                <div className=" w-[50%]  ">

                  <div className=" text-text-default">
                    <CameraScaner SetReadBarcode={SetReadBarcode} />
                    <p>{readBarcode}</p>

                  </div>
                  <div className="flex w-full mt-2 gap-2 ">

                    <button type="button"  className="btn w-[50%] rounded-xl bg-pjgreen-500 text-pjblue-50"
                    >Scan barcode </button>

                    <button type="button"  className="btn w-[50%] rounded-xl bg-pjgreen-500 text-pjblue-50"
                    >Take Photo </button>

                  </div>
                </div>
              </div>
              <div className="mt-[28px] ">
                <button type="submit" className="btn w-full bg-pjgreen-500 text-pjblue-50">{registerForm ? 'Add Product' : 'Update Product'}</button>
              </div>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  )
}
export default AdminRegisterUser

