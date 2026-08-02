export type PortfolioItem = {
  filename: string;
  title: string;
  category: "Residential" | "Commercial" | "Bespoke Furniture";
  location: string;
};

export const portfolioImages: PortfolioItem[] = [
  {
    filename: "residential-penthouse-2.jpeg",
    title: "Skyline Penthouse",
    category: "Residential",
    location: "Accra, Ghana",
  },
  {
    filename: "residential-penthouse-3.jpeg",
    title: "Skyline Penthouse",
    category: "Residential",
    location: "Accra, Ghana",
  },
  {
    filename: "residential-penthouse-4.jpeg",
    title: "Skyline Penthouse",
    category: "Residential",
    location: "Accra, Ghana",
  },
  {
    filename: "residential-villa-1.jpg",
    title: "Lakeside Villa",
    category: "Residential",
    location: "Tema, Ghana",
  },
  {
    filename: "commercial-hq-1.jpg",
    title: "Executive Headquarters",
    category: "Commercial",
    location: "Accra, Ghana",
  },
  {
    filename: "render1.jpeg",
    title: "Executive Suite",
    category: "Residential",
    location: "Accra, Ghana",
  },
];
