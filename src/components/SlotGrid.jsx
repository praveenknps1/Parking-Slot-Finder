import React from "react";
import SlotCard from "./SlotCard";

const SlotGrid = ({ slots = [], selectedSlot, onSelectSlot }) => {
  if (slots.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-slate-400">
        No slots match this filter.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
      {slots.map((slot) => (
        <SlotCard
          key={slot.id}
          slot={slot}
          isSelected={selectedSlot?.id === slot.id}
          onSelectSlot={onSelectSlot}
        />
      ))}
    </div>
  );
};

export default SlotGrid;