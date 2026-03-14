"use client"

import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"

export default function Navbar(){

const { user, logout } = useAuth()

const router = useRouter()

if(!user) return null

const handleLogout = () => {

logout()

router.push("/login")

}

return(

<div className="bg-gray-900 text-white px-10 py-4 flex justify-between">

<h1 className="font-bold">Booking System</h1>

<div className="flex gap-6">

{user.role === "customer" && (
<>
<a href="/my-bookings">My Bookings</a>
<a href="/services">Services</a>
</>
)}

{user.role === "admin" && (
<>
<a href="/admin">Dashboard</a>
<a href="/admin/services">Services</a>
<a href="/admin/bookings">Bookings</a>
<a href="/admin/customers">Customers</a>
</>
)}

<a href="/profile">Profile</a>

<button
onClick={handleLogout}
className="bg-red-600 px-3 py-1 rounded"
>
Logout
</button>

</div>

</div>

)

}