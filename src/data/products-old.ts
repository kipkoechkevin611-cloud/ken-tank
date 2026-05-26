export interface Product {
  id: string;
  name: string;
  capacity: string;
  price: number;
  category: string;
  image: string;
  description: string;
  features: string[];
  dimensions: string;
  material: string;
  badge?: "Best Seller" | "Premium" | "Heavy Duty" | "New";
  color?: string;
}

export const products: Product[] = [
  // Vertical Water Tanks - Exact Pricing
  {
    id: "100l-vertical",
    name: "100L Vertical Water Tank",
    capacity: "100 Liters",
    price: 1100,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks.jpeg",
    description: "Compact 100L vertical water tank perfect for small households and gardens. Made from durable food-grade polyethylene with UV protection.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Easy to install and maintain",
      "5-year warranty",
      "Corrosion resistant",
      "Lightweight and portable"
    ],
    dimensions: "Height: 0.6m, Diameter: 0.5m",
    material: "Food-grade Polyethylene",
    badge: "New",
    color: "Black"
  },
  {
    id: "250l-vertical",
    name: "250L Vertical Water Tank",
    capacity: "250 Liters",
    price: 1800,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks1.jpeg",
    description: "250L vertical water tank ideal for small residential use. Features durable construction and UV resistance.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Easy to install and maintain",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 0.8m, Diameter: 0.7m",
    material: "Food-grade Polyethylene",
    color: "Black"
  },
  {
    id: "500l-vertical",
    name: "500L Vertical Water Tank",
    capacity: "500 Liters",
    price: 2800,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks2.jpeg",
    description: "500L vertical water tank perfect for medium households. Reliable and durable with premium food-grade material.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Easy to install and maintain",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 1.0m, Diameter: 0.8m",
    material: "Food-grade Polyethylene",
    badge: "Best Seller",
    color: "Black"
  },
  {
    id: "1000l-vertical",
    name: "1000L Vertical Water Tank",
    capacity: "1000 Liters",
    price: 4500,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks3.jpeg",
    description: "Premium quality 1000L vertical water tank perfect for residential use. Made from durable food-grade polyethylene.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Easy to install and maintain",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 1.2m, Diameter: 1.1m",
    material: "Food-grade Polyethylene",
    badge: "Best Seller",
    color: "Blue"
  },
  {
    id: "1500l-vertical",
    name: "1500L Vertical Water Tank",
    capacity: "1500 Liters",
    price: 6800,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks4.jpeg",
    description: "1500L vertical water tank for larger households. Features reinforced structure and premium durability.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Reinforced structure for durability",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 1.4m, Diameter: 1.2m",
    material: "Food-grade Polyethylene",
    color: "Blue"
  },
  {
    id: "2000l-vertical",
    name: "2000L Vertical Water Tank",
    capacity: "2000 Liters",
    price: 9200,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks5.jpeg",
    description: "2000L vertical water tank ideal for small commercial and large residential applications.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Reinforced structure for durability",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 1.6m, Diameter: 1.3m",
    material: "Food-grade Polyethylene",
    badge: "Best Seller",
    color: "Blue"
  },
  {
    id: "2300l-vertical",
    name: "2300L Vertical Water Tank",
    capacity: "2300 Liters",
    price: 10800,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks6.jpeg",
    description: "High-capacity 2300L vertical water tank ideal for small commercial and large residential applications.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Reinforced structure for durability",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 1.8m, Diameter: 1.4m",
    material: "Food-grade Polyethylene",
    color: "Blue"
  },
  {
    id: "3000l-vertical",
    name: "3000L Vertical Water Tank",
    capacity: "3000 Liters",
    price: 14200,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks7.jpeg",
    description: "3000L vertical water tank for commercial buildings and large properties. Heavy-duty construction.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 2.0m, Diameter: 1.5m",
    material: "Food-grade Polyethylene",
    badge: "Premium",
    color: "Blue"
  },
  {
    id: "4000l-vertical",
    name: "4000L Vertical Water Tank",
    capacity: "4000 Liters",
    price: 19500,
    category: "Vertical Water Tanks",
    image: "/KENTANK Water Tanks8.jpeg",
    description: "4000L vertical water tank for commercial and industrial applications. Premium quality with reinforced structure.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 2.2m, Diameter: 1.6m",
    material: "Food-grade Polyethylene",
    badge: "Premium",
    color: "Blue"
  },
  {
    id: "5000l-vertical",
    name: "5000L Vertical Water Tank",
    capacity: "5000 Liters",
    price: 24500,
    category: "Vertical Water Tanks",
    image: "/product display.jpeg",
    description: "Large capacity 5000L vertical water tank suitable for commercial buildings, schools, and hospitals.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 2.2m, Diameter: 1.8m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  {
    id: "6000l-vertical",
    name: "6000L Vertical Water Tank",
    capacity: "6000 Liters",
    price: 29800,
    category: "Vertical Water Tanks",
    image: "/product display1.jpeg",
    description: "6000L vertical water tank for large-scale commercial and industrial water storage needs.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 2.4m, Diameter: 1.9m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  {
    id: "8000l-vertical",
    name: "8000L Vertical Water Tank",
    capacity: "8000 Liters",
    price: 39500,
    category: "Vertical Water Tanks",
    image: "/product display2.jpeg",
    description: "8000L vertical water tank for industrial and municipal water storage. Extra heavy-duty construction.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Extra heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 2.6m, Diameter: 2.0m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  {
    id: "10000l-vertical",
    name: "10000L Vertical Water Tank",
    capacity: "10000 Liters",
    price: 49000,
    category: "Vertical Water Tanks",
    image: "/product display3.jpeg",
    description: "Industrial-grade 10000L vertical water tank for large-scale water storage needs.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Industrial strength construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 2.8m, Diameter: 2.2m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  {
    id: "12000l-vertical",
    name: "12000L Vertical Water Tank",
    capacity: "12000 Liters",
    price: 58000,
    category: "Vertical Water Tanks",
    image: "/Tank Installation & Delivery Scenes.jpeg",
    description: "12000L vertical water tank for large industrial and municipal applications. Maximum durability.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Industrial strength construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 3.0m, Diameter: 2.4m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  {
    id: "15000l-vertical",
    name: "15000L Vertical Water Tank",
    capacity: "15000 Liters",
    price: 72500,
    category: "Vertical Water Tanks",
    image: "/Tank Installation & Delivery Scenes1.jpeg",
    description: "Massive 15000L vertical water tank for industrial and municipal water storage projects.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Extra heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 3.2m, Diameter: 2.6m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  {
    id: "20000l-vertical",
    name: "20000L Vertical Water Tank",
    capacity: "20000 Liters",
    price: 98000,
    category: "Vertical Water Tanks",
    image: "/Tank Installation & Delivery Scenes2.jpeg",
    description: "Industrial-grade 20000L vertical water tank for large-scale water storage infrastructure.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Extra heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 3.5m, Diameter: 2.8m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  {
    id: "24000l-vertical",
    name: "24000L Vertical Water Tank",
    capacity: "24000 Liters",
    price: 120000,
    category: "Vertical Water Tanks",
    image: "/Underground & Septic Tanks.jpeg",
    description: "Massive capacity 24000L vertical water tank for industrial and municipal water storage.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Extra heavy-duty construction",
      "5-year warranty",
      "Corrosion resistant"
    ],
    dimensions: "Height: 3.5m, Diameter: 3.0m",
    material: "Food-grade Polyethylene",
    badge: "Heavy Duty",
    color: "Blue"
  },
  // Horizontal Tanks
  {
    id: "500l-horizontal",
    name: "500L Horizontal Tank",
    capacity: "500 Liters",
    price: 3200,
    category: "Horizontal Tanks",
    image: "/KENTANK Water Tanks.jpeg",
    description: "Compact 500L horizontal tank for small-scale water storage needs. Space-efficient design.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Low profile design",
      "5-year warranty",
      "Easy transport and installation"
    ],
    dimensions: "Length: 1.5m, Diameter: 0.7m",
    material: "Food-grade Polyethylene",
    color: "Black"
  },
  {
    id: "5000l-horizontal",
    name: "5000L Horizontal Tank",
    capacity: "5000 Liters",
    price: 26500,
    category: "Horizontal Tanks",
    image: "/KENTANK Water Tanks1.jpeg",
    description: "5000L horizontal water tank designed for space-efficient installation under structures.",
    features: [
      "UV stabilized for outdoor use",
      "Food-grade material safe for drinking water",
      "Low profile design",
      "5-year warranty",
      "Easy transport and installation"
    ],
    dimensions: "Length: 3.5m, Diameter: 1.5m",
    material: "Food-grade Polyethylene",
    badge: "Premium",
    color: "Blue"
  },
  // Loft Tanks
  {
    id: "1000l-loft",
    name: "1000L Loft Tank",
    capacity: "1000 Liters",
    price: 5200,
    category: "Loft Tanks",
    image: "/Loft Tan.jpeg",
    description: "Compact 1000L loft tank designed for installation in confined spaces and attics.",
    features: [
      "Space-saving design",
      "Food-grade material safe for drinking water",
      "Easy to install in lofts",
      "5-year warranty",
      "Lightweight construction"
    ],
    dimensions: "Length: 1.5m, Width: 0.8m, Height: 0.9m",
    material: "Food-grade Polyethylene",
    color: "Black"
  },
  // Septic Tanks
  {
    id: "2000l-septic",
    name: "2000L Septic Tank",
    capacity: "2000 Liters",
    price: 18500,
    category: "Septic Tanks",
    image: "/septi.jpeg",
    description: "Durable 2000L septic tank for efficient wastewater management in residential properties.",
    features: [
      "Chemical resistant",
      "Easy to install",
      "Low maintenance",
      "5-year warranty",
      "Odor-proof design"
    ],
    dimensions: "Length: 2.0m, Width: 1.2m, Height: 1.5m",
    material: "Heavy-duty Polyethylene",
    badge: "Heavy Duty",
    color: "Black"
  },
  // Underground Tanks
  {
    id: "5000l-underground",
    name: "5000L Underground Tank",
    capacity: "5000 Liters",
    price: 38500,
    category: "Underground Tanks",
    image: "/Underground & Septic Tanks1.jpeg",
    description: "5000L underground water tank for discreet water storage with minimal surface footprint.",
    features: [
      "Designed for underground installation",
      "Food-grade material safe for drinking water",
      "Reinforced for soil pressure",
      "5-year warranty",
      "Space-saving solution"
    ],
    dimensions: "Diameter: 2.0m, Height: 1.8m",
    material: "Reinforced Polyethylene",
    badge: "Premium",
    color: "Black"
  },
  // Bins & Waste Products
  {
    id: "120l-wheel-bin",
    name: "120L Wheel Bin",
    capacity: "120 Liters",
    price: 4500,
    category: "Wheel Bins",
    image: "/bin.jpeg",
    description: "120L wheel bin with durable construction and smooth-rolling wheels. Perfect for residential waste management.",
    features: [
      "Durable HDPE construction",
      "Weather resistant",
      "Easy to clean",
      "Smooth-rolling wheels",
      "Lid included"
    ],
    dimensions: "Height: 0.95m, Diameter: 0.48m",
    material: "HDPE",
    badge: "Best Seller",
    color: "Green"
  },
  {
    id: "240l-wheel-bin",
    name: "240L Wheel Bin",
    capacity: "240 Liters",
    price: 7500,
    category: "Wheel Bins",
    image: "/bins.jpeg",
    description: "240L wheel bin for commercial and residential use. Heavy-duty construction with reinforced base.",
    features: [
      "Heavy-duty HDPE construction",
      "Weather resistant",
      "Easy to clean",
      "Reinforced base",
      "Lid included"
    ],
    dimensions: "Height: 1.1m, Diameter: 0.58m",
    material: "HDPE",
    badge: "Best Seller",
    color: "Blue"
  },
  {
    id: "360l-commercial-bin",
    name: "360L Commercial Bin",
    capacity: "360 Liters",
    price: 12500,
    category: "Commercial Bins",
    image: "/bins1.jpeg",
    description: "360L commercial bin for industrial and commercial waste management. Extra heavy-duty construction.",
    features: [
      "Extra heavy-duty HDPE construction",
      "Weather resistant",
      "Easy to clean",
      "Reinforced structure",
      "Lid included"
    ],
    dimensions: "Height: 1.2m, Diameter: 0.65m",
    material: "HDPE",
    badge: "Heavy Duty",
    color: "Grey"
  },
  {
    id: "660l-industrial-bin",
    name: "660L Industrial Bin",
    capacity: "660 Liters",
    price: 22000,
    category: "Industrial Bins",
    image: "/bins2.jpeg",
    description: "660L industrial bin for large-scale waste management. Maximum durability for heavy use.",
    features: [
      "Maximum strength HDPE construction",
      "Weather resistant",
      "Easy to clean",
      "Reinforced structure",
      "Lid included"
    ],
    dimensions: "Height: 1.4m, Diameter: 0.8m",
    material: "HDPE",
    badge: "Heavy Duty",
    color: "Grey"
  },
  {
    id: "outdoor-waste-bin",
    name: "Outdoor Waste Bin",
    capacity: "500 Liters",
    price: 15000,
    category: "Outdoor Bins",
    image: "/bins3.jpeg",
    description: "500L outdoor waste bin designed for public spaces and commercial areas. Weather-resistant and durable.",
    features: [
      "Weather-resistant HDPE construction",
      "UV stabilized",
      "Easy to clean",
      "Secure lid",
      "Modern design"
    ],
    dimensions: "Height: 1.3m, Diameter: 0.7m",
    material: "HDPE",
    badge: "Premium",
    color: "Green"
  },
  {
    id: "recycling-bin-set",
    name: "Recycling Bin Set",
    capacity: "3 x 100 Liters",
    price: 12000,
    category: "Recycling Bins",
    image: "/bins4.jpeg",
    description: "Set of 3 color-coded recycling bins (100L each) for efficient waste separation. Includes labels and lids.",
    features: [
      "Color-coded for easy separation",
      "Durable HDPE construction",
      "Weather resistant",
      "Easy to clean",
      "Lids included"
    ],
    dimensions: "Height: 0.8m, Diameter: 0.5m (each)",
    material: "HDPE",
    badge: "New",
    color: "Multi"
  }
];

export const categories = [
  "All Products",
  "Vertical Water Tanks",
  "Horizontal Tanks",
  "Loft Tanks",
  "Septic Tanks",
  "Underground Tanks",
  "Wheel Bins",
  "Commercial Bins",
  "Industrial Bins",
  "Outdoor Bins",
  "Recycling Bins"
];
