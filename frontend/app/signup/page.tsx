"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Signup(){

const router = useRouter()

const [form,setForm] = useState({
name:"",
email:"",
password:""
})

const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const signup = async(e:React.FormEvent<HTMLFormElement>)=>{

e.preventDefault()

const res = await fetch("http://localhost:3000/auth/register",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(form)
})

if(res.ok){

alert("Account created successfully")

router.push("/login")

}else{

alert("Signup failed")

}

}

return(

<div className="min-h-screen flex justify-center items-center bg-gray-100">

<form onSubmit={signup} className="bg-white p-8 shadow rounded w-96 space-y-4">

<h1 className="text-xl font-bold text-center">
Create Customer Account
</h1>

<input
name="name"
placeholder="Full Name"
onChange={handleChange}
className="border p-2 w-full rounded"
/>

<input
name="email"
placeholder="Email"
onChange={handleChange}
className="border p-2 w-full rounded"
/>

<input
name="password"
type="password"
placeholder="Password"
onChange={handleChange}
className="border p-2 w-full rounded"
/>

<button className="bg-blue-600 text-white w-full py-2 rounded">
Sign Up
</button>

<p className="text-sm text-center">

Already have an account?

<a href="/login" className="text-blue-600 ml-1">
Login
</a>

</p>

</form>

</div>

)

}