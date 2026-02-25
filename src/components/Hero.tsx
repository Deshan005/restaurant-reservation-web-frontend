import { restaurant } from "../data/restaurant";

const Hero = () => {
  return (
    <section
      className="relative h-screen w-full bg-center bg-cover flex items-center justify-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1950&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
          {restaurant.name}
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-200">
          {restaurant.tagline}
        </p>

        <div className="mt-10">
          <a
            href="#reservation"
            className="inline-block bg-rose-600 px-8 py-4 rounded-full text-lg font-medium hover:bg-rose-700 transition focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;