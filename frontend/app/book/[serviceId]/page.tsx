"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import AuthGuard from "@/components/AuthGuard"
export default function BookService(){

const params = useParams()
const router = useRouter()

const serviceId = params.serviceId

const [form,setForm] = useState({
date:"",
time:""
})

const handleChange = (e:any)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const createBooking = async(e:any)=>{

e.preventDefault()

const user = JSON.parse(localStorage.getItem("user") || "{}")

const booking = {
customerId:user._id,
serviceId:serviceId,
date:form.date,
time:form.time
}

const res = await fetch("http://localhost:3000/bookings",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(booking)
})

if(res.ok){

alert("Booking created successfully")

router.push("/my-bookings")

}else{

alert("Time slot already booked")

}

}

return(
<AuthGuard>
<div className="min-h-screen flex justify-center items-center bg-gray-100">

<form onSubmit={createBooking} className="bg-white p-8 shadow rounded w-96 space-y-4">

<h1 className="text-xl font-bold">
Create Booking
</h1>

<label>Date</label>

<input
type="date"
name="date"
onChange={handleChange}
className="border p-2 w-full"
/>

<label>Time</label>

<input
type="time"
name="time"
onChange={handleChange}
className="border p-2 w-full"
/>

<button className="bg-blue-600 text-white w-full py-2 rounded">
Confirm Booking
</button>

</form>

</div>
</AuthGuard>
)

}