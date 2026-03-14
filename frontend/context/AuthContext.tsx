"use client"

import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext<any>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {

const [user,setUser] = useState<any>(null)

useEffect(()=>{

const storedUser = localStorage.getItem("user")

if(storedUser){
setUser(JSON.parse(storedUser))
}

},[])

const login = (userData:any, token:string) => {

localStorage.setItem("user",JSON.stringify(userData))
localStorage.setItem("token",token)

setUser(userData)

}

const logout = () => {

localStorage.removeItem("user")
localStorage.removeItem("token")

setUser(null)

}

return(

<AuthContext.Provider value={{ user, login, logout }}>

{children}

</AuthContext.Provider>

)

}

export const useAuth = () => useContext(AuthContext)