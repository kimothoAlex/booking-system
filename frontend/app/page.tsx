export default function Home() {

return (

<div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

<h1 className="text-3xl font-bold mb-6">
Booking System
</h1>

<div className="flex gap-4">
<a href="/signup" className="bg-green-600 text-white px-4 py-2 rounded">
Signup
</a>
<a href="/services" className="bg-blue-600 text-white px-4 py-2 rounded">
View Services
</a>

<a href="/login" className="bg-gray-700 text-white px-4 py-2 rounded">
Login
</a>

</div>

</div>

)

}