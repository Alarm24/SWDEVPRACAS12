import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type BookingState = {
  bookItems: BookingItem[];
};

const initialState: BookingState = {
  bookItems: [],
};

const bookSlice = createSlice({
  name: "bookSlice",
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<BookingItem>) => {
      const incoming = action.payload;
      const existingIndex = state.bookItems.findIndex(
        (item) =>
          item.bookDate === incoming.bookDate && item.venue === incoming.venue
      );

      if (existingIndex !== -1) {
        state.bookItems[existingIndex] = incoming;
      } else {
        state.bookItems.push(incoming);
      }
    },
    removeBooking: (state, action: PayloadAction<BookingItem>) => {
      const target = action.payload;
      state.bookItems = state.bookItems.filter(
        (item) =>
          !(
            item.bookDate === target.bookDate &&
            item.venue === target.venue &&
            item.tel === target.tel
          )
      );
    },
    clearBookings: (state) => {
      state.bookItems = [];
    },
  },
});

export const { addBooking, removeBooking, clearBookings } = bookSlice.actions;
export const selectBookings = (state: { bookSlice: BookingState }) =>
  state.bookSlice.bookItems;

export { bookSlice };
export default bookSlice.reducer;
