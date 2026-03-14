"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function AuthGuard({ children, adminOnly=false }:
{ children: React.ReactNode, adminOnly?: boolean }) {

const router = useRouter()

useEffect(()=>{

const token = localStorage.getItem("token")
const user = JSON.parse(localStorage.getItem("user") || "{}")

if(!token){
router.push("/login")
return
}

if(adminOnly && user.role !== "admin"){
router.push("/services")
}

},[])

return <>{children}</>

}