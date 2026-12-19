import React from "react";
import SlotCard from "./SlotCard";

const SlotGrid = () => {
  const slots = [
    { id: "A1", status: "available" },
    { id: "A2", status: "occupied" },
    { id: "A3", status: "available" },
    { id: "A4", status: "available" },
    { id: "A5", status: "occupied" },

    { id: "B1", status: "available" },
    { id: "B2", status: "available" },
    { id: "B3", status: "occupied" },
    { id: "B4", status: "available" },
    { id: "B5", status: "available" },

    { id: "C1", status: "occupied" },
    { id: "C2", status: "available" },
    { id: "C3", status: "available" },
    { id: "C4", status: "occupied" },
    { id: "C5", status: "available" },

    { id: "D1", status: "available" },
    { id: "D2", status: "occupied" },
    { id: "D3", status: "available" },
    { id: "D4", status: "available" },
    { id: "D5", status: "available" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {slots.map((slot) => (
        <SlotCard key={slot.id} slot={slot} />
      ))}
    </div>
  );
};

export default SlotGrid;