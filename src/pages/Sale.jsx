import { useEffect, useState } from "react"
import { SearchIcon } from "../icons/Icons"
import CameraScaner from "../components/CameraScaner"
import { toast } from "react-toastify"
import { useForm } from "react-hook-form"


import useUserStore from "../stores/userStores"
import { getUser } from "../api/authApi"
import { getSingleProduct } from "../api/productApi"
import { getProductInInventory, getlocation } from "../api/inventoryApi"
import { getCustomerByPhone } from "../api/customerApi"


function Sale() {
    // 8850188420600
    // 209100438005
    // 3100099014913

    // 3100099024288
    const token = useUserStore(state => state.token)
    const location = useUserStore(state => state.location)

    const [productsWithStock, setProductsWithStock] = useState([]);
    const [readBarcode, SetReadBarcode] = useState('')
    const [items, setItems] = useState([])
    const [customer, setCustomer] = useState({})
    const [phoneInput, setPhoneInput] = useState('')
    const [receiveCash, setReceiveCash] = useState('')
    const [note, setNote] = useState('')
    const [inputBarcodeNumber, setInputBarcodeNumber] = useState('')

    const [payment, setPayment] = useState(1)



    const fetchSingleProduct = async (inputText) => {
        try {
            const result = await getSingleProduct(token, inputText)
            setItems((prev) => [...prev, ...result.data.data])

        } catch (error) {
            toast.error("Can't get product")
            console.error("Error fetching product:", error)
        }
    }

    const fetchStockProduct = async (products) => {
        const newData = [];

        for (const product of products) {
            try {
                // const locationId = await getlocation(token ,location )
                // console.log('locationStore', location)
                // console.log('locationId', locationId.data?.name)
                // console.log('locationId', locationId.data?.id)

                const result = await getProductInInventory(token, location, product.id);
                console.log('result', result.totalStock);

                if (product.productId !== result.productId) {
                    console.warn("Mismatch productId between product and result");
                }

                const data = {
                    ...product,
                    nearestLot: result.data?.nearestLot || null,
                    inventoryId: result.data?.result?.[0]?.id || null,
                    totalStock: result.data?.totalStock || 0,
                };

                // console.log('data', data);
                newData.push(data);

            } catch (error) {
                console.error(`Error fetching stock for product ${product.id}:`, error?.response?.data?.error || error.message);
                toast.error(`${product.productName || 'this product'} 'Not found in stock'`);
            }
        }

        return newData;
    };


    const fetchCustomer = async (phoneNumber) => {
        try {
            const customer = await getCustomerByPhone(token, phoneNumber)
            setCustomer(customer)
        } catch (error) {
            console.log(error)
        }
    }

    function countDuplicates(arr, key) {
        return arr.reduce((acc, item) => {
            const itemKey = item[key];
            const foundItem = acc.find((el) => el[key] === itemKey);
            if (foundItem) {
                foundItem.count += 1;
            } else {
                acc.push({ ...item, count: 1 });
            }

            return acc;
        }, []);
    }

    const increaseQty = (id) => {
        setProductsWithStock((prev) => prev.map((item) => item.id === id ? {
            ...item,
            count: item.count < item.totalStock ? item.count + 1 : item.count,
        } : item
        )
        );
    };

    const decreaseQty = (id) => {
        setProductsWithStock((prev) => prev.map((item) => item.id === id ? { ...item, count: item.count - 1 } : item)
            .filter((item) => item.count > 0)
        );
    };

    const hdlDiscountChange = (id, value) => {
        setProductsWithStock((prev) =>
            prev.map((item) => item.id === id ? { ...item, discount: parseFloat(value) | 0 } : item
            )
        );
    };

    const hdlCustomerSearch = async () => {
        await fetchCustomer(phoneInput)
        setPhoneInput("")


    }

    const hdlPaymentChange = (e) => {
        setPayment(e.target.value)
    };

    const hdlrecieveCash = (e) => {
        setReceiveCash(e.target.value)
    };

    const hdlNoteChange = (e) => {
        setNote(e.target.value)
    };

    const hdlinputBarcodeChange = () => {
        SetReadBarcode(inputBarcodeNumber)
    };

    const hdlCheckOut = async () => {
        const user = await getUser(token)
        const locationId = await getlocation(token, location)
        console.log(productsWithStock)

        //         "quantity": 3,
        // "unitPrice": 500.00, ///
        // "itemCostPriceAtSale": 300.00,
        // "itemDiscountAmount": 50.00, //
        // "itemTaxAmount": 0.00, // ให้ Backend คำนวณ
        // "itemGrandTotal": 0.00, // ให้ Backend คำนวณ
        // "staffId": 4,
        // "inventoryId": 15,
        // "productId": 10
        const sentData = {
            orderDate: new Date(),
            orderType: "WALK_IN",
            totalAmount: subtotal,
            discountAmount: discount,
            taxAmount: tax,
            grandTotal: total,
            note: note,
            locationId: locationId.data?.id, ////////
            staffId: user.data?.data.id, ///////
            customerId: customer.data?.id || 1,
            paymentMethodId: payment,
            orderItem: productsWithStock.map((item) => {

                // const itemSubtotal = item.unitPrice * item.quantity;
                // const itemTaxAmount = (itemSubtotal - item.itemDiscountAmount) * taxRate;
                // const itemGrandTotal = itemSubtotal - item.itemDiscountAmount + itemTaxAmount;

                return {
                    //  item

                    quantity: item.count,
                    unitPrice: item.price,

                    itemDiscountAmount: item.discount || 0,
                    itemTaxAmount: calculateTax((item.count * item.price) - item.discount || 0),

                    // itemCostPriceAtSale: item.itemCostPriceAtSale,




                    // itemGrandTotal: itemGrandTotal,
                    // staffId: data.staffId,
                    // inventoryId: item.inventoryId,
                    // productId: item.productId,
                };
            }),
        }
        console.log('sentData', sentData)
    }


    // useEffect(() => {
    //     const run = async () => {
    //         if (readBarcode && readBarcode.trim() !== "") {
    //             await fetchSingleProduct(readBarcode);
    //             SetReadBarcode("");
    //             setInputBarcodeNumber("")

    //             const duplicated = countDuplicates(items, "id");
    //             console.log('duplicated', duplicated)
    //             const stockData = await fetchStockProduct(duplicated);

    //             setProductsWithStock(stockData);
    //         }
    //     };

    //     run();
    // }, [readBarcode]);

    useEffect(() => {
        const run = async () => {
            if (readBarcode && readBarcode.trim() !== "") {
                await fetchSingleProduct(readBarcode);
                SetReadBarcode("");
                setInputBarcodeNumber("")
            }
        };

        run();
    }, [readBarcode]);

    useEffect(() => {
        const run = async () => {

            const duplicated = countDuplicates(items, "id");
            console.log('duplicated', duplicated)
            const stockData = await fetchStockProduct(duplicated);

            setProductsWithStock(stockData);
        };

        run();
    }, [items]);

    const calculateSubtotal = () => {
        return productsWithStock.reduce(
            (sum, item) => sum + item.price * item.count,
            0
        );
    };

    const calculateDiscount = () => {
        return productsWithStock.reduce(
            (sum, item) => sum + (item.discount || 0)
            , 0);
    };

    const calculateTax = (subtotal) => {
        const taxRate = 0.07; // 7% VAT
        return subtotal * taxRate;
    };

    const subtotal = calculateSubtotal();
    const discount = calculateDiscount();
    const tax = calculateTax(subtotal - discount);
    const total = subtotal - discount;
    const change = receiveCash - total

    return (
        <div className="flex w-full h-screen pr-4 pt-4 pb-4 gap-4">
            <div className=" flex flex-2/5 flex-col gap-3">
                <div className="flex pl-4 h-[70px] bg-pjblue-50 rounded-xl justify-between items-center">
                    <div className="flex w-full">
                        <label className="input rounded-2xl">
                            <SearchIcon className="w-5" />
                            <input placeholder="Barcode number Search "
                                value={inputBarcodeNumber}
                                onChange={(e) => setInputBarcodeNumber(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        hdlinputBarcodeChange()
                                    }
                                }}
                            />
                        </label>
                    </div>
                    <div className="flex justify-end w-full pr-4 gap-2">
                        <input className="input rounded-2xl" placeholder="Customer Phone Number"
                            value={phoneInput}
                            onChange={(e) => setPhoneInput(e.target.value)}
                        />
                        <button className="btn rounded-xl bg-pjgreen-300 text-pjblue-50"
                            onClick={hdlCustomerSearch} >search</button>
                    </div>
                </div>
                <div className="h-full  bg-pjblue-50 rounded-2xl">
                    <div className="w-full h-[50px] bg-pjgreen-100 rounded-t-2xl" >
                        <table className=" table table-zebra table-auto w-full items-center  text-center    text-text-default  ">
                            <thead>
                                <tr>
                                    <th className="w-[400px]">Item</th>
                                    <th>Price</th>
                                    <th>Qty.</th>
                                    <th>Disc.</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>
                            <tbody className="bg-pjblue-50">
                                {
                                    productsWithStock.map((item) => {
                                        return (
                                            <tr key={item.id}>
                                                <td className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded bg-gray-300" />
                                                    <div className="flex flex-col text-left w-full ">
                                                        <div className="font-xs">{item.productName}</div>
                                                        <div className="text-sm text-pjblue-400">Stock: {item.totalStock}</div>
                                                    </div>
                                                </td>

                                                <td>{item.price}</td>

                                                <td>
                                                    <div className="flex items-center justify-center gap-2">
                                                        <button
                                                            className="btn btn-sm btn-outline"
                                                            onClick={() => decreaseQty(item.id)}
                                                        >
                                                            -
                                                        </button>
                                                        <span>{item.count}</span>
                                                        <button
                                                            className="btn btn-sm btn-outline"
                                                            onClick={() => increaseQty(item.id)}
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </td>

                                                <td>
                                                    <input className="border w-9 h-8 rounded-sm text-center"
                                                        value={item.discount}
                                                        onChange={(e) =>
                                                            hdlDiscountChange(item.id, e.target.value)
                                                        }
                                                        placeholder="0" />
                                                </td>
                                                <td>{item.price * item.count}</td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div className="flex flex-1 flex-col gap-3 h-full">
                <div className=" flex flex-3/ w-full bg-pjblue-50 rounded-2xl">
                    <div>
                        <CameraScaner SetReadBarcode={SetReadBarcode} />
                    </div>
                </div>
                <div className="flex flex-col p-2 flex-5/10 w-full gap-2 bg-pjblue-50 rounded-2xl text-text-default">
                    <div className="text-xl">Customer : {
                        customer.data?.firstName ? `${customer.data?.firstName} ${customer.data?.lastName}` :
                            customer.data?.phoneNumber ? customer.data?.phoneNumber : 'Guest'
                    }</div>
                    <div className='divider h-0 my-0 py-2 w-full'></div>
                    <div className="flex justify-between items-center w-full text-3xl">
                        <div>SubTotal</div>
                        <div>฿{subtotal}</div>
                    </div>
                    <div className='divider h-0 my-0 py-2 w-full'></div>
                    <div className="flex justify-between items-center w-full text-3xl">
                        <div>Discount</div>
                        <div>฿{discount}</div>
                    </div>
                    <div className="flex justify-between items-center w-full text-3xl">
                        <div>Tax</div>
                        <div>฿{tax.toFixed(2)}</div>
                    </div>
                    <div className='divider h-0 my-0 py-2 w-full'></div>
                    <div>
                        <textarea placeholder="Note" className="textarea w-full h-5"
                            value={note}
                            onChange={hdlNoteChange}
                        ></textarea>
                    </div>

                    <div className="flex justify-between pt-2 text-xl">
                        <div>Payment Type</div>
                        <div className="w-[50%]">
                            <select className="select w-full"
                                value={payment}
                                onChange={hdlPaymentChange} >
                                <option value="1">QR PromptPay</option>
                                <option value="2">Cash</option>
                                <option value="3">Credit/Debit Card</option>
                            </select></div>
                    </div>
                    {payment == 2 ? (
                        <div className="  h-full flex flex-col justify-between">
                            <div className="flex justify-between items-center w-full text-2xl">
                                <div className="text-xl">Receive Cash Amount</div>
                                <input className="input rounded-md text-right w-[40%]" placeholder="฿0.00"
                                    value={receiveCash}
                                    onChange={hdlrecieveCash}
                                />
                            </div>
                            <div className="flex justify-between items-center w-full font-bold text-3xl ">
                                <div>Change</div>
                                <div>฿{change.toFixed(2)}</div>
                            </div>
                        </div>
                    ) : null}

                </div>
                <div className="flex justify-between p-3 flex-1/12 w-full bg-pjblue-50 rounded-2xl  text-text-default ">
                    <div className="flex justify-between items-center w-full text-4xl font-bold">
                        <div>Total</div>
                        <div>฿{total.toFixed(2)}</div>
                    </div>
                </div>
                <div className="btn flex flex-2/20 w-full  bg-pjgreen-500 rounded-2xl text-pjblue-50 text-xl"
                    onClick={hdlCheckOut}
                >Check out</div>
            </div>
        </div>
    )
}
export default Sale