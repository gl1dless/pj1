export type Product = {
  id: number;
  name: string;
  description: string;
  fromPrice: number;
  image: string;
  badge?: string;
  colors?: string[]; // ✅ добавили
};

export const products: Product[] = [
  {
    id: 1,
    name: "Nike Air Max",
    description: "Comfortable sneakers for everyday wear.",
    fromPrice: 120,
    image: "/products/nike.jpg",
    badge: "New",
    colors: ["#111827", "#9CA3AF", "#2563EB", "#EF4444"],
  },
  {
    id: 2,
    name: "Adidas Ultraboost",
    description: "The thinnest feel. With the power of comfort inside.",
    fromPrice: 150,
    image: "/products/adidas.jpg",
    colors: ["#111827", "#D1D5DB", "#22C55E", "#A855F7"],
  },
  {
    id: 3,
    name: "Puma RS-X",
    description: "Street style. Even more delightful. More durable.",
    fromPrice: 110,
    image: "/products/puma.jpg",
    colors: ["#111827", "#F59E0B", "#06B6D4"],
  },{
    id: 4,
    name: "Nike Air Max",
    description: "Comfortable sneakers for everyday wear.",
    fromPrice: 120,
    image: "/products/nike.jpg",
    badge: "New",
    colors: ["#111827", "#9CA3AF", "#2563EB", "#EF4444"],
  },
  {
    id: 5,
    name: "Adidas Ultraboost",
    description: "The thinnest feel. With the power of comfort inside.",
    fromPrice: 150,
    image: "/products/adidas.jpg",
    colors: ["#111827", "#D1D5DB", "#22C55E", "#A855F7"],
  },
  {
    id: 6,
    name: "Puma RS-X",
    description: "Street style. Even more delightful. More durable.",
    fromPrice: 110,
    image: "/products/puma.jpg",
    colors: ["#111827", "#F59E0B", "#06B6D4"],
  },
];