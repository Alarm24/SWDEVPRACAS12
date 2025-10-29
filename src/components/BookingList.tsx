"use client";

import { removeBooking, selectBookings } from "@/redux/features/bookSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

export default function BookingList() {
  const bookings = useAppSelector(selectBookings);
  const dispatch = useAppDispatch();

  if (!bookings.length) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 p-4 text-center text-slate-500">
        No reservations yet. Start by booking your favorite venue.
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <h2 className="text-lg font-semibold text-slate-800">
        Upcoming Reservations
      </h2>
      <ul className="space-y-2">
        {bookings.map((booking) => (
          <li
            key={`${booking.venue}-${booking.bookDate}`}
            className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:flex-row md:items-center"
          >
            <div>
              <div className="text-base font-medium text-slate-900">
                {booking.nameLastname}
              </div>
              <div className="text-sm text-slate-600">
                {booking.venue} · {booking.bookDate}
              </div>
              <div className="text-sm text-slate-500">Tel: {booking.tel}</div>
            </div>
            <button
              className="mt-3 w-fit rounded-md border border-red-200 px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 md:mt-0"
              onClick={() => dispatch(removeBooking(booking))}
            >
              Cancel Booking
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
