import {  useState } from "react";
import type { Reservation } from "../types/reservation";
import { TIME_SLOTS } from "../data/availability";
import { isSlotAvailable } from "../utils/availabilityLogic";
import Confirmation from "./Confirmation";
import { restaurant } from "../data/restaurant";

const ReservationForm = () => {
    const [reservations, setReservations] = useState<Reservation[]>(() => {
    const stored = localStorage.getItem("reservations");
    return stored ? JSON.parse(stored) : [];
    });  
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

  const [form, setForm] = useState<Reservation>({
    name: "",
    date: "",
    time: "",
    guests: 0,
  });

  const isFormValid =
    form.name.trim() !== "" &&
    form.date !== "" &&
    form.time !== "" &&
    form.guests > 0;

  const isClosedDay = (date: string) => {
    const selectedDay = new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
    });

    return restaurant.hours.closedDays.includes(selectedDay);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isFormValid) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isClosedDay(form.date)) {
      setError(
        `We are closed on ${restaurant.hours.closedDays.join(
          ", "
        )}. Please select another day.`
      );
      return;
    }

    if (
      !isSlotAvailable(
        reservations,
        form.date,
        form.time,
        form.guests
      )
    ) {
      setError(
        "This time slot is fully booked. Please choose another."
      );
      return;
    }

    // Save reservation
    const updated = [...reservations, form];
    localStorage.setItem(
      "reservations",
      JSON.stringify(updated)
    );
    setReservations(updated);
    setSubmitted(true);
  };

  if (submitted) return <Confirmation />;

  return (
    <section
      id="reservation"
      className="relative py-28 px-6 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c')",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-white">
          Reserve Your Table
        </h2>
        <p className="text-center text-gray-200 mt-3">
          Book your dining experience with us
        </p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-12">
          <form
            onSubmit={handleSubmit}
            className="backdrop-blur-xl bg-white/20 border border-white/30
                       shadow-2xl rounded-2xl p-8 space-y-6"
          >
            <div>
              <label className="block text-sm font-medium mb-1 text-white">
                Guest Name
              </label>
              <input
                type="text"
                className="w-full bg-white/70 border border-white/40 rounded-md p-3
                           focus:outline-none focus:ring-2 focus:ring-rose-400"
                placeholder="Enter your name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-white">
                Date
              </label>
              <input
                type="date"
                className="w-full bg-white/70 border border-white/40 rounded-md p-3
                           focus:outline-none focus:ring-2 focus:ring-rose-400"
                value={form.date}
                onChange={(e) =>
                  setForm({ ...form, date: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-white">
                Time
              </label>
              <select
                className="w-full bg-white/70 border border-white/40 rounded-md p-3
                           focus:outline-none focus:ring-2 focus:ring-rose-400"
                value={form.time}
                onChange={(e) =>
                  setForm({ ...form, time: e.target.value })
                }
              >
                <option value="">Select a time</option>
                {TIME_SLOTS.map((slot) => {
                  const available = isSlotAvailable(
                    reservations,
                    form.date,
                    slot,
                    form.guests
                  );

                  return (
                    <option
                      key={slot}
                      value={slot}
                      disabled={!available}
                    >
                      {slot} {!available && "(Full)"}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-white">
                Number of Guests
              </label>
              <input
                type="number"
                min={1}
                max={10}
                className="w-full bg-white/70 border border-white/40 rounded-md p-3
                           focus:outline-none focus:ring-2 focus:ring-rose-400"
                value={form.guests}
                onChange={(e) =>
                  setForm({
                    ...form,
                    guests: Number(e.target.value),
                  })
                }
              />
            </div>

            {error && (
              <p className="text-red-300 text-sm">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full py-3 rounded-full text-white font-medium transition
                ${
                  isFormValid
                    ? "bg-rose-600 hover:bg-rose-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
            >
              Confirm Reservation
            </button>
          </form>

          <div
            className="backdrop-blur-xl bg-white/20 border border-white/30
                       shadow-2xl rounded-2xl p-10 text-white
                       flex flex-col"
          >
            <h3 className="text-2xl font-semibold mb-4">
              Or give us a call
            </h3>

            <p className="text-gray-200 mb-8">
              Prefer speaking to us directly? Our team is happy to assist
              you with reservations and special requests.
            </p>

            <div className="space-y-4 text-lg">
              <p>
                📞 <span className="font-medium">+94 77 123 4567</span>
              </p>
              <p>
                ✉️{" "}
                <span className="font-medium">
                  reservations@restaurant.com
                </span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReservationForm;