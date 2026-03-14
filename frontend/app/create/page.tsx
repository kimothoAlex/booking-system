"use client"
import AuthGuard from "@/components/AuthGuard"
import { useState } from "react"

export default function CreateBooking() {

const [form,setForm] = useState({
customerName:"",
phone:"",
service:"",
date:"",
time:""
})

const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const createBooking = async(e:React.FormEvent<HTMLFormElement>)=>{

e.preventDefault()

await fetch("http://localhost:3000/bookings",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(form)
})

window.location.href="/"

}

return(
<AuthGuard>
<div className="min-h-screen bg-gray-100 flex items-center justify-center">

<form
onSubmit={createBooking}
className="bg-white p-8 rounded shadow w-96 space-y-4"
>

<h1 className="text-xl font-bold">Create Booking</h1>

<input
className="w-full border p-2 rounded"
name="customerName"
placeholder="Customer Name"
onChange={handleChange}
/>

<input
className="w-full border p-2 rounded"
name="phone"
placeholder="Phone"
onChange={handleChange}
/>

<input
className="w-full border p-2 rounded"
name="service"
placeholder="Service"
onChange={handleChange}
/>

<input
className="w-full border p-2 rounded"
type="date"
name="date"
onChange={handleChange}
/>

<input
className="w-full border p-2 rounded"
type="time"
name="time"
onChange={handleChange}
/>

<button
className="w-full bg-blue-600 text-white py-2 rounded"
type="submit"
>
Create Booking
</button>

</form>

</div>
</AuthGuard>
)

}