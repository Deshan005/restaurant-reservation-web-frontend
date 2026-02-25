import { restaurant } from "../data/restaurant";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 text-center py-8 text-sm">
      <p>{restaurant.location}</p>
      <p>{restaurant.phone}</p>

      <p className="mt-2">
        © 2026 {restaurant.name}. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;