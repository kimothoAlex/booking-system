"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
export default function Login(){

const router = useRouter()
const { login } = useAuth()
const [form,setForm] = useState({
email:"",
password:""
})

const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const loginUser = async(e:any)=>{

e.preventDefault()

const res = await fetch("http://localhost:3000/auth/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(form)
})

const data = await res.json()

if(res.ok){

login(data.user,data.access_token)

if(data.user.role === "admin"){
router.push("/admin")
}else{
router.push("/my-bookings")
}

}else{

alert("Login failed")

}

}

return(

<div className="flex justify-center items-center min-h-screen bg-gray-100">

<form onSubmit={loginUser} className="bg-white p-8 shadow rounded w-96 space-y-4">

<h1 className="text-xl font-bold">Login</h1>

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

<button className="bg-green-600 text-white w-full py-2 rounded">
Login
</button>
<p className="text-sm text-center">

Don't have an account?

<a href="/signup" className="text-blue-600 ml-1">
Signup
</a>

</p>
</form>

</div>

)

}