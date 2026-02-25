export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
}

export interface MenuSection {
  category: string;
  items: MenuItem[];
}

export const menuData: MenuSection[] = [
  {
    category: "Starters",
    items: [
      {
        id: 1,
        name: "Grilled Prawns",
        description: "Fresh prawns grilled with garlic butter",
        price: 2400,
      },
      {
        id: 2,
        name: "Crispy Calamari",
        description: "Lightly battered calamari with lemon aioli",
        price: 1800,
      },
      {
        id: 3,
        name: "Seafood Soup",
        description: "Rich broth with fish, prawns, and herbs",
        price: 1500,
      },
      {
        id: 4,
        name: "Garlic Butter Bread",
        description: "Toasted bread with garlic and herbs",
        price: 950,
      },
      {
        id: 5,
        name: "Spicy Fish Cutlets",
        description: "Sri Lankan–style spiced fish croquettes",
        price: 1200,
      },
    ],
  },
  {
    category: "Main Courses",
    items: [
      {
        id: 6,
        name: "Seafood Pasta",
        description: "Prawns, calamari and creamy white sauce",
        price: 2200,
      },
      {
        id: 7,
        name: "Grilled Tuna Steak",
        description: "Served with seasonal vegetables",
        price: 2600,
      },
      {
        id: 8,
        name: "Spicy Crab Curry",
        description: "Traditional Sri Lankan crab curry with rice",
        price: 3200,
      },
      {
        id: 9,
        name: "Grilled Chicken Supreme",
        description: "Marinated chicken breast with pepper sauce",
        price: 2100,
      },
      {
        id: 10,
        name: "Vegetable Stir Fry",
        description: "Seasonal vegetables tossed in soy garlic sauce",
        price: 1700,
      },
      {
        id: 11,
        name: "Fish & Chips",
        description: "Beer-battered fish with fries and tartar sauce",
        price: 2000,
      },
    ],
  },
  {
    category: "Desserts",
    items: [
      {
        id: 12,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with vanilla ice cream",
        price: 900,
      },
      {
        id: 13,
        name: "Coconut Crème Brûlée",
        description: "Classic dessert with a Sri Lankan twist",
        price: 850,
      },
      {
        id: 14,
        name: "Watalappan",
        description: "Traditional coconut custard pudding",
        price: 750,
      },
      {
        id: 15,
        name: "Fruit Pavlova",
        description: "Crisp meringue with fresh tropical fruits",
        price: 950,
      },
      {
        id: 16,
        name: "Ice Cream Trio",
        description: "Chocolate, vanilla and strawberry scoops",
        price: 700,
      },
    ],
  },
];