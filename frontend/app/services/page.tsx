import LogoutButton from "@/components/LogoutButton"
async function getServices(){

const res = await fetch("http://localhost:3000/services",{
cache:"no-store"
})

return res.json()

}

export default async function Services(){

const services = await getServices()

return(
<>
<div className="p-10 grid grid-cols-3 gap-6">

{services.map((service:any)=>(

<div key={service._id} className="bg-white shadow p-6 rounded">

<h2 className="font-bold text-lg">{service.name}</h2>

<p className="text-gray-500">{service.description}</p>

<p className="mt-2">Ksh {service.price}</p>

<a
href={`/book/${service._id}`}
className="bg-blue-600 text-white px-3 py-2 mt-4 inline-block rounded"
>
Book
</a>

</div>

))}


</div>
<LogoutButton/>
</>


)

}