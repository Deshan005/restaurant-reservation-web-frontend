import { useState } from "react";
import { menuData } from "../data/menu";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(
    menuData[0].category
  );

  const activeSection = menuData.find(
    (section) => section.category === activeCategory
  );

  return (
    <section
      id="menu"
      className="bg-[#faf7f5] py-24 px-6"
    >
      <h2 className="text-3xl font-semibold text-center mb-12">
        Our Menu
      </h2>

      <div className="flex justify-center gap-6 mb-14 flex-wrap">
        {menuData.map((section) => (
          <button
            key={section.category}
            onClick={() => setActiveCategory(section.category)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition
              ${
                activeCategory === section.category
                  ? "bg-rose-600 text-white shadow-md"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
          >
            {section.category}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
        
        <div className="h-3 bg-gradient-to-r from-rose-500 via-rose-300 to-rose-500"></div>

        <div className="p-10">
          <h3 className="text-2xl font-semibold border-b pb-3 mb-6">
            {activeSection?.category}
          </h3>

          <div className="space-y-8 max-h-[480px] overflow-y-auto pr-2">
            {activeSection?.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-start"
              >
                <div className="pr-6">
                  <p className="font-medium text-lg">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {item.description}
                  </p>
                </div>

                <span className="font-medium whitespace-nowrap text-gray-800">
                  Rs. {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="h-3 bg-gradient-to-r from-rose-500 via-rose-300 to-rose-500"></div>

        <div className="text-center py-4 bg-gray-50">
          <p className="text-sm text-gray-600 italic">
            Thank you for dining with us ✨
          </p>
        </div>
      </div>
    </section>
  );
};

export default Menu;