import { BrowserMultiFormatReader } from "@zxing/library"
import { useEffect, useState } from "react"

function CameraScaner({SetReadBarcode}) {
    const [result, setResult] = useState(null)
    const [videoDevice , setVideoDevice] = useState(null)

    useEffect(() => {
        const reader = new BrowserMultiFormatReader()
        async function init(){
            const videoDevices = await reader.listVideoInputDevices();
            // console.log('videoDevices', videoDevices) // เอาค่าอันนี้ออกไปเพื่อ กำหนดว่าใช้ตัวกล้องไหน
            if(videoDevices.length > 0){
                setVideoDevice(videoDevices[0])
            }
        }

        init()
    },[])

    useEffect(()=>{
        if(videoDevice){
            const reader = new BrowserMultiFormatReader()
            reader.decodeFromVideoDevice(videoDevice.deviceId , 'video' , (result) => {
                if(result){
                    setResult(result.text)
                }
            })
        }
},[videoDevice])

    useEffect(()=>{
       result ? SetReadBarcode(result) : ''
       setResult(null)
    },[result])

  return (
    <div>
        <video className="rounded-2xl" id='video' width="500" height="400" />
    </div>
  )
}
export default CameraScaner
