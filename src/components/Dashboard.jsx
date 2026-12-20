import React, { useState } from "react";
import SlotGrid from "./SlotGrid";
import BookingModal from "./BookingModal";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "available", label: "Available" },
  { key: "occupied", label: "Occupied" },
];

const StatCard = ({ label, value, hint, accent, dot }) => (
  <div
    className={`rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${accent}`}
  >
    <div className="flex items-center justify-between">
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
    </div>
    <h2 className="mt-3 text-4xl font-bold text-slate-800">{value}</h2>
    <p className="mt-1 text-xs text-slate-400">{hint}</p>
  </div>
);

const Dashboard = ({
  slots = [],
  selectedSlot,
  onSelectSlot,
  onBooking,
  onClose,
}) => {
  const [filter, setFilter] = useState("all");

  const totalSlots = slots.length;
  const availableSlots = slots.filter((s) => s.status === "available").length;
  const occupiedSlots = slots.filter((s) => s.status === "occupied").length;

  const visibleSlots =
    filter === "all" ? slots : slots.filter((s) => s.status === filter);

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">
              🅿️ Parking Slot Finder
            </h1>
            <p className="mt-1 text-sm text-slate-500 sm:text-base">
              Find and book an available parking space in seconds.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-600 shadow-sm ring-1 ring-slate-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            Live Overview
          </div>
        </header>

        {/* Summary Cards */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          <StatCard
            label="Total Slots"
            value={totalSlots}
            hint="Overall parking capacity"
            accent="border-slate-200"
            dot="bg-slate-400"
          />
          <StatCard
            label="Available Slots"
            value={availableSlots}
            hint="Ready for booking"
            accent="border-green-200"
            dot="bg-green-500"
          />
          <StatCard
            label="Occupied Slots"
            value={occupiedSlots}
            hint="Currently booked"
            accent="border-red-200"
            dot="bg-red-500"
          />
        </section>

        {/* Parking Overview */}
        <section className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">
                Parking Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select an available slot to make a reservation.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              {/* Filter */}
              <div className="inline-flex w-fit rounded-lg bg-slate-100 p-1">
                {FILTERS.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                      filter === f.key
                        ? "bg-white text-slate-800 shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-600">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  Available
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  Occupied
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-blue-500" />
                  Selected
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 sm:p-6">
            <SlotGrid
              slots={visibleSlots}
              selectedSlot={selectedSlot}
              onSelectSlot={onSelectSlot}
            />
          </div>
        </section>

        <BookingModal
          slot={selectedSlot}
          onConfirm={onBooking}
          onClose={onClose}
        />

        <footer className="mt-8 text-center text-sm text-slate-400">
          Parking Slot Finder © 2026. All rights reserved.
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;