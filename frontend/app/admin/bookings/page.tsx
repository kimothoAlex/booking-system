"use client"

import { useEffect, useState } from "react"
import AuthGuard from "@/components/AuthGuard"
export default function AdminBookings(){

const [bookings,setBookings] = useState<any[]>([])

const fetchBookings = async()=>{

const res = await fetch("http://localhost:3000/bookings")

const data = await res.json()

setBookings(data)

}

useEffect(()=>{
fetchBookings()
},[])

const updateStatus = async(id:string,status:string)=>{

await fetch(`http://localhost:3000/bookings/${id}/status`,{
method:"PATCH",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({status})
})

fetchBookings()

}

return(
<AuthGuard adminOnly={true}> 
<div className="p-10">

<h1 className="text-2xl font-bold mb-6">
Manage Bookings
</h1>

<table className="w-full bg-white shadow rounded">

<thead className="bg-gray-100">

<tr>

<th className="p-3">Customer</th>
<th>Service</th>
<th>Date</th>
<th>Time</th>
<th>Status</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{bookings.map((b:any)=>(

<tr key={b._id} className="border-t">

<td className="p-3">{b.customerId?.name}</td>
<td>{b.serviceId?.name}</td>
<td>{b.date}</td>
<td>{b.time}</td>

<td>

<span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded">

{b.status}

</span>

</td>

<td className="space-x-2">

<button
onClick={()=>updateStatus(b._id,"confirmed")}
className="bg-green-600 text-white px-2 py-1 rounded"
>
Approve
</button>

<button
onClick={()=>updateStatus(b._id,"completed")}
className="bg-blue-600 text-white px-2 py-1 rounded"
>
Complete
</button>

<button
onClick={()=>updateStatus(b._id,"cancelled")}
className="bg-red-600 text-white px-2 py-1 rounded"
>
Cancel
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>
</AuthGuard>
)

}