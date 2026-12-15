import React from "react";

const BookingModal = ({ slot, onConfirm, onClose }) => {
  if (!slot) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        {/* Modal Header */}
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800">
            Book Parking Slot
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-gray-700"
          >
            &times;
          </button>
        </div>

        {/* Slot Details */}
        <div className="mb-5 rounded-lg bg-green-50 p-4">
          <p className="text-sm text-gray-500">Selected Parking Slot</p>
          <h3 className="mt-1 text-2xl font-bold text-green-600">
            {slot.id}
          </h3>
        </div>

        {/* Booking Details */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Vehicle Number
          </label>

          <input
            type="text"
            placeholder="Enter vehicle number"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="w-1/2 rounded-lg border border-gray-300 px-4 py-3 font-medium text-gray-600 transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={() => onConfirm(slot)}
            className="w-1/2 rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Confirm Booking
          </button>
        </div>

      </div>
    </div>
  );
};

export default BookingModal;