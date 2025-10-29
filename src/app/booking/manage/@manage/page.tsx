import BookingList from "@/components/BookingList";

export default function ManagePage() {
  return (
    <main className="space-y-4">
      <div className="text-xl font-semibold text-slate-800">
        Your Reservation
      </div>
      <BookingList />
    </main>
  );
}
