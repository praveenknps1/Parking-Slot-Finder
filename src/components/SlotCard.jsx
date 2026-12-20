import React from "react";

const SlotCard = ({ slot, isSelected = false, onSelectSlot }) => {
  const isAvailable = slot.status === "available";

  const cardStyle = isSelected
    ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
    : isAvailable
    ? "border-green-200 bg-green-50 hover:-translate-y-0.5 hover:border-green-400 hover:shadow-md"
    : "cursor-not-allowed border-red-200 bg-red-50 opacity-80";

  const iconStyle = isSelected
    ? "bg-blue-500"
    : isAvailable
    ? "bg-green-500"
    : "bg-red-500";

  const badgeStyle = isSelected
    ? "bg-blue-100 text-blue-700"
    : isAvailable
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700";

  return (
    <button
      type="button"
      disabled={!isAvailable}
      onClick={() => onSelectSlot?.(slot)}
      aria-pressed={isSelected}
      aria-label={`Slot ${slot.id}, ${slot.status}`}
      className={`flex w-full flex-col items-center justify-center rounded-xl border-2 p-4 text-center transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:p-5 ${cardStyle}`}
    >
      <div
        className={`mb-3 flex h-11 w-11 items-center justify-center rounded-lg text-xl text-white sm:h-12 sm:w-12 ${iconStyle}`}
      >
        🚗
      </div>

      <h3 className="text-lg font-bold text-slate-800">{slot.id}</h3>

      <span
        className={`mt-2 rounded-full px-3 py-1 text-xs font-semibold capitalize ${badgeStyle}`}
      >
        {isSelected ? "Selected" : slot.status}
      </span>

      {isAvailable && !isSelected && (
        <span className="mt-3 text-xs font-medium text-green-700">
          Tap to select
        </span>
      )}

      {!isAvailable && slot.vehicleNumber && slot.vehicleNumber !== "—" && (
        <span className="mt-3 max-w-full truncate text-xs font-medium text-red-700">
          {slot.vehicleNumber}
        </span>
      )}
    </button>
  );
};

export default SlotCard;