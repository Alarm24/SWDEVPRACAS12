'use client';

import { FormEvent, useEffect, useMemo, useState } from "react";
import { TextField } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import DateReserve from "@/components/DateReserve";
import { addBooking } from "@/redux/features/bookSlice";
import { useAppDispatch } from "@/redux/hooks";
import { useSession } from "next-auth/react";
import getUserProfile from "@/libs/getUserProfile";

export default function Booking() {
  const dispatch = useAppDispatch();
  const { data: session } = useSession();

  const [profile, setProfile] = useState<any | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [nameLastname, setNameLastname] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [reserveDate, setReserveDate] = useState<Dayjs | null>(dayjs());
  const [venue, setVenue] = useState("Bloom");
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    const accessToken =
      (session as any)?.accessToken ?? (session as any)?.user?.token ?? null;
    if (!accessToken) {
      setProfile(null);
      setProfileError(null);
      return;
    }

    let active = true;

    getUserProfile(accessToken)
      .then((res) => {
        if (!active) return;
        const data = (res as any)?.data ?? res ?? null;
        setProfile(data);
        setProfileError(null);
      })
      .catch(() => {
        if (!active) return;
        setProfile(null);
        setProfileError("Unable to load your profile right now.");
      });

    return () => {
      active = false;
    };
  }, [session]);

  useEffect(() => {
    if (!profile) return;
    setNameLastname((prev) => (prev ? prev : profile.name ?? ""));
    setEmail((prev) => (prev ? prev : profile.email ?? ""));
    setTel((prev) => (prev ? prev : profile.tel ?? ""));
  }, [profile]);

  const formattedDate = useMemo(
    () => (reserveDate ? reserveDate.format("YYYY/MM/DD") : ""),
    [reserveDate]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (!nameLastname || !tel || !formattedDate) {
      setFeedback("Please complete the name, contact number, and date.");
      return;
    }

    dispatch(
      addBooking({
        nameLastname,
        tel,
        venue,
        bookDate: formattedDate,
      })
    );

    setFeedback("Your reservation has been saved.");
  };

  return (
    <main className="w-full flex flex-col items-center space-y-4 pt-20">
      <div className="text-xl font-medium">Venue Booking</div>

      {profileError && (
        <div className="w-full max-w-2xl rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {profileError}
        </div>
      )}

      {profile && (
        <div className="w-full max-w-2xl rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-indigo-900">
          <div className="text-sm font-semibold">Signed in as</div>
          <div className="mt-1 grid grid-cols-1 gap-1 sm:grid-cols-2">
            <div>
              <span className="font-medium">Name:</span> {profile.name}
            </div>
            <div>
              <span className="font-medium">Email:</span> {profile.email}
            </div>
            <div>
              <span className="font-medium">Tel.:</span> {profile.tel}
            </div>
            <div>
              <span className="font-medium">Member Since:</span>{" "}
              {profile.createdAt
                ? new Date(profile.createdAt).toLocaleString()
                : "-"}
            </div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="w-fit space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="text-lg font-semibold text-slate-800">
          Reservation Details
        </div>
        <div className="grid w-full grid-cols-1 gap-4">
          <TextField
            variant="standard"
            name="nameLastname"
            label="Name-Lastname"
            value={nameLastname}
            onChange={(event) => setNameLastname(event.target.value)}
            fullWidth
          />
          <TextField
            variant="standard"
            name="email"
            label="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            fullWidth
          />
          <TextField
            variant="standard"
            name="tel"
            label="Contact Number"
            value={tel}
            onChange={(event) => setTel(event.target.value)}
            fullWidth
          />
        </div>
        <div className="space-y-2">
          <div className="text-md text-left text-gray-600">
            Pick Up Date and Location
          </div>
          <DateReserve
            initialDate={reserveDate}
            initialLocation={venue}
            onDateChange={(value) => setReserveDate(value)}
            onLocationChange={(value) => setVenue(value)}
          />
        </div>
        <button
          type="submit"
          name="Book Venue"
          className="block rounded-md bg-sky-600 px-3 py-2 text-white shadow-sm hover:bg-indigo-600"
        >
          Book Venue
        </button>
        {feedback && (
          <div className="text-sm font-medium text-emerald-600">{feedback}</div>
        )}
      </form>
    </main>
  );
}
