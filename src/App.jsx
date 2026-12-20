// import React, { useState, useEffect } from "react";
// import Dashboard from "./components/Dashboard.jsx";

// const initialSlots = [
//   { id: "A1", status: "available" },
//   { id: "A2", status: "occupied" },
//   { id: "A3", status: "available" },
//   { id: "A4", status: "available" },
//   { id: "A5", status: "occupied" },

//   { id: "B1", status: "available" },
//   { id: "B2", status: "available" },
//   { id: "B3", status: "occupied" },
//   { id: "B4", status: "available" },
//   { id: "B5", status: "available" },

//   { id: "C1", status: "occupied" },
//   { id: "C2", status: "available" },
//   { id: "C3", status: "available" },
//   { id: "C4", status: "occupied" },
//   { id: "C5", status: "available" },

//   { id: "D1", status: "available" },
//   { id: "D2", status: "occupied" },
//   { id: "D3", status: "available" },
//   { id: "D4", status: "available" },
//   { id: "D5", status: "available" },
// ];

// const App = () => {
//   const [slots, setSlots] = useState(() => {
//     const savedSlots = localStorage.getItem("parkingSlots");
//     return savedSlots ? JSON.parse(savedSlots) : initialSlots;
//   });

//   const [selectedSlot, setSelectedSlot] = useState(null);
//   const [bookingDetails, setBookingDetails] = useState(null);

//   useEffect(() => {
//     localStorage.setItem("parkingSlots", JSON.stringify(slots));
//   }, [slots]);

//   const handleSelectSlot = (slot) => {
//     if (slot.status === "available") {
//       setSelectedSlot(slot);
//     }
//   };

//   const handleBooking = (slot) => {
//     setSlots((prevSlots) =>
//       prevSlots.map((item) =>
//         item.id === slot.id
//           ? { ...item, status: "occupied" }
//           : item
//       )
//     );

//     setBookingDetails({
//       slotId: slot.id,
//       vehicleNumber: "",
//     });

//     setSelectedSlot(null);
//   };

//   const handleReleaseSlot = (slotId) => {
//     setSlots((prevSlots) =>
//       prevSlots.map((slot) =>
//         slot.id === slotId
//           ? { ...slot, status: "available" }
//           : slot
//       )
//     );

//     setBookingDetails(null);
//   };

//   return (
//     <div>
//       <Dashboard
//         slots={slots}
//         selectedSlot={selectedSlot}
//         onSelectSlot={handleSelectSlot}
//         onBooking={handleBooking}
//         onClose={() => setSelectedSlot(null)}
//         bookingDetails={bookingDetails}
//         onRelease={handleReleaseSlot}
//       />
//     </div>
//   );
// };

// export default App;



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