import AuthGuard from "@/components/AuthGuard"
type Booking = {
  _id: string
  customerName: string
  service: string
  date: string
  time: string
  status: string
}

async function getBooking(id: string) {

  const res = await fetch(`http://localhost:3000/bookings/${id}`, {
    cache: "no-store",
  })

  return res.json()

}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params

  const booking: Booking = await getBooking(id)

  return (
<AuthGuard>
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white p-8 rounded shadow w-[400px]">

        <h1 className="text-xl font-bold mb-6">
          Manage Booking
        </h1>

        <div className="space-y-2">

          <p><b>Name:</b> {booking.customerName}</p>
          <p><b>Service:</b> {booking.service}</p>
          <p><b>Date:</b> {booking.date}</p>
          <p><b>Time:</b> {booking.time}</p>
          <p><b>Status:</b> {booking.status}</p>

        </div>

        <div className="flex gap-3 mt-6">

          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Confirm
          </button>

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Complete
          </button>

          <button className="bg-red-600 text-white px-4 py-2 rounded">
            Cancel
          </button>

        </div>

      </div>

    </div>
</AuthGuard>
  )
}