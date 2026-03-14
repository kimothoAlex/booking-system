"use client"

import { useEffect, useState } from "react"
import AuthGuard from "@/components/AuthGuard"
export default function AdminCustomers(){

const [customers,setCustomers] = useState<any[]>([])

const fetchCustomers = async()=>{

const res = await fetch("http://localhost:3000/users")

const data = await res.json()

setCustomers(data)

}

useEffect(()=>{
fetchCustomers()
},[])

return(
<AuthGuard adminOnly={true}>
<div className="p-10">

<h1 className="text-2xl font-bold mb-6">
Customers
</h1>

<table className="w-full bg-white shadow rounded">

<thead className="bg-gray-100">

<tr>

<th className="p-3">Name</th>
<th>Email</th>
<th>Role</th>

</tr>

</thead>

<tbody>

{customers.map((c:any)=>(

<tr key={c._id} className="border-t">

<td className="p-3">{c.name}</td>
<td>{c.email}</td>
<td>{c.role}</td>

</tr>

))}

</tbody>

</table>

</div>
</AuthGuard>
)

}