"use client";
import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Select, MenuItem } from "@mui/material";
import { useEffect, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
type DateReserveProps = {
  initialDate?: Dayjs | null;
  initialLocation?: string;
  onDateChange?: (value: Dayjs | null) => void;
  onLocationChange?: (value: string) => void;
};

const resolveInitialDate = (value: Dayjs | null | undefined) =>
  value === undefined ? dayjs() : value;

export default function DateReserve({
  initialDate,
  initialLocation,
  onDateChange,
  onLocationChange,
}: DateReserveProps) {
  const [reserveDate, setReserveDate] = useState<Dayjs | null>(
    resolveInitialDate(initialDate)
  );
  const [location, setLocation] = useState(initialLocation ?? "Bloom");

  useEffect(() => {
    setReserveDate(resolveInitialDate(initialDate));
  }, [initialDate]);

  useEffect(() => {
    setLocation(initialLocation ?? "Bloom");
  }, [initialLocation]);

  const handleDateChange = (value: Dayjs | null) => {
    setReserveDate(value);
    onDateChange?.(value);
  };

  const handleLocationChange = (value: string) => {
    setLocation(value);
    onLocationChange?.(value);
  };

  return (
    <div className="bg-slate-100 rounded-lg space-x-5 space-y-2 w-fit px-10 py-5 flex flex-row justify-center">
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          className="bg-white"
          value={reserveDate}
          onChange={handleDateChange}
        />
      </LocalizationProvider>

      <Select
        variant="standard"
        name="location"
        id="location"
        className="h-[2em] w-[200px]"
        value={location}
        onChange={(e) => handleLocationChange(e.target.value)}
      >
        <MenuItem value="Bloom">The Bloom Pavilion</MenuItem>
        <MenuItem value="Spark">Spark Space</MenuItem>
        <MenuItem value="GrandTable">The Grand Table</MenuItem>
      </Select>
    </div>
  );
}
