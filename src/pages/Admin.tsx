import { useMemo, useState } from "react";
import type { Reservation } from "../types/reservation";

const Admin = () => {
  // Load reservations from localStorage
  const [reservations] = useState<Reservation[]>(() => {
    const stored = localStorage.getItem("reservations");
    return stored ? JSON.parse(stored) : [];
  });

  // 📊 Basic analytics: popular time slots
  const popularTimes = useMemo(() => {
    const counts: Record<string, number> = {};

    reservations.forEach((r) => {
      counts[r.time] = (counts[r.time] || 0) + 1;
    });

    return Object.entries(counts).sort(
      (a, b) => b[1] - a[1]
    );
  }, [reservations]);

  const clearReservations = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear all stored reservations?"
    );

    if (confirmed) {
      localStorage.removeItem("reservations");
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-10">

        {/* Header */}
        <header className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold">
            Admin Dashboard
          </h1>
          <span className="text-sm text-gray-400">
            Internal use only
          </span>
        </header>

        {/* Reservations Section */}
        <section className="bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">
            Reservations ({reservations.length})
          </h2>

          {reservations.length === 0 ? (
            <p className="text-gray-400">
              No reservations found.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {reservations.map((r, index) => (
                <div
                  key={index}
                  className="border border-gray-700 rounded-lg p-4 text-sm
                             hover:shadow-xl hover:border-gray-600 transition"
                >
                  <p><strong>Name:</strong> {r.name}</p>
                  <p><strong>Date:</strong> {r.date}</p>
                  <p><strong>Time:</strong> {r.time}</p>
                  <p><strong>Guests:</strong> {r.guests}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Analytics Section */}
        <section className="bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">
            Popular Time Slots
          </h2>

          {popularTimes.length === 0 ? (
            <p className="text-gray-400">
              No analytics available.
            </p>
          ) : (
            <ul className="space-y-3">
              {popularTimes.map(([time, count]) => (
                <li
                  key={time}
                  className="flex justify-between items-center text-sm"
                >
                  <span>{time}</span>
                  <span className="font-medium text-rose-400">
                    {count} booking(s)
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Admin Actions */}
        <div className="flex justify-end">
          <button
            onClick={clearReservations}
            className="text-sm text-red-400 underline hover:text-red-500 transition"
          >
            Clear all reservations
          </button>
        </div>

      </div>
    </div>
  );
};

export default Admin;