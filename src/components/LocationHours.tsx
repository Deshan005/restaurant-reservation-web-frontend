import { restaurant } from "../data/restaurant";

const LocationHours = () => {
  return (
    <section
      id="location"
      className="bg-gray-200 py-28 px-6"
    >
      {/* Outer container */}
      <div className="max-w-6xl mx-auto">
        
        {/* Section header */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
            Visit Us
          </h2>
          <p className="mt-4 text-gray-500">
            Find us and plan your dining experience
          </p>
        </div>

        {/* Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Location Card */}
          <div className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl shadow-xl p-12">
            <span className="inline-block bg-rose-200/40 text-rose-700 px-4 py-1 rounded-full text-sm font-medium mb-6">
              Location
            </span>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Where to find us
            </h3>

            <p className="text-gray-700 leading-relaxed">
              {restaurant.location}
            </p>

            <p className="mt-6 text-sm text-gray-500">
              Easily accessible and centrally located.
            </p>
          </div>

          {/* Hours Card */}
          <div className="backdrop-blur-xl bg-white/60 border border-white/30 rounded-2xl shadow-xl p-12">
            <span className="inline-block bg-rose-200/40 text-rose-700 px-4 py-1 rounded-full text-sm font-medium mb-6">
              Opening Hours
            </span>

            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              When we’re open
            </h3>

            <p className="text-gray-700">
              {restaurant.hours.open} – {restaurant.hours.close}
            </p>

            <p className="mt-3 text-rose-600 font-medium">
              Closed on {restaurant.hours.closedDays.join(", ")}
            </p>

            <p className="mt-6 text-sm text-gray-500">
              We recommend reservations during peak hours.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LocationHours;