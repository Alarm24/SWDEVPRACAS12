'use client';

import BookingList from "@/components/BookingList";

export default function MyBookingPage() {
  return (
    <main className="flex min-h-[60vh] w-full flex-col items-center gap-6 pt-20">
      <section className="w-full max-w-3xl space-y-4 px-4 sm:px-0">
        <h1 className="text-2xl font-semibold text-slate-900">
          Your Venue Reservations
        </h1>
        <BookingList />
      </section>
    </main>
  );
}
