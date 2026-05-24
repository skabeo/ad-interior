export type PortfolioItem = {
  filename: string;
  title: string;
  category: "Residential" | "Commercial" | "Bespoke Furniture";
  location: string;
};

export const portfolioImages: PortfolioItem[] = [
  {
    filename: "residential-penthouse-1.jpg",
    title: "Skyline Penthouse",
    category: "Residential",
    location: "Abuja, Nigeria",
  },
  {
    filename: "residential-villa-1.jpg",
    title: "Lakeside Villa",
    category: "Residential",
    location: "Lagos, Nigeria",
  },
  {
    filename: "commercial-hq-1.jpg",
    title: "Executive Headquarters",
    category: "Commercial",
    location: "Accra, Ghana",
  },
  {
    filename: "commercial-lounge-1.jpg",
    title: "Luxury Members Lounge",
    category: "Commercial",
    location: "Nairobi, Kenya",
  },
  {
    filename: "bespoke-walnut-1.jpg",
    title: "Walnut Signature Collection",
    category: "Bespoke Furniture",
    location: "Cape Town, South Africa",
  },
  {
    filename: "bespoke-marble-1.jpg",
    title: "Marble & Brass Series",
    category: "Bespoke Furniture",
    location: "Dubai, UAE",
  },
];
