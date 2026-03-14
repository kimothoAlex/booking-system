"use client"
import AuthGuard from "@/components/AuthGuard"
import { useEffect, useState } from "react"
import LogoutButton from "@/components/LogoutButton"
export default function MyBookings(){

const [bookings,setBookings] = useState<any[]>([])

const fetchBookings = async()=>{

const user = JSON.parse(localStorage.getItem("user") || "{}")

const res = await fetch(
`http://localhost:3000/bookings/customer/${user._id}`
)

const data = await res.json()

setBookings(data)

}

useEffect(()=>{
fetchBookings()
},[])

return(
<AuthGuard>

<div className="p-10">

<div className="flex justify-between mb-6">

<h1 className="text-2xl font-bold">
My Bookings
</h1>

<a
href="/services"
className="bg-blue-600 text-white px-4 py-2 rounded"
>
Book Service
</a>

</div>

<table className="w-full bg-white shadow rounded">

<thead className="bg-gray-100">

<tr>

<th className="p-3">Service</th>
<th>Date</th>
<th>Time</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{bookings.map((b:any)=>(

<tr key={b._id} className="border-t">

<td className="p-3">
{b.serviceId?.name}
</td>

<td>{b.date}</td>

<td>{b.time}</td>

<td>

<span className={`px-3 py-1 rounded text-sm ${
b.status === "pending"
? "bg-yellow-100 text-yellow-700"
: b.status === "confirmed"
? "bg-green-100 text-green-700"
: b.status === "completed"
? "bg-blue-100 text-blue-700"
: "bg-red-100 text-red-700"
}`}>

{b.status}

</span>

</td>

</tr>

))}

</tbody>

</table>
<LogoutButton/>
</div>
</AuthGuard>
)

}