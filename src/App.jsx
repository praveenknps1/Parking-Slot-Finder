import React, { useState } from "react";
import Dashboard from "./components/Dashboard";

const createSlots = () =>
  ["A", "B", "C", "D"].flatMap((row, r) =>
    [1, 2, 3, 4, 5].map((n, i) => ({
      id: `${row}${n}`,
      status: (r + i) % 3 === 1 ? "occupied" : "available",
      vehicleNumber: (r + i) % 3 === 1 ? "—" : null,
    }))
  );

const App = () => {
  const [slots, setSlots] = useState(createSlots);
  const [selectedSlot, setSelectedSlot] = useState(null);

  const handleSelectSlot = (slot) => {
    if (slot.status === "available") setSelectedSlot(slot);
  };

  const handleBooking = (slot, vehicleNumber) => {
    setSlots((prev) =>
      prev.map((s) =>
        s.id === slot.id ? { ...s, status: "occupied", vehicleNumber } : s
      )
    );
    setSelectedSlot(null);
  };

  return (
    <Dashboard
      slots={slots}
      selectedSlot={selectedSlot}
      onSelectSlot={handleSelectSlot}
      onBooking={handleBooking}
      onClose={() => setSelectedSlot(null)}
    />
  );
};

export default App;