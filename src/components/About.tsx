import { restaurant } from "../data/restaurant";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div className="w-full h-[420px] rounded-lg overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80"
            alt="Restaurant interior"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <h2 className="text-3xl font-semibold">
            About {restaurant.name}
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            {restaurant.story}
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            We focus on quality ingredients, warm hospitality, and an
            atmosphere that brings people together for memorable
            dining experiences.
          </p>

          <a
            href="#reservation"
            className="inline-block mt-8 text-rose-600 font-medium hover:underline"
          >
            Book your table →
          </a>
        </div>

      </div>
    </section>
  );
};

export default About;