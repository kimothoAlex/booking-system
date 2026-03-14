import LogoutButton from "@/components/LogoutButton"
import AuthGuard from "@/components/AuthGuard"
export default function Admin(){

return(
<AuthGuard adminOnly={true}>
<div className="p-10">

<div className="flex justify-between mb-6">

<h1 className="text-2xl font-bold">
Admin Dashboard
</h1>

<LogoutButton/>

</div>

<div className="flex gap-4">

<a
href="/admin/services"
className="bg-blue-600 text-white px-4 py-2 rounded"
>
Manage Services
</a>

<a
href="/admin/bookings"
className="bg-green-600 text-white px-4 py-2 rounded"
>
Manage Bookings
</a>
<a
href="/admin/customers"
className="bg-purple-600 text-white px-4 py-2 rounded"
>
View Customers
</a>
</div>

</div>
</AuthGuard>
)

}