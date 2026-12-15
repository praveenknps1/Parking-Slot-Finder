import React from "react";

const SlotCard = ({ slot }) => {
  const isAvailable = slot.status === "available";

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border-2 p-5 transition duration-200 ${
        isAvailable
          ? "border-green-200 bg-green-50 hover:border-green-400"
          : "border-red-200 bg-red-50"
      }`}
    >
      <div
        className={`mb-3 flex h-12 w-12 items-center justify-center rounded-lg text-xl ${
          isAvailable
            ? "bg-green-500 text-white"
            : "bg-red-500 text-white"
        }`}
      >
        🚗
      </div>

      <h3 className="text-lg font-bold text-gray-800">
        {slot.id}
      </h3>

      <span
        className={`mt-2 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
          isAvailable
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {slot.status}
      </span>

      {isAvailable && (
        <button
          className="mt-4 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
        >
          Select Slot
        </button>
      )}
    </div>
  );
};

export default SlotCard;