"use client"

import { useEffect, useState } from "react"

export default function Profile(){

const [user,setUser] = useState<any>(null)

const [form,setForm] = useState({
name:"",
email:""
})

useEffect(()=>{

const storedUser = localStorage.getItem("user")

if(storedUser){

const parsed = JSON.parse(storedUser)

setUser(parsed)

setForm({
name:parsed.name,
email:parsed.email
})

}

},[])

const handleChange = (e:any)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const updateProfile = async(e:any)=>{

e.preventDefault()

const res = await fetch(`http://localhost:3000/users/${user._id}`,{
method:"PATCH",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(form)
})

if(res.ok){

const updatedUser = await res.json()

localStorage.setItem("user",JSON.stringify(updatedUser))

setUser(updatedUser)

alert("Profile updated")

}

}

if(!user) return null

return(

<div className="min-h-screen flex justify-center items-center bg-gray-100">

<form
onSubmit={updateProfile}
className="bg-white p-8 shadow rounded w-96 space-y-4"
>

<h1 className="text-xl font-bold text-center">
My Profile
</h1>

<input
name="name"
value={form.name}
onChange={handleChange}
className="border p-2 w-full"
/>

<input
name="email"
value={form.email}
onChange={handleChange}
className="border p-2 w-full"
/>

<button className="bg-blue-600 text-white w-full py-2 rounded">
Update Profile
</button>

</form>

</div>

)

}