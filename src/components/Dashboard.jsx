import React from "react";
import SlotGrid from "./SlotGrid";
import BookingModal from "./BookingModal";

const Dashboard = () => {

    return (
<div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
    <div className="mx-auto max-w-7xl">

        <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Parking Slot Finder
            </h1>
            <p className="mt-2 text-sm text-gray-500">
                Manage and monitor your parking slots easily. 
            </p>
        </div>
     <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
     <div classname="rounded-xl bg-white p-5 shadow-sm">
       <p className="text-sm font-medium text-gray-500">
        Total Slots
       </p>
       <h2 className="mt-2 text-3xl font-bold text-gray-800">
         20
       </h2>
     </div>
     <div className="rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
            Available Slots
        </p>
        <h2 className="mt-2 text-3xl font-bold text-green-600">
            14
        </h2>
     </div>
     <div className="rounded-xl bg-white p-5 shadow-sm">
        <p className="text-sm font-medium text-gray-500">
            Occupied Slots
        </p>
        <h2 className="mt-2 text-3xl font-bold text-red-600">
            6
        </h2>
     </div>
     </div>

      <div>
        <div>
            <h2>
                Parking Overview
            </h2>
            <p>
                Select an available parking slot to book parking space
            </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-5 text-sm">
            <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500"> </span>
                   Occupied
            </div>
            <div>
                <span className="h-3 w-3 rounded-full bg-blue-500"> </span>
                Selected
            </div>
        </div>
        <SlotGrid />
      </div>
<BookingModal />
 
    </div>

</div>
    );
};

export default Dashboard;