import { createSlice } from '@reduxjs/toolkit';
import { generateBookings, generateDeletedBookings } from '../data/dummyBookings';

const initialState = {
  bookings: generateBookings(78),
  deletedBookings: generateDeletedBookings(),
  selectedIds: [],
  filters: {
    bookingDateStart: null,
    bookingDateEnd: null,
    travelDateStart: null,
    travelDateEnd: null,
    owners: [],
    bookingType: 'All Bookings',
    search: '',
    services: [],
  },
  activeTab: 'bookings', // bookings | waiting | deleted
  approvalFilter: 'All', // All | Pending | Approved | Rejected
  page: 0,
  rowsPerPage: 6,
  showIncomplete: false,
};

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setActiveTab(state, action) {
      state.activeTab = action.payload;
      state.page = 0;
      state.selectedIds = [];
    },
    setApprovalFilter(state, action) {
      state.approvalFilter = action.payload;
      state.page = 0;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    setRowsPerPage(state, action) {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },
    toggleSelect(state, action) {
      const id = action.payload;
      if (state.selectedIds.includes(id)) {
        state.selectedIds = state.selectedIds.filter((i) => i !== id);
      } else {
        state.selectedIds.push(id);
      }
    },
    selectAll(state, action) {
      state.selectedIds = action.payload;
    },
    clearSelection(state) {
      state.selectedIds = [];
    },
    approveBooking(state, action) {
      const b = state.bookings.find((bk) => bk.id === action.payload);
      if (b) b.bookingStatus = 'approved';
    },
    rejectBooking(state, action) {
      const b = state.bookings.find((bk) => bk.id === action.payload);
      if (b) b.bookingStatus = 'rejected';
    },
    resendForApproval(state, action) {
      const b = state.bookings.find((bk) => bk.id === action.payload);
      if (b) b.bookingStatus = 'pending';
    },
    deleteBooking(state, action) {
      const idx = state.bookings.findIndex((bk) => bk.id === action.payload);
      if (idx > -1) {
        const [removed] = state.bookings.splice(idx, 1);
        removed.bookingStatus = 'deleted';
        state.deletedBookings.unshift(removed);
      }
    },
    restoreBooking(state, action) {
      const idx = state.deletedBookings.findIndex((bk) => bk.id === action.payload);
      if (idx > -1) {
        const [removed] = state.deletedBookings.splice(idx, 1);
        removed.bookingStatus = 'approved';
        state.bookings.unshift(removed);
      }
    },
    duplicateBooking(state, action) {
      const b = state.bookings.find((bk) => bk.id === action.payload);
      if (b) {
        const copy = { ...b, id: `${b.id}-COPY`, createdAt: Date.now() };
        state.bookings.unshift(copy);
      }
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
      state.page = 0;
    },
    resetFilters(state) {
      state.filters = initialState.filters;
      state.page = 0;
    },
    setShowIncomplete(state, action) {
      state.showIncomplete = action.payload;
    },
  },
});

export const {
  setActiveTab,
  setApprovalFilter,
  setPage,
  setRowsPerPage,
  toggleSelect,
  selectAll,
  clearSelection,
  approveBooking,
  rejectBooking,
  resendForApproval,
  deleteBooking,
  restoreBooking,
  duplicateBooking,
  setFilters,
  resetFilters,
  setShowIncomplete,
} = bookingsSlice.actions;

export default bookingsSlice.reducer;
