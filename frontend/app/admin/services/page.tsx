"use client"

import { useEffect, useState } from "react"
import AuthGuard from "@/components/AuthGuard"
export default function AdminServices(){

const [services,setServices] = useState<any[]>([])
const [editingId,setEditingId] = useState<string | null>(null)

const [form,setForm] = useState({
name:"",
description:"",
price:"",
duration:""
})

const fetchServices = async()=>{

const res = await fetch("http://localhost:3000/services")

const data = await res.json()

setServices(data)

}

useEffect(()=>{
fetchServices()
},[])

const handleChange = (e:any)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const createService = async(e:any)=>{

e.preventDefault()

await fetch("http://localhost:3000/services",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(form)
})

setForm({
name:"",
description:"",
price:"",
duration:""
})

fetchServices()

}

const startEdit = (service:any)=>{

setEditingId(service._id)

setForm({
name:service.name,
description:service.description,
price:service.price,
duration:service.duration
})

}

const updateService = async(e:any)=>{

e.preventDefault()

await fetch(`http://localhost:3000/services/${editingId}`,{
method:"PATCH",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(form)
})

setEditingId(null)

setForm({
name:"",
description:"",
price:"",
duration:""
})

fetchServices()

}

const deleteService = async(id:string)=>{

await fetch(`http://localhost:3000/services/${id}`,{
method:"DELETE"
})

fetchServices()

}

return(
<AuthGuard adminOnly={true}>
<div className="p-10">

<h1 className="text-2xl font-bold mb-6">
Manage Services
</h1>

<form
onSubmit={editingId ? updateService : createService}
className="bg-white p-6 shadow rounded mb-8 space-y-3"
>

<h2 className="font-bold">

{editingId ? "Edit Service" : "Add Service"}

</h2>

<input
name="name"
placeholder="Service Name"
value={form.name}
onChange={handleChange}
className="border p-2 w-full"
/>

<input
name="description"
placeholder="Description"
value={form.description}
onChange={handleChange}
className="border p-2 w-full"
/>

<input
name="price"
placeholder="Price"
value={form.price}
onChange={handleChange}
className="border p-2 w-full"
/>

<input
name="duration"
placeholder="Duration in minutes"
value={form.duration}
onChange={handleChange}
className="border p-2 w-full"
/>

<button className="bg-blue-600 text-white px-4 py-2 rounded">

{editingId ? "Update Service" : "Create Service"}

</button>

</form>

<table className="w-full bg-white shadow rounded">

<thead className="bg-gray-100">

<tr>

<th className="p-3">Name</th>
<th>Description</th>
<th>Price</th>
<th>Duration</th>
<th>Actions</th>

</tr>

</thead>

<tbody>

{services.map((s:any)=>(

<tr key={s._id} className="border-t">

<td className="p-3">{s.name}</td>
<td>{s.description}</td>
<td>Ksh {s.price}</td>
<td>{s.duration} min</td>

<td className="space-x-2">

<button
onClick={()=>startEdit(s)}
className="bg-yellow-500 text-white px-3 py-1 rounded"
>
Edit
</button>

<button
onClick={()=>deleteService(s._id)}
className="bg-red-600 text-white px-3 py-1 rounded"
>
Delete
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